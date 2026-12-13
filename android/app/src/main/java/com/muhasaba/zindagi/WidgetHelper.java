package com.muhasaba.zindagi;

import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.widget.RemoteViews;
import org.json.JSONObject;

public class WidgetHelper {
    public static PendingIntent createSecuredActionIntent(Context ctx, int reqCode, String type, String param) {
        Intent i = new Intent(ctx, WidgetActionActivity.class);
        i.putExtra("action_type", type);
        i.putExtra("action_param", param);
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) flags |= PendingIntent.FLAG_IMMUTABLE;
        return PendingIntent.getActivity(ctx, reqCode, i, flags);
    }

    public static void bindCommonHeaderAndTimes(Context ctx, RemoteViews rv, JSONObject p, int baseReq) {
        String place = p.optString("place", "بنگلور");
        String hijri = p.optString("hijriDate", "");
        String greg = p.optString("gregDate", "");
        String nextUr = p.optString("nextUr", "مغرب");
        String nextTime = p.optString("nextTime", "06:05");
        String rem = p.optString("remainingText", "");

        rv.setTextViewText(R.id.w_place, place);
        rv.setTextViewText(R.id.w_dates, hijri + "  •  " + greg);
        rv.setTextViewText(R.id.w_next_banner, "اگلی نماز: " + nextUr + " (" + nextTime + ")  •  باقی: " + rem);

        JSONObject times = p.optJSONObject("times");
        if (times != null) {
            rv.setTextViewText(R.id.w_t_fajr, "فجر\n" + times.optString("fajr", "05:18"));
            rv.setTextViewText(R.id.w_t_sunrise, "طلوع\n" + times.optString("sunrise", "06:35"));
            rv.setTextViewText(R.id.w_t_dhuhr, "ظہر\n" + times.optString("dhuhr", "12:15"));
            rv.setTextViewText(R.id.w_t_asr, "عصر\n" + times.optString("asr", "04:10"));
            rv.setTextViewText(R.id.w_t_maghrib, "مغرب\n" + times.optString("maghrib", "06:05"));
            rv.setTextViewText(R.id.w_t_isha, "عشاء\n" + times.optString("isha", "07:25"));
        }

        rv.setOnClickPendingIntent(R.id.w_root, createSecuredActionIntent(ctx, baseReq + 1, "open_home", ""));
    }

    public static void bindPrayerActionChips(Context ctx, RemoteViews rv, JSONObject p, int baseReq) {
        JSONObject st = p.optJSONObject("prayerStatus");
        String[] keys = {"fajr", "dhuhr", "asr", "maghrib", "isha"};
        String[] names = {"فجر", "ظہر", "عصر", "مغرب", "عشاء"};
        int[] ids = {R.id.w_p_fajr, R.id.w_p_dhuhr, R.id.w_p_asr, R.id.w_p_maghrib, R.id.w_p_isha};

        for (int i = 0; i < keys.length; i++) {
            String val = st != null ? st.optString(keys[i], "") : "";
            String mark = "✎";
            if ("jamaat".equals(val) || "infiradi".equals(val) || "munfarid".equals(val)) mark = "✓";
            else if ("qaza".equals(val)) mark = "⚠";
            else if ("uzr".equals(val)) mark = "•";
            rv.setTextViewText(ids[i], names[i] + " " + mark);
            rv.setOnClickPendingIntent(ids[i], createSecuredActionIntent(ctx, baseReq + 10 + i, "prayer", keys[i]));
        }
    }
}
