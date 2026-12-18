package com.talgol.keyboard;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.speech.RecognizerIntent;
import java.util.ArrayList;

public class VoicePromptActivity extends Activity {

    public static final String EXTRA_LANG = "lang";
    public static final String EXTRA_LAUNCH_SPEECH_UI = "launch_speech_ui";
    private static final int REQ_RECORD_AUDIO = 2001;
    private static final int REQ_RECOGNIZE_SPEECH = 2002;

    public interface VoiceCallback {
        void onResult(String text);
        void onError(String message);
    }

    private static VoiceCallback activeCallback;

    public static void setCallback(VoiceCallback cb) {
        activeCallback = cb;
    }

    private String langTag = "bn-BD";
    private boolean launchSpeechUi = true;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        Intent intent = getIntent();
        if (intent != null) {
            String l = intent.getStringExtra(EXTRA_LANG);
            if (l != null && !l.isEmpty()) langTag = l;
            launchSpeechUi = intent.getBooleanExtra(EXTRA_LAUNCH_SPEECH_UI, true);
        }

        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_RECORD_AUDIO);
            return;
        }

        if (launchSpeechUi) {
            startSystemSpeechDialog();
        } else {
            finishCleanly();
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_RECORD_AUDIO) {
            if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
                if (launchSpeechUi) {
                    startSystemSpeechDialog();
                } else {
                    if (activeCallback != null) activeCallback.onError("মাইক্রোফোন চালু হয়েছে, আবার বলুন");
                    finishCleanly();
                }
            } else {
                if (activeCallback != null) activeCallback.onError("মাইক্রোফোন অনুমতি প্রয়োজন");
                finishCleanly();
            }
        }
    }

    private void startSystemSpeechDialog() {
        Intent speechIntent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        speechIntent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        speechIntent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, langTag);
        speechIntent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, langTag);
        speechIntent.putExtra(RecognizerIntent.EXTRA_PROMPT,
                "bn-BD".equals(langTag) ? "বাংলায় কথা বলুন..." : "Speak now...");
        speechIntent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);

        try {
            startActivityForResult(speechIntent, REQ_RECOGNIZE_SPEECH);
        } catch (Exception e) {
            if (activeCallback != null) {
                activeCallback.onError("ভয়েস টাইপিং সেবা চালু করা যায়নি");
            }
            finishCleanly();
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_RECOGNIZE_SPEECH) {
            if (resultCode == RESULT_OK && data != null) {
                ArrayList<String> matches = data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);
                if (matches != null && !matches.isEmpty() && activeCallback != null) {
                    activeCallback.onResult(matches.get(0));
                    finishCleanly();
                    return;
                }
            }
            if (activeCallback != null) {
                activeCallback.onError("");
            }
            finishCleanly();
        }
    }

    private void finishCleanly() {
        activeCallback = null;
        finish();
        overridePendingTransition(0, 0);
    }
}
