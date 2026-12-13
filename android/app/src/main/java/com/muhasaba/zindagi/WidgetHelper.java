package com.muhasaba.zindagi;

import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Typeface;
import android.os.Build;
import android.widget.RemoteViews;
import org.json.JSONObject;

public class WidgetHelper {
    private static Typeface cachedUrduTypeface = null;
    private static boolean typefaceChecked = false;

    public static Typeface getUrduTypeface(Context ctx) {
        if (!typefaceChecked) {
            typefaceChecked = true;
            try {
                cachedUrduTypeface = Typeface.createFromAsset(ctx.getAssets(), "fonts/urdu_nastaliq.ttf");
            } catch (Exception ignored) {
                cachedUrduTypeface = null;
            }
        }
        return cachedUrduTypeface != null ? cachedUrduTypeface : Typeface.create(Typeface.SERIF, Typeface.BOLD);
    }

    public static Bitmap renderUrduTitleBitmap(Context ctx, String text, float textSizePx, int color) {
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setTypeface(getUrduTypeface(ctx));
        p.setTextSize(textSizePx);
        p.setColor(color);
        p.setTextAlign(Paint.Align.CENTER);
        p.setShadowLayer(4f, 0f, 2f, Color.parseColor("#88041A0F"));

        Paint.FontMetrics fm = p.getFontMetrics();
        int width = Math.max(120, (int) Math.ceil(p.measureText(text) + 32f));
        int height = Math.max(48, (int) Math.ceil((fm.bottom - fm.top) + 18f));
        Bitmap bmp = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888);
        Canvas canvas = new Canvas(bmp);
        float baseline = (height / 2f) - ((fm.ascent + fm.descent) / 2f);
        canvas.drawText(text, width / 2f, baseline, p);
        return bmp;
    }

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
        String nextUr = p.optString("nextUr", "فجر");
        String nextTime = p.optString("nextTime", "05:16");
        String rem = p.optString("remainingText", "");
        String currentKey = p.optString("currentKey", "isha");
        String nextKey = p.optString("nextKey", "fajr");

        // Crisp Urdu Nastaliq calligraphy title
        Bitmap titleBmp = renderUrduTitleBitmap(ctx, "محاسبۂ زندگی", 54f, Color.parseColor("#F5DF96"));
        rv.setImageViewBitmap(R.id.w_title_img, titleBmp);

        rv.setTextViewText(R.id.w_dates, hijri + "  •  " + greg + "  •  " + place);
        rv.setTextViewText(R.id.w_next_banner, "اگلی نماز: " + nextUr + " (" + nextTime + ")  •  باقی: " + rem);

        JSONObject times = p.optJSONObject("times");
        String[] keys = {"fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"};
        String[] labels = {"فجر", "طلوع", "ظہر", "عصر", "مغرب", "عشاء"};
        String[] defTimes = {"05:16", "06:32", "12:14", "04:18", "05:55", "07:11"};
        int[] boxIds = {
            R.id.w_box_fajr, R.id.w_box_sunrise, R.id.w_box_dhuhr,
            R.id.w_box_asr, R.id.w_box_maghrib, R.id.w_box_isha
        };
        int[] nameIds = {
            R.id.w_n_fajr, R.id.w_n_sunrise, R.id.w_n_dhuhr,
            R.id.w_n_asr, R.id.w_n_maghrib, R.id.w_n_isha
        };
        int[] timeIds = {
            R.id.w_t_fajr, R.id.w_t_sunrise, R.id.w_t_dhuhr,
            R.id.w_t_asr, R.id.w_t_maghrib, R.id.w_t_isha
        };

        int darkText = Color.parseColor("#062113");
        int whiteText = Color.parseColor("#FFFFFF");

        for (int i = 0; i < keys.length; i++) {
            String k = keys[i];
            String tVal = times != null ? times.optString(k, defTimes[i]) : defTimes[i];
            rv.setTextViewText(nameIds[i], labels[i]);
            rv.setTextViewText(timeIds[i], tVal);

            if (k.equals(nextKey)) {
                rv.setInt(boxIds[i], "setBackgroundResource", R.drawable.bg_muhasaba_slot_next);
                rv.setTextColor(nameIds[i], darkText);
                rv.setTextColor(timeIds[i], darkText);
            } else if (k.equals(currentKey)) {
                rv.setInt(boxIds[i], "setBackgroundResource", R.drawable.bg_muhasaba_slot_current);
                rv.setTextColor(nameIds[i], whiteText);
                rv.setTextColor(timeIds[i], whiteText);
            } else if ("sunrise".equals(k)) {
                rv.setInt(boxIds[i], "setBackgroundResource", R.drawable.bg_muhasaba_slot_sunrise);
                rv.setTextColor(nameIds[i], darkText);
                rv.setTextColor(timeIds[i], darkText);
            } else {
                rv.setInt(boxIds[i], "setBackgroundResource", R.drawable.bg_muhasaba_slot_normal);
                rv.setTextColor(nameIds[i], darkText);
                rv.setTextColor(timeIds[i], darkText);
            }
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
