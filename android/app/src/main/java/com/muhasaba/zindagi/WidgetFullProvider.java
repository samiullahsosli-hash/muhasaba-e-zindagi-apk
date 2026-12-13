package com.muhasaba.zindagi;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.widget.RemoteViews;
import org.json.JSONObject;

public class WidgetFullProvider extends AppWidgetProvider {
    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        JSONObject p = MuhasabaWidgetStore.loadPayload(context);
        boolean focusOn = MuhasabaWidgetStore.isFocusActiveNow(context);
        int doneCount = p.optInt("doneCount", 0);
        int tasbeeh = p.optInt("tasbeehTotal", 0);

        for (int appWidgetId : appWidgetIds) {
            RemoteViews rv = new RemoteViews(context.getPackageName(), R.layout.widget_muhasaba_full);
            WidgetHelper.bindCommonHeaderAndTimes(context, rv, p, 3000 + appWidgetId);
            WidgetHelper.bindPrayerActionChips(context, rv, p, 3000 + appWidgetId);
            rv.setTextViewText(R.id.w_summary_line, "آج کی نمازیں: " + doneCount + " / 5   •   ذکر و تسبیح: " + tasbeeh);
            rv.setTextViewText(R.id.w_focus_btn, focusOn ? "🔒 فوکس موڈ: فعال (بند کریں)" : "🛡️ فوکس موڈ آن کریں");
            rv.setOnClickPendingIntent(R.id.w_focus_btn, WidgetHelper.createSecuredActionIntent(context, 3500 + appWidgetId, "toggle_focus", ""));
            appWidgetManager.updateAppWidget(appWidgetId, rv);
        }
    }
}
