package dev.fangcun.corner;

import android.app.*;
import android.appwidget.AppWidgetManager;
import android.content.*;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import android.window.OnBackInvokedDispatcher;
import org.json.JSONObject;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

// 唯一一个 Activity。只有本地的 Harbor 页面有消息入口，文件始终交给系统选取器。
public final class Island extends Activity {
    private static final String PAGE = "https://harbor.invalid/Harbor.html?world=diver&t=3&lite=1";
    private static final int OPEN = 1, RECORDS = 2, IMPORT = 3, SAVE = 4;
    private final ExecutorService files = Executors.newSingleThreadExecutor();
    private WebView web;
    private FrameLayout root;
    private String html, data = "", saveKind, saveBody;
    private boolean loaded, stopped, leaving, capturing, showingPin, revisit, waiting;
    private int generation;
    private ValueCallback<Uri[]> picker;

    @Override public void onCreate(Bundle saved) {
        super.onCreate(saved);
        if (Build.VERSION.SDK_INT >= 33) {
            setRecentsScreenshotEnabled(false);
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        }
        root = new FrameLayout(this);
        root.setBackgroundColor(0xffefe9e1);
        setContentView(root);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((v, window) -> {
                Insets i = window.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            });
            root.requestApplyInsets();
        }
        try (InputStream in = getAssets().open("Harbor.html")) {
            html = new String(read(in, 4 * 1024 * 1024), StandardCharsets.UTF_8);
        } catch (IOException e) { toast("离线页不可用，请检查安装包。"); finish(); return; }
        createView();
        String initial = Scenery.island(this);
        load(initial, !initial.isEmpty());
    }

    private void createView() {
        web = new WebView(this);
        web.setBackgroundColor(Color.TRANSPARENT);
        web.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS);
        web.setSaveEnabled(false);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBlockNetworkLoads(true);
        settings.setDomStorageEnabled(false);
        settings.setSupportMultipleWindows(false);
        settings.setCacheMode(WebSettings.LOAD_NO_CACHE);
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest request) { return true; }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest request) {
                // loadDataWithBaseURL 在部分 WebView 中也会经过这里，页面和内嵌内容使用 data:。
                if ("data".equals(request.getUrl().getScheme())) return null;
                return new WebResourceResponse("text/plain", "UTF-8", 403, "Local only", null,
                    new ByteArrayInputStream(new byte[0]));
            }
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail detail) {
                if (web == v) { destroyView(); failure(); }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> result, FileChooserParams params) {
                if (v != web || !loaded || waiting) { result.onReceiveValue(null); return true; }
                picker = result;
                choose(IMPORT);
                return true;
            }
        });
        web.addJavascriptInterface(new Port(), "Fangcun");
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
    }

    private void load(String island, boolean pinned) {
        showingPin = pinned;
        data = island; String sky = pinned ? Scenery.MODES[Scenery.weather(this)] : "";
        loaded = false; leaving = false; revisit = false;
        int now = ++generation;
        String url = PAGE + (sky.isEmpty() ? "" : "&weather=" + sky);
        web.loadDataWithBaseURL(url, html, "text/html", "UTF-8", url);
        root.postDelayed(() -> { if (alive() && !loaded && generation == now) failure(); }, 30000);
    }
    private void failure() {
        if (isDestroyed() || isFinishing()) return;
        new AlertDialog.Builder(this).setTitle("没能画出小岛")
            .setMessage("需要支持 WebGL 2 的系统 WebView。可以先试试预置海湾。")
            .setPositiveButton("重试海湾", (d, i) -> { if (web == null) createView(); load("", false); })
            .setNegativeButton("退出", (d, i) -> finish()).setCancelable(false).show();
    }
    private void destroyView() {
        generation++; loaded = false;
        if (web == null) return;
        root.removeView(web);
        web.removeJavascriptInterface("Fangcun");
        web.destroy(); web = null;
    }
    private boolean alive() { return web != null && !isFinishing() && !isDestroyed(); }
    private void toast(String s) { if (!isDestroyed()) Toast.makeText(this, s, Toast.LENGTH_SHORT).show(); }
    private void send(String name) { send(name, ""); }
    private void send(String name, String text) {
        if (alive() && (loaded || name.equals("start")))
            web.evaluateJavascript("window.__fcDesk.receive(" + JSONObject.quote(name) + "," + JSONObject.quote(text) + ")", null);
    }

    private final class Port {
        @JavascriptInterface public void postMessage(String packet) {
            if (packet == null || packet.length() > 36 * 1024 * 1024) return;
            runOnUiThread(() -> {
                if (!alive()) return;
                int at = packet.indexOf('\n');
                receive(at < 0 ? packet : packet.substring(0, at), at < 0 ? "" : packet.substring(at + 1));
            });
        }
    }

    private void receive(String job, String text) {
        if (job.equals("ready")) { send("start", data); return; }
        if (job.equals("painted")) {
            loaded = true;
            if (stopped) send("sleep");
            return;
        }
        if (job.equals("invalid")) {
            capturing = false; revisit = false;
            toast("无法识别这份风景，请选方寸导出的 .island 文件。"); return;
        }
        if (!loaded) return;
        switch (job) {
            case "choose": choose(OPEN); break;
            case "records": choose(RECORDS); break;
            case "switch": load(text, revisit); break;
            case "confirm":
                boolean go = revisit; revisit = false;
                confirm("还有未保存的内容", "换岛会移除本次编辑。也可以先回去保存小清单。",
                    "仍要换岛", () -> load(text, go));
                break;
            case "widget": askPin(); break;
            case "snapshot": if (capturing) store(text); break;
            case "forget":
                confirm("清除桌面风景？", "所有组件都会恢复预置图。本页和原文件保留。",
                    "清除", () -> { Scenery.forget(this); showingPin = false; Corner.refresh(this); toast("已清除桌面副本"); });
                break;
            case "export": case "image": case "notes": save(job, text); break;
            case "handled": leaving = false; break;
            case "draft":
                leaving = false;
                confirm("放弃这句话？", "还没放上岛。返回可以接着写。", "放弃", () -> send("discard"));
                break;
            case "closed": if (leaving) finish(); break;
            case "dirty":
                if (leaving) {
                    leaving = false;
                    confirm("小清单还没保存", "退出后本次编辑会丢失。可以先保存小清单。",
                        "仍要退出", this::finish);
                }
                break;
        }
    }

    private void confirm(String title, String message, String action, Runnable ok) {
        new AlertDialog.Builder(this).setTitle(title).setMessage(message)
            .setPositiveButton(action, (d, i) -> ok.run()).setNegativeButton("返回", null).show();
    }
    private void askPin() {
        if (capturing) return;
        confirm("把这座岛放到桌面？",
            "桌面会显示风景和物件，旁人也能看到。文字留在本页。已有的方寸组件会一起更新，下次打开也会回到这里。",
            "放到桌面", () -> {
                capturing = true;
                send("widget");
            });
    }
    private void store(String text) {
        final int now = generation;
        files.execute(() -> {
            try {
                Scenery.save(this, text);
                runOnUiThread(() -> {
                    capturing = false;
                    if (now == generation) showingPin = true;
                    if (Corner.ids(this).length > 0) {
                        Corner.refresh(this); toast("桌面风景已更新"); return;
                    }
                    AppWidgetManager manager = AppWidgetManager.getInstance(this);
                    if (alive() && !stopped && manager.isRequestPinAppWidgetSupported()) {
                        try {
                            // 确认页用刚选的岛。系统公共组件库仍只展示预置风景。
                            Bundle options = new Bundle();
                            options.putParcelable(AppWidgetManager.EXTRA_APPWIDGET_PREVIEW, Corner.view(this));
                            if (manager.requestPinAppWidget(new ComponentName(this, Corner.class), options, null)) return;
                        } catch (IllegalStateException ignored) { }
                    }
                    toast("已记住这座岛，长按桌面添加「方寸小岛」组件");
                });
            } catch (Exception e) {
                runOnUiThread(() -> { capturing = false; toast("没有完成更新，请检查可用空间。"); });
            }
        });
    }
    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        if (!Corner.VISIT.equals(intent.getAction()) || !loaded) return;
        String copy = Scenery.island(this);
        if (copy.isEmpty()) { toast("点「我的岛」可更新桌面风景"); return; }
        if (showingPin) send("weather", Scenery.MODES[Scenery.weather(this)]);
        else { revisit = true; send("open", copy); }
    }

    private static byte[] read(InputStream source, int limit) throws IOException {
        if (source == null) throw new IOException();
        byte[] buffer = new byte[16384];
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        int count;
        while ((count = source.read(buffer)) >= 0) {
            if (out.size() + count > limit) throw new IOException();
            out.write(buffer, 0, count);
        }
        return out.toByteArray();
    }
    private void choose(int kind) {
        if (waiting) return;
        Intent pick = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
            .setType("*/*").putExtra(Intent.EXTRA_LOCAL_ONLY, true);
        launch(pick, kind);
    }
    private void save(String kind, String body) {
        if (waiting) return;
        saveKind = kind; saveBody = body;
        boolean photo = kind.equals("image"), note = kind.equals("notes");
        String name = photo ? "fangcun.png" : note ? "fangcun.notes.local.json" : "fangcun.island";
        Intent pick = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
            .setType(photo ? "image/png" : note ? "application/json" : "application/octet-stream")
            .putExtra(Intent.EXTRA_LOCAL_ONLY, true).putExtra(Intent.EXTRA_TITLE, name);
        launch(pick, SAVE);
    }
    private void launch(Intent pick, int kind) {
        waiting = true;
        try { startActivityForResult(pick, kind); }
        catch (ActivityNotFoundException e) {
            waiting = false;
            if (picker != null) { picker.onReceiveValue(null); picker = null; }
            saveBody = null;
            toast("这台设备没有可用的文件选取器。");
        }
    }
    @Override public void onActivityResult(int code, int result, Intent intent) {
        super.onActivityResult(code, result, intent);
        if (!waiting) return;
        waiting = false;
        Uri file = result == RESULT_OK && intent != null ? intent.getData() : null;
        boolean selected = file != null && "content".equals(file.getScheme());
        if (code == IMPORT) {
            if (picker != null) picker.onReceiveValue(selected ? new Uri[]{ file } : null);
            picker = null; return;
        }
        final String kind = saveKind, body = saveBody;
        saveBody = null;
        if (!selected) return;
        final int batch = generation;
        files.execute(() -> {
            try {
                if (code == SAVE) {
                    byte[] bytes = "image".equals(kind) ? Base64.decode(body, Base64.DEFAULT) : body.getBytes(StandardCharsets.UTF_8);
                    try (OutputStream out = getContentResolver().openOutputStream(file, "wt")) {
                        if (out == null) throw new IOException();
                        out.write(bytes);
                    }
                    runOnUiThread(() -> {
                        if (batch == generation && "notes".equals(kind)) send("saved", body);
                        toast("notes".equals(kind) ? "小清单含文字，请留在本机" : "已另存一份");
                    });
                } else if (code == OPEN || code == RECORDS) {
                    try (InputStream in = getContentResolver().openInputStream(file)) {
                        String value = new String(read(in, code == OPEN ? Scenery.ISLAND : Scenery.NOTES), StandardCharsets.UTF_8);
                        if (value.startsWith("\uFEFF")) value = value.substring(1);
                        final String text = value;
                        runOnUiThread(() -> { if (batch == generation) send(code == OPEN ? "open" : "records", text); });
                    }
                }
            } catch (Exception e) { runOnUiThread(() -> toast("文件不可用或太大，当前页面没有改变。")); }
        });
    }

    private void back() {
        if (!loaded) { finish(); return; }
        if (!leaving) { leaving = true; send("back"); }
    }
    @Override public void onBackPressed() { back(); }
    @Override public void onPause() {
        stopped = true;
        if (web != null) { send("sleep"); web.onPause(); }
        super.onPause();
    }
    @Override public void onResume() {
        super.onResume(); stopped = false;
        if (web != null) { web.onResume(); send("wake"); }
    }
    @Override public void onDestroy() {
        if (picker != null) { picker.onReceiveValue(null); picker = null; }
        files.shutdown();
        destroyView();
        super.onDestroy();
    }
}
