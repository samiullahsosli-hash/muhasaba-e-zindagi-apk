package com.muhasaba.zindagi;

import android.app.AppOpsManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.Service;
import android.app.usage.UsageEvents;
import android.app.usage.UsageStatsManager;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.Process;
import java.util.Set;

public class FocusMonitorService extends Service {
    private static final String CH_ID = "muhasaba_focus_channel";
    private final Handler handler = new Handler(Looper.getMainLooper());
    private String lastForegroundPkg = "";
    private long lastBlockTime = 0L;

    public static boolean hasUsageStatsPermission(Context ctx) {
        try {
            AppOpsManager appOps = (AppOpsManager) ctx.getSystemService(Context.APP_OPS_SERVICE);
            if (appOps == null) return false;
            int mode = (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q)
                ? appOps.unsafeCheckOpNoThrow(AppOpsManager.OPSTR_GET_USAGE_STATS, Process.myUid(), ctx.getPackageName())
                : appOps.checkOpNoThrow(AppOpsManager.OPSTR_GET_USAGE_STATS, Process.myUid(), ctx.getPackageName());
            return mode == AppOpsManager.MODE_ALLOWED;
        } catch (Exception e) {
            return false;
        }
    }

    private final Runnable pollTask = new Runnable() {
        @Override
        public void run() {
            checkForegroundApp();
            handler.postDelayed(this, 1300L);
        }
    };

    @Override
    public void onCreate() {
        super.onCreate();
        startAsForeground();
        handler.post(pollTask);
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        startAsForeground();
        return START_STICKY;
    }

    @Override
    public void onDestroy() {
        handler.removeCallbacks(pollTask);
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    private void startAsForeground() {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                NotificationChannel ch = new NotificationChannel(CH_ID, "فوکس موڈ نگرانی", NotificationManager.IMPORTANCE_LOW);
                NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                if (nm != null) nm.createNotificationChannel(ch);
            }
            Notification.Builder b = (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O)
                ? new Notification.Builder(this, CH_ID)
                : new Notification.Builder(this);
            b.setContentTitle("محاسبۂ زندگی • فوکس موڈ")
             .setContentText("حفاظتِ اوقات فعال ہے")
             .setSmallIcon(R.mipmap.ic_launcher)
             .setOngoing(true);
            startForeground(7021, b.build());
        } catch (Exception ignored) {}
    }

    private void checkForegroundApp() {
        if (!hasUsageStatsPermission(this)) return;
        Set<String> blocked = MuhasabaWidgetStore.getActiveBlockedPackagesNow(this);
        if (blocked.isEmpty()) return;

        String fg = detectForegroundPackage();
        if (fg == null || fg.isEmpty() || fg.equals(getPackageName())) return;

        if (blocked.contains(fg)) {
            long now = System.currentTimeMillis();
            if (now - lastBlockTime > 1500L) {
                lastBlockTime = now;
                Intent shield = new Intent(this, FocusShieldActivity.class);
                shield.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
                shield.putExtra("reason", MuhasabaWidgetStore.getActiveFocusReason(this));
                startActivity(shield);
            }
        }
    }

    private String detectForegroundPackage() {
        try {
            UsageStatsManager usm = (UsageStatsManager) getSystemService(Context.USAGE_STATS_SERVICE);
            if (usm == null) return lastForegroundPkg;
            long end = System.currentTimeMillis();
            long begin = end - 10000L;
            UsageEvents events = usm.queryEvents(begin, end);
            UsageEvents.Event ev = new UsageEvents.Event();
            while (events.hasNextEvent()) {
                events.getNextEvent(ev);
                if (ev.getEventType() == UsageEvents.Event.MOVE_TO_FOREGROUND
                    || (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && ev.getEventType() == UsageEvents.Event.ACTIVITY_RESUMED)) {
                    if (ev.getPackageName() != null) lastForegroundPkg = ev.getPackageName();
                }
            }
        } catch (Exception ignored) {}
        return lastForegroundPkg;
    }
}
