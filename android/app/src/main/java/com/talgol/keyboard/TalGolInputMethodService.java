package com.talgol.keyboard;

import android.annotation.SuppressLint;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.Rect;
import android.inputmethodservice.InputMethodService;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.text.TextUtils;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputConnection;
import android.view.inputmethod.InputMethodManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONArray;
import org.json.JSONObject;

public class TalGolInputMethodService extends InputMethodService {

    private static final String KEY_CLIPBOARD_HISTORY = "talgol_clipboard_history_json";
    private static final int MAX_CLIPBOARD_ITEMS = 30;

    private WebView imeWebView;
    private NativeVoiceRecognizer voiceRecognizer;
    private WordSuggestionDbHelper wordDbHelper;
    private ClipboardManager clipboardManager;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private boolean floatingActive = false;
    private boolean selectionMode = false;
    private int currentDockedHeightPx = 0;
    private final Rect floatingTouchableRect = new Rect();

    private void notifySelectionModeChanged(boolean active) {
        if (imeWebView == null) return;
        mainHandler.post(() -> {
            if (imeWebView != null) {
                imeWebView.evaluateJavascript(
                        "window.__talgolSelectionModeChanged && window.__talgolSelectionModeChanged(" + active + ");",
                        null
                );
            }
        });
    }

    private void sendNavKey(InputConnection ic, int keyCode, int extraMeta) {
        long now = SystemClock.uptimeMillis();
        if (selectionMode) {
            int shiftMeta = KeyEvent.META_SHIFT_ON | KeyEvent.META_SHIFT_LEFT_ON;
            int combinedMeta = extraMeta | shiftMeta;
            ic.sendKeyEvent(new KeyEvent(now, now, KeyEvent.ACTION_DOWN, KeyEvent.KEYCODE_SHIFT_LEFT, 0, shiftMeta));
            ic.sendKeyEvent(new KeyEvent(now, now, KeyEvent.ACTION_DOWN, keyCode, 0, combinedMeta));
            ic.sendKeyEvent(new KeyEvent(now, now, KeyEvent.ACTION_UP, keyCode, 0, combinedMeta));
            ic.sendKeyEvent(new KeyEvent(now, now, KeyEvent.ACTION_UP, KeyEvent.KEYCODE_SHIFT_LEFT, 0, 0));
        } else if (extraMeta != 0) {
            ic.sendKeyEvent(new KeyEvent(now, now, KeyEvent.ACTION_DOWN, keyCode, 0, extraMeta));
            ic.sendKeyEvent(new KeyEvent(now, now, KeyEvent.ACTION_UP, keyCode, 0, extraMeta));
        } else {
            sendDownUpKeyEvents(keyCode);
        }
    }

    private final ClipboardManager.OnPrimaryClipChangedListener clipChangedListener = () -> {
        captureCurrentSystemClip(true);
    };

    private synchronized String loadClipboardHistoryJson() {
        SharedPreferences prefs = getSharedPreferences(MainActivity.PREFS_NAME, MODE_PRIVATE);
        return prefs.getString(KEY_CLIPBOARD_HISTORY, "[]");
    }

    private synchronized String saveClipboardHistoryList(List<String> items) {
        JSONArray arr = new JSONArray();
        for (int i = 0; i < items.size() && i < MAX_CLIPBOARD_ITEMS; i++) {
            String val = items.get(i);
            if (val != null && !val.trim().isEmpty()) {
                arr.put(val);
            }
        }
        String json = arr.toString();
        SharedPreferences prefs = getSharedPreferences(MainActivity.PREFS_NAME, MODE_PRIVATE);
        prefs.edit().putString(KEY_CLIPBOARD_HISTORY, json).apply();
        return json;
    }

    private synchronized List<String> loadClipboardHistoryList() {
        List<String> list = new ArrayList<>();
        try {
            JSONArray arr = new JSONArray(loadClipboardHistoryJson());
            for (int i = 0; i < arr.length(); i++) {
                String s = arr.optString(i, "");
                if (!s.trim().isEmpty()) {
                    list.add(s);
                }
            }
        } catch (Exception ignored) {
        }
        return list;
    }

    private synchronized String prependClipboardItem(String rawText) {
        if (rawText == null || rawText.trim().isEmpty()) {
            return loadClipboardHistoryJson();
        }
        List<String> list = loadClipboardHistoryList();
        list.remove(rawText);
        list.add(0, rawText);
        return saveClipboardHistoryList(list);
    }

