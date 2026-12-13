package com.muhasaba.zindagi;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.widget.RemoteViews;
import org.json.JSONObject;

public class WidgetMediumProvider extends AppWidgetProvider {
    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        JSONObject p = MuhasabaWidgetStore.loadPayload(context);
        for (int appWidgetId : appWidgetIds) {
            RemoteViews rv = new RemoteViews(context.getPackageName(), R.layout.widget_muhasaba_medium);
            WidgetHelper.bindCommonHeaderAndTimes(context, rv, p, 2000 + appWidgetId);
            WidgetHelper.bindPrayerActionChips(context, rv, p, 2000 + appWidgetId);
            appWidgetManager.updateAppWidget(appWidgetId, rv);
        }
    }
}
