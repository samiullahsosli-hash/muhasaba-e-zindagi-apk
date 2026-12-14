package com.muhasaba.zindagi;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.os.Build;
import android.view.View;
import android.widget.RemoteViews;
import org.json.JSONObject;

public class WidgetTasbeehProvider extends AppWidgetProvider {
    public static final String ACTION_OPEN = "com.muhasaba.zindagi.TASBEEH_OPEN";
    public static final String ACTION_CLOSE = "com.muhasaba.zindagi.TASBEEH_CLOSE";
    public static final String ACTION_INC = "com.muhasaba.zindagi.TASBEEH_INC";
    public static final String ACTION_DEC = "com.muhasaba.zindagi.TASBEEH_DEC";
    public static final String ACTION_RESET = "com.muhasaba.zindagi.TASBEEH_RESET";
    public static final String EXTRA_KEY = "tasbeeh_key";

    @Override
    public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);
        if (intent == null || intent.getAction() == null) return;
        String act = intent.getAction();
        String key = intent.getStringExtra(EXTRA_KEY);

        if (ACTION_OPEN.equals(act)) {
            MuhasabaWidgetStore.setActiveTasbeehKey(context, key);
        } else if (ACTION_CLOSE.equals(act)) {
            MuhasabaWidgetStore.setActiveTasbeehKey(context, "");
        } else if (ACTION_INC.equals(act)) {
            String target = (key != null && !key.isEmpty()) ? key : MuhasabaWidgetStore.getActiveTasbeehKey(context);
            MuhasabaWidgetStore.adjustTasbeehCount(context, target, 1);
        } else if (ACTION_DEC.equals(act)) {
            String target = (key != null && !key.isEmpty()) ? key : MuhasabaWidgetStore.getActiveTasbeehKey(context);
            MuhasabaWidgetStore.adjustTasbeehCount(context, target, -1);
        } else if (ACTION_RESET.equals(act)) {
            String target = (key != null && !key.isEmpty()) ? key : MuhasabaWidgetStore.getActiveTasbeehKey(context);
            MuhasabaWidgetStore.resetTasbeehCount(context, target);
        }
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        updateAllInstances(context, appWidgetManager, appWidgetIds);
    }

    private static PendingIntent createBroadcastIntent(Context ctx, int reqCode, String action, String key) {
        Intent i = new Intent(ctx, WidgetTasbeehProvider.class);
        i.setAction(action);
        if (key != null) i.putExtra(EXTRA_KEY, key);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) flags |= PendingIntent.FLAG_IMMUTABLE;
        return PendingIntent.getBroadcast(ctx, reqCode, i, flags);
    }

    public static void updateAllInstances(Context context, AppWidgetManager mgr, int[] appWidgetIds) {
        MuhasabaWidgetStore.ensureTasbeehDateFresh(context);
        JSONObject p = MuhasabaWidgetStore.loadPayload(context);

        String place = p.optString("place", "بنگلور");
        String hijri = p.optString("hijriDate", "");
        String greg = p.optString("gregDate", "");
        String nextUr = p.optString("nextUr", "ظہر");
        String nextKey = p.optString("nextKey", "dhuhr");
        String currentKey = p.optString("currentKey", "");

        String dateLine = !hijri.isEmpty() ? (hijri + (greg.isEmpty() ? "" : (" • " + greg))) : "محاسبۂ زندگی";

        JSONObject times = p.optJSONObject("times");
        String[] keys = {"fajr", "dhuhr", "asr", "maghrib", "isha"};
        String[] labels = {"فجر", "ظہر", "عصر", "مغرب", "عشاء"};
        String[] defTimes = {"05:17", "12:14", "04:19", "05:55", "07:11"};
        int[] boxIds = {R.id.wt_box_fajr, R.id.wt_box_dhuhr, R.id.wt_box_asr, R.id.wt_box_maghrib, R.id.wt_box_isha};
        int[] nameIds = {R.id.wt_n_fajr, R.id.wt_n_dhuhr, R.id.wt_n_asr, R.id.wt_n_maghrib, R.id.wt_n_isha};
        int[] timeIds = {R.id.wt_t_fajr, R.id.wt_t_dhuhr, R.id.wt_t_asr, R.id.wt_t_maghrib, R.id.wt_t_isha};

        int kCount = MuhasabaWidgetStore.getTasbeehCount(context, "kalima");
        int dCount = MuhasabaWidgetStore.getTasbeehCount(context, "durood");
        int iCount = MuhasabaWidgetStore.getTasbeehCount(context, "istighfar");
        String activeKey = MuhasabaWidgetStore.getActiveTasbeehKey(context);

        int darkGreen = Color.parseColor("#08321E");
        int lightName = Color.parseColor("#E8F3EC");
        int white = Color.parseColor("#FFFFFF");
        int pillOnText = Color.parseColor("#F6E2A6");
        int pillOffText = Color.parseColor("#3F5549");

        for (int appWidgetId : appWidgetIds) {
            RemoteViews rv = new RemoteViews(context.getPackageName(), R.layout.widget_muhasaba_tasbeeh);

            rv.setTextViewText(R.id.wt_city, place);
            rv.setTextViewText(R.id.wt_date, dateLine);
            rv.setTextViewText(R.id.wt_next, "اگلی: " + nextUr);

            // Top bar opens app
            rv.setOnClickPendingIntent(R.id.wt_top_bar, WidgetHelper.createSecuredActionIntent(context, 5000 + appWidgetId, "open_home", ""));

            // Horizontal 5 prayer times
            for (int idx = 0; idx < keys.length; idx++) {
                String k = keys[idx];
                String tVal = times != null ? times.optString(k, defTimes[idx]) : defTimes[idx];
                rv.setTextViewText(nameIds[idx], labels[idx]);
                rv.setTextViewText(timeIds[idx], tVal);
                boolean isHighlight = k.equals(nextKey) || (nextKey.isEmpty() && k.equals(currentKey));
                if (isHighlight) {
                    rv.setInt(boxIds[idx], "setBackgroundResource", R.drawable.bg_tasbeeh_slot_active);
                    rv.setTextColor(nameIds[idx], darkGreen);
                    rv.setTextColor(timeIds[idx], darkGreen);
                } else {
                    rv.setInt(boxIds[idx], "setBackgroundResource", R.drawable.bg_tasbeeh_slot_dim);
                    rv.setTextColor(nameIds[idx], lightName);
                    rv.setTextColor(timeIds[idx], white);
                }
            }

            // State 1 counts & buttons
            rv.setTextViewText(R.id.wt_cnt_kalima, String.valueOf(kCount));
            rv.setTextViewText(R.id.wt_cnt_durood, String.valueOf(dCount));
            rv.setTextViewText(R.id.wt_cnt_istighfar, String.valueOf(iCount));

            rv.setOnClickPendingIntent(R.id.wt_btn_kalima, createBroadcastIntent(context, 5101, ACTION_OPEN, "kalima"));
            rv.setOnClickPendingIntent(R.id.wt_btn_durood, createBroadcastIntent(context, 5102, ACTION_OPEN, "durood"));
            rv.setOnClickPendingIntent(R.id.wt_btn_istighfar, createBroadcastIntent(context, 5103, ACTION_OPEN, "istighfar"));

            if (activeKey == null || activeKey.isEmpty()) {
                rv.setViewVisibility(R.id.wt_collapsed_row, View.VISIBLE);
                rv.setViewVisibility(R.id.wt_expanded_drawer, View.GONE);
            } else {
                rv.setViewVisibility(R.id.wt_collapsed_row, View.GONE);
                rv.setViewVisibility(R.id.wt_expanded_drawer, View.VISIBLE);

                String activeTitle = "درود شریف";
                int activeCnt = dCount;
                if ("kalima".equals(activeKey)) {
                    activeTitle = "کلمہ شریف";
                    activeCnt = kCount;
                } else if ("istighfar".equals(activeKey)) {
                    activeTitle = "استغفار";
                    activeCnt = iCount;
                }

                rv.setTextViewText(R.id.wt_active_title, activeTitle);
                rv.setTextViewText(R.id.wt_active_count, String.valueOf(activeCnt));

                rv.setOnClickPendingIntent(R.id.wt_btn_back, createBroadcastIntent(context, 5200, ACTION_CLOSE, ""));
                rv.setOnClickPendingIntent(R.id.wt_btn_plus, createBroadcastIntent(context, 5201, ACTION_INC, activeKey));
                rv.setOnClickPendingIntent(R.id.wt_count_box, createBroadcastIntent(context, 5202, ACTION_INC, activeKey));
                rv.setOnClickPendingIntent(R.id.wt_btn_minus, createBroadcastIntent(context, 5203, ACTION_DEC, activeKey));
                rv.setOnClickPendingIntent(R.id.wt_btn_reset, createBroadcastIntent(context, 5204, ACTION_RESET, activeKey));

                rv.setTextViewText(R.id.wt_mini_kalima, "کلمہ: " + kCount);
                rv.setTextViewText(R.id.wt_mini_durood, "درود: " + dCount);
                rv.setTextViewText(R.id.wt_mini_istighfar, "استغفار: " + iCount);

                rv.setInt(R.id.wt_mini_kalima, "setBackgroundResource", "kalima".equals(activeKey) ? R.drawable.bg_tasbeeh_pill_on : R.drawable.bg_tasbeeh_pill_off);
                rv.setTextColor(R.id.wt_mini_kalima, "kalima".equals(activeKey) ? pillOnText : pillOffText);
                rv.setInt(R.id.wt_mini_durood, "setBackgroundResource", "durood".equals(activeKey) ? R.drawable.bg_tasbeeh_pill_on : R.drawable.bg_tasbeeh_pill_off);
                rv.setTextColor(R.id.wt_mini_durood, "durood".equals(activeKey) ? pillOnText : pillOffText);
                rv.setInt(R.id.wt_mini_istighfar, "setBackgroundResource", "istighfar".equals(activeKey) ? R.drawable.bg_tasbeeh_pill_on : R.drawable.bg_tasbeeh_pill_off);
                rv.setTextColor(R.id.wt_mini_istighfar, "istighfar".equals(activeKey) ? pillOnText : pillOffText);

                rv.setOnClickPendingIntent(R.id.wt_mini_kalima, createBroadcastIntent(context, 5301, ACTION_OPEN, "kalima"));
                rv.setOnClickPendingIntent(R.id.wt_mini_durood, createBroadcastIntent(context, 5302, ACTION_OPEN, "durood"));
                rv.setOnClickPendingIntent(R.id.wt_mini_istighfar, createBroadcastIntent(context, 5303, ACTION_OPEN, "istighfar"));
            }

            mgr.updateAppWidget(appWidgetId, rv);
        }
    }
}
