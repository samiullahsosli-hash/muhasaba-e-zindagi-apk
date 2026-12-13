package com.muhasaba.zindagi;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.HashSet;
import java.util.Set;

public class MuhasabaWidgetStore {
    public static final String PREFS = "muhasaba_phase2_native_prefs";
    public static final String KEY_JSON = "widget_payload_json";
    public static final String KEY_PENDING = "pending_launch_action";

    public static void savePayload(Context ctx, String json) {
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        sp.edit().putString(KEY_JSON, json).apply();
        refreshAllWidgets(ctx);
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
        } catch (Exception ignored) {}
        return def;
    }

    public static boolean isFocusActive(Context ctx) {
        JSONObject p = loadPayload(ctx);
        boolean on = p.optBoolean("focusEnabled", false);
        long endsAt = p.optLong("focusEndsAt", 0L);
        if (on && endsAt > 0 && System.currentTimeMillis() > endsAt) {
            return false;
        }
        return on;
    }

    public static Set<String> getBlockedPackages(Context ctx) {
        Set<String> set = new HashSet<>();
        JSONObject p = loadPayload(ctx);
        JSONArray arr = p.optJSONArray("blockedPackages");
        if (arr != null) {
            for (int i = 0; i < arr.length(); i++) {
                String pkg = arr.optString(i, "");
                if (!pkg.isEmpty()) set.add(pkg);
            }
        }
        return set;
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

    public static void refreshAllWidgets(Context ctx) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
        Class<?>[] providers = new Class<?>[] {
            WidgetCompactProvider.class,
            WidgetMediumProvider.class,
            WidgetFullProvider.class,
            WidgetCircularProvider.class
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
