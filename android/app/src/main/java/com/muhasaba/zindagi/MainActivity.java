package com.muhasaba.zindagi;

import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import androidx.activity.OnBackPressedCallback;
import androidx.annotation.NonNull;
import androidx.biometric.BiometricManager;
import androidx.biometric.BiometricPrompt;
import androidx.core.content.ContextCompat;
import com.getcapacitor.BridgeActivity;
import java.util.concurrent.Executor;

public class MainActivity extends BridgeActivity {
    private OnBackPressedCallback nativeBackCallback;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (this.bridge != null && this.bridge.getWebView() != null) { this.bridge.getWebView().addJavascriptInterface(new MuhasabaJsBridge(this), "MuhasabaAndroid"); }
        if (this.bridge != null && this.bridge.getWebView() != null) {
            this.bridge.getWebView().addJavascriptInterface(new NativeBioBridge(), "AndroidBiometric");
        }

        nativeBackCallback = new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        if (bridge != null && bridge.getWebView() != null) {
                            bridge.getWebView().evaluateJavascript(
                                "(function(){ try { return window.onNativeBackPressed ? window.onNativeBackPressed() : 'exit'; } catch(e) { return 'exit'; } })()",
                                new ValueCallback<String>() {
                                    @Override
                                    public void onReceiveValue(String value) {
                                        if (value != null && value.contains("exit")) {
                                            finish();
                                        }
                                    }
                                }
                            );
                        } else {
                            finish();
                        }
                    }
                });
            }
        };
        getOnBackPressedDispatcher().addCallback(this, nativeBackCallback);
    }

    @Override
    public void onResume() {
        super.onResume();
        if (nativeBackCallback != null) {
            nativeBackCallback.remove();
            nativeBackCallback.setEnabled(true);
            getOnBackPressedDispatcher().addCallback(this, nativeBackCallback);
        }
    }

    public class NativeBioBridge {
        @JavascriptInterface
        public boolean isAvailable() {
            BiometricManager bm = BiometricManager.from(MainActivity.this);
            int res = bm.canAuthenticate(
                BiometricManager.Authenticators.BIOMETRIC_STRONG |
                BiometricManager.Authenticators.BIOMETRIC_WEAK |
                BiometricManager.Authenticators.DEVICE_CREDENTIAL
            );
            return res == BiometricManager.BIOMETRIC_SUCCESS;
        }

        @JavascriptInterface
        public void authenticate(final String title, final String subtitle) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        Executor executor = ContextCompat.getMainExecutor(MainActivity.this);
                        BiometricPrompt prompt = new BiometricPrompt(MainActivity.this, executor, new BiometricPrompt.AuthenticationCallback() {
                            @Override
                            public void onAuthenticationSucceeded(@NonNull BiometricPrompt.AuthenticationResult result) {
                                super.onAuthenticationSucceeded(result);
                                sendResult(true, "ok");
                            }

                            @Override
                            public void onAuthenticationError(int errorCode, @NonNull CharSequence errString) {
                                super.onAuthenticationError(errorCode, errString);
                                sendResult(false, errString.toString());
                            }
                        });

                        BiometricPrompt.PromptInfo info = new BiometricPrompt.PromptInfo.Builder()
                            .setTitle(title != null && !title.isEmpty() ? title : "Muhasaba-e-Zindagi")
                            .setSubtitle(subtitle != null ? subtitle : "")
                            .setConfirmationRequired(false)
                            .setAllowedAuthenticators(
                                BiometricManager.Authenticators.BIOMETRIC_STRONG |
                                BiometricManager.Authenticators.BIOMETRIC_WEAK |
                                BiometricManager.Authenticators.DEVICE_CREDENTIAL
                            )
                            .build();

                        prompt.authenticate(info);
                    } catch (Exception e) {
                        sendResult(false, e.getMessage());
                    }
                }
            });
        }

        private void sendResult(final boolean ok, final String msg) {
            if (bridge != null && bridge.getWebView() != null) {
                final String safeMsg = (msg == null ? "" : msg).replace("\\", "\\\\").replace("'", "\\'").replace("\n", " ");
                final String js = "if(window.onNativeBiometricResult){window.onNativeBiometricResult(" + ok + ",'" + safeMsg + "');}";
                bridge.getWebView().post(new Runnable() {
                    @Override
                    public void run() {
                        bridge.getWebView().evaluateJavascript(js, null);
                    }
                });
            }
        }
    }
}
