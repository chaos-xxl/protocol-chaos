import SwiftUI
import WebKit

struct WorldPage: UIViewRepresentable {
    let web: WKWebView
    func makeUIView(context: Context) -> WKWebView {
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        return web
    }
    func updateUIView(_ web: WKWebView, context: Context) {}
}

@main
struct OpenWorld: App {
    @StateObject private var phone = IslandPhone()
    @Environment(\.scenePhase) private var phase

    var body: some Scene {
        WindowGroup {
            ZStack {
                WorldPage(web: phone.web)
                if phase != .active || phone.loading {
                    Color(red: 0.94, green: 0.91, blue: 0.87).ignoresSafeArea()
                    if phase == .active { ProgressView("正在画小岛").tint(.green) }
                }
            }
            .background(Color(red: 0.94, green: 0.91, blue: 0.87).ignoresSafeArea())
            .onAppear { phone.openFirst() }
            .onChange(of: phase) { _, state in phone.active(state == .active) }
            .onOpenURL { phone.visit($0) }
            .fileImporter(isPresented: $phone.importing, allowedContentTypes: [.data], onCompletion: phone.opened)
            .fileExporter(isPresented: $phone.exporting, document: phone.output,
                          contentType: phone.output?.type ?? .data,
                          defaultFilename: phone.output?.name, onCompletion: phone.saved)
            .alert(item: $phone.question) { q in
                if let accept = q.accept, let button = q.button {
                    return Alert(title: Text(q.title), message: Text(q.body),
                                 primaryButton: .default(Text(button), action: accept), secondaryButton: .cancel(Text("返回")))
                }
                return Alert(title: Text(q.title), message: Text(q.body), dismissButton: .default(Text("知道了")))
            }
        }
    }
}
