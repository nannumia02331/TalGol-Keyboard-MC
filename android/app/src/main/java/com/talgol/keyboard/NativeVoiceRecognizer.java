package com.talgol.keyboard;

import android.Manifest;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognitionService;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.webkit.WebView;
import org.json.JSONObject;
import java.util.ArrayList;
import java.util.List;

public final class NativeVoiceRecognizer {

    private final Context context;
    private final WebView webView;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private SpeechRecognizer recognizer;

    public NativeVoiceRecognizer(Context context, WebView webView) {
        this.context = context;
        this.webView = webView;
    }

    public void start(final String langTag) {
        mainHandler.post(() -> {
            final String effectiveLang = (langTag == null || langTag.isEmpty()) ? "bn-BD" : langTag;

            if (context.checkSelfPermission(Manifest.permission.RECORD_AUDIO)
                    != PackageManager.PERMISSION_GRANTED) {
                launchPromptFallback(effectiveLang, true);
                return;
            }

            SpeechRecognizer created = createBestRecognizer();
            if (created == null) {
                launchPromptFallback(effectiveLang, true);
                return;
            }

            destroyRecognizerInternal();
            recognizer = created;
            recognizer.setRecognitionListener(new RecognitionListener() {
                @Override
                public void onReadyForSpeech(Bundle params) {}

                @Override
                public void onBeginningOfSpeech() {}

                @Override
                public void onRmsChanged(float rmsdB) {
                    if (webView != null) {
                        webView.evaluateJavascript(
                                "window.__talgolVoiceRms && window.__talgolVoiceRms(" + rmsdB + ");",
                                null
                        );
                    }
                }

                @Override
                public void onBufferReceived(byte[] buffer) {}

                @Override
                public void onEndOfSpeech() {}

                @Override
                public void onError(int error) {
                    if (error == SpeechRecognizer.ERROR_CLIENT
                            || error == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS) {
                        destroyRecognizerInternal();
                        launchPromptFallback(effectiveLang, true);
                        return;
                    }
                    String msg;
                    switch (error) {
                        case SpeechRecognizer.ERROR_AUDIO:
                            msg = "অডিও রেকর্ড করা যাচ্ছে না";
                            break;
                        case SpeechRecognizer.ERROR_NO_MATCH:
                        case SpeechRecognizer.ERROR_SPEECH_TIMEOUT:
                            msg = "কোনো কথা শোনা যায়নি, আবার চেষ্টা করুন";
                            break;
                        case SpeechRecognizer.ERROR_NETWORK:
                        case SpeechRecognizer.ERROR_NETWORK_TIMEOUT:
                            msg = "ইন্টারনেট সংযোগ পরীক্ষা করুন";
                            break;
                        default:
                            msg = "ভয়েস ইনপুট থেমে গেছে, আবার বলুন";
                            break;
                    }
                    emitToJs("__talgolVoiceError", msg);
                    destroyRecognizerInternal();
                }

                @Override
                public void onResults(Bundle results) {
                    ArrayList<String> matches = results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                    if (matches != null && !matches.isEmpty()) {
                        emitToJs("__talgolVoiceResult", matches.get(0));
                    } else {
                        emitToJs("__talgolVoiceEnd", "");
                    }
                    destroyRecognizerInternal();
                }

                @Override
                public void onPartialResults(Bundle partialResults) {
                    ArrayList<String> matches = partialResults.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                    if (matches != null && !matches.isEmpty()) {
                        emitToJs("__talgolVoicePartial", matches.get(0));
                    }
                }

                @Override
                public void onEvent(int eventType, Bundle params) {}
            });

            Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
            intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
            intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, effectiveLang);
            intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, effectiveLang);
            intent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
            intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);

            try {
                recognizer.startListening(intent);
            } catch (Exception e) {
                destroyRecognizerInternal();
                launchPromptFallback(effectiveLang, true);
            }
        });
    }

    private SpeechRecognizer createBestRecognizer() {
        try {
            if (SpeechRecognizer.isRecognitionAvailable(context)) {
                return SpeechRecognizer.createSpeechRecognizer(context);
            }
            PackageManager pm = context.getPackageManager();
            List<ResolveInfo> services = pm.queryIntentServices(
                    new Intent(RecognitionService.SERVICE_INTERFACE),
                    0
            );
            if (services != null && !services.isEmpty()) {
                ResolveInfo preferred = services.get(0);
                for (ResolveInfo ri : services) {
                    if (ri.serviceInfo != null && ri.serviceInfo.packageName.contains("google")) {
                        preferred = ri;
                        break;
                    }
                }
                if (preferred.serviceInfo != null) {
                    return SpeechRecognizer.createSpeechRecognizer(
                            context,
                            new ComponentName(preferred.serviceInfo.packageName, preferred.serviceInfo.name)
                    );
                }
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S
                    && SpeechRecognizer.isOnDeviceRecognitionAvailable(context)) {
                return SpeechRecognizer.createOnDeviceSpeechRecognizer(context);
            }
        } catch (Exception ignored) {
        }
        return null;
    }

    private void launchPromptFallback(String langTag, boolean launchSpeechUi) {
        VoicePromptActivity.setCallback(new VoicePromptActivity.VoiceCallback() {
            @Override
            public void onResult(String text) {
                if (text != null && !text.trim().isEmpty()) {
                    emitToJs("__talgolVoiceResult", text);
                } else {
                    emitToJs("__talgolVoiceEnd", "");
                }
            }

            @Override
            public void onError(String message) {
                if (message != null && !message.isEmpty()) {
                    emitToJs("__talgolVoiceError", message);
                } else {
                    emitToJs("__talgolVoiceEnd", "");
                }
            }
        });

        try {
            Intent promptIntent = new Intent(context, VoicePromptActivity.class);
            promptIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            promptIntent.putExtra(VoicePromptActivity.EXTRA_LANG, langTag);
            promptIntent.putExtra(VoicePromptActivity.EXTRA_LAUNCH_SPEECH_UI, launchSpeechUi);
            context.startActivity(promptIntent);
        } catch (Exception e) {
            emitToJs("__talgolVoiceError", "ভয়েস টাইপিং চালু করা যাচ্ছে না");
        }
    }

    public void stop() {
        mainHandler.post(this::destroyRecognizerInternal);
    }

    public void destroy() {
        mainHandler.post(this::destroyRecognizerInternal);
    }

    private void destroyRecognizerInternal() {
        if (recognizer != null) {
            try {
                recognizer.cancel();
                recognizer.destroy();
            } catch (Exception ignored) {
            }
            recognizer = null;
        }
    }

    private void emitToJs(String fnName, String payload) {
        if (webView == null) return;
        String quoted = JSONObject.quote(payload == null ? "" : payload);
        mainHandler.post(() -> {
            if (webView != null) {
                webView.evaluateJavascript("window." + fnName + " && window." + fnName + "(" + quoted + ");", null);
            }
        });
    }
}
