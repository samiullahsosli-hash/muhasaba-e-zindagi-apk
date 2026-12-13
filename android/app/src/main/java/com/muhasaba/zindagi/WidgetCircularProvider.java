package com.muhasaba.zindagi;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.RectF;
import android.widget.RemoteViews;
import org.json.JSONObject;

public class WidgetCircularProvider extends AppWidgetProvider {
    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        JSONObject p = MuhasabaWidgetStore.loadPayload(context);
        boolean focusOn = MuhasabaWidgetStore.isFocusActive(context);
        Bitmap ringBmp = drawCircularRingBitmap(p);

        for (int appWidgetId : appWidgetIds) {
            RemoteViews rv = new RemoteViews(context.getPackageName(), R.layout.widget_muhasaba_circular);
            rv.setImageViewBitmap(R.id.w_ring_canvas, ringBmp);
            rv.setTextViewText(R.id.w_c_place, p.optString("place", "بنگلور"));
            rv.setTextViewText(R.id.w_c_hijri, p.optString("hijriDate", ""));
            rv.setTextViewText(R.id.w_c_greg, p.optString("gregDate", ""));
            rv.setTextViewText(R.id.w_c_next, p.optString("nextUr", "مغرب") + " " + p.optString("nextTime", "06:05") + " • " + p.optString("remainingText", ""));
            rv.setTextViewText(R.id.w_c_focus_btn, focusOn ? "🔒 فوکس فعال" : "🛡️ فوکس موڈ");
            rv.setOnClickPendingIntent(R.id.w_c_root, WidgetHelper.createSecuredActionIntent(context, 4000 + appWidgetId, "open_home", ""));
            rv.setOnClickPendingIntent(R.id.w_c_focus_btn, WidgetHelper.createSecuredActionIntent(context, 4500 + appWidgetId, "toggle_focus", ""));
            WidgetHelper.bindPrayerActionChips(context, rv, p, 4100 + appWidgetId);
            appWidgetManager.updateAppWidget(appWidgetId, rv);
        }
    }

    private Bitmap drawCircularRingBitmap(JSONObject p) {
        int size = 640;
        Bitmap bmp = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(bmp);
        float cx = size / 2f;
        float cy = size / 2f;

        Paint bgPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        bgPaint.setColor(Color.parseColor("#0B3B24"));
        c.drawCircle(cx, cy, size * 0.48f, bgPaint);

        // 6 Color-Coded Outer Prayer Segments (Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha)
        int[] segColors = {
            Color.parseColor("#3B82C4"), // Fajr
            Color.parseColor("#EAB308"), // Sunrise
            Color.parseColor("#D97706"), // Dhuhr
            Color.parseColor("#16A34A"), // Asr
            Color.parseColor("#DC2626"), // Maghrib
            Color.parseColor("#312E81")  // Isha
        };
        String[] segKeys = {"fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"};
        String nextKey = p.optString("nextKey", "maghrib");

        Paint segPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        segPaint.setStyle(Paint.Style.STROKE);
        segPaint.setStrokeWidth(42f);
        RectF outerOval = new RectF(34, 34, size - 34, size - 34);

        float startDeg = 180f;
        for (int i = 0; i < 6; i++) {
            segPaint.setColor(segColors[i]);
            segPaint.setAlpha(segKeys[i].equals(nextKey) ? 255 : 210);
            c.drawArc(outerOval, startDeg + i * 60f, 57.5f, false, segPaint);
        }

        // Gold outer & inner trim lines
        Paint goldPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        goldPaint.setStyle(Paint.Style.STROKE);
        goldPaint.setColor(Color.parseColor("#E6C97A"));
        goldPaint.setStrokeWidth(4f);
        c.drawCircle(cx, cy, (size / 2f) - 13f, goldPaint);
        c.drawCircle(cx, cy, (size / 2f) - 56f, goldPaint);

        // Inner Live Progress Arc for Current Prayer (جاری نماز کی پیش رفت کی پٹی)
        int pct = Math.max(2, Math.min(98, p.optInt("progressPct", 60)));
        Paint trackPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        trackPaint.setStyle(Paint.Style.STROKE);
        trackPaint.setStrokeWidth(11f);
        trackPaint.setColor(Color.parseColor("#1B5237"));
        RectF progOval = new RectF(70, 70, size - 70, size - 70);
        c.drawArc(progOval, 0, 360, false, trackPaint);

        Paint progPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        progPaint.setStyle(Paint.Style.STROKE);
        progPaint.setStrokeCap(Paint.Cap.ROUND);
        progPaint.setStrokeWidth(12f);
        progPaint.setColor(Color.parseColor("#F4D37A"));
        c.drawArc(progOval, -90f, (360f * pct) / 100f, false, progPaint);

        return bmp;
    }
}
