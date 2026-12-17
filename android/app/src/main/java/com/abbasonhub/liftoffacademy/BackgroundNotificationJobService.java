package com.abbasonhub.liftoffacademy;

import android.app.PendingIntent;
import android.app.job.JobParameters;
import android.app.job.JobService;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.HashSet;
import java.util.Set;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.json.JSONArray;
import org.json.JSONObject;

public class BackgroundNotificationJobService extends JobService {
    public static final int BACKGROUND_JOB_ID = 7711;
    private static final String KEY_SEEN_IDS = "seen_bg_notification_ids";
    private static final String KEY_LAST_SINCE = "last_bg_feed_since";
    private final ExecutorService executor = Executors.newSingleThreadExecutor();

    @Override
    public boolean onStartJob(final JobParameters params) {
        executor.execute(() -> {
            try {
                pollAndNotify(getApplicationContext());
            } catch (Exception ignored) {
                // Keep background sync silent; JobScheduler will retry on the next interval
            } finally {
                jobFinished(params, false);
            }
        });
        return true;
    }

    @Override
    public boolean onStopJob(JobParameters params) {
        return true;
    }

    private void pollAndNotify(Context context) throws Exception {
        SharedPreferences prefs = context.getSharedPreferences(
            SundayNotificationReceiver.PREFS_NAME,
            Context.MODE_PRIVATE
        );
        boolean enabled = prefs.getBoolean(SundayNotificationReceiver.KEY_SUNDAY_ENABLED, false);
        String baseUrl = prefs.getString(SundayNotificationReceiver.KEY_SYNC_BASE_URL, "");
        String token = prefs.getString(SundayNotificationReceiver.KEY_SYNC_TOKEN, "");
        if (!enabled || baseUrl == null || baseUrl.isEmpty() || token == null || token.isEmpty()) {
            return;
        }
        if (!SundayNotificationReceiver.hasPostNotificationPermission(context)) {
            return;
        }

        SundayNotificationReceiver.ensureNotificationChannels(context);

        String trimmedBase = baseUrl.endsWith("/") ? baseUrl.substring(0, baseUrl.length() - 1) : baseUrl;
        String lastSince = prefs.getString(KEY_LAST_SINCE, "");
        String endpoint = trimmedBase + "/api/notifications/background-feed";
        if (lastSince != null && !lastSince.isEmpty()) {
            endpoint += "?since=" + java.net.URLEncoder.encode(lastSince, "UTF-8");
        }

        HttpURLConnection conn = (HttpURLConnection) new URL(endpoint).openConnection();
        conn.setRequestMethod("GET");
        conn.setConnectTimeout(12000);
        conn.setReadTimeout(12000);
        conn.setRequestProperty("Authorization", "Bearer " + token);
        conn.setRequestProperty("Accept", "application/json");

        int status = conn.getResponseCode();
        if (status < 200 || status >= 300) {
            conn.disconnect();
            return;
        }

        StringBuilder sb = new StringBuilder();
        try (BufferedReader reader = new BufferedReader(
            new InputStreamReader(conn.getInputStream(), StandardCharsets.UTF_8)
        )) {
            String line;
            while ((line = reader.readLine()) != null) {
                sb.append(line);
            }
        } finally {
            conn.disconnect();
        }

        JSONObject payload = new JSONObject(sb.toString());
        Set<String> existingSeen = prefs.getStringSet(KEY_SEEN_IDS, new HashSet<>());
        Set<String> seen = existingSeen != null ? new HashSet<>(existingSeen) : new HashSet<>();

        JSONArray notifications = payload.optJSONArray("unreadNotifications");
        if (notifications != null) {
            for (int i = 0; i < notifications.length(); i++) {
                JSONObject item = notifications.optJSONObject(i);
                if (item == null) continue;
                String id = item.optString("id", "");
                if (id.isEmpty() || seen.contains("notif:" + id)) continue;
                String type = item.optString("type", "system");
                String title = item.optString("title", "LiftOff Academy");
                String body = item.optString("body", "");
                String channelId = SundayNotificationReceiver.CHANNEL_GENERAL;
                if ("announcement".equals(type)) {
                    channelId = SundayNotificationReceiver.CHANNEL_ANNOUNCEMENTS;
                } else if (title.toLowerCase().contains("sunday bible")) {
                    channelId = SundayNotificationReceiver.CHANNEL_SUNDAY;
                }
                showOsNotification(context, channelId, ("notif:" + id).hashCode() & 0x7FFFFFFF, title, body);
                seen.add("notif:" + id);
            }
        }

        JSONArray groupMessages = payload.optJSONArray("recentGroupMessages");
        if (groupMessages == null || groupMessages.length() == 0) {
            groupMessages = payload.optJSONArray("recentGeneralMessages");
        }
        if (groupMessages != null) {
            for (int i = 0; i < groupMessages.length(); i++) {
                JSONObject msg = groupMessages.optJSONObject(i);
                if (msg == null) continue;
                String id = msg.optString("id", "");
                if (id.isEmpty() || seen.contains("gc:" + id)) continue;
                String groupName = msg.optString("channelName", "General Class");
                String author = msg.optString("authorName", "Classmate");
                String content = msg.optString("content", "");
                boolean hasAttachment = msg.optBoolean("hasAttachment", false);
                if ((content == null || content.trim().isEmpty()) && hasAttachment) {
                    content = "📷 Sent a photo";
                }
                String msgType = msg.optString("messageType", "chat");
                String title = "sunday_bible".equals(msgType)
                    ? "Sunday Bible Passage in General Class"
                    : groupName + " · " + author;
                String channelId = "sunday_bible".equals(msgType)
                    ? SundayNotificationReceiver.CHANNEL_SUNDAY
                    : SundayNotificationReceiver.CHANNEL_GENERAL;
                showOsNotification(context, channelId, ("gc:" + id).hashCode() & 0x7FFFFFFF, title, content);
                seen.add("gc:" + id);
            }
        }

        // Prevent SharedPreferences StringSet from growing unbounded
        if (seen.size() > 120) {
            Set<String> trimmed = new HashSet<>();
            int count = 0;
            for (String s : seen) {
                trimmed.add(s);
                count++;
                if (count >= 80) break;
            }
            seen = trimmed;
        }

        SharedPreferences.Editor editor = prefs.edit();
        editor.putStringSet(KEY_SEEN_IDS, seen);
        String serverNow = payload.optString("serverNow", "");
        if (!serverNow.isEmpty()) {
            editor.putString(KEY_LAST_SINCE, serverNow);
        }
        editor.apply();
    }

    private void showOsNotification(
        Context context,
        String channelId,
        int notificationId,
        String title,
        String body
    ) {
        Intent launchIntent = new Intent(context, MainActivity.class);
        launchIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int pendingFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            pendingFlags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent contentIntent = PendingIntent.getActivity(context, notificationId, launchIntent, pendingFlags);

        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, channelId)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
            .setContentIntent(contentIntent);

        NotificationManagerCompat.from(context).notify(notificationId, builder.build());
    }
}
