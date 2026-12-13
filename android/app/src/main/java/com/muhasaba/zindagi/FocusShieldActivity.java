package com.muhasaba.zindagi;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.os.Bundle;
import android.view.Gravity;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;

public class FocusShieldActivity extends Activity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        String reason = getIntent() != null ? getIntent().getStringExtra("reason") : "فوکس موڈ فعال ہے";
        if (reason == null || reason.isEmpty()) reason = "فوکس موڈ فعال ہے";

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setGravity(Gravity.CENTER);
        root.setBackgroundColor(Color.parseColor("#0B3B24"));
        root.setPadding(64, 64, 64, 64);

        TextView t1 = new TextView(this);
        t1.setText("🛡️ محاسبۂ زندگی");
        t1.setTextColor(Color.parseColor("#F4DE9E"));
        t1.setTextSize(26f);
        t1.setGravity(Gravity.CENTER);
        root.addView(t1);

        TextView t2 = new TextView(this);
        t2.setText("\n" + reason + "\n\nیہ ایپ اس وقت عارضی طور پر بند ہے۔\nبراہِ کرم اپنی نماز، تلاوت یا کام پر توجہ دیں۔");
        t2.setTextColor(Color.WHITE);
        t2.setTextSize(17f);
        t2.setGravity(Gravity.CENTER);
        root.addView(t2);

        Button homeBtn = new Button(this);
        homeBtn.setText("ہوم اسکرین پر واپس جائیں");
        homeBtn.setBackgroundColor(Color.parseColor("#E4CA82"));
        homeBtn.setTextColor(Color.parseColor("#10291C"));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT
        );
        lp.topMargin = 56;
        homeBtn.setLayoutParams(lp);
        homeBtn.setOnClickListener(v -> {
            Intent home = new Intent(Intent.ACTION_MAIN);
            home.addCategory(Intent.CATEGORY_HOME);
            home.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(home);
            finish();
        });
        root.addView(homeBtn);

        setContentView(root);
    }
}
