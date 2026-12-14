package com.muhasaba.zindagi;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class MuhasabaJsBridge {
    private final Context ctx;

    public MuhasabaJsBridge(Context ctx) {
        this.ctx = ctx.getApplicationContext();
    }

    @JavascriptInterface
    public void syncWidgetAndFocus(String payloadJson) {
        MuhasabaWidgetStore.savePayload(ctx, payloadJson);
    }

    @JavascriptInterface
    public String getTasbeehSyncJson() {
        return MuhasabaWidgetStore.getTasbeehSyncJson(ctx);
    }

    @JavascriptInterface
    public void syncTasbeehFromWeb(int kalima, int durood, int istighfar) {
        MuhasabaWidgetStore.syncTasbeehFromWeb(ctx, kalima, durood, istighfar);
    }

    @JavascriptInterface
    public String consumePendingAction() {
        return MuhasabaWidgetStore.consumePendingAction(ctx);
    }

    @JavascriptInterface
    public String getFocusPermissionsJson() {
        JSONObject obj = new JSONObject();
        try {
            obj.put("isNative", true);
            obj.put("usageGranted", FocusMonitorService.hasUsageStatsPermission(ctx));
            boolean overlayOk = (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) || Settings.canDrawOverlays(ctx);
            obj.put("overlayGranted", overlayOk);
        } catch (Exception ignored) {}
        return obj.toString();
    }

    @JavascriptInterface
    public void openUsageAccessSettings() {
        try {
            Intent i = new Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS);
            i.setData(Uri.parse("package:" + ctx.getPackageName()));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(i);
        } catch (Exception e) {
            Intent i = new Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS);
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(i);
        }
    }

    @JavascriptInterface
    public void openOverlaySettings() {
        try {
            Intent i = new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:" + ctx.getPackageName()));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(i);
        } catch (Exception e) {
            Intent i = new Intent(Settings.ACTION_SETTINGS);
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(i);
        }
    }

    @JavascriptInterface
    public boolean pinWidget(String widgetType) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return false;
        try {
            AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
            if (!mgr.isRequestPinAppWidgetSupported()) return false;
            Class<?> cls = WidgetCompactProvider.class;
            if ("medium".equals(widgetType)) cls = WidgetMediumProvider.class;
            else if ("full".equals(widgetType)) cls = WidgetFullProvider.class;
            else if ("circular".equals(widgetType)) cls = WidgetCircularProvider.class;
            else if ("tasbeeh".equals(widgetType)) cls = WidgetTasbeehProvider.class;
            return mgr.requestPinAppWidget(new ComponentName(ctx, cls), null, null);
        } catch (Exception e) {
            return false;
        }
    }

    @JavascriptInterface
    public String getInstalledAppsJson() {
        JSONArray arr = new JSONArray();
        try {
            PackageManager pm = ctx.getPackageManager();
            Intent mainIntent = new Intent(Intent.ACTION_MAIN, null);
            mainIntent.addCategory(Intent.CATEGORY_LAUNCHER);
            List<ResolveInfo> list = pm.queryIntentActivities(mainIntent, 0);
            Collections.sort(list, new Comparator<ResolveInfo>() {
                @Override
                public int compare(ResolveInfo a, ResolveInfo b) {
                    String la = a.loadLabel(pm).toString();
                    String lb = b.loadLabel(pm).toString();
                    return la.compareToIgnoreCase(lb);
                }
            });
            Set<String> seen = new HashSet<>();
            String myPkg = ctx.getPackageName();
            for (ResolveInfo ri : list) {
                String pkg = ri.activityInfo != null ? ri.activityInfo.packageName : "";
                if (pkg.isEmpty() || pkg.equals(myPkg) || seen.contains(pkg)) continue;
                seen.add(pkg);
                JSONObject o = new JSONObject();
                o.put("pkg", pkg);
                o.put("name", ri.loadLabel(pm).toString());
                arr.put(o);
            }
        } catch (Exception ignored) {}
        return arr.toString();
    }
}
