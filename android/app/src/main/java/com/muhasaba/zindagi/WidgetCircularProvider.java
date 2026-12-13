package com.muhasaba.zindagi;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RadialGradient;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;
import android.widget.RemoteViews;
import org.json.JSONObject;

public class WidgetCircularProvider extends AppWidgetProvider {
    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        JSONObject p = MuhasabaWidgetStore.loadPayload(context);
        boolean focusOn = MuhasabaWidgetStore.isFocusActiveNow(context);
        Bitmap ringBmp = drawCircularRingBitmap(context, p);
        Bitmap titleBmp = WidgetHelper.renderUrduTitleBitmap(context, "محاسبۂ زندگی", 52f, Color.parseColor("#F5DF96"));

        String place = p.optString("place", "بنگلور");
        String hijri = p.optString("hijriDate", "");
        String greg = p.optString("gregDate", "");
        String nextUr = p.optString("nextUr", "فجر");
        String nextTime = p.optString("nextTime", "05:16");
        String rem = p.optString("remainingText", "");

        for (int appWidgetId : appWidgetIds) {
            RemoteViews rv = new RemoteViews(context.getPackageName(), R.layout.widget_muhasaba_circular);
            rv.setImageViewBitmap(R.id.w_ring_canvas, ringBmp);
            rv.setImageViewBitmap(R.id.w_c_title_img, titleBmp);
            rv.setTextViewText(R.id.w_c_place_hijri, place + " • " + hijri);
            rv.setTextViewText(R.id.w_c_greg, greg);
            rv.setTextViewText(R.id.w_c_next, "اگلی نماز: " + nextUr + " " + nextTime + " • " + rem);
            rv.setTextViewText(R.id.w_c_focus_btn, focusOn ? "🔒 فوکس فعال" : "🛡️ فوکس موڈ");
            rv.setOnClickPendingIntent(R.id.w_c_root, WidgetHelper.createSecuredActionIntent(context, 4000 + appWidgetId, "open_home", ""));
            rv.setOnClickPendingIntent(R.id.w_c_focus_btn, WidgetHelper.createSecuredActionIntent(context, 4500 + appWidgetId, "toggle_focus", ""));
            WidgetHelper.bindPrayerActionChips(context, rv, p, 4100 + appWidgetId);
            appWidgetManager.updateAppWidget(appWidgetId, rv);
        }
    }

    private Bitmap drawCircularRingBitmap(Context ctx, JSONObject p) {
        int size = 960;
        Bitmap bmp = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(bmp);
        float cx = size / 2f;
        float cy = size / 2f;

        // 1. Rich emerald radial center fill
        Paint bgPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        bgPaint.setShader(new RadialGradient(
            cx, cy, size * 0.42f,
            Color.parseColor("#115434"),
            Color.parseColor("#082E1B"),
            Shader.TileMode.CLAMP
        ));
        c.drawCircle(cx, cy, size * 0.415f, bgPaint);

        // 2. Harmonious 6-Segment Color-Coded Outer Ring (Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha)
        // Layout matches approved mockup clockwise starting from top-right (270 deg):
        // [0] Fajr (270..330), [1] Sunrise (330..30), [2] Dhuhr (30..90),
        // [3] Asr (90..150), [4] Maghrib (150..210), [5] Isha (210..270)
        int[] segColors = {
            Color.parseColor("#2378B5"), // Fajr: Calm Cerulean Blue
            Color.parseColor("#DDA62B"), // Sunrise: Warm Saffron Gold
            Color.parseColor("#CC7420"), // Dhuhr: Rich Amber
            Color.parseColor("#3B9A4A"), // Asr: Balanced Emerald
            Color.parseColor("#B83834"), // Maghrib: Warm Muted Crimson
            Color.parseColor("#30357E")  // Isha: Deep Twilight Indigo
        };
        String[] segKeys = {"fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"};
        String[] segNames = {"فجر", "طلوع", "ظہر", "عصر", "مغرب", "عشاء"};
        String[] defTimes = {"05:16", "06:32", "12:14", "04:18", "05:55", "07:11"};
        JSONObject times = p.optJSONObject("times");
        String nextKey = p.optString("nextKey", "fajr");

        float ringStroke = 82f;
        float outerPad = 56f;
        RectF outerOval = new RectF(outerPad, outerPad, size - outerPad, size - outerPad);

        Paint segPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        segPaint.setStyle(Paint.Style.STROKE);
        segPaint.setStrokeWidth(ringStroke);

        Paint divPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        divPaint.setColor(Color.parseColor("#E6CB7C"));
        divPaint.setStrokeWidth(4.5f);

        Paint labelPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        labelPaint.setTypeface(Typeface.create(Typeface.SANS_SERIF, Typeface.BOLD));
        labelPaint.setTextSize(34f);
        labelPaint.setColor(Color.WHITE);
        labelPaint.setTextAlign(Paint.Align.CENTER);
        labelPaint.setShadowLayer(3f, 0f, 1.5f, Color.parseColor("#99000000"));

        float rOuterEdge = (size / 2f) - outerPad + (ringStroke / 2f);
        float rInnerEdge = (size / 2f) - outerPad - (ringStroke / 2f);
        float rText = (size / 2f) - outerPad;

        for (int i = 0; i < 6; i++) {
            float startDeg = (270f + i * 60f) % 360f;
            segPaint.setColor(segColors[i]);
            segPaint.setAlpha(segKeys[i].equals(nextKey) ? 255 : 235);
            c.drawArc(outerOval, startDeg, 59.0f, false, segPaint);

            // Delicate gold radial divider
            double rad = Math.toRadians(startDeg);
            c.drawLine(
                (float) (cx + rInnerEdge * Math.cos(rad)),
                (float) (cy + rInnerEdge * Math.sin(rad)),
                (float) (cx + rOuterEdge * Math.cos(rad)),
                (float) (cy + rOuterEdge * Math.sin(rad)),
                divPaint
            );

            // Curved Urdu Prayer Name + Time on each colored segment (always upright!)
            String tStr = times != null ? times.optString(segKeys[i], defTimes[i]) : defTimes[i];
            String label = segNames[i] + " " + tStr;

            boolean isBottomHalf = (i == 2 || i == 3); // Dhuhr (30..90) and Asr (90..150)
            float textRadius = isBottomHalf ? (rText + 11f) : (rText - 11f);
            RectF textOval = new RectF(cx - textRadius, cy - textRadius, cx + textRadius, cy + textRadius);
            Path textPath = new Path();
            if (isBottomHalf) {
                // Reverse arc so bottom text reads left-to-right upright
                textPath.addArc(textOval, startDeg + 57f, -54f);
            } else {
                textPath.addArc(textOval, startDeg + 3f, 54f);
            }
            c.drawTextOnPath(label, textPath, 0f, 0f, labelPaint);
        }

        // 3. Crisp Antique Gold Outer & Inner Borders
        Paint goldBorder = new Paint(Paint.ANTI_ALIAS_FLAG);
        goldBorder.setStyle(Paint.Style.STROKE);
        goldBorder.setColor(Color.parseColor("#E6CB7C"));
        goldBorder.setStrokeWidth(5f);
        c.drawCircle(cx, cy, rOuterEdge, goldBorder);
        c.drawCircle(cx, cy, rInnerEdge, goldBorder);

        // 4. Inner Glowing Progress Arc for Current Prayer (جاری نماز کی پیش رفت کی چمکتی پٹی)
        int pct = Math.max(3, Math.min(98, p.optInt("progressPct", 62)));
        float progRadius = rInnerEdge - 22f;
        RectF progOval = new RectF(cx - progRadius, cy - progRadius, cx + progRadius, cy + progRadius);

        Paint trackPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        trackPaint.setStyle(Paint.Style.STROKE);
        trackPaint.setStrokeWidth(14f);
        trackPaint.setColor(Color.parseColor("#185337"));
        c.drawArc(progOval, 0f, 360f, false, trackPaint);

        Paint glowPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        glowPaint.setStyle(Paint.Style.STROKE);
        glowPaint.setStrokeCap(Paint.Cap.ROUND);
        glowPaint.setStrokeWidth(22f);
        glowPaint.setColor(Color.parseColor("#5546E5A6"));
        c.drawArc(progOval, -90f, (360f * pct) / 100f, false, glowPaint);

        Paint progPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        progPaint.setStyle(Paint.Style.STROKE);
        progPaint.setStrokeCap(Paint.Cap.ROUND);
        progPaint.setStrokeWidth(14f);
        progPaint.setShader(new LinearGradient(
            cx, cy - progRadius, cx, cy + progRadius,
            Color.parseColor("#42E2A3"),
            Color.parseColor("#F5DF96"),
            Shader.TileMode.CLAMP
        ));
        c.drawArc(progOval, -90f, (360f * pct) / 100f, false, progPaint);

        return bmp;
    }
}
