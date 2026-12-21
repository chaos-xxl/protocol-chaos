import Foundation
import ImageIO
import UniformTypeIdentifiers

// 手机和组件共享风景。配对记录和草稿不写进共享目录。
enum Sky: String, Codable, CaseIterable {
    case sun, rain, snow
    var name: String {
        switch self { case .sun: return "晴天"; case .rain: return "下雨"; case .snow: return "飘雪" }
    }
    var icon: String {
        switch self { case .sun: return "sun.max.fill"; case .rain: return "cloud.rain.fill"; case .snow: return "snowflake" }
    }
}

struct Scenery {
    static let openLink = URL(string: "fangcun-corner://island")!
    static let islandLimit = 256 * 1024
    static let recordLimit = 8 * 1024 * 1024
    static var shared: Scenery? {
        guard let group = Bundle.main.object(forInfoDictionaryKey: "FangcunGroup") as? String,
              let base = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: group) else { return nil }
        return Scenery(directory: base.appendingPathComponent("Library/Application Support/OpenWorld", isDirectory: true))
    }

    let directory: URL
    private var file: URL { directory.appendingPathComponent("view.plist") }
    private var dial: URL { directory.appendingPathComponent("weather.plist") }

    private struct Capture: Decodable {
        let island: String, weather: String
        let pictures: [Data]
    }
    struct ViewData: Codable {
        let revision: UUID, island: String
        let pictures: [Data]
        var sky: Sky
        var image: CGImage? {
            guard let index = Sky.allCases.firstIndex(of: sky), pictures.indices.contains(index) else { return nil }
            return Scenery.image(pictures[index])
        }
    }
    private struct Choice: Codable {
        let revision: UUID, sky: Sky
    }
    enum Problem: Error { case invalid, noContainer }

    static func image(_ data: Data) -> CGImage? {
        guard data.count <= 1024 * 1024, let input = CGImageSourceCreateWithData(data as CFData, nil),
              CGImageSourceGetType(input) == UTType.png.identifier as CFString,
              CGImageSourceGetCount(input) == 1,
              let info = CGImageSourceCopyPropertiesAtIndex(input, 0, nil) as? [CFString: Any],
              info[kCGImagePropertyPixelWidth] as? Int == 480, info[kCGImagePropertyPixelHeight] as? Int == 400
        else { return nil }
        return CGImageSourceCreateImageAtIndex(input, 0, nil)
    }

    // 先校验整组。编码和写入任一步失败，上一座岛仍可使用。
    func save(_ text: String) throws {
        guard text.utf8.count <= 6 * 1024 * 1024 else { throw Problem.invalid }
        let dto = try JSONDecoder().decode(Capture.self, from: Data(text.utf8))
        guard dto.island.utf8.count <= Self.islandLimit,
              let drawing = try JSONSerialization.jsonObject(with: Data(dto.island.utf8)) as? [String: Any],
              drawing["format"] as? String == "fangcun-island-1",
              drawing.keys.allSatisfy({ ["format", "world", "stock", "pair", "look", "rooms"].contains($0) }),
              dto.pictures.count == Sky.allCases.count, dto.pictures.allSatisfy({ Self.image($0) != nil })
        else { throw Problem.invalid }
        if let value = drawing["rooms"] {
            // 兼容没有数量的旧岛。JSON 的布尔值也能桥接为 Int，须单独排除。
            guard let pair = drawing["pair"] as? String, UUID(uuidString: pair) != nil,
                  CFGetTypeID(value as CFTypeRef) != CFBooleanGetTypeID(),
                  let rooms = value as? Int, (0...3).contains(rooms) else { throw Problem.invalid }
        }
        let view = ViewData(revision: UUID(), island: dto.island, pictures: dto.pictures, sky: Sky(rawValue: dto.weather) ?? .sun)
        var folder = directory
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        var attributes = URLResourceValues()
        attributes.isExcludedFromBackup = true
        try folder.setResourceValues(attributes)
        try PropertyListEncoder().encode(view).write(to: file, options: .atomic)
    }

    func read() -> ViewData? {
        guard let bytes = try? Data(contentsOf: file), bytes.count <= 4 * 1024 * 1024,
              var view = try? PropertyListDecoder().decode(ViewData.self, from: bytes),
              view.island.utf8.count <= Self.islandLimit, view.pictures.count == Sky.allCases.count else { return nil }
        if let setting = try? Data(contentsOf: dial),
           let pick = try? PropertyListDecoder().decode(Choice.self, from: setting), pick.revision == view.revision {
            view.sky = pick.sky
        }
        return view
    }

    func choose(_ sky: Sky, for revision: UUID) throws {
        // 用画面版本区分旧按钮。清空或重新选岛后，点旧按钮不会复原旧岛。
        guard read()?.revision == revision else { return }
        try PropertyListEncoder().encode(Choice(revision: revision, sky: sky)).write(to: dial, options: .atomic)
    }

    func forget() throws {
        for url in [file, dial] where FileManager.default.fileExists(atPath: url.path) {
            try FileManager.default.removeItem(at: url)
        }
    }
}
