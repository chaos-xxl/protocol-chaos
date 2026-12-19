import Foundation
import SwiftUI
import UniformTypeIdentifiers
import WebKit
import WidgetKit

struct CopyFile: FileDocument {
    static var island: UTType {
        guard let identifier = Bundle.main.bundleIdentifier else { return .data }
        return UTType(exportedAs: identifier + ".island", conformingTo: .data)
    }
    static var readableContentTypes: [UTType] { [.data, .json, .png, island] }
    let kind: String
    let bytes: Data
    var type: UTType { kind == "notes" ? .json : kind == "image" ? .png : Self.island }
    var name: String { kind == "notes" ? "fangcun.notes.local.json" : kind == "image" ? "fangcun.png" : "fangcun.island" }

    init?(kind: String, text: String) {
        self.kind = kind
        if kind == "image" {
            guard let data = Data(base64Encoded: text) else { return nil }
            bytes = data
        } else {
            bytes = Data(text.utf8)
        }
    }
    init(configuration: ReadConfiguration) throws {
        guard let data = configuration.file.regularFileContents else { throw Scenery.Problem.invalid }
        bytes = data
        kind = configuration.contentType == .png ? "image" : configuration.contentType == .json ? "notes" : "export"
    }
    func fileWrapper(configuration: WriteConfiguration) throws -> FileWrapper {
        FileWrapper(regularFileWithContents: bytes)
    }
}

struct Question: Identifiable {
    let id = UUID()
    let title: String, body: String
    var button: String?
    var accept: (() -> Void)?
}

@MainActor
private final class Port: NSObject, WKScriptMessageHandler {
    weak var phone: IslandPhone?
    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, let text = message.body as? String else { return }
        phone?.receive(text)
    }
}

// 只有内置文件能连接到这个消息入口。外部文件只作为参数传给相同的绘图校验器。
@MainActor
final class IslandPhone: NSObject, ObservableObject, WKNavigationDelegate {
    let web: WKWebView
    @Published var question: Question?
    @Published var importing = false
    @Published var exporting = false
    @Published var output: CopyFile?
    @Published private(set) var loading = true
    private let store: Scenery?
    private let resource: URL?
    private var page: URL?
    private var start = ""
    private var displayed: UUID?
    private var pending: Scenery.ViewData?
    private var awake = true, capture = false, visitLater = false
    private var task = 0, response = 0
    private var input = "open"

    init(store: Scenery? = .shared, page: URL? = Bundle.main.url(forResource: "Harbor", withExtension: "html")) {
        self.store = store
        resource = page
        let link = Port(), config = WKWebViewConfiguration()
        config.websiteDataStore = .nonPersistent()
        config.preferences.javaScriptCanOpenWindowsAutomatically = false
        config.userContentController.add(link, name: "corner")
        web = WKWebView(frame: .zero, configuration: config)
        super.init()
        link.phone = self
        web.navigationDelegate = self
        web.allowsBackForwardNavigationGestures = false
    }

    func openFirst() {
        if task == 0 {
            let saved = store?.read()
            load(saved?.island ?? "", pinned: saved)
        }
    }
    private func load(_ text: String, pinned: Scenery.ViewData? = nil) {
        guard let resource, var parts = URLComponents(url: resource, resolvingAgainstBaseURL: false) else {
            inform("缺少离线页面", "请检查项目里的 Harbor.html。")
            return
        }
        parts.query = "world=diver&lite=1&t=3" + (pinned.map { "&weather=" + $0.sky.rawValue } ?? "")
        guard let url = parts.url else { return }
        start = text
        loading = true
        page = url
        pending = nil
        displayed = pinned?.revision
        task += 1
        let turn = task
        web.loadFileURL(url, allowingReadAccessTo: resource)
        DispatchQueue.main.asyncAfter(deadline: .now() + 28) { [weak self] in
            if let self, self.task == turn && self.loading { self.failed() }
        }
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        let url = action.request.url
        let local = action.targetFrame?.isMainFrame == true && url?.isFileURL == true &&
            url?.standardizedFileURL.path == resource?.standardizedFileURL.path && url?.query == page?.query
        decisionHandler(local ? .allow : .cancel)
    }
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { failed() }
    func webView(_ webView: WKWebView, didFailProvisionalNavigation nav: WKNavigation!, withError error: Error) {
        if (error as NSError).code != NSURLErrorCancelled { failed() }
    }
    private func failed() {
        capture = false
        question = Question(title: "这次没能画出小岛", body: "可以回到预置海湾。未另存的内容可能已经丢失。",
                            button: "回海湾") { [weak self] in self?.load("") }
    }

