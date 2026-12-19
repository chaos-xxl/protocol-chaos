import AppIntents
import Foundation

// 加进应用和扩展两个目标。点击后由 WidgetKit 重新读取时间线，不启动绘图页。
struct ChangeWeather: AppIntent {
    static var title: LocalizedStringResource = "更换小岛天气"
    static var isDiscoverable: Bool { false }

    @Parameter(title: "天气") var weather: String
    @Parameter(title: "画面版本") var version: String

    init() {}
    init(_ sky: Sky, for revision: UUID) {
        weather = sky.rawValue
        version = revision.uuidString
    }

    func perform() async throws -> some IntentResult {
        if let revision = UUID(uuidString: version), let sky = Sky(rawValue: weather) {
            try Scenery.shared?.choose(sky, for: revision)
        }
        return .result()
    }
}
