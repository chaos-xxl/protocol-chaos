package dev.fangcun.corner;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.util.AtomicFile;
import android.util.Base64;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.*;
import java.nio.charset.StandardCharsets;

// 只保存本人选定的视图。三张照片与绘图文件一起替换，避免新照片点开后回到旧岛。
final class Scenery {
    static final int ISLAND = 256 * 1024, NOTES = 8 * 1024 * 1024;
    static final String[] MODES = {"sun", "rain", "snow"};
    private static final int PHOTO = 1024 * 1024;
    private static AtomicFile store(Context c) {
        return new AtomicFile(new File(c.getNoBackupFilesDir(), "corner.dat"));
    }
    static int index(String s) {
        for (int i = 0; i < MODES.length; i++) if (MODES[i].equals(s)) return i;
        return 0;
    }
    static int weather(Context c) {
        return index(c.getSharedPreferences("corner", 0).getString("weather", "sun"));
    }
    static void choose(Context c, int i) {
        c.getSharedPreferences("corner", 0).edit().putString("weather", MODES[i]).apply();
    }
    static synchronized void forget(Context c) {
        store(c).delete();
        choose(c, 0);
    }
    static synchronized boolean exists(Context c) {
        return store(c).getBaseFile().isFile();
    }

    static Bitmap photo(byte[] data) throws IOException {
        BitmapFactory.Options info = new BitmapFactory.Options();
        info.inJustDecodeBounds = true;
        BitmapFactory.decodeByteArray(data, 0, data.length, info);
        if (info.outWidth != 480 || info.outHeight != 400 || !"image/png".equals(info.outMimeType)) throw new IOException();
        Bitmap result = BitmapFactory.decodeByteArray(data, 0, data.length);
        if (result == null) throw new IOException();
        return result;
    }
    static synchronized void save(Context c, String payload) throws Exception {
        JSONObject set = new JSONObject(payload);
        byte[] island = set.getString("island").getBytes(StandardCharsets.UTF_8);
        JSONArray pictures = set.getJSONArray("pictures");
        if (island.length < 1 || island.length > ISLAND || pictures.length() != 3) throw new IOException();
        AtomicFile file = store(c);
        FileOutputStream stream = file.startWrite();
        try {
            DataOutputStream out = new DataOutputStream(stream);
            out.writeInt(island.length); out.write(island);
            for (int i = 0; i < 3; i++) {
                byte[] png = Base64.decode(pictures.getString(i), Base64.DEFAULT);
                if (png.length == 0 || png.length > PHOTO) throw new IOException();
                photo(png).recycle();
                out.writeInt(png.length); out.write(png);
            }
            out.flush();
            file.finishWrite(stream);
        } catch (Exception e) {
            file.failWrite(stream);
            throw e;
        }
        choose(c, index(set.optString("weather")));
    }
    // 第零段是绘图数据。切天气只取选中的一帧，不唤醒 WebView。
    private static synchronized byte[] read(Context c, int which) throws IOException {
        try (DataInputStream in = new DataInputStream(store(c).openRead())) {
            for (int i = 0; i <= which; i++) {
                int n = in.readInt();
                if (n <= 0 || n > (i == 0 ? ISLAND : PHOTO)) throw new IOException();
                if (i == which) { byte[] buffer = new byte[n]; in.readFully(buffer); return buffer; }
                if (in.skipBytes(n) != n) throw new IOException();
            }
        }
        throw new IOException();
    }
    static String island(Context c) {
        try { return new String(read(c, 0), StandardCharsets.UTF_8); }
        catch (IOException ex) { return ""; }
    }
    static Bitmap current(Context c, int key) {
        try { return photo(read(c, 1 + key)); }
        catch (IOException ex) { return null; }
    }
}
