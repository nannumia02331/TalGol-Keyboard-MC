package com.talgol.keyboard;

import android.content.Context;
import android.net.Uri;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

public final class LocalAssetHelper {

    public static final String ASSET_HOST = "appassets.androidplatform.net";
    public static final String BASE_URL = "https://" + ASSET_HOST + "/index.html";
    public static final String IME_URL = "https://" + ASSET_HOST + "/index.html?mode=ime";

    private LocalAssetHelper() {}

    public static WebResourceResponse intercept(Context context, WebResourceRequest request) {
        Uri uri = request.getUrl();
        if (uri == null || !ASSET_HOST.equalsIgnoreCase(uri.getHost())) {
            return null;
        }

        String rawPath = uri.getPath();
        if (rawPath == null || rawPath.isEmpty() || "/".equals(rawPath)) {
            rawPath = "index.html";
        } else if (rawPath.startsWith("/")) {
            rawPath = rawPath.substring(1);
        }

        if (rawPath.contains("..")) {
            return null;
        }

        InputStream stream = openAssetOrFallback(context, rawPath);
        if (stream == null) {
            return null;
        }

        String effectivePath = rawPath;
        if (!rawPath.contains(".")) {
            effectivePath = "index.html";
        }

        Map<String, String> headers = new HashMap<>();
        headers.put("Access-Control-Allow-Origin", "*");
        headers.put("Cache-Control", "no-cache");

        return new WebResourceResponse(
                guessMimeType(effectivePath),
                "UTF-8",
                200,
                "OK",
                headers,
                stream
        );
    }

    private static InputStream openAssetOrFallback(Context context, String assetSubPath) {
        try {
            return context.getAssets().open("public/" + assetSubPath);
        } catch (IOException ignored) {
            if (!assetSubPath.contains(".")) {
                try {
                    return context.getAssets().open("public/index.html");
                } catch (IOException ignoredAgain) {
                    return null;
                }
            }
            return null;
        }
    }

    private static String guessMimeType(String path) {
        String lower = path.toLowerCase(Locale.ROOT);
        if (lower.endsWith(".html") || lower.endsWith(".htm")) return "text/html";
        if (lower.endsWith(".js") || lower.endsWith(".mjs")) return "application/javascript";
        if (lower.endsWith(".css")) return "text/css";
        if (lower.endsWith(".json")) return "application/json";
        if (lower.endsWith(".svg")) return "image/svg+xml";
        if (lower.endsWith(".png")) return "image/png";
        if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
        if (lower.endsWith(".webp")) return "image/webp";
        if (lower.endsWith(".gif")) return "image/gif";
        if (lower.endsWith(".woff2")) return "font/woff2";
        if (lower.endsWith(".woff")) return "font/woff";
        if (lower.endsWith(".ttf")) return "font/ttf";
        if (lower.endsWith(".wav")) return "audio/wav";
        if (lower.endsWith(".mp3")) return "audio/mpeg";
        if (lower.endsWith(".ogg")) return "audio/ogg";
        if (lower.endsWith(".wasm")) return "application/wasm";
        return "application/octet-stream";
    }
}
