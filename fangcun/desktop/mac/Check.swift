import AppKit
import WebKit

// 仅 --self-test 使用。只写出程序自己的画布，绝不截取桌面、窗口或记录文字。
extension Harbor {
    func testFile(_ key: String) -> URL? {
        guard trial, let i = CommandLine.arguments.firstIndex(of: key),
            i + 1 < CommandLine.arguments.count
        else { return nil }
        return URL(fileURLWithPath: CommandLine.arguments[i + 1])
    }

    func test(_ step: Int) {
        let labels = [
            "corner", "rain", "open", "record", "fold", "idle", "still", "hidden",
            "back", "wind", "returned", "pin", "invalid", "art", "knead", "again",
        ]
        let times = [1.05, 1.62, 1.25, 1.35, 1.22, 5.2, 1.1, 0.55, 0.8, 0.9, 1.05, 0.4, 0.55, 1.45, 1.45, 1.25]
        if step == labels.count {
            if let other = testFile("--other") {
                openFile(other)
            } else {
                receive("forest")
            }
            return
        }
        switch step {
        case 1: call("document.querySelector('[data-job=rain]').click()")
        case 2: call("document.querySelector('[data-job=open]').click()")
        case 3:
            if let file = testFile("--records"), let book = try? read(file, limit: 8 * 1024 * 1024) {
                receive("records", book)
                after(0.18) { self.call("document.querySelector('.fc-index li button')?.click()") }
            } else {
                call("document.querySelector('.fc-add')?.click()")
            }
        case 4: collapse()
        case 7: call("document.querySelector('[data-job=hide]').click()")
        case 8: show()
        case 9: gust()
        case 10: expand()
        case 11: pin()
        case 12: receive("open", "{\"format\":\"wrong\",\"title\":\"invalid\"}")
        case 13:
            let look = (testSteps.first?["paper"] as? Bool == true) ? "clay" : "paper"
            call("document.querySelector('[data-look=\(look)]')?.click()")
        case 14: call("document.querySelector('[data-look=soft]')?.click()")
        case 15: collapse()
        default: break
        }
        after(times[step]) {
            let capture = ![5, 6, 7, 11, 12].contains(step)
            self.record(labels[step], picture: capture) { self.test(step + 1) }
        }
    }

    func record(_ label: String, picture: Bool, done: @escaping () -> Void) {
        let js = """
              ({...islandHost.stats(), renderer:__fcB.gl, hash:__fcB.hash(), visibility:document.visibilityState,
                showing:!!document.querySelector('#fc-panel:not([hidden])')?.getClientRects().length,
                notes:document.querySelectorAll('.fc-record').length, title:!!document.getElementById('fc-title'),
                reduced:matchMedia('(prefers-reduced-motion:reduce)').matches,
                snap:\(picture ? "islandHost.shot()" : "null")})
            """
        web.evaluateJavaScript(js) { raw, error in
            guard var result = raw as? [String: Any] else {
                self.fail(error?.localizedDescription ?? "读取失败")
                return
            }
            do {
                if let frame = result.removeValue(forKey: "snap") as? String,
                    let image = Data(base64Encoded: String(frame.dropFirst(22)))
                {
                    try image.write(to: URL(fileURLWithPath: label + ".png"))
                }
            } catch {
                self.fail("无法保存测试画面")
                return
            }
            result["name"] = label
            result["fixedFrames"] = self.fixedFrames
            result["occluded"] = !(self.web.window?.occlusionState.contains(.visible) ?? false)
            result["nativeMini"] = self.mini
            result["nativeVisible"] = self.visible
            result["onScreen"] = self.web.window?.isVisible
            result["islandPanel"] = self.web.window === self.raft
            result["invalid"] = self.invalidInputs
            if label == "pin",
               let view = try? JSONSerialization.jsonObject(with: Data(self.pinnedForTest.utf8)) as? NSDictionary,
               let before = try? JSONSerialization.jsonObject(with: Data(self.payload.utf8)) as? [String: Any]
            {
                var expected = before
                let ink = result["paper"] as? Bool == true
                let soft = result["soft"] as? Bool == true
                expected["look"] = ink ? "paper" : soft ? "soft" : nil
                result["pinned"] = view.isEqual(to: expected)
            }
            self.testSteps.append(result)
            print(label, result["frames"] ?? "", result["hash"] ?? "", result["showing"] ?? "", result["weather"] ?? "")
            fflush(stdout)
            done()
        }
    }

    func checkReload() {
        after(1.3) {
            self.record("changed", picture: true) {
                do {
                    let data = try JSONSerialization.data(
                        withJSONObject: self.testSteps, options: [.prettyPrinted, .sortedKeys])
                    try data.write(to: URL(fileURLWithPath: "apple.json"))
                } catch {
                    self.fail("无法保存测试结果")
                    return
                }
                NSApp.terminate(nil)
            }
        }
    }
}