    func active(_ on: Bool) {
        awake = on
        send(on ? "wake" : "sleep")
    }
    func visit(_ url: URL) {
        guard url == Scenery.openLink else { return }
        if loading { visitLater = true; return }
        guard let scene = store?.read() else {
            inform("选一座岛", "点「我的岛」可以把眼前的风景放到桌面。")
            return
        }
        if scene.revision == displayed {
            send("weather", scene.sky.rawValue)
        } else {
            pending = scene
            send("open", scene.island)
        }
    }
    func send(_ job: String, _ text: String = "") {
        guard !loading || job == "start" else { return }
        web.callAsyncJavaScript("window.__fcDesk.receive(job, text)", arguments: ["job": job, "text": text],
                                in: nil, in: .page) { [weak self] result in
            if case .failure = result, job == "widget" {
                self?.capture = false
                self?.inform("未能生成组件风景", "请稍后再试。")
            }
        }
    }
    private func inform(_ title: String, _ body: String) {
        question = Question(title: title, body: body)
    }
    fileprivate func receive(_ message: String) {
        let packet = message.split(separator: "\n", maxSplits: 1, omittingEmptySubsequences: false)
        guard let job = packet.first else { return }
        let value = packet.count == 2 ? String(packet[1]) : ""
        switch job {
        case "ready":
            if loading { send("start", start) }
        case "painted":
            loading = false
            start = ""
            if !awake { send("sleep") }
            if visitLater { visitLater = false; visit(Scenery.openLink) }
        case "invalid":
            capture = false
            pending = nil
            inform("无法载入风景", "请选从方寸另存的 .island 文件。")
        case "choose", "records":
            input = job == "choose" ? "open" : "records"
            response = task
            importing = true
        case "switch", "confirm":
            let saved = pending
            pending = nil
            if job == "switch" { load(value, pinned: saved); return }
            question = Question(title: "还有未保存的内容", body: "换岛会移除这一页的编辑。可以先返回保存小清单。",
                                button: "仍要换岛") { [weak self] in self?.load(value, pinned: saved) }
        case "export", "image", "notes":
            guard let copy = CopyFile(kind: String(job), text: value) else {
                inform("没有导出", "暂时无法生成这份文件。"); return
            }
            output = copy
            response = task
            exporting = true
        case "widget":
            guard !capture else { return }
            question = Question(title: "用这座岛更新桌面？", body: "组件会显示风景和物件，旁人也能看到。下次打开也会回到这里。文字请另存小清单。",
                                button: "更新风景") { [weak self] in
                self?.capture = true
                self?.send("widget")
            }
        case "snapshot":
            if capture { share(value) }
        case "forget":
            guard !capture else { return }
            question = Question(title: "清除桌面风景？", body: "组件会恢复为预置图。保留本页和原文件。", button: "清除") { [weak self] in
                guard let self else { return }
                do {
                    guard let store = self.store else { throw Scenery.Problem.noContainer }
                    try store.forget()
                    self.displayed = nil
                    WidgetCenter.shared.reloadTimelines(ofKind: "OpenWorldIsland")
                } catch { self.inform("没有清除", "请检查共享目录。") }
            }
        default: break
        }
    }

    private func share(_ text: String) {
        let turn = task
        let files = store
        Task {
            defer { capture = false }
            do {
                let rev = try await Task.detached(priority: .userInitiated) {
                    guard let files else { throw Scenery.Problem.noContainer }
                    try files.save(text)
                    return files.read()?.revision
                }.value
                if turn == task { displayed = rev }
                WidgetCenter.shared.reloadTimelines(ofKind: "OpenWorldIsland")
                inform("组件风景已准备好", "第一次使用时，长按主屏幕空白处，添加「方寸小岛」小组件。下次点岛就能回来。")
            } catch { inform("未能更新风景", "请检查应用和组件是否有同一 App Group 的权限，以及剩余空间。") }
        }
    }

    func opened(_ result: Result<URL, Error>) {
        guard case .success(let url) = result else { return }
        let job = input, turn = response
        Task {
            do {
                let value = try await Task.detached(priority: .userInitiated) {
                    let acquired = url.startAccessingSecurityScopedResource()
                    defer { if acquired { url.stopAccessingSecurityScopedResource() } }
                    let file = try FileHandle(forReadingFrom: url)
                    defer { try? file.close() }
                    let limit = job == "open" ? Scenery.islandLimit : Scenery.recordLimit
                    guard let data = try file.read(upToCount: limit + 1), data.count <= limit,
                          var text = String(data: data, encoding: .utf8) else { throw Scenery.Problem.invalid }
                    if text.first == "\u{FEFF}" { text.removeFirst() }
                    return text
                }.value
                if turn == task { send(job, value) }
            } catch { inform("没有载入文件", "文件太大或不可读。当前的岛没有改变。") }
        }
    }
    func saved(_ result: Result<URL, Error>) {
        defer { output = nil }
        switch result {
        case .success:
            if response == task, let output, output.kind == "notes" {
                send("saved", String(decoding: output.bytes, as: UTF8.self))
                inform("已另存小清单", "这份文件含有文字。请留意你选的存储位置。")
            }
        case .failure(let error):
            if (error as NSError).code != NSUserCancelledError { inform("没有另存文件", "可以重新选择位置。") }
        }
    }
}
