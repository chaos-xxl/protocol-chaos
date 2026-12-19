#pragma once
#include <dcomp.h>
#include <wrl.h>
#include <WebView2.h>

// WebView2 的回调都在窗口线程内。每种事件只注册一次，回调和这个进程同寿。
namespace surface {
using Microsoft::WRL::ComPtr;
using std::wstring;
constexpr wchar_t page[] = L"https://harbor.invalid/Harbor.html?world=diver&lite=1&t=3";
constexpr UINT failed = WM_APP + 41, received = WM_APP + 42;
HWND window;
ComPtr<IDCompositionDesktopDevice> device;
ComPtr<IDCompositionTarget> target;
ComPtr<IDCompositionVisual2> scene;
ComPtr<ICoreWebView2Environment> environment;
ComPtr<ICoreWebView2CompositionController> panel;
ComPtr<ICoreWebView2Controller> controller;
ComPtr<ICoreWebView2> browser;
std::deque<wstring> queue;

template<class T, class A, class B>
struct Handler final : T {
    const IID& iid;
    HRESULT (*callback)(A, B);
    Handler(const IID& key, HRESULT (*fn)(A, B)) : iid(key), callback(fn) {}
    HRESULT STDMETHODCALLTYPE QueryInterface(REFIID requested, void** out) override {
        if (!out) return E_POINTER;
        *out = nullptr;
        if (!IsEqualIID(requested, iid) && !IsEqualIID(requested, IID_IUnknown)) return E_NOINTERFACE;
        *out = static_cast<T*>(this);
        AddRef();
        return S_OK;
    }
    ULONG STDMETHODCALLTYPE AddRef() override { return 2; }
    ULONG STDMETHODCALLTYPE Release() override { return 1; }
    HRESULT STDMETHODCALLTYPE Invoke(A a, B b) override { return callback(a, b); }
};

template<class T, class A, class B>
T* handler(const IID& key, HRESULT (*fn)(A, B)) {
    static Handler<T, A, B> sink(key, fn);
    return &sink;
}
#define LISTEN(Type, Fn) handler<Type>(IID_##Type, Fn)
#define REQUIRE(call) do { HRESULT hr_ = (call); if (FAILED(hr_)) return fault(hr_); } while (0)

HRESULT fault(HRESULT reason) {
    PostMessageW(window, failed, (WPARAM)reason, 0);
    return reason;
}
struct Text {
    LPWSTR data = nullptr;
    ~Text() { CoTaskMemFree(data); }
    bool allowed() const { return data && wcscmp(data, page) == 0; }
};

// 整页放在 exe 的 102 号资源里。只响应这一个虚拟地址，不启动服务或打开本地文件夹。
HRESULT resource(ICoreWebView2*, ICoreWebView2WebResourceRequestedEventArgs* args) {
    ComPtr<ICoreWebView2WebResourceRequest> request;
    REQUIRE(args->get_Request(&request));
    Text url;
    REQUIRE(request->get_Uri(&url.data));
    ComPtr<IStream> content;
    if (url.allowed()) {
        auto item = FindResourceW(nullptr, MAKEINTRESOURCEW(102), RT_RCDATA);
        if (!item) return fault(E_FAIL);
        auto bytes = static_cast<const BYTE*>(LockResource(LoadResource(nullptr, item)));
        if (!bytes) return fault(E_FAIL);
        content.Attach(SHCreateMemStream(bytes, SizeofResource(nullptr, item)));
        if (!content) return fault(E_OUTOFMEMORY);
    }
    ComPtr<ICoreWebView2WebResourceResponse> response;
    REQUIRE(environment->CreateWebResourceResponse(content.Get(), content ? 200 : 403, content ? L"OK" : L"Forbidden",
        L"Content-Type: text/html; charset=utf-8\r\nCache-Control: no-store\r\nX-Content-Type-Options: nosniff", &response));
    return args->put_Response(response.Get());
}
HRESULT starting(ICoreWebView2*, ICoreWebView2NavigationStartingEventArgs* args) {
    Text url;
    args->get_Uri(&url.data);
    return args->put_Cancel(!url.allowed());
}
HRESULT newWindow(ICoreWebView2*, ICoreWebView2NewWindowRequestedEventArgs* args) {
    return args->put_Handled(TRUE);
}
HRESULT permission(ICoreWebView2*, ICoreWebView2PermissionRequestedEventArgs* args) {
    return args->put_State(COREWEBVIEW2_PERMISSION_STATE_DENY);
}
HRESULT broken(ICoreWebView2*, ICoreWebView2ProcessFailedEventArgs* args) {
    COREWEBVIEW2_PROCESS_FAILED_KIND kind;
    if (SUCCEEDED(args->get_ProcessFailedKind(&kind)) &&
        (kind == COREWEBVIEW2_PROCESS_FAILED_KIND_BROWSER_PROCESS_EXITED ||
         kind == COREWEBVIEW2_PROCESS_FAILED_KIND_RENDER_PROCESS_EXITED)) fault(E_FAIL);
    return S_OK;
}
HRESULT incoming(ICoreWebView2*, ICoreWebView2WebMessageReceivedEventArgs* args) {
    Text url, value;
    if (FAILED(args->get_Source(&url.data)) || !url.allowed() ||
        FAILED(args->TryGetWebMessageAsString(&value.data)) || !value.data) return S_OK;
    if (wcslen(value.data) > 36 * 1024 * 1024 || queue.size() >= 64) return S_OK;
    // 文件面板、换岛或退出时不能在 WebView 的回调栈里启动另一个消息循环。
    queue.emplace_back(value.data);
    PostMessageW(window, received, 0, 0);
    return S_OK;
}

bool send(const wchar_t* job, const wstring& text = {}) {
    if (!browser) return false;
    const wstring data = text.empty() ? job : wstring(job) + L"\n" + text;
    return SUCCEEDED(browser->PostWebMessageAsString(data.c_str()));
}
void size() {
    if (!controller || IsIconic(window)) return;
    RECT bounds;
    GetClientRect(window, &bounds);
    if (bounds.right > 0 && bounds.bottom > 0) controller->put_Bounds(bounds);
}
void moved() {
    if (controller) controller->NotifyParentWindowPositionChanged();
}
void active(bool visible) {
    if (!controller) return;
    controller->put_IsVisible(visible);
    send(visible ? L"wake" : L"sleep");
}
void focus() {
    if (controller) controller->MoveFocus(COREWEBVIEW2_MOVE_FOCUS_REASON_PROGRAMMATIC);
}
HRESULT composed(HRESULT status, ICoreWebView2CompositionController* view) {
    if (FAILED(status) || !view) return fault(status);
    panel = view;
    REQUIRE(view->QueryInterface(IID_ICoreWebView2Controller, (void**)controller.GetAddressOf()));
    REQUIRE(controller->get_CoreWebView2(&browser));
    ComPtr<ICoreWebView2Controller2> layer;
    REQUIRE(controller->QueryInterface(IID_ICoreWebView2Controller2, (void**)layer.GetAddressOf()));
    REQUIRE(layer->put_DefaultBackgroundColor({0, 0, 0, 0}));
    REQUIRE(panel->put_RootVisualTarget(scene.Get()));
    REQUIRE(device->Commit());
    size();
    REQUIRE(controller->put_IsVisible(TRUE));
    ComPtr<ICoreWebView2Settings> settings;
    REQUIRE(browser->get_Settings(&settings));
    settings->put_IsWebMessageEnabled(TRUE);
    settings->put_AreHostObjectsAllowed(FALSE);
    settings->put_AreDefaultContextMenusEnabled(FALSE);
    settings->put_IsStatusBarEnabled(FALSE);
    settings->put_IsZoomControlEnabled(FALSE);
    settings->put_AreDevToolsEnabled(FALSE);
    settings->put_IsBuiltInErrorPageEnabled(FALSE);
    ComPtr<ICoreWebView2Settings3> keys;
    if (SUCCEEDED(settings->QueryInterface(IID_ICoreWebView2Settings3, (void**)keys.GetAddressOf())))
        keys->put_AreBrowserAcceleratorKeysEnabled(FALSE);
    ComPtr<ICoreWebView2Settings4> forms;
    if (SUCCEEDED(settings->QueryInterface(IID_ICoreWebView2Settings4, (void**)forms.GetAddressOf()))) {
        forms->put_IsGeneralAutofillEnabled(FALSE);
        forms->put_IsPasswordAutosaveEnabled(FALSE);
    }
    EventRegistrationToken token{};
    REQUIRE(browser->AddWebResourceRequestedFilter(L"*", COREWEBVIEW2_WEB_RESOURCE_CONTEXT_ALL));
    REQUIRE(browser->add_WebResourceRequested(LISTEN(ICoreWebView2WebResourceRequestedEventHandler, resource), &token));
    REQUIRE(browser->add_NavigationStarting(LISTEN(ICoreWebView2NavigationStartingEventHandler, starting), &token));
    REQUIRE(browser->add_NewWindowRequested(LISTEN(ICoreWebView2NewWindowRequestedEventHandler, newWindow), &token));
    REQUIRE(browser->add_PermissionRequested(LISTEN(ICoreWebView2PermissionRequestedEventHandler, permission), &token));
    REQUIRE(browser->add_ProcessFailed(LISTEN(ICoreWebView2ProcessFailedEventHandler, broken), &token));
    REQUIRE(browser->add_WebMessageReceived(LISTEN(ICoreWebView2WebMessageReceivedEventHandler, incoming), &token));
    REQUIRE(browser->Navigate(page));
    return S_OK;
}

HRESULT ready(HRESULT status, ICoreWebView2Environment* base) {
    if (FAILED(status) || !base) return fault(status);
    environment = base;
    ComPtr<ICoreWebView2Environment3> api;
    REQUIRE(base->QueryInterface(IID_ICoreWebView2Environment3, (void**)api.GetAddressOf()));
    REQUIRE(api->CreateCoreWebView2CompositionController(window,
        LISTEN(ICoreWebView2CreateCoreWebView2CompositionControllerCompletedHandler, composed)));
    return S_OK;
}

HRESULT start(HWND owner, const wstring& storage) {
    window = owner;
    REQUIRE(DCompositionCreateDevice2(nullptr, IID_PPV_ARGS(&device)));
    REQUIRE(device->CreateTargetForHwnd(window, TRUE, &target));
    REQUIRE(device->CreateVisual(&scene));
    REQUIRE(target->SetRoot(scene.Get()));
    const HMODULE loader = LoadLibraryExW(L"WebView2Loader.dll", nullptr, LOAD_LIBRARY_SEARCH_APPLICATION_DIR | LOAD_LIBRARY_SEARCH_SYSTEM32);
    if (!loader) return fault(HRESULT_FROM_WIN32(GetLastError()));
    auto create = reinterpret_cast<decltype(&CreateCoreWebView2EnvironmentWithOptions)>(
        GetProcAddress(loader, "CreateCoreWebView2EnvironmentWithOptions"));
    if (!create) return fault(E_FAIL);
    REQUIRE(create(nullptr, (storage + L"\\WebView2").c_str(), nullptr,
        LISTEN(ICoreWebView2CreateCoreWebView2EnvironmentCompletedHandler, ready)));
    return S_OK;
}

void end() {
    if (panel) panel->put_RootVisualTarget(nullptr);
    if (controller) controller->Close();
    browser.Reset(); panel.Reset(); controller.Reset(); environment.Reset();
    scene.Reset(); target.Reset(); device.Reset();
}
#undef REQUIRE
#undef LISTEN
}
