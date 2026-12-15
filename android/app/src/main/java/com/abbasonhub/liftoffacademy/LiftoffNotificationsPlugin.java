package com.abbasonhub.liftoffacademy;

import android.Manifest;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import androidx.core.app.ActivityCompat;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

@CapacitorPlugin(
    name = "LiftoffNotifications",
    permissions = {
        @Permission(
            alias = "notifications",
            strings = { Manifest.permission.POST_NOTIFICATIONS }
        )
    }
)
public class LiftoffNotificationsPlugin extends Plugin {

    @PluginMethod
    public void getPermissionStatus(PluginCall call) {
        JSObject ret = buildStatusPayload();
        call.resolve(ret);
    }

    @PluginMethod
    public void requestPermission(PluginCall call) {
        Context context = getContext();
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) {
            boolean enabled = NotificationManagerCompat.from(context).areNotificationsEnabled();
            JSObject ret = buildStatusPayload();
            ret.put("granted", enabled);
            call.resolve(ret);
            return;
        }

        if (getPermissionState("notifications") == PermissionState.GRANTED) {
            JSObject ret = buildStatusPayload();
            ret.put("granted", true);
            call.resolve(ret);
            return;
        }

        requestPermissionForAlias("notifications", call, "notificationsPermsCallback");
    }

    @PermissionCallback
    private void notificationsPermsCallback(PluginCall call) {
        boolean granted = Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU
            ? NotificationManagerCompat.from(getContext()).areNotificationsEnabled()
            : ContextCompat.checkSelfPermission(
                getContext(),
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED;

        JSObject ret = buildStatusPayload();
        ret.put("granted", granted);
        call.resolve(ret);
    }

    @PluginMethod
    public void openNotificationSettings(PluginCall call) {
        try {
            Context context = getContext();
            Intent intent;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                intent = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS);
                intent.putExtra(Settings.EXTRA_APP_PACKAGE, context.getPackageName());
            } else {
                intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
                intent.setData(Uri.parse("package:" + context.getPackageName()));
            }
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            context.startActivity(intent);
            call.resolve();
        } catch (Exception e) {
            call.reject("Could not open Android notification settings.", e);
        }
    }

    @PluginMethod
    public void showLocalNotification(PluginCall call) {
        Context context = getContext();
        if (!SundayNotificationReceiver.hasPostNotificationPermission(context)) {
            JSObject ret = new JSObject();
            ret.put("shown", false);
            call.resolve(ret);
            return;
        }

        String title = call.getString("title", "LiftOff Academy");
        String body = call.getString("body", "");
        String channelId = call.getString("channelId", SundayNotificationReceiver.CHANNEL_GENERAL);
        int id = call.getInt("id", (int) (System.currentTimeMillis() & 0x7FFFFFFF));

        SundayNotificationReceiver.ensureNotificationChannels(context);

        Intent launchIntent = new Intent(context, MainActivity.class);
        launchIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int pendingFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            pendingFlags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent contentIntent = PendingIntent.getActivity(context, id, launchIntent, pendingFlags);

        String resolvedChannel = SundayNotificationReceiver.CHANNEL_GENERAL;
        if (SundayNotificationReceiver.CHANNEL_SUNDAY.equals(channelId)) {
            resolvedChannel = SundayNotificationReceiver.CHANNEL_SUNDAY;
        } else if (SundayNotificationReceiver.CHANNEL_ANNOUNCEMENTS.equals(channelId)) {
            resolvedChannel = SundayNotificationReceiver.CHANNEL_ANNOUNCEMENTS;
        }

        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, resolvedChannel)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setContentTitle(title != null ? title : "LiftOff Academy")
            .setContentText(body != null ? body : "")
            .setStyle(new NotificationCompat.BigTextStyle().bigText(body != null ? body : ""))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
            .setContentIntent(contentIntent);

        NotificationManagerCompat.from(context).notify(id, builder.build());

        JSObject ret = new JSObject();
        ret.put("shown", true);
        call.resolve(ret);
    }

    @PluginMethod
    public void syncSundayBibleReminder(PluginCall call) {
        boolean enabled = Boolean.TRUE.equals(call.getBoolean("enabled", false));
        Context context = getContext();
        SharedPreferences prefs = context.getSharedPreferences(
            SundayNotificationReceiver.PREFS_NAME,
            Context.MODE_PRIVATE
        );
        prefs.edit().putBoolean(SundayNotificationReceiver.KEY_SUNDAY_ENABLED, enabled).apply();

        if (enabled) {
            SundayNotificationReceiver.ensureNotificationChannels(context);
            SundayNotificationReceiver.scheduleNextSundayAlarm(context);
            SundayNotificationReceiver.scheduleBackgroundSyncJob(context);
        } else {
            SundayNotificationReceiver.cancelSundayAlarm(context);
            SundayNotificationReceiver.cancelBackgroundSyncJob(context);
        }

        JSObject ret = new JSObject();
        ret.put("enabled", enabled);
        call.resolve(ret);
    }

    @PluginMethod
    public void configureBackgroundSync(PluginCall call) {
        String baseUrl = call.getString("baseUrl", "");
        String token = call.getString("token", "");
        boolean enabled = Boolean.TRUE.equals(call.getBoolean("enabled", true));
        Context context = getContext();
        SharedPreferences prefs = context.getSharedPreferences(
            SundayNotificationReceiver.PREFS_NAME,
            Context.MODE_PRIVATE
        );
        prefs.edit()
            .putString(SundayNotificationReceiver.KEY_SYNC_BASE_URL, baseUrl != null ? baseUrl : "")
            .putString(SundayNotificationReceiver.KEY_SYNC_TOKEN, token != null ? token : "")
            .putBoolean(SundayNotificationReceiver.KEY_SUNDAY_ENABLED, enabled)
            .apply();

        if (enabled && baseUrl != null && !baseUrl.isEmpty() && token != null && !token.isEmpty()) {
            SundayNotificationReceiver.ensureNotificationChannels(context);
            SundayNotificationReceiver.scheduleBackgroundSyncJob(context);
        } else {
            SundayNotificationReceiver.cancelBackgroundSyncJob(context);
        }

        JSObject ret = new JSObject();
        ret.put("configured", enabled && token != null && !token.isEmpty());
        call.resolve(ret);
    }

    @PluginMethod
    public void clearBackgroundSync(PluginCall call) {
        Context context = getContext();
        SharedPreferences prefs = context.getSharedPreferences(
            SundayNotificationReceiver.PREFS_NAME,
            Context.MODE_PRIVATE
        );
        prefs.edit()
            .remove(SundayNotificationReceiver.KEY_SYNC_TOKEN)
            .apply();
        SundayNotificationReceiver.cancelBackgroundSyncJob(context);
        call.resolve();
    }

    private JSObject buildStatusPayload() {
        Context context = getContext();
        JSObject ret = new JSObject();
        ret.put("platform", "android");
        ret.put("sdkInt", Build.VERSION.SDK_INT);

        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) {
            boolean enabled = NotificationManagerCompat.from(context).areNotificationsEnabled();
            ret.put("status", enabled ? "granted" : "denied");
            return ret;
        }

        boolean granted = ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.POST_NOTIFICATIONS
        ) == PackageManager.PERMISSION_GRANTED;

        if (granted) {
            ret.put("status", "granted");
            return ret;
        }

        boolean rationale = getActivity() != null &&
            ActivityCompat.shouldShowRequestPermissionRationale(
                getActivity(),
                Manifest.permission.POST_NOTIFICATIONS
            );
        ret.put("status", rationale ? "prompt-with-rationale" : "prompt");
        return ret;
    }
}
