package com.muhasaba.zindagi;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import org.json.JSONArray;
import org.json.JSONObject;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.HashSet;
import java.util.Iterator;
import java.util.Locale;
import java.util.Set;

public class MuhasabaWidgetStore {
    public static final String PREFS = "muhasaba_phase2_native_prefs";
    public static final String KEY_JSON = "widget_payload_json";
    public static final String KEY_PENDING = "pending_launch_action";

    private static final String KEY_TB_DATE = "tasbeeh_widget_date";
    private static final String KEY_TB_KALIMA = "tasbeeh_widget_kalima";
    private static final String KEY_TB_DUROOD = "tasbeeh_widget_durood";
    private static final String KEY_TB_ISTIGHFAR = "tasbeeh_widget_istighfar";
    private static final String KEY_TB_ACTIVE = "tasbeeh_widget_active_key";
    private static final String KEY_TB_HISTORY = "tasbeeh_widget_history_json";

    public static String getTodayIsoDate() {
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
    }

    public static synchronized void ensureTasbeehDateFresh(Context ctx) {
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String today = getTodayIsoDate();
        String savedDate = sp.getString(KEY_TB_DATE, "");
        if (savedDate == null || savedDate.isEmpty()) {
            sp.edit().putString(KEY_TB_DATE, today).apply();
            return;
        }
        if (!today.equals(savedDate)) {
            int k = sp.getInt(KEY_TB_KALIMA, 0);
            int d = sp.getInt(KEY_TB_DUROOD, 0);
            int i = sp.getInt(KEY_TB_ISTIGHFAR, 0);
            if (k > 0 || d > 0 || i > 0) {
                try {
                    String histRaw = sp.getString(KEY_TB_HISTORY, "{}");
                    JSONObject hist = (histRaw != null && histRaw.length() > 1) ? new JSONObject(histRaw) : new JSONObject();
                    JSONObject rec = new JSONObject();
                    rec.put("kalima", k);
                    rec.put("durood", d);
                    rec.put("istighfar", i);
                    hist.put(savedDate, rec);
                    // Keep max 30 archived days
                    if (hist.length() > 30) {
                        Iterator<String> it = hist.keys();
                        if (it.hasNext()) hist.remove(it.next());
                    }
                    sp.edit().putString(KEY_TB_HISTORY, hist.toString()).apply();
                } catch (Exception ignored) {}
            }
            sp.edit()
              .putString(KEY_TB_DATE, today)
              .putInt(KEY_TB_KALIMA, 0)
              .putInt(KEY_TB_DUROOD, 0)
              .putInt(KEY_TB_ISTIGHFAR, 0)
              .putString(KEY_TB_ACTIVE, "")
              .apply();
        }
    }

    public static String getActiveTasbeehKey(Context ctx) {
        ensureTasbeehDateFresh(ctx);
        return ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(KEY_TB_ACTIVE, "");
    }

    public static void setActiveTasbeehKey(Context ctx, String key) {
        ensureTasbeehDateFresh(ctx);
        String clean = ("kalima".equals(key) || "durood".equals(key) || "istighfar".equals(key)) ? key : "";
        ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString(KEY_TB_ACTIVE, clean).apply();
        refreshTasbeehWidgetOnly(ctx);
    }

    public static int getTasbeehCount(Context ctx, String key) {
        ensureTasbeehDateFresh(ctx);
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        if ("kalima".equals(key)) return sp.getInt(KEY_TB_KALIMA, 0);
        if ("durood".equals(key)) return sp.getInt(KEY_TB_DUROOD, 0);
        if ("istighfar".equals(key)) return sp.getInt(KEY_TB_ISTIGHFAR, 0);
        return 0;
    }

    public static void adjustTasbeehCount(Context ctx, String key, int delta) {
        ensureTasbeehDateFresh(ctx);
        String prefKey = prefKeyForTasbeeh(key);
        if (prefKey == null) return;
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        int cur = sp.getInt(prefKey, 0);
        int next = Math.max(0, cur + delta);
        sp.edit().putInt(prefKey, next).apply();
        refreshTasbeehWidgetOnly(ctx);
    }

    public static void resetTasbeehCount(Context ctx, String key) {
        ensureTasbeehDateFresh(ctx);
        String prefKey = prefKeyForTasbeeh(key);
        if (prefKey == null) return;
        ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putInt(prefKey, 0).apply();
        refreshTasbeehWidgetOnly(ctx);
    }

