package dev.fangcun.corner;

import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.graphics.Bitmap;
import android.view.View;
import android.widget.RemoteViews;

// 组件不含文字记录，不定时刷新。点天气只切一张静帧，点小岛才进入绘制页面。
public final class Corner extends AppWidgetProvider {
    static final String VISIT = "dev.fangcun.corner.VISIT";
    private static final String SKY = "dev.fangcun.corner.SKY";
    private static final int FLAGS = PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE;
    static int[] ids(Context c) {
        return AppWidgetManager.getInstance(c).getAppWidgetIds(new ComponentName(c, Corner.class));
    }
    static void refresh(Context c) {
        render(c, AppWidgetManager.getInstance(c), ids(c));
    }
    private static void render(Context c, AppWidgetManager manager, int[] ids) {
        if (ids.length != 0) manager.updateAppWidget(ids, view(c));
    }
    static RemoteViews view(Context c) {
        RemoteViews ui = new RemoteViews(c.getPackageName(), R.layout.corner);
        Intent open = new Intent(c, Island.class).setAction(VISIT)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent visit = PendingIntent.getActivity(c, 0, open, FLAGS);
        ui.setOnClickPendingIntent(R.id.island, visit);
        ui.setOnClickPendingIntent(R.id.choose, visit);
        int pick = Scenery.weather(c);
        Bitmap image = Scenery.current(c, pick);
        ui.setViewVisibility(R.id.weather, image == null ? View.GONE : View.VISIBLE);
        ui.setViewVisibility(R.id.choose, image == null ? View.VISIBLE : View.GONE);
        if (image != null) {
            ui.setImageViewBitmap(R.id.island, image);
            int[] buttons = {R.id.sun, R.id.rain, R.id.snow};
            int[] names = {R.string.sun, R.string.rain, R.string.snow};
            for (int i = 0; i < buttons.length; i++) {
                Intent change = new Intent(c, Corner.class).setAction(SKY).putExtra("key", i);
                ui.setOnClickPendingIntent(buttons[i], PendingIntent.getBroadcast(c, i + 1, change, FLAGS));
                ui.setContentDescription(buttons[i], (i == pick ? "当前天气，" : "") + c.getString(names[i]));
                ui.setInt(buttons[i], "setBackgroundResource", i == pick ? R.drawable.active : 0);
            }
        } else {
            ui.setImageViewResource(R.id.island, R.drawable.preview);
        }
        return ui;
    }
    @Override public void onReceive(Context c, Intent intent) {
        if (SKY.equals(intent.getAction())) {
            int key = intent.getIntExtra("key", -1);
            if (key >= 0 && key < 3 && Scenery.exists(c)) { Scenery.choose(c, key); refresh(c); }
        } else super.onReceive(c, intent);
    }
    @Override public void onUpdate(Context c, AppWidgetManager manager, int[] ids) {
        render(c, manager, ids);
    }
}
