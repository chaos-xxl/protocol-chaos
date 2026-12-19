import AppKit
import Foundation
import UniformTypeIdentifiers
import WebKit

extension Harbor {
    // 参数交给 WebKit 传递，文件内容不插进 JavaScript 源码。
    func receive(_ job: String, _ text: String = "") {
        guard booted || job == "start" else { return }
        web.callAsyncJavaScript(
            "window.__fcDesk.receive(job, text)",
            arguments: ["job": job, "text": text], in: nil, in: .page
        ) { [weak self] result in
            if case .failure = result, let self, self.trial { self.fail("小窗没有收到操作 " + job) }
        }
    }

    func editMenu() {
        let main = NSMenu()
        let app = NSMenuItem()
        main.addItem(app)
        let base = NSMenu()
        base.addItem(withTitle: "退出方寸小岛", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        app.submenu = base
        let edit = NSMenuItem()
        main.addItem(edit)
        let other = NSMenu(title: "编辑")
        for (title, selector, key) in [
            ("剪切", "cut:", "x"), ("复制", "copy:", "c"), ("粘贴", "paste:", "v"),
            ("全选", "selectAll:", "a"), ("撤销", "undo:", "z"),
        ] {
            other.addItem(withTitle: title, action: NSSelectorFromString(selector), keyEquivalent: key)
        }
        edit.submenu = other
        NSApp.mainMenu = main
    }

    // 仅当手动选了「下次还看这座岛」才保存风景。自测根本不接触应用目录。
    var savedURL: URL {
        precondition(!trial)
        return FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("dev.fangcun.OpenWorld.Corner", isDirectory: true)
            .appendingPathComponent("view.island")
    }

    func store(_ value: String) {
        guard value.utf8.count <= 256 * 1024 else { return }
        if trial {
            pinnedForTest = value
            return
        }
        do {
            let file = savedURL
            try FileManager.default.createDirectory(
                at: file.deletingLastPathComponent(),
                withIntermediateDirectories: true, attributes: [.posixPermissions: 0o700])
            try Data(value.utf8).write(to: file, options: .atomic)
            payload = value
            inform("下次还看这座岛", "这台 Mac 只记住了风景和物件。个人记录仍需展开后手动载入。")
        } catch { inform("没有记住小岛", "请检查这台 Mac 的可用空间和文件权限。") }
    }

    @objc func pin() { receive("pin") }
    @objc func forget() {
        guard !trial else { return }
        do {
            if FileManager.default.fileExists(atPath: savedURL.path) { try FileManager.default.removeItem(at: savedURL) }
            inform("已忘记上次的岛", "下次启动会直接看到海湾。原来的小岛文件仍在。")
        } catch { inform("暂时无法清除副本", "请检查文件权限。") }
    }

    @objc func bay() { receive("bay") }
    @objc func forest() { receive("forest") }

    func inform(_ title: String, _ detail: String) {
        guard !trial else { return }
        let alert = NSAlert()
        alert.messageText = title
        alert.informativeText = detail
        alert.addButton(withTitle: "知道了")
        NSApp.activate(ignoringOtherApps: true)
        alert.runModal()
    }
    func confirmSwitch() -> Bool {
        let alert = NSAlert()
        alert.messageText = "还有内容没有另存"
        alert.informativeText = "换岛会关闭当前页面。要保留刚写的事，先回去保存小清单。"
        alert.addButton(withTitle: "回去保存")
        alert.addButton(withTitle: "直接换岛")
        NSApp.activate(ignoringOtherApps: true)
        let ok = alert.runModal() == .alertSecondButtonReturn
        if !ok { expand() }
        return ok
    }

    func read(_ file: URL, limit: Int) throws -> String {
        guard file.isFileURL else { throw CocoaError(.fileReadInvalidFileName) }
        let info = try file.resourceValues(forKeys: [.isRegularFileKey, .isSymbolicLinkKey, .fileSizeKey])
        guard info.isRegularFile == true, info.isSymbolicLink != true,
            let size = info.fileSize, size > 0, size <= limit
        else { throw CocoaError(.fileReadTooLarge) }
        return try String(contentsOf: file, encoding: .utf8)
    }

    func choose(_ note: Bool) -> URL? {
        let panel = NSOpenPanel()
        panel.title = note ? "选择配套的本机记录" : "打开方寸小岛"
        panel.prompt = note ? "只在本次查看" : "打开"
        panel.message = note ? "请选择和这座岛一起生成的 .local.json。" : "选择由方寸导出的 .island 文件，记录可在展开后另选。"
        panel.allowedContentTypes = [note ? .json : (UTType(filenameExtension: "island") ?? .data)]
        panel.canChooseDirectories = false
        panel.allowsMultipleSelection = false
        NSApp.activate(ignoringOtherApps: true)
        return panel.runModal() == .OK ? panel.url : nil
    }

    @objc func chooseIsland() {
        if let file = choose(false) { openFile(file) }
    }

    func openFile(_ file: URL) {
        do {
            let text = try read(file, limit: 256 * 1024)
            receive("open", text)
            if !visible { show() }
        } catch { inform("没有换岛", "请选择可读取的 .island 文件。") }
    }

    func chooseRecords() {
        guard !mini, let file = choose(true) else { return }
        do { receive("records", try read(file, limit: 8 * 1024 * 1024)) } catch {
            inform("没有载入记录", "请选择配套的 .local.json 文件。")
        }
    }

    func webView(
        _ webView: WKWebView, runOpenPanelWith parameters: WKOpenPanelParameters, initiatedByFrame frame: WKFrameInfo,
        completionHandler: @escaping ([URL]?) -> Void
    ) {
        guard !trial, frame.isMainFrame, webView === web, !mini else {
            completionHandler(nil)
            return
        }
        let panel = NSOpenPanel()
        panel.allowedContentTypes = [.json]
        panel.message = "选择要带到当前页面的小清单。"
        panel.allowsMultipleSelection = false
        panel.canChooseDirectories = false
        completionHandler(panel.runModal() == .OK ? panel.urls : nil)
    }

    func save(_ kind: String, _ value: String) {
        guard !mini else { return }
        let panel = NSSavePanel()
        let bytes: Data
        if kind == "image" {
            guard let data = Data(base64Encoded: value), data.starts(with: [137, 80, 78, 71, 13, 10, 26, 10]) else {
                return
            }
            bytes = data
            panel.allowedContentTypes = [.png]
            panel.nameFieldStringValue = "fangcun.png"
        } else {
            let notes = kind == "notes"
            panel.allowedContentTypes = [notes ? .json : (UTType(filenameExtension: "island") ?? .data)]
            panel.nameFieldStringValue = notes ? "fangcun.notes.local.json" : "fangcun.island"
            panel.message = notes ? "小清单含文字，请保留在本机。" : "小岛文件只带风景和物件。"
            bytes = Data(value.utf8)
        }
        guard panel.runModal() == .OK, let file = panel.url else { return }
        do {
            try bytes.write(to: file, options: .atomic)
            if kind == "notes" {
                try FileManager.default.setAttributes([.posixPermissions: 0o600], ofItemAtPath: file.path)
                receive("saved", value)
            }
        } catch { inform("没有另存成功", "请检查存储空间和写入权限。") }
    }
}
