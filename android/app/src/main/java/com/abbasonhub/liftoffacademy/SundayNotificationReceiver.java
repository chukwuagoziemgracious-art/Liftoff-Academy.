package com.abbasonhub.liftoffacademy;

import android.Manifest;
import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobScheduler;
import android.content.BroadcastReceiver;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;
import java.util.Calendar;
import java.util.TimeZone;

public class SundayNotificationReceiver extends BroadcastReceiver {
    public static final String CHANNEL_GENERAL = "liftoff_general";
    public static final String CHANNEL_ANNOUNCEMENTS = "liftoff_announcements";
    public static final String CHANNEL_SUNDAY = "liftoff_sunday_bible";
    public static final String PREFS_NAME = "liftoff_notifications_prefs";
    public static final String KEY_SUNDAY_ENABLED = "sunday_bible_enabled";
    public static final String KEY_SYNC_BASE_URL = "bg_sync_base_url";
    public static final String KEY_SYNC_TOKEN = "bg_sync_token";
    private static final int SUNDAY_ALARM_REQUEST_CODE = 7007;
    private static final int SUNDAY_NOTIFICATION_ID = 7701;

    @Override
    public void onReceive(Context context, Intent intent) {
        String action = intent != null ? intent.getAction() : null;
        if (Intent.ACTION_BOOT_COMPLETED.equals(action)) {
            SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
            if (prefs.getBoolean(KEY_SUNDAY_ENABLED, false)) {
                ensureNotificationChannels(context);
                scheduleNextSundayAlarm(context);
                scheduleBackgroundSyncJob(context);
            }
            return;
        }

        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        if (!prefs.getBoolean(KEY_SUNDAY_ENABLED, false)) {
            return;
        }

        showSundayNotification(
            context,
            "Sunday Bible Passage in General Class",
            "Happy Sunday! Today's Sunday Bible passage has been shared in the General Class."
        );

        // Schedule next Sunday's alarm in Africa/Lagos timezone
        scheduleNextSundayAlarm(context);
    }

    public static void ensureNotificationChannels(Context context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationManager manager = context.getSystemService(NotificationManager.class);
        if (manager == null) return;

        NotificationChannel general = new NotificationChannel(
            CHANNEL_GENERAL,
            "LiftOff Study & General Class Alerts",
            NotificationManager.IMPORTANCE_HIGH
        );
        general.setDescription("General Class discussions, reading reminders, 8:00 PM tutorials, and mock alerts.");
        manager.createNotificationChannel(general);

        NotificationChannel announcements = new NotificationChannel(
            CHANNEL_ANNOUNCEMENTS,
            "UTME & Academy Announcements",
            NotificationManager.IMPORTANCE_HIGH
        );
        announcements.setDescription("Important JAMB/UTME news, deadlines, and academy updates.");
        manager.createNotificationChannel(announcements);

        NotificationChannel sunday = new NotificationChannel(
            CHANNEL_SUNDAY,
            "Sunday Bible Passage",
            NotificationManager.IMPORTANCE_HIGH
        );
        sunday.setDescription("Weekly Sunday Bible passage published in General Class (Africa/Lagos).");
        manager.createNotificationChannel(sunday);
    }

    public static void scheduleBackgroundSyncJob(Context context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.LOLLIPOP) return;
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String baseUrl = prefs.getString(KEY_SYNC_BASE_URL, "");
        String token = prefs.getString(KEY_SYNC_TOKEN, "");
        boolean enabled = prefs.getBoolean(KEY_SUNDAY_ENABLED, false);
        if (!enabled || baseUrl == null || baseUrl.isEmpty() || token == null || token.isEmpty()) {
            return;
        }

        JobScheduler scheduler = (JobScheduler) context.getSystemService(Context.JOB_SCHEDULER_SERVICE);
        if (scheduler == null) return;

        ComponentName serviceName = new ComponentName(context, BackgroundNotificationJobService.class);
        JobInfo.Builder builder = new JobInfo.Builder(BackgroundNotificationJobService.BACKGROUND_JOB_ID, serviceName)
            .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
            .setPersisted(true);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
            builder.setPeriodic(15L * 60L * 1000L, 5L * 60L * 1000L);
        } else {
            builder.setPeriodic(15L * 60L * 1000L);
        }
        scheduler.schedule(builder.build());
    }

    public static void cancelBackgroundSyncJob(Context context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.LOLLIPOP) return;
        JobScheduler scheduler = (JobScheduler) context.getSystemService(Context.JOB_SCHEDULER_SERVICE);
        if (scheduler != null) {
            scheduler.cancel(BackgroundNotificationJobService.BACKGROUND_JOB_ID);
        }
    }

    public static boolean hasPostNotificationPermission(Context context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            return ContextCompat.checkSelfPermission(
                context,
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED;
        }
        return NotificationManagerCompat.from(context).areNotificationsEnabled();
    }

    public static void showSundayNotification(Context context, String title, String body) {
        if (!hasPostNotificationPermission(context)) return;
        ensureNotificationChannels(context);

        Intent launchIntent = new Intent(context, MainActivity.class);
        launchIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int pendingFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            pendingFlags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent contentIntent = PendingIntent.getActivity(context, 0, launchIntent, pendingFlags);

        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, CHANNEL_SUNDAY)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
            .setContentIntent(contentIntent);

        NotificationManagerCompat.from(context).notify(SUNDAY_NOTIFICATION_ID, builder.build());
    }

    public static void scheduleNextSundayAlarm(Context context) {
        AlarmManager alarmManager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (alarmManager == null) return;

        TimeZone lagosTz = TimeZone.getTimeZone("Africa/Lagos");
        Calendar next = Calendar.getInstance(lagosTz);
        next.set(Calendar.HOUR_OF_DAY, 8);
        next.set(Calendar.MINUTE, 0);
        next.set(Calendar.SECOND, 0);
        next.set(Calendar.MILLISECOND, 0);

        int dayOfWeek = next.get(Calendar.DAY_OF_WEEK);
        int daysUntilSunday = (Calendar.SUNDAY - dayOfWeek + 7) % 7;
        if (daysUntilSunday == 0 && next.getTimeInMillis() <= System.currentTimeMillis() + 60_000L) {
            daysUntilSunday = 7;
        }
        next.add(Calendar.DAY_OF_YEAR, daysUntilSunday);

        Intent intent = new Intent(context, SundayNotificationReceiver.class);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            flags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent pendingIntent = PendingIntent.getBroadcast(
            context,
            SUNDAY_ALARM_REQUEST_CODE,
            intent,
            flags
        );

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            alarmManager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next.getTimeInMillis(), pendingIntent);
        } else {
            alarmManager.set(AlarmManager.RTC_WAKEUP, next.getTimeInMillis(), pendingIntent);
        }
    }

    public static void cancelSundayAlarm(Context context) {
        AlarmManager alarmManager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (alarmManager == null) return;

        Intent intent = new Intent(context, SundayNotificationReceiver.class);
        int flags = PendingIntent.FLAG_NO_CREATE;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            flags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent pendingIntent = PendingIntent.getBroadcast(
            context,
            SUNDAY_ALARM_REQUEST_CODE,
            intent,
            flags
        );
        if (pendingIntent != null) {
            alarmManager.cancel(pendingIntent);
            pendingIntent.cancel();
        }
    }
}
