package com.muhasaba.zindagi;

import android.content.Context;
import android.content.Intent;
import android.provider.Settings;
import android.webkit.JavascriptInterface;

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
    public String consumePendingAction() {
        return MuhasabaWidgetStore.consumePendingAction(ctx);
    }

    @JavascriptInterface
    public void openAccessibilitySettings() {
        Intent i = new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS);
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        ctx.startActivity(i);
    }
}
