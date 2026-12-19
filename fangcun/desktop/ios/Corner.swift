import SwiftUI
import WidgetKit

// 时间线只包含一张无字风景。预览图库始终用内置海湾。
struct IslandEntry: TimelineEntry {
    let date = Date()
    let sky: Sky
    let revision: UUID?
    let image: CGImage?

    static func preview() -> IslandEntry {
        let data = Bundle.main.url(forResource: "Preview", withExtension: "png").flatMap { try? Data(contentsOf: $0) }
        return IslandEntry(sky: .sun, revision: nil, image: data.flatMap(Scenery.image))
    }
}

struct IslandTimeline: TimelineProvider {
    func placeholder(in context: Context) -> IslandEntry { .preview() }
    func getSnapshot(in context: Context, completion: @escaping (IslandEntry) -> Void) {
        completion(context.isPreview ? .preview() : current())
    }
    func getTimeline(in context: Context, completion: @escaping (Timeline<IslandEntry>) -> Void) {
        completion(Timeline(entries: [current()], policy: .never))
    }
    private func current() -> IslandEntry {
        guard let view = Scenery.shared?.read(), let image = view.image else { return .preview() }
        return IslandEntry(sky: view.sky, revision: view.revision, image: image)
    }
}

struct Backdrop: View {
    let sky: Sky
    var body: some View {
        let top = sky == .sun ? Color(red: 1, green: 0.95, blue: 0.84) :
            sky == .rain ? Color(red: 0.74, green: 0.85, blue: 0.85) : Color(red: 0.82, green: 0.9, blue: 0.97)
        LinearGradient(colors: [top, Color(red: 1, green: 0.98, blue: 0.94)], startPoint: .topLeading, endPoint: .bottomTrailing)
    }
}

struct IslandFace: View {
    let entry: IslandEntry
    let wide: Bool
    private let ink = Color(red: 0.10, green: 0.28, blue: 0.24)

    @ViewBuilder private var artwork: some View {
        if let picture = entry.image {
            Image(decorative: picture, scale: 1)
                .resizable().scaledToFit().privacySensitive(entry.revision != nil)
                .accessibilityLabel("回到小岛")
        } else {
            Image(systemName: "mountain.2.fill").font(.system(size: 42)).foregroundStyle(ink)
        }
    }

    private var controls: some View {
        HStack(spacing: 1) {
            if let revision = entry.revision {
                ForEach(Sky.allCases, id: \.rawValue) { sky in
                    let current = entry.sky == sky
                    Button(intent: ChangeWeather(sky, for: revision)) {
                        Image(systemName: sky.icon).font(.system(size: 16, weight: .semibold))
                            .foregroundStyle(current ? .white : ink)
                            .frame(maxWidth: 39, maxHeight: .infinity)
                            .background(current ? ink : Color.clear, in: Capsule())
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel(sky.name + (current ? "，当前天气" : ""))
                }
            } else {
                Text("选一座岛").font(.system(size: 13, weight: .semibold)).foregroundStyle(ink)
                    .padding(.horizontal, 14)
            }
        }
        .padding(3).frame(height: wide ? 44 : 38).background(.white.opacity(0.88), in: Capsule())
    }

    var body: some View {
        if wide {
            HStack(spacing: 4) {
                artwork.frame(maxWidth: .infinity)
                VStack(spacing: 11) {
                    Text(entry.revision == nil ? "方寸" : entry.sky.name)
                        .font(.system(size: 23, weight: .bold, design: .rounded))
                    Text(entry.revision == nil ? "点岛，选一处风景" : "轻点小岛，回去看看")
                        .font(.system(size: 12)).lineLimit(1).minimumScaleFactor(0.75)
                    controls
                }
                .foregroundStyle(ink).frame(width: 124)
            }
            .padding(.leading, 5).padding(.trailing, 14).padding(.vertical, 6)
        } else {
            VStack(spacing: 0) {
                artwork.frame(maxHeight: .infinity)
                controls
            }
            .padding(.horizontal, 7).padding(.top, 1).padding(.bottom, 7)
        }
    }
}

struct WidgetFace: View {
    @Environment(\.widgetFamily) var family
    let entry: IslandEntry
    var body: some View {
        IslandFace(entry: entry, wide: family == .systemMedium)
            .containerBackground(for: .widget) { Backdrop(sky: entry.sky) }
            .widgetURL(Scenery.openLink)
    }
}

@main
struct OpenWorldWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "OpenWorldIsland", provider: IslandTimeline()) { entry in
            WidgetFace(entry: entry)
        }
        .configurationDisplayName("方寸小岛")
        .description("点晴雨雪换景，点岛回到这座小世界。")
        .supportedFamilies([.systemSmall, .systemMedium])
        .contentMarginsDisabled()
    }
}