    public static void syncTasbeehFromWeb(Context ctx, int kalima, int durood, int istighfar) {
        ensureTasbeehDateFresh(ctx);
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        sp.edit()
          .putInt(KEY_TB_KALIMA, Math.max(0, kalima))
          .putInt(KEY_TB_DUROOD, Math.max(0, durood))
          .putInt(KEY_TB_ISTIGHFAR, Math.max(0, istighfar))
          .apply();
        refreshTasbeehWidgetOnly(ctx);
    }

    public static String getTasbeehSyncJson(Context ctx) {
        ensureTasbeehDateFresh(ctx);
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        JSONObject root = new JSONObject();
        try {
            root.put("todayDate", sp.getString(KEY_TB_DATE, getTodayIsoDate()));
            JSONObject td = new JSONObject();
            td.put("kalima", sp.getInt(KEY_TB_KALIMA, 0));
            td.put("durood", sp.getInt(KEY_TB_DUROOD, 0));
            td.put("istighfar", sp.getInt(KEY_TB_ISTIGHFAR, 0));
            root.put("today", td);
            String histRaw = sp.getString(KEY_TB_HISTORY, "{}");
            root.put("history", (histRaw != null && histRaw.length() > 1) ? new JSONObject(histRaw) : new JSONObject());
        } catch (Exception ignored) {}
        return root.toString();
    }

    private static String prefKeyForTasbeeh(String key) {
        if ("kalima".equals(key)) return KEY_TB_KALIMA;
        if ("durood".equals(key)) return KEY_TB_DUROOD;
        if ("istighfar".equals(key)) return KEY_TB_ISTIGHFAR;
        return null;
    }

    public static void savePayload(Context ctx, String json) {
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        sp.edit().putString(KEY_JSON, json).apply();
        refreshAllWidgets(ctx);
        syncFocusMonitorService(ctx);
    }

    public static JSONObject loadPayload(Context ctx) {
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String raw = sp.getString(KEY_JSON, "");
        try {
            if (raw != null && raw.length() > 2) return new JSONObject(raw);
        } catch (Exception ignored) {}
        JSONObject def = new JSONObject();
        try {
            def.put("title", "محاسبۂ زندگی");
            def.put("place", "بنگلور");
            def.put("hijriDate", "۱۸ جمادی الثانی ۱۴۴۸ ھ");
            def.put("gregDate", "13 December 2026 (اتوار)");
            def.put("nextUr", "مغرب");
            def.put("nextTime", "06:05");
            def.put("remainingText", "۲۳ منٹ");
            def.put("currentKey", "asr");
            def.put("nextKey", "maghrib");
            def.put("progressPct", 65);
            def.put("doneCount", 0);
            def.put("paras", 0);
            def.put("tasbeehTotal", 0);
            def.put("focusEnabled", false);
            JSONObject times = new JSONObject();
            times.put("fajr", "05:18");
            times.put("sunrise", "06:35");
            times.put("dhuhr", "12:15");
            times.put("asr", "04:10");
            times.put("maghrib", "06:05");
            times.put("isha", "07:25");
            def.put("times", times);
            def.put("prayerStatus", new JSONObject());
            def.put("scheduledWindows", new JSONArray());
        } catch (Exception ignored) {}
        return def;
    }

    public static boolean isManualFocusActive(Context ctx) {
        JSONObject p = loadPayload(ctx);
        boolean on = p.optBoolean("focusEnabled", false);
        long endsAt = p.optLong("focusEndsAt", 0L);
        if (on && endsAt > 0 && System.currentTimeMillis() > endsAt) return false;
        return on;
    }

    public static boolean hasAnyScheduledWindows(Context ctx) {
        JSONObject p = loadPayload(ctx);
        JSONArray arr = p.optJSONArray("scheduledWindows");
        return arr != null && arr.length() > 0;
    }

    public static boolean isFocusActiveNow(Context ctx) {
        return !getActiveBlockedPackagesNow(ctx).isEmpty();
    }

