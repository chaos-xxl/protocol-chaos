import AppKit
import Foundation
import WebKit

// 用系统 WebKit 复用一张离线画布。应用不启动服务，只打开本人选择的文件，也没有开机启动项。
final class FloatingIsland: NSPanel {
    override var canBecomeKey: Bool { false }
    override var canBecomeMain: Bool { false }
}
final class IslandView: WKWebView {
    override func acceptsFirstMouse(for event: NSEvent?) -> Bool {
        return window is FloatingIsland || super.acceptsFirstMouse(for: event)
    }
}

final class Harbor: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler,
    NSWindowDelegate, NSMenuDelegate
{
    let trial = CommandLine.arguments.contains("--self-test")
    var status: NSStatusItem?
    var raft: FloatingIsland!
    var world: NSWindow!
    var web: WKWebView!
    var island: URL!
    var mini = true
    var visible = true
    var booted = false
    var warming = false
    var started = false
    var payload = ""
    var pendingFile: URL?
    var asleep = false
    var revisit: NSMenuItem?
    var launch = 0
    var fixedFrames: Bool { trial && CommandLine.arguments.contains("--fixed-frames") }
    var invalidInputs = 0
    var pinnedForTest = ""
    var dragAnchor: NSPoint?
    var retry = 0
    var testSteps = [[String: Any]]()
    var viewAction: NSMenuItem!, lockAction: NSMenuItem!, hideAction: NSMenuItem!, rainAction: NSMenuItem!
    var mainArea: NSRect {
        return (raft?.screen ?? NSScreen.main ?? NSScreen.screens.first)?.visibleFrame
            ?? NSRect(x: 0, y: 0, width: 1440, height: 900)
    }
    func moveInside(_ p: NSPoint, on screen: NSScreen? = nil) {
        let f = screen?.visibleFrame ?? mainArea
        let s = raft.frame.size
        let x = max(f.minX, min(f.maxX - s.width, p.x))
        let y = max(f.minY, min(f.maxY - s.height, p.y))
        raft.setFrameOrigin(NSPoint(x: x.rounded(), y: y.rounded()))
    }
    @objc func corner() {
        if !mini { collapse() }
        raft.ignoresMouseEvents = trial
        let s = raft.frame.size
        let f = mainArea
        moveInside(NSPoint(x: f.maxX - s.width - 24, y: f.maxY - s.height - 16))
        show()
    }
    @objc func lock() {
        if !mini { collapse() }
        raft.ignoresMouseEvents.toggle()
        if !visible { show() }
        title()
    }
    @objc func resizeIsland(_ entry: NSMenuItem) {
        let s = CGFloat(entry.tag)
        let f = raft.frame
        raft.setContentSize(NSSize(width: s, height: (s * 0.885).rounded()))
        moveInside(NSPoint(x: f.maxX - s, y: f.maxY - raft.frame.height))
        if !mini { collapse() }
        show()
    }
    @objc func hideOrShow() { if visible { disappear() } else { show() } }
    @objc func rain() {
        receive("rain")
        show()
    }
    @objc func gust() {
        receive("gust")
        show()
    }
    @objc func toggle() { if mini { expand() } else { collapse() } }
    @objc func exitApp() { NSApp.terminate(nil) }
    @objc func screenSleep() {
        asleep = true
        receive("sleep")
    }
    @objc func screenWake() {
        asleep = false
        if visible { receive("wake") }
    }
    @objc func screensChanged() {
        moveInside(raft.frame.origin)
    }
    func makeMenu() {
        let status = NSStatusBar.system.statusItem(withLength: NSStatusItem.squareLength)
        self.status = status
        status.button?.image = NSImage(systemSymbolName: "mountain.2.fill", accessibilityDescription: "方寸小岛")
        status.button?.toolTip = "方寸小岛 · 桌角"
        let menu = NSMenu()
        menu.delegate = self
        func item(_ title: String, _ selector: Selector, _ key: String = "") -> NSMenuItem {
            let i = NSMenuItem(title: title, action: selector, keyEquivalent: key)
            i.target = self
            menu.addItem(i)
            return i
        }
        let about = NSMenuItem(title: "方寸小岛    /    只在本机", action: nil, keyEquivalent: "")
        about.isEnabled = false
        menu.addItem(about)
        let tip = NSMenuItem(title: "拖动挪位置，双击看全岛", action: nil, keyEquivalent: "")
        tip.isEnabled = false
        menu.addItem(tip)
        menu.addItem(.separator())
        viewAction = item("展开看岛", #selector(toggle), "o")
        hideAction = item("收到菜单栏", #selector(hideOrShow), "h")
        menu.addItem(.separator())
        _ = item("打开小岛文件…", #selector(chooseIsland))
        _ = item("海湾 · 从风景开始", #selector(bay))
        _ = item("林谷 · 从风景开始", #selector(forest))
        _ = item("下次还看这座岛", #selector(pin))
        revisit = item("清除下次启动的风景", #selector(forget))
        menu.addItem(.separator())
        rainAction = item("下雨或放晴", #selector(rain))
        _ = item("吹一阵风", #selector(gust))
        menu.addItem(.separator())
        let size = NSMenuItem(title: "桌角大小", action: nil, keyEquivalent: "")
        let submenu = NSMenu()
        for (w, label) in [(205, "小 · 205"), (268, "中 · 268"), (356, "大 · 356")] {
            let i = NSMenuItem(title: label, action: #selector(resizeIsland(_:)), keyEquivalent: "")
            i.target = self
            i.tag = w
            submenu.addItem(i)
        }
        size.submenu = submenu
        menu.addItem(size)
        lockAction = item("让鼠标穿过小岛", #selector(lock))
        _ = item("移回右上角，恢复交互", #selector(corner))
        menu.addItem(.separator())
        _ = item("退出方寸小岛", #selector(exitApp), "q")
        status.menu = menu
    }
    func menuWillOpen(_ menu: NSMenu) { title() }
    func title() {
        guard !trial else { return }
        revisit?.isHidden = !FileManager.default.fileExists(atPath: savedURL.path)
        lockAction?.state = raft.ignoresMouseEvents ? .on : .off
        viewAction?.title = mini ? "展开看岛" : "收回桌角"
        hideAction?.title = visible ? "收到菜单栏" : "显示小岛"
        if let sizes = status?.menu?.items.first(where: { $0.title == "桌角大小" })?.submenu?.items {
            for i in sizes { i.state = Int(raft.frame.width) == i.tag ? .on : .off }
        }
    }
    func applicationDidFinishLaunching(_ notice: Notification) {
        guard let resource = Bundle.main.url(forResource: "Harbor", withExtension: "html") else {
            fail("离线小岛文件缺失")
            return
        }
        var u = URLComponents(url: resource, resolvingAgainstBaseURL: false)!
        let ink = trial && CommandLine.arguments.contains("--ink")
        u.query = "world=diver&lite=1&t=3" + (ink ? "&style=paper" : "") + (fixedFrames ? "&still=1" : "")
        island = u.url!
        let configuration = WKWebViewConfiguration()
        configuration.websiteDataStore = .nonPersistent()
        configuration.preferences.javaScriptCanOpenWindowsAutomatically = false
        configuration.userContentController.add(self, name: "harbor")
        web = IslandView(frame: NSRect(x: 0, y: 0, width: 268, height: 237), configuration: configuration)
        web.setValue(false, forKey: "drawsBackground")
        web.underPageBackgroundColor = .clear
        web.navigationDelegate = self
        web.uiDelegate = self
        web.allowsBackForwardNavigationGestures = false
        web.allowsMagnification = false
        web.autoresizingMask = [.width, .height]
        raft = FloatingIsland(
            contentRect: web.frame, styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: false)
        raft.backgroundColor = .clear
        raft.isOpaque = false
        raft.hasShadow = false
        raft.isFloatingPanel = true
        raft.hidesOnDeactivate = false
        raft.becomesKeyOnlyIfNeeded = true
        raft.isReleasedWhenClosed = false
        raft.level = .floating
        raft.isRestorable = false
        raft.collectionBehavior = [.canJoinAllSpaces, .ignoresCycle, .transient]
        let vis = mainArea
        let size = NSSize(width: min(vis.width - 40, 1120), height: min(vis.height - 48, 792))
        world = NSWindow(
            contentRect: NSRect(origin: .zero, size: size), styleMask: [.titled, .closable, .resizable], backing: .buffered,
            defer: false)
        world.title = "方寸 · OpenWorld"
        world.isRestorable = false
        world.isReleasedWhenClosed = false
        world.minSize = NSSize(width: 680, height: 488)
        world.backgroundColor = NSColor(srgbRed: 0.937, green: 0.914, blue: 0.882, alpha: 1)
        world.delegate = self
        world.center()
        raft.contentView?.addSubview(web)
        if trial {
            // 窗口透明时系统会彻底停画。只在自测中淡化内容层，不打断正在使用这台 Mac 的人。
            for w in [raft!, world!] as [NSWindow] {
                w.ignoresMouseEvents = true
                w.isOpaque = false
                w.backgroundColor = .clear
                w.hasShadow = false
                w.styleMask = [.borderless, .nonactivatingPanel]
                w.contentView?.wantsLayer = true
                w.contentView?.layer?.opacity = 0.007
            }
            DispatchQueue.main.asyncAfter(deadline: .now() + 78) { [weak self] in self?.fail("小窗测试超时") }
            if let sample = testFile("--island") {
                guard let text = try? read(sample, limit: 256 * 1024) else {
                    fail("请指定虚构小岛。")
                    return
                }
                payload = text
            }
        } else {
            if let value = try? read(savedURL, limit: 256 * 1024) { payload = value }
            editMenu()
            makeMenu()
            let events = NSWorkspace.shared.notificationCenter
            events.addObserver(
                self, selector: #selector(screenSleep), name: NSWorkspace.screensDidSleepNotification, object: nil)
            events.addObserver(
                self, selector: #selector(screenWake), name: NSWorkspace.screensDidWakeNotification, object: nil)
            NotificationCenter.default.addObserver(
                self, selector: #selector(screensChanged), name: NSApplication.didChangeScreenParametersNotification,
                object: nil)
        }
        moveInside(NSPoint(x: vis.maxX - raft.frame.width - 24, y: vis.maxY - raft.frame.height - 16))
        loadPage()
    }
    func application(_ app: NSApplication, open urls: [URL]) {
        guard !trial, let file = urls.first, file.isFileURL, file.pathExtension.lowercased() == "island" else { return }
        if booted { openFile(file) } else { pendingFile = file }
    }
    func applicationShouldHandleReopen(_ sender: NSApplication, hasVisibleWindows flag: Bool) -> Bool {
        show()
        return true
    }
    func webView(
        _ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
        decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
    ) {
        let u = action.request.url
        let ok =
            action.targetFrame?.isMainFrame == true && u?.isFileURL == true
            && u?.standardizedFileURL.path == island.standardizedFileURL.path && u?.query == island.query
        decisionHandler(ok ? .allow : .cancel)
    }
    func loadPage() {
        booted = false
        launch += 1
        let version = launch
        web.loadFileURL(island, allowingReadAccessTo: URL(fileURLWithPath: island.path))
        after(22) { [weak self] in
            guard let self, self.launch == version, !self.booted else { return }
            self.fail("没有等到首帧。请确认系统支持 WebGL 2。")
        }
    }
    func didPaint() {
        booted = true
        web.isHidden = false
        receive(mini ? "fold" : "expand")
        if visible { show() } else { receive("sleep") }
        if trial {
            if !started {
                started = true
                test(0)
            } else {
                checkReload()
            }
        } else if let file = pendingFile {
            pendingFile = nil
            openFile(file)
        }
    }
    func webView(_ webView: WKWebView, didFailProvisionalNavigation nav: WKNavigation!, withError error: Error) {
        fail("载入失败 " + error.localizedDescription)
    }
    func webView(_ webView: WKWebView, didFail nav: WKNavigation!, withError error: Error) {
        fail("导航失败 " + error.localizedDescription)
    }
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        guard !trial && retry < 1 else {
            fail("渲染进程退出")
            return
        }
        booted = false
        retry += 1
        loadPage()
    }
    func fail(_ message: String) {
        if trial {
            FileHandle.standardError.write(Data((message + "\n").utf8))
            exit(2)
        }
        guard !warming else { return }
        warming = true
        let alert = NSAlert()
        alert.messageText = "方寸小岛暂时无法显示"
        alert.informativeText = message
        alert.addButton(withTitle: "退出")
        alert.runModal()
        exitApp()
    }
    func after(_ seconds: Double, _ task: @escaping () -> Void) {
        DispatchQueue.main.asyncAfter(deadline: .now() + seconds, execute: task)
    }
    func call(_ source: String) { if booted { web.evaluateJavaScript(source, completionHandler: nil) } }
    func show() {
        visible = true
        if !booted { return }  // 页面就绪后再显示，避免空白小窗。
        if mini {
            raft.orderFrontRegardless()
        } else if trial {
            world.orderFrontRegardless()
        } else {
            NSApp.activate(ignoringOtherApps: true)
            world.makeKeyAndOrderFront(nil)
        }
        receive(asleep ? "sleep" : "wake")
        title()
    }
    func disappear() {
        visible = false
        receive("sleep")
        raft.orderOut(nil)
        world.orderOut(nil)
        title()
    }
    func moveWeb(_ w: NSWindow) {
        guard let v = w.contentView else { return }
        web.removeFromSuperview()
        web.frame = v.bounds
        v.addSubview(web)
    }
    func expand() {
        if !mini {
            show()
            return
        }
        mini = false
        raft.orderOut(nil)
        web.isHidden = false
        moveWeb(world)
        receive("expand")
        show()
    }
    func collapse() {
        if mini {
            show()
            return
        }
        mini = true
        world.orderOut(nil)
        // 先挡住整页，等图注、检索和记录已经移出小窗后才显露画布。
        web.isHidden = true
        moveWeb(raft)
        web.evaluateJavaScript("window.islandHost?.small(true)") { [weak self] _, error in
            guard let self, self.mini else { return }
            if error != nil {
                self.disappear()
                return
            }
            self.web.isHidden = false
            self.receive("size")
        }
        show()
    }
    func windowShouldClose(_ sender: NSWindow) -> Bool {
        if sender === world {
            collapse()
            return false
        }
        return true
    }
    // 只接收当前内置主页面的短命令。打开外部文件始终要经过系统选取器。
    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, message.webView === web,
            let value = message.body as? String, value.utf8.count < 36 * 1024 * 1024
        else { return }
        let parts = value.split(separator: "\n", maxSplits: 1, omittingEmptySubsequences: false)
        let command = String(parts.first ?? "")
        let body = parts.count == 2 ? String(parts[1]) : ""
        switch command {
        case "ready": receive("start", payload)
        case "painted": didPaint()
        case "invalid":
            invalidInputs += 1
            if !booted { payload = "" }
            if !trial { inform("无法打开小岛", "请选择方寸导出的 .island 文件。现有文件保持原样。") }
        case "expand": expand()
        case "fold": collapse()
        case "hide": disappear()
        case "drag": if mini { dragAnchor = raft.frame.origin }
        case "move":
            let xy = body.split(separator: " ").compactMap { Double($0) }
            if let origin = dragAnchor, mini, xy.count == 2, xy.allSatisfy({ $0.isFinite && abs($0) < 50000 }) {
                let screen = NSScreen.screens.first { $0.frame.contains(NSEvent.mouseLocation) }
                moveInside(NSPoint(x: origin.x + xy[0], y: origin.y - xy[1]), on: screen)
            }
        case "choose": if !trial { chooseIsland() }
        case "records": if !trial { chooseRecords() }
        case "switch", "confirm":
            guard booted, body.utf8.count <= 256 * 1024 else { return }
            guard command == "switch" || (!trial && confirmSwitch()) else { return }
            payload = body
            loadPage()
        case "pin": store(body)
        case "image", "notes", "export": if !trial { save(command, body) }
        default: break
        }
    }
    func applicationShouldTerminate(_ sender: NSApplication) -> NSApplication.TerminateReply {
        guard !trial, booted else { return .terminateNow }
        web.evaluateJavaScript("window.islandHost?.unsaved()") { [weak self] value, _ in
            guard let self, value as? Bool == true else {
                sender.reply(toApplicationShouldTerminate: true)
                return
            }
            let alert = NSAlert()
            alert.messageText = "还有内容没有另存"
            alert.informativeText = "退出后，刚才写下的内容将从本页移除。可以先回去保存小清单。"
            alert.addButton(withTitle: "回去保存")
            alert.addButton(withTitle: "仍要退出")
            NSApp.activate(ignoringOtherApps: true)
            let quit = alert.runModal() == .alertSecondButtonReturn
            sender.reply(toApplicationShouldTerminate: quit)
            if !quit { self.expand() }
        }
        return .terminateLater
    }
    func applicationWillTerminate(_ notice: Notification) {
        if let s = status { NSStatusBar.system.removeStatusItem(s) }
        web?.configuration.userContentController.removeScriptMessageHandler(forName: "harbor")
        NotificationCenter.default.removeObserver(self)
        NSWorkspace.shared.notificationCenter.removeObserver(self)
    }
}
let app = NSApplication.shared
let delegate = Harbor()
app.setActivationPolicy(.accessory)
app.delegate = delegate
app.run()
