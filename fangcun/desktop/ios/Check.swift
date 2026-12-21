// 本机读写检查。只在临时目录生成风景副本，不使用应用的共享目录。
import Foundation

@main
enum Check {
    static func main() throws {
        let fixture = URL(fileURLWithPath: CommandLine.arguments[1])
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent("OpenWorld-" + UUID().uuidString)
        defer { try? FileManager.default.removeItem(at: directory) }
        let store = Scenery(directory: directory)
        let png = try Data(contentsOf: fixture.appendingPathComponent("Preview.png"))
        let island = try String(contentsOf: fixture.appendingPathComponent("sample.island"), encoding: .utf8)
        let pictures = Array(repeating: png.base64EncodedString(), count: 3)
        func save(_ list: [String], _ text: String, _ weather: String) throws {
            let body: [String: Any] = ["island": text, "pictures": list, "weather": weather]
            let bytes = try JSONSerialization.data(withJSONObject: body)
            try store.save(String(decoding: bytes, as: UTF8.self))
        }
        precondition(store.read() == nil)
        try save(pictures, island, "snow")
        let first = store.read()!
        precondition(first.image?.width == 480 && first.sky == .snow && first.island == island)
        try store.choose(.rain, for: first.revision)
        precondition(store.read()?.sky == .rain)
        for (list, text) in [
            ([], island), (["YQ==", "YQ==", "YQ=="], island),
            (pictures, "{\"format\":\"fangcun-island-1\",\"title\":\"不应保存\"}"),
            (pictures, String(repeating: "0", count: Scenery.islandLimit + 10)),
        ] {
            do { try save(list, text, "sun"); fatalError("无效数据替换了风景") } catch {}
            precondition(store.read()?.revision == first.revision && store.read()?.sky == .rain)
        }
        let source = try JSONSerialization.jsonObject(with: Data(island.utf8)) as! [String: Any]
        func withRooms(_ count: Any, paired: Bool = true) throws -> String {
            var data = source
            if paired { data["pair"] = UUID().uuidString.lowercased() }
            data["rooms"] = count
            return String(decoding: try JSONSerialization.data(withJSONObject: data), as: UTF8.self)
        }
        for count in 0...3 {
            let text = try withRooms(count)
            try save(pictures, text, "rain")
            precondition(store.read()?.island == text)
        }
        let keep = store.read()!.revision
        for bad in try [withRooms(1, paired: false), withRooms(-1), withRooms(4), withRooms(true),
                        withRooms(1.5), withRooms("1"), withRooms(NSNull())] {
            do { try save(pictures, bad, "sun"); fatalError("无效洞室数替换了风景") } catch {}
            precondition(store.read()?.revision == keep)
        }
        try save(pictures, island, "wind")
        try store.choose(.snow, for: first.revision)
        let second = store.read()!
        precondition(second.revision != first.revision && second.sky == .sun)
        try store.forget()
        try store.choose(.rain, for: second.revision)
        precondition(store.read() == nil)
        try store.forget()
        print("共享目录读写、配对洞室数、旧按钮、无效图像、清空均通过。")
    }
}