    public static String getActiveFocusReason(Context ctx) {
        if (isManualFocusActive(ctx)) return "فوکس موڈ فعال ہے";
        JSONObject p = loadPayload(ctx);
        JSONArray wins = p.optJSONArray("scheduledWindows");
        if (wins != null) {
            int nowMin = getCurrentMinutes();
            for (int i = 0; i < wins.length(); i++) {
                JSONObject w = wins.optJSONObject(i);
                if (w != null && isMinInWindow(nowMin, w.optInt("startMin", -1), w.optInt("endMin", -1))) {
                    return w.optString("label", "نماز / فوکس کا وقت");
                }
            }
        }
        return "فوکس موڈ";
    }

    public static Set<String> getActiveBlockedPackagesNow(Context ctx) {
        Set<String> set = new HashSet<>();
        JSONObject p = loadPayload(ctx);

        if (isManualFocusActive(ctx)) {
            JSONArray arr = p.optJSONArray("blockedPackages");
            if (arr != null) {
                for (int i = 0; i < arr.length(); i++) {
                    String pkg = arr.optString(i, "");
                    if (!pkg.isEmpty()) set.add(pkg);
                }
            }
        }

        JSONArray wins = p.optJSONArray("scheduledWindows");
        if (wins != null && wins.length() > 0) {
            int nowMin = getCurrentMinutes();
            for (int i = 0; i < wins.length(); i++) {
                JSONObject w = wins.optJSONObject(i);
                if (w == null) continue;
                int sM = w.optInt("startMin", -1);
                int eM = w.optInt("endMin", -1);
                if (isMinInWindow(nowMin, sM, eM)) {
                    JSONArray pkgs = w.optJSONArray("packages");
                    if (pkgs != null) {
                        for (int j = 0; j < pkgs.length(); j++) {
                            String pkg = pkgs.optString(j, "");
                            if (!pkg.isEmpty()) set.add(pkg);
                        }
                    }
                }
            }
        }
        return set;
    }

    private static int getCurrentMinutes() {
        Calendar cal = Calendar.getInstance();
        return cal.get(Calendar.HOUR_OF_DAY) * 60 + cal.get(Calendar.MINUTE);
    }

    private static boolean isMinInWindow(int nowMin, int startMin, int endMin) {
        if (startMin < 0 || endMin < 0) return false;
        if (startMin <= endMin) return nowMin >= startMin && nowMin < endMin;
        return nowMin >= startMin || nowMin < endMin;
    }

    public static void syncFocusMonitorService(Context ctx) {
        try {
            boolean needService = isManualFocusActive(ctx) || hasAnyScheduledWindows(ctx);
            Intent svc = new Intent(ctx, FocusMonitorService.class);
            if (needService && FocusMonitorService.hasUsageStatsPermission(ctx)) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    ctx.startForegroundService(svc);
                } else {
                    ctx.startService(svc);
                }
            } else {
                ctx.stopService(svc);
            }
        } catch (Exception ignored) {}
    }

    public static void setPendingAction(Context ctx, String type, String param) {
        try {
            JSONObject obj = new JSONObject();
            obj.put("type", type);
            obj.put("param", param == null ? "" : param);
            ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
               .edit().putString(KEY_PENDING, obj.toString()).apply();
        } catch (Exception ignored) {}
    }

    public static String consumePendingAction(Context ctx) {
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String val = sp.getString(KEY_PENDING, "");
        if (val != null && !val.isEmpty()) {
            sp.edit().remove(KEY_PENDING).apply();
            return val;
        }
        return "";
    }

    public static void refreshTasbeehWidgetOnly(Context ctx) {
        try {
            AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
            int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, WidgetTasbeehProvider.class));
            if (ids != null && ids.length > 0) {
                WidgetTasbeehProvider.updateAllInstances(ctx, mgr, ids);
            }
        } catch (Exception ignored) {}
    }

    public static void refreshAllWidgets(Context ctx) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
        Class<?>[] providers = new Class<?>[] {
            WidgetCompactProvider.class,
            WidgetMediumProvider.class,
            WidgetFullProvider.class,
            WidgetCircularProvider.class,
            WidgetTasbeehProvider.class
        };
        for (Class<?> cls : providers) {
            try {
                int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, cls));
                if (ids != null && ids.length > 0) {
                    Intent upd = new Intent(ctx, cls);
                    upd.setAction(AppWidgetManager.ACTION_APPWIDGET_UPDATE);
                    upd.putExtra(AppWidgetManager.EXTRA_APPWIDGET_IDS, ids);
                    ctx.sendBroadcast(upd);
                }
            } catch (Exception ignored) {}
        }
    }
}
