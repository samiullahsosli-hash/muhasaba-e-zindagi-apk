package com.muhasaba.zindagi;

import android.app.Activity;
import android.app.KeyguardManager;
import android.content.Context;
import android.content.Intent;
import android.os.Bundle;

public class WidgetActionActivity extends Activity {
    private static final int REQ_UNLOCK = 4091;
    private String actionType = "open_home";
    private String actionParam = "";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        Intent in = getIntent();
        if (in != null) {
            if (in.hasExtra("action_type")) actionType = in.getStringExtra("action_type");
            if (in.hasExtra("action_param")) actionParam = in.getStringExtra("action_param");
        }

        KeyguardManager km = (KeyguardManager) getSystemService(Context.KEYGUARD_SERVICE);
        if (km != null && km.isKeyguardSecure()) {
            Intent authIntent = km.createConfirmDeviceCredentialIntent(
                "محاسبۂ زندگی",
                "تصدیق کے لیے فنگر پرنٹ یا اسکرین لاک استعمال کریں"
            );
            if (authIntent != null) {
                startActivityForResult(authIntent, REQ_UNLOCK);
                return;
            }
        }
        proceedToApp();
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_UNLOCK && resultCode == RESULT_OK) {
            proceedToApp();
        } else {
            finish();
        }
    }

    private void proceedToApp() {
        MuhasabaWidgetStore.setPendingAction(this, actionType, actionParam);
        Intent launch = new Intent(this, MainActivity.class);
        launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        launch.putExtra("muhasaba_action_type", actionType);
        launch.putExtra("muhasaba_action_param", actionParam);
        startActivity(launch);
        finish();
    }
}