    private void notifyClipboardUpdated(String json) {
        if (imeWebView == null) return;
        mainHandler.post(() -> {
            if (imeWebView != null) {
                imeWebView.evaluateJavascript(
                        "window.__talgolClipboardUpdated && window.__talgolClipboardUpdated(" + JSONObject.quote(json) + ");",
                        null
                );
            }
        });
    }

    private void captureCurrentSystemClip(boolean notifyJs) {
        try {
            if (clipboardManager == null) {
                clipboardManager = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
            }
            if (clipboardManager == null || !clipboardManager.hasPrimaryClip()) return;
            ClipData clip = clipboardManager.getPrimaryClip();
            if (clip == null || clip.getItemCount() == 0) return;
            ClipData.Item item = clip.getItemAt(0);
            if (item == null) return;
            CharSequence coerced = item.coerceToText(this);
            if (coerced == null) return;
            String text = coerced.toString();
            if (text.trim().isEmpty()) return;
            String updatedJson = prependClipboardItem(text);
            if (notifyJs) {
                notifyClipboardUpdated(updatedJson);
            }
        } catch (Exception ignored) {
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    public View onCreateInputView() {
        imeWebView = new WebView(this);
        voiceRecognizer = new NativeVoiceRecognizer(this, imeWebView);
        wordDbHelper = new WordSuggestionDbHelper(this);
        clipboardManager = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
        if (clipboardManager != null) {
            try {
                clipboardManager.removePrimaryClipChangedListener(clipChangedListener);
                clipboardManager.addPrimaryClipChangedListener(clipChangedListener);
            } catch (Exception ignored) {
            }
        }
        captureCurrentSystemClip(false);

        imeWebView.setBackgroundColor(Color.TRANSPARENT);
        int heightPx = Math.round(350 * getResources().getDisplayMetrics().density);
        imeWebView.setLayoutParams(new ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                heightPx
        ));

        WebSettings settings = imeWebView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(true);

        imeWebView.setVerticalScrollBarEnabled(false);
        imeWebView.setHorizontalScrollBarEnabled(false);
        imeWebView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        imeWebView.setLayerType(View.LAYER_TYPE_HARDWARE, null);

        imeWebView.addJavascriptInterface(new ImeConnectionBridge(), "TalGolIMEConnection");

        imeWebView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                WebResourceResponse local = LocalAssetHelper.intercept(TalGolInputMethodService.this, request);
                return local != null ? local : super.shouldInterceptRequest(view, request);
            }
        });

        imeWebView.loadUrl(LocalAssetHelper.IME_URL);
        return imeWebView;
    }

    @Override
    public void onStartInputView(EditorInfo info, boolean restarting) {
        super.onStartInputView(info, restarting);
        if (!restarting && selectionMode) {
            selectionMode = false;
            notifySelectionModeChanged(false);
        }
        captureCurrentSystemClip(true);
        if (imeWebView != null) {
            imeWebView.evaluateJavascript("window.dispatchEvent(new Event('focus'));", null);
        }
    }

    @Override
    public void onFinishInput() {
        super.onFinishInput();
        if (selectionMode) {
            selectionMode = false;
            notifySelectionModeChanged(false);
        }
    }

    @Override
    public boolean onEvaluateFullscreenMode() {
        return false;
    }

    @Override
    public void onComputeInsets(Insets outInsets) {
        super.onComputeInsets(outInsets);
        if (floatingActive && imeWebView != null) {
            int decorHeight = getResources().getDisplayMetrics().heightPixels;
            if (getWindow() != null && getWindow().getWindow() != null) {
                int h = getWindow().getWindow().getDecorView().getHeight();
                if (h > 0) decorHeight = h;
            }
            outInsets.contentTopInsets = decorHeight;
            outInsets.visibleTopInsets = decorHeight;
            outInsets.touchableInsets = Insets.TOUCHABLE_INSETS_REGION;
            if (!floatingTouchableRect.isEmpty()) {
                outInsets.touchableRegion.set(floatingTouchableRect);
            } else {
                int w = getResources().getDisplayMetrics().widthPixels;
                int fallbackTop = Math.max(0, decorHeight - Math.round(320 * getResources().getDisplayMetrics().density));
                outInsets.touchableRegion.set(0, fallbackTop, w, decorHeight);
            }
        } else {
            outInsets.touchableInsets = Insets.TOUCHABLE_INSETS_FRAME;
        }
    }

    @Override
    public void onDestroy() {
        if (clipboardManager != null) {
            try {
                clipboardManager.removePrimaryClipChangedListener(clipChangedListener);
            } catch (Exception ignored) {
            }
        }
        if (voiceRecognizer != null) {
            voiceRecognizer.destroy();
            voiceRecognizer = null;
        }
        if (wordDbHelper != null) {
            wordDbHelper.close();
            wordDbHelper = null;
        }
        if (imeWebView != null) {
            imeWebView.destroy();
            imeWebView = null;
        }
        super.onDestroy();
    }

    private class ImeConnectionBridge {

        @JavascriptInterface
        public void commitText(String text) {
            if (text == null) return;
            InputConnection ic = getCurrentInputConnection();
            if (ic == null) return;
            if ("\n".equals(text)) {
                sendDownUpKeyEvents(KeyEvent.KEYCODE_ENTER);
            } else {
                ic.commitText(text, 1);
            }
        }

        @JavascriptInterface
        public void deleteSurrounding(int beforeLength, int afterLength) {
            InputConnection ic = getCurrentInputConnection();
            if (ic == null) return;
            CharSequence selected = ic.getSelectedText(0);
            if (!TextUtils.isEmpty(selected)) {
                ic.commitText("", 1);
            } else {
                ic.deleteSurroundingText(Math.max(0, beforeLength), Math.max(0, afterLength));
            }
        }

        @JavascriptInterface
        public void replaceText(int beforeCount, String newText) {
            InputConnection ic = getCurrentInputConnection();
            if (ic == null) return;
            ic.beginBatchEdit();
            if (beforeCount > 0) {
                ic.deleteSurroundingText(beforeCount, 0);
            }
            if (newText != null && !newText.isEmpty()) {
                ic.commitText(newText, 1);
            }
            ic.endBatchEdit();
        }

        @JavascriptInterface
        public void performEditAction(String action) {
            InputConnection ic = getCurrentInputConnection();
            if (ic == null || action == null) return;
            switch (action) {
                case "Undo":
                    ic.performContextMenuAction(android.R.id.undo);
                    break;
                case "Redo":
                    ic.performContextMenuAction(android.R.id.redo);
                    break;
                case "Cut": {
                    CharSequence sel = ic.getSelectedText(0);
                    if (!TextUtils.isEmpty(sel)) {
                        notifyClipboardUpdated(prependClipboardItem(sel.toString()));
                    }
                    ic.performContextMenuAction(android.R.id.cut);
                    mainHandler.postDelayed(() -> captureCurrentSystemClip(true), 150);
                    break;
                }
                case "Copy": {
                    CharSequence sel = ic.getSelectedText(0);
                    if (!TextUtils.isEmpty(sel)) {
                        notifyClipboardUpdated(prependClipboardItem(sel.toString()));
                    }
                    ic.performContextMenuAction(android.R.id.copy);
                    mainHandler.postDelayed(() -> captureCurrentSystemClip(true), 150);
                    break;
                }
                case "Copy all":
                    ic.beginBatchEdit();
                    ic.performContextMenuAction(android.R.id.selectAll);
                    ic.performContextMenuAction(android.R.id.copy);
                    ic.endBatchEdit();
                    mainHandler.postDelayed(() -> captureCurrentSystemClip(true), 160);
                    break;
                case "Paste":
                    ic.performContextMenuAction(android.R.id.paste);
                    break;
                case "Select all":
                    ic.performContextMenuAction(android.R.id.selectAll);
                    break;
                case "delete all":
                    selectionMode = false;
                    ic.beginBatchEdit();
                    ic.performContextMenuAction(android.R.id.selectAll);
                    ic.commitText("", 1);
                    ic.endBatchEdit();
                    break;
                case "Toggle selection":
                    selectionMode = !selectionMode;
                    break;
                case "Toggle selection ON":
                    selectionMode = true;
                    break;
                case "Toggle selection OFF":
                    selectionMode = false;
                    break;
                case "Delete next word": {
                    CharSequence selected = ic.getSelectedText(0);
                    if (!TextUtils.isEmpty(selected)) {
                        ic.commitText("", 1);
                        break;
                    }
                    CharSequence afterSeq = ic.getTextAfterCursor(256, 0);
                    if (afterSeq != null && afterSeq.length() > 0) {
                        String after = afterSeq.toString();
                        int i = 0;
                        int len = after.length();
                        while (i < len && Character.isWhitespace(after.charAt(i)) && after.charAt(i) != '\n') {
                            i++;
                        }
                        if (i == 0 && len > 0 && after.charAt(0) == '\n') {
                            i = 1;
                        } else {
                            while (i < len && !Character.isWhitespace(after.charAt(i))) {
                                i++;
                            }
                        }
                        if (i > 0) {
                            ic.deleteSurroundingText(0, i);
                        }
                    }
                    break;
                }
                case "Delete prev word": {
                    CharSequence selected = ic.getSelectedText(0);
                    if (!TextUtils.isEmpty(selected)) {
                        ic.commitText("", 1);
                        break;
                    }
                    CharSequence beforeSeq = ic.getTextBeforeCursor(256, 0);
                    if (beforeSeq != null && beforeSeq.length() > 0) {
                        String before = beforeSeq.toString();
                        int idx = before.length();
                        while (idx > 0 && Character.isWhitespace(before.charAt(idx - 1)) && before.charAt(idx - 1) != '\n') {
                            idx--;
                        }
                        if (idx == before.length() && idx > 0 && before.charAt(idx - 1) == '\n') {
                            idx--;
                        } else {
                            while (idx > 0 && !Character.isWhitespace(before.charAt(idx - 1))) {
                                idx--;
                            }
                        }
                        int delCount = before.length() - idx;
                        if (delCount > 0) {
                            ic.deleteSurroundingText(delCount, 0);
                        }
                    }
                    break;
                }
                case "Left":
                    sendNavKey(ic, KeyEvent.KEYCODE_DPAD_LEFT, 0);
                    break;
                case "Right":
                    sendNavKey(ic, KeyEvent.KEYCODE_DPAD_RIGHT, 0);
                    break;
                case "Word left":
                    sendNavKey(ic, KeyEvent.KEYCODE_DPAD_LEFT, KeyEvent.META_CTRL_ON | KeyEvent.META_CTRL_LEFT_ON);
                    break;
                case "Word right":
                    sendNavKey(ic, KeyEvent.KEYCODE_DPAD_RIGHT, KeyEvent.META_CTRL_ON | KeyEvent.META_CTRL_LEFT_ON);
                    break;
                case "Up":
                    sendNavKey(ic, KeyEvent.KEYCODE_DPAD_UP, 0);
                    break;
                case "Down":
                    sendNavKey(ic, KeyEvent.KEYCODE_DPAD_DOWN, 0);
                    break;
                case "Move HOME":
                case "Cursor move line start":
                    sendNavKey(ic, KeyEvent.KEYCODE_MOVE_HOME, 0);
                    break;
                case "Move END":
                case "Cursor move line end":
                    sendNavKey(ic, KeyEvent.KEYCODE_MOVE_END, 0);
                    break;
                case "Cursor move document start":
                    sendNavKey(ic, KeyEvent.KEYCODE_MOVE_HOME, KeyEvent.META_CTRL_ON | KeyEvent.META_CTRL_LEFT_ON);
                    break;
                case "Cursor move document end":
                    sendNavKey(ic, KeyEvent.KEYCODE_MOVE_END, KeyEvent.META_CTRL_ON | KeyEvent.META_CTRL_LEFT_ON);
                    break;
                case "Cursor move page up":
                    sendNavKey(ic, KeyEvent.KEYCODE_PAGE_UP, 0);
                    break;
                case "Cursor move page down":
                    sendNavKey(ic, KeyEvent.KEYCODE_PAGE_DOWN, 0);
                    break;
                default:
                    break;
            }
        }

        @JavascriptInterface
        public void hideKeyboard() {
            mainHandler.post(() -> requestHideSelf(0));
        }

        @JavascriptInterface
        public void switchNextIme() {
            mainHandler.post(() -> {
                InputMethodManager imm = (InputMethodManager) getSystemService(INPUT_METHOD_SERVICE);
                if (imm != null) {
                    imm.showInputMethodPicker();
                }
            });
        }

        @JavascriptInterface
        public void openAppHome() {
            openAppTab("home");
        }

        @JavascriptInterface
        public void openAppTab(String tab) {
            final String safeTab = (tab != null && tab.matches("^[a-z0-9_]+$")) ? tab : "home";
            mainHandler.post(() -> {
                try {
                    Intent intent = new Intent(TalGolInputMethodService.this, MainActivity.class);
                    intent.addFlags(
                            Intent.FLAG_ACTIVITY_NEW_TASK
                                    | Intent.FLAG_ACTIVITY_CLEAR_TOP
                                    | Intent.FLAG_ACTIVITY_SINGLE_TOP
                    );
                    intent.putExtra("open_tab", safeTab);
                    startActivity(intent);
                } catch (Exception ignored) {
                }
            });
        }

        @JavascriptInterface
        public String getClipboardHistory() {
            captureCurrentSystemClip(false);
            return loadClipboardHistoryJson();
        }

        @JavascriptInterface
        public void addClipboardItem(String text) {
            if (text == null || text.trim().isEmpty()) return;
            notifyClipboardUpdated(prependClipboardItem(text));
        }

        @JavascriptInterface
        public void copyToSystemClipboard(String text) {
            if (text == null || text.trim().isEmpty()) return;
            notifyClipboardUpdated(prependClipboardItem(text));
            mainHandler.post(() -> {
                try {
                    if (clipboardManager == null) {
                        clipboardManager = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
                    }
                    if (clipboardManager != null) {
                        clipboardManager.setPrimaryClip(ClipData.newPlainText("TalGol", text));
                    }
                } catch (Exception ignored) {
                }
            });
        }

        @JavascriptInterface
        public void deleteClipboardItem(String text) {
            if (text == null) return;
            List<String> list = loadClipboardHistoryList();
            list.remove(text);
            notifyClipboardUpdated(saveClipboardHistoryList(list));
        }

        @JavascriptInterface
        public void clearClipboardHistory() {
            notifyClipboardUpdated(saveClipboardHistoryList(new ArrayList<>()));
        }

        @JavascriptInterface
        public String getSavedConfig() {
            SharedPreferences prefs = getSharedPreferences(MainActivity.PREFS_NAME, MODE_PRIVATE);
            return prefs.getString(MainActivity.KEY_STUDIO_CONFIG, "");
        }

        @JavascriptInterface
        public void syncConfig(String jsonConfig) {
            if (jsonConfig == null) return;
            SharedPreferences prefs = getSharedPreferences(MainActivity.PREFS_NAME, MODE_PRIVATE);
            prefs.edit().putString(MainActivity.KEY_STUDIO_CONFIG, jsonConfig).apply();
        }

        @JavascriptInterface
        public void startVoiceRecognition(String lang) {
            if (voiceRecognizer != null) {
                voiceRecognizer.start(lang);
            }
        }

        @JavascriptInterface
        public void stopVoiceRecognition() {
            if (voiceRecognizer != null) {
                voiceRecognizer.stop();
            }
        }

        @JavascriptInterface
        public int deleteVoiceChunks(String chunksJson) {
            InputConnection ic = getCurrentInputConnection();
            if (ic == null || chunksJson == null || chunksJson.isEmpty()) return 0;
            int deletedCount = 0;
            try {
                JSONArray arr = new JSONArray(chunksJson);
                ic.beginBatchEdit();
                for (int i = 0; i < arr.length(); i++) {
                    String chunk = arr.optString(i, "");
                    if (chunk.isEmpty()) continue;

                    int lookback = Math.min(1200, Math.max(128, chunk.length() + 48));
                    CharSequence beforeSeq = ic.getTextBeforeCursor(lookback, 0);
                    if (beforeSeq == null) {
                        continue;
                    }

                    String before = beforeSeq.toString();
                    if (before.endsWith(chunk)) {
                        ic.deleteSurroundingText(chunk.length(), 0);
                        deletedCount++;
                    } else {
                        String trimmed = chunk.trim();
                        if (!trimmed.isEmpty() && before.endsWith(trimmed + " ")) {
                            ic.deleteSurroundingText(trimmed.length() + 1, 0);
                            deletedCount++;
                        } else if (!trimmed.isEmpty() && before.endsWith(trimmed)) {
                            ic.deleteSurroundingText(trimmed.length(), 0);
                            deletedCount++;
                        } else if (!trimmed.isEmpty()) {
                            // Allow matching only if only a few trailing horizontal spaces separate chunk from cursor
                            String noTrailSpace = before.replaceFirst("[ \\t]{1,4}$", "");
                            int trailLen = before.length() - noTrailSpace.length();
                            if (trailLen > 0 && noTrailSpace.endsWith(trimmed)) {
                                int delLen = trimmed.length() + trailLen;
                                // Also include a single leading separator space if part of the dictated chunk
                                if (chunk.startsWith(" ") && noTrailSpace.endsWith(" " + trimmed)) {
                                    delLen += 1;
                                }
                                ic.deleteSurroundingText(delLen, 0);
                                deletedCount++;
                            }
                        }
                    }
                }
                ic.endBatchEdit();
            } catch (Exception ignored) {
                try {
                    ic.endBatchEdit();
                } catch (Exception ignoredAgain) {
                }
            }
            return deletedCount;
        }

        @JavascriptInterface
        public String getTextBeforeCursor(int maxChars) {
            InputConnection ic = getCurrentInputConnection();
            if (ic == null) return "";
            try {
                CharSequence seq = ic.getTextBeforeCursor(Math.max(1, Math.min(512, maxChars)), 0);
                return seq != null ? seq.toString() : "";
            } catch (Exception ignored) {
                return "";
            }
        }

        @JavascriptInterface
        public String queryWordSuggestions(String lang, String typedWord, boolean guessMissingLetters, int limit) {
            if (wordDbHelper == null) {
                wordDbHelper = new WordSuggestionDbHelper(TalGolInputMethodService.this);
            }
            try {
                List<String> results = wordDbHelper.querySuggestions(lang, typedWord, guessMissingLetters, limit);
                return new JSONArray(results).toString();
            } catch (Exception ignored) {
                return "[]";
            }
        }

        @JavascriptInterface
        public boolean isWordInDictionary(String lang, String word) {
            if (wordDbHelper == null) {
                wordDbHelper = new WordSuggestionDbHelper(TalGolInputMethodService.this);
            }
            try {
                return wordDbHelper.isWordInDictionary(lang, word);
            } catch (Exception ignored) {
                return true;
            }
        }

        @JavascriptInterface
        public boolean addUserWord(String lang, String word) {
            if (wordDbHelper == null) {
                wordDbHelper = new WordSuggestionDbHelper(TalGolInputMethodService.this);
            }
            try {
                return wordDbHelper.addUserWord(lang, word);
            } catch (Exception ignored) {
                return false;
            }
        }

        @JavascriptInterface
        public void setFloatingBounds(
                boolean floating,
                float leftCss,
                float topCss,
                float rightCss,
                float bottomCss,
                float viewportW,
                float viewportH
        ) {
            mainHandler.post(() -> {
                if (imeWebView == null) return;
                boolean modeChanged = (floatingActive != floating);
                floatingActive = floating;

                int defaultDockedHeight = Math.round(350 * getResources().getDisplayMetrics().density);
                int dockedHeight = currentDockedHeightPx > 0 ? currentDockedHeightPx : defaultDockedHeight;
                int screenHeight = getResources().getDisplayMetrics().heightPixels;
                ViewGroup.LayoutParams lp = imeWebView.getLayoutParams();
                int targetHeight = floating ? screenHeight : dockedHeight;

                if (lp != null && lp.height != targetHeight) {
                    lp.height = targetHeight;
                    imeWebView.setLayoutParams(lp);
                }

                if (floating && rightCss > leftCss && bottomCss > topCss) {
                    int[] loc = new int[2];
                    imeWebView.getLocationInWindow(loc);
                    float density = getResources().getDisplayMetrics().density;
                    float scaleX = (viewportW > 0 && imeWebView.getWidth() > 0)
                            ? (imeWebView.getWidth() / viewportW)
                            : density;
                    float scaleY = (viewportH > 0 && imeWebView.getHeight() > 0)
                            ? (imeWebView.getHeight() / viewportH)
                            : density;

                    int l = loc[0] + Math.round(leftCss * scaleX);
                    int t = loc[1] + Math.round(topCss * scaleY);
                    int r = loc[0] + Math.round(rightCss * scaleX);
                    int b = loc[1] + Math.round(bottomCss * scaleY);
                    floatingTouchableRect.set(l, t, r, b);
                } else {
                    floatingTouchableRect.setEmpty();
                }

                if (modeChanged || floating) {
                    imeWebView.requestLayout();
                }
            });
        }

        @JavascriptInterface
        public void setDockedHeight(float heightCss, float viewportH) {
            mainHandler.post(() -> {
                if (imeWebView == null || floatingActive || heightCss <= 0f) return;
                float density = getResources().getDisplayMetrics().density;
                int screenH = getResources().getDisplayMetrics().heightPixels;
                int minH = Math.round(140 * density);
                int maxH = Math.round(screenH * 0.88f);
                int computed = Math.max(minH, Math.min(maxH, Math.round(heightCss * density)));

                if (Math.abs(computed - currentDockedHeightPx) >= 2) {
                    currentDockedHeightPx = computed;
                    ViewGroup.LayoutParams lp = imeWebView.getLayoutParams();
                    if (lp != null && lp.height != computed) {
                        lp.height = computed;
                        imeWebView.setLayoutParams(lp);
                        imeWebView.requestLayout();
                    }
                }
            });
        }
    }
}
