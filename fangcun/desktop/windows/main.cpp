// 方寸 · Windows 桌角。同一窗口、同一张画布，展开时才显示标题和记录。
#include <windows.h>
#include <windowsx.h>
#include <shellapi.h>
#include <deque>
#include "files.hpp"
#include "surface.hpp"

namespace {
using std::wstring;
constexpr wchar_t title[] = L"方寸小岛 · OpenWorld";
constexpr UINT trayEvent = WM_APP + 44;
constexpr DWORD floatStyle = WS_POPUP, largeStyle = WS_OVERLAPPEDWINDOW;
constexpr DWORD glass = WS_EX_NOREDIRECTIONBITMAP | WS_EX_ACCEPTFILES;
enum Action { Toggle = 1, Hide, Corner, Small, Medium, Large, Rain, Gust, Bay, Forest, Open, Pin, Forget, Exit };
HWND window;
NOTIFYICONDATAW tray{};
UINT explorer;
wstring storage, pinned, payload;
bool mini = true, visible = true, loaded = false, asleep = false, exiting = false, inside = false;
int width = 316;
POINT corner{-1, -1}, anchor{};
bool placed = false;
int scale(int n) { return MulDiv(n, GetDpiForWindow(window), 96); }
void tell(const wchar_t* text) {
    MessageBoxW(window, text, title, MB_OK | MB_ICONINFORMATION | MB_SETFOREGROUND);
}
bool confirm(const wchar_t* text) {
    return MessageBoxW(window, text, title, MB_YESNO | MB_DEFBUTTON2 | MB_ICONWARNING | MB_SETFOREGROUND) == IDYES;
}
RECT area(HMONITOR monitor) {
    MONITORINFO info{};
    info.cbSize = sizeof(info);
    GetMonitorInfoW(monitor, &info);
    return info.rcWork;
}
int within(int n, int low, int high) { return n < low || high < low ? low : n > high ? high : n; }

void adjust(bool reset = false) {
    const RECT r = area(placed && mini && !reset ? MonitorFromPoint(corner, MONITOR_DEFAULTTONEAREST)
        : MonitorFromWindow(window, MONITOR_DEFAULTTONEAREST));
    int w = scale(mini ? width : 1210), h = scale(mini ? width * 4 / 5 + 28 : 840);
    if (w > r.right - r.left) w = r.right - r.left;
    if (h > r.bottom - r.top) h = r.bottom - r.top;
    int x = (r.left + r.right - w) / 2, y = (r.top + r.bottom - h) / 2;
    if (mini) {
        if (!placed || reset) {
            corner = {r.right - w - scale(18), r.top + scale(22)};
            placed = true;
        }
        x = corner.x = within(corner.x, r.left, r.right - w);
        y = corner.y = within(corner.y, r.top, r.bottom - h);
    }
    SetWindowPos(window, mini ? HWND_TOPMOST : HWND_NOTOPMOST, x, y, w, h, SWP_FRAMECHANGED | SWP_NOACTIVATE);
    surface::size();
}

void active() {
    if (loaded) surface::active(visible && !asleep && !IsIconic(window));
}
void show(bool on) {
    visible = on;
    if (!on) { active(); ShowWindow(window, SW_HIDE); return; }
    if (!loaded) return;
    ShowWindow(window, mini ? SW_SHOWNOACTIVATE : IsIconic(window) ? SW_RESTORE : SW_SHOW);
    active();
    if (!mini) { SetForegroundWindow(window); surface::focus(); }
}
void mode(bool small) {
    if (small != mini) {
        if (IsZoomed(window) || IsIconic(window)) ShowWindow(window, SW_RESTORE);
        mini = small;
        SetWindowLongPtrW(window, GWL_STYLE, (small ? floatStyle : largeStyle) | (visible ? WS_VISIBLE : 0));
        SetWindowLongPtrW(window, GWL_EXSTYLE, glass | (small ? WS_EX_TOOLWINDOW : WS_EX_APPWINDOW));
        adjust();
        surface::send(small ? L"fold" : L"expand");
    }
    show(true);
}

void bring(const wstring& name, bool notes) {
    if (!loaded || (notes && mini) || name.empty()) return;
    wstring text = files::read(name, notes ? files::textLimit : files::islandLimit);
    if (text.empty() || !surface::send(notes ? L"records" : L"open", text))
        tell(notes ? L"请检查本机记录文件及其访问权限。" : L"请检查小岛文件。原来的岛没有改变。");
}

void choose(bool notes) {
    if (!loaded || (notes && mini)) return;
    bring(files::choose(window, false, notes ? L"json" : L"island"), notes);
}

void dropped(HDROP drop) {
    wchar_t file[4096]{};
    const bool one = DragQueryFileW(drop, 0xffffffff, nullptr, 0) == 1;
    if (one && DragQueryFileW(drop, 0, nullptr, 0) < ARRAYSIZE(file))
        DragQueryFileW(drop, 0, file, ARRAYSIZE(file));
    DragFinish(drop);
    if (!loaded) return;
    if (!*file || PathIsUNCW(file) || _wcsicmp(PathFindExtensionW(file), L".island")) {
        tell(L"请拖入一份本机 .island 文件。文字记录需要展开后另选。"); return;
    }
    bring(file, false);
}

void save(const wstring& kind, const wstring& body) {
    if (mini || !loaded) return;
    const bool notes = kind == L"notes", png = kind == L"image";
    auto bytes = png ? files::picture(body) : files::utf8(body);
    if (bytes.empty() || (!png && bytes.size() > (notes ? files::textLimit : files::islandLimit))) {
        tell(L"文件过大或内容无效，没有写入。"); return;
    }
    const wstring path = files::choose(window, true, notes ? L"json" : png ? L"png" : L"island",
        notes ? L"fangcun.notes.local.json" : png ? L"fangcun.png" : L"fangcun.island");
    if (path.empty()) return;
    if (!files::write(path, bytes)) tell(L"没有保存成功，请检查可用空间和写入权限。");
    else if (notes) surface::send(L"saved", body);
}

void command(Action choice) {
    if (choice == Exit) {
        if (exiting || !loaded || !surface::send(L"closing")) {
            if (!loaded || confirm(L"小岛没有响应，未保存的记录可能丢失。仍要退出吗？")) DestroyWindow(window);
        } else exiting = true;
        return;
    }
    if (!loaded) return;
    switch (choice) {
        case Toggle: mode(!mini); break;
        case Hide: show(!visible); break;
        case Corner: mode(true); adjust(true); break;
        case Small: case Medium: case Large:
            width = choice == Small ? 252 : choice == Large ? 412 : 316;
            mode(true); adjust(); break;
        case Rain: case Gust:
            show(true); surface::send(choice == Rain ? L"rain" : L"gust"); break;
        case Bay: case Forest:
            show(true); surface::send(choice == Bay ? L"bay" : L"forest"); break;
        case Open: show(true); choose(false); break;
        case Pin: surface::send(L"pin"); break;
        case Forget:
            if (DeleteFileW(pinned.c_str()) || GetLastError() == ERROR_FILE_NOT_FOUND)
                tell(L"下次打开会回到海湾，原来的小岛文件仍在。");
            else tell(L"没有清除成功，请检查本机文件权限。");
            break;
        default: break;
    }
}

void menu() {
    HMENU root = CreatePopupMenu(), sizes = CreatePopupMenu();
    auto item = [&](Action id, LPCWSTR label) { AppendMenuW(root, MF_STRING, id, label); };
    auto line = [&]() { AppendMenuW(root, MF_SEPARATOR, 0, nullptr); };
    item(Toggle, mini ? L"展开小岛" : L"收回桌角");
    item(Hide, visible ? L"隐藏小岛" : L"显示小岛");
    item(Corner, L"移到右上角");
    AppendMenuW(sizes, MF_STRING, Small, L"小");
    AppendMenuW(sizes, MF_STRING, Medium, L"中");
    AppendMenuW(sizes, MF_STRING, Large, L"大");
    CheckMenuRadioItem(sizes, Small, Large, width == 316 ? Medium : width < 316 ? Small : Large, MF_BYCOMMAND);
    AppendMenuW(root, MF_POPUP, (UINT_PTR)sizes, L"桌角大小");
    line();
    item(Rain, L"下雨或放晴");
    item(Gust, L"吹一阵风");
    line();
    item(Open, L"打开小岛文件…");
    item(Bay, L"海湾");
    item(Forest, L"林谷");
    item(Pin, L"下次还看这座岛");
    item(Forget, L"清除下次启动的风景");
    if (GetFileAttributesW(pinned.c_str()) == INVALID_FILE_ATTRIBUTES) EnableMenuItem(root, Forget, MF_GRAYED);
    line();
    item(Exit, L"退出方寸小岛");
    POINT p;
    GetCursorPos(&p);
    SetForegroundWindow(window);
    int picked = TrackPopupMenu(root, TPM_RETURNCMD | TPM_RIGHTBUTTON | TPM_NONOTIFY, p.x, p.y, 0, window, nullptr);
    PostMessageW(window, WM_NULL, 0, 0);
    DestroyMenu(root);
    if (picked) command(static_cast<Action>(picked));
}

void received(const wstring& line) {
    const size_t split = line.find(L'\n');
    const wstring name = line.substr(0, split), data = split == wstring::npos ? L"" : line.substr(split + 1);
    if (name == L"ready") {
        surface::send(L"start", payload);
    } else if (name == L"painted") {
        KillTimer(window, 1);
        payload.clear(); loaded = true;
        if (!mini) surface::send(L"expand");
        show(visible);
    } else if (name == L"invalid") {
        tell(L"无法识别这座岛。请选方寸导出的 .island 文件。");
    } else if (!loaded) {
        return;
    } else if (name == L"expand" || name == L"fold") {
        mode(name == L"fold");
    } else if (name == L"hide") {
        show(false);
    } else if (name == L"drag" && mini) {
        anchor = corner;
    } else if (name == L"move" && mini) {
        int dx = 0, dy = 0;
        if (swscanf(data.c_str(), L"%d %d", &dx, &dy) == 2 &&
            dx >= -100000 && dx <= 100000 && dy >= -100000 && dy <= 100000) {
            POINT dest{anchor.x + scale(dx), anchor.y + scale(dy)};
            auto r = area(MonitorFromPoint(dest, MONITOR_DEFAULTTONEAREST));
            RECT bounds;
            GetWindowRect(window, &bounds);
            corner.x = within(dest.x, r.left, r.right - (bounds.right - bounds.left));
            corner.y = within(dest.y, r.top, r.bottom - (bounds.bottom - bounds.top));
            SetWindowPos(window, nullptr, corner.x, corner.y, 0, 0, SWP_NOSIZE | SWP_NOZORDER | SWP_NOACTIVATE);
        }
    } else if (name == L"choose" || name == L"records") {
        choose(name == L"records");
    } else if (name == L"pin") {
        auto bytes = files::utf8(data);
        if (bytes.size() <= files::islandLimit && files::write(pinned, bytes))
            tell(L"记住了这座岛的风景。下次要看文字，请展开后重新选择记录。");
        else tell(L"未能记住这座岛，请检查可用空间和文件权限。");
    } else if (name == L"switch" || name == L"confirm") {
        if (name == L"confirm" && !confirm(L"本页有未另存的内容。要放弃这些文字，换一座岛吗？")) {
            mode(false); return;
        }
        if (data.empty() || data.size() > files::islandLimit) return;
        payload = data;
        loaded = false;
        SetTimer(window, 1, 30000, nullptr);
        if (FAILED(surface::browser->Reload())) surface::fault(E_FAIL);
    } else if (name == L"export" || name == L"notes" || name == L"image") {
        save(name, data);
    } else if (exiting && (name == L"closed" || name == L"dirty")) {
        exiting = false;
        if (name == L"closed" || confirm(L"小清单尚未保存。退出会丢失本次编辑，仍要退出吗？"))
            DestroyWindow(window);
        else mode(false);
    }
}

// 组合控制器不创建浏览器子窗口。鼠标坐标用物理像素，网页回传的拖动距离按当前屏幕缩放。
bool mouse(UINT message, WPARAM keys, LPARAM where) {
    if (!surface::panel || !loaded) return false;
    if (message == WM_RBUTTONUP && mini) { menu(); return true; }
    if (message == WM_RBUTTONDOWN && mini) return true;
    POINT p{GET_X_LPARAM(where), GET_Y_LPARAM(where)};
    UINT extra = 0;
    if (message == WM_MOUSEWHEEL || message == WM_MOUSEHWHEEL) {
        ScreenToClient(window, &p);
        extra = static_cast<UINT>(GET_WHEEL_DELTA_WPARAM(keys));
    }
    if (message == WM_MOUSEMOVE) {
        TRACKMOUSEEVENT track{sizeof(track), TME_LEAVE, window, 0};
        TrackMouseEvent(&track);
    } else if (message == WM_LBUTTONDOWN) {
        SetCapture(window);
        if (!mini) surface::focus();
    } else if (message == WM_LBUTTONUP && GetCapture() == window) ReleaseCapture();
    surface::panel->SendMouseInput(static_cast<COREWEBVIEW2_MOUSE_EVENT_KIND>(message),
        static_cast<COREWEBVIEW2_MOUSE_EVENT_VIRTUAL_KEYS>(LOWORD(keys)), extra, p);
    return true;
}

LRESULT CALLBACK route(HWND hwnd, UINT message, WPARAM w, LPARAM l) {
    if (message == explorer && explorer != 0) {
        Shell_NotifyIconW(NIM_ADD, &tray);
        return 0;
    }
    switch (message) {
        case WM_ERASEBKGND: return TRUE;
        case WM_CLOSE:
            if (mini) command(Exit); else mode(true);
            return 0;
        case WM_DESTROY:
            loaded = false;
            Shell_NotifyIconW(NIM_DELETE, &tray);
            surface::end();
            PostQuitMessage(0); return 0;
        case WM_SETCURSOR:
            if (LOWORD(l) == HTCLIENT && surface::panel) {
                HCURSOR cursor;
                if (SUCCEEDED(surface::panel->get_Cursor(&cursor)) && cursor) {
                    SetCursor(cursor); return TRUE;
                }
            }
            break;
        case WM_SETFOCUS: if (!mini && loaded) surface::focus(); return 0;
        case WM_MOVE: surface::moved(); return 0;
        case WM_DROPFILES: dropped((HDROP)w); return 0;
        case WM_SIZE:
            surface::size();
            if (loaded) {
                if (w == SIZE_MINIMIZED) surface::active(false);
                else active();
            }
            return 0;
        case WM_DPICHANGED: {
            auto r = reinterpret_cast<RECT*>(l);
            if (mini) corner = {r->left, r->top};
            SetWindowPos(hwnd, nullptr, r->left, r->top, r->right - r->left, r->bottom - r->top,
                SWP_NOZORDER | SWP_NOACTIVATE);
            return 0;
        }
        case WM_DISPLAYCHANGE: if (mini) adjust(); return 0;
        case WM_POWERBROADCAST:
            if (w == PBT_APMSUSPEND) { asleep = true; active(); }
            else if (w == PBT_APMRESUMEAUTOMATIC || w == PBT_APMRESUMESUSPEND) { asleep = false; active(); }
            return TRUE;
        case WM_LBUTTONUP: case WM_LBUTTONDOWN: case WM_RBUTTONDOWN: case WM_RBUTTONUP:
        case WM_MOUSELEAVE: case WM_MOUSEMOVE: case WM_MOUSEWHEEL: case WM_MOUSEHWHEEL:
            if (mouse(message, w, l)) return 0;
            break;
        case trayEvent:
            if (l == WM_RBUTTONUP) menu();
            if (l == WM_LBUTTONUP && loaded) { if (visible) mode(!mini); else show(true); }
            return 0;
        case surface::received:
            if (inside) return 0;
            inside = true;
            while (!surface::queue.empty() && IsWindow(hwnd)) {
                auto line = std::move(surface::queue.front());
                surface::queue.pop_front();
                received(line);
            }
            inside = false;
            return 0;
        case WM_TIMER:
            if (w != 1 || loaded) break;
            [[fallthrough]];
        case surface::failed:
            KillTimer(hwnd, 1);
            tell(L"无法显示小岛。请检查 Windows、Microsoft Edge WebView2 运行时及同目录的 WebView2Loader.dll。");
            DestroyWindow(hwnd);
            return 0;
    }
    return DefWindowProcW(hwnd, message, w, l);
}

int launch(HINSTANCE app) {
    storage = files::storage();
    if (storage.empty()) { tell(L"请检查本机应用数据目录的权限。"); return 1; }
    pinned = storage + L"\\view.island";
    if (GetFileAttributesW(pinned.c_str()) != INVALID_FILE_ATTRIBUTES) payload = files::read(pinned, files::islandLimit);
    WNDCLASSW cls{};
    cls.lpfnWndProc = route;
    cls.hInstance = app;
    cls.lpszClassName = L"OpenWorldCorner";
    cls.hCursor = LoadCursorW(nullptr, IDC_ARROW);
    cls.hIcon = LoadIconW(app, MAKEINTRESOURCEW(101));
    if (!RegisterClassW(&cls)) return 1;
    window = CreateWindowExW(glass | WS_EX_TOOLWINDOW, cls.lpszClassName, title, floatStyle,
        0, 0, 316, 280, nullptr, nullptr, app, nullptr);
    if (!window) return 1;
    adjust(true);
    tray.cbSize = sizeof(tray);
    tray.hWnd = window;
    tray.uID = 1;
    tray.uFlags = NIF_ICON | NIF_MESSAGE | NIF_TIP;
    tray.uCallbackMessage = trayEvent;
    tray.hIcon = (HICON)LoadImageW(app, MAKEINTRESOURCEW(101), IMAGE_ICON,
        GetSystemMetrics(SM_CXSMICON), GetSystemMetrics(SM_CYSMICON), LR_SHARED);
    lstrcpynW(tray.szTip, L"方寸小岛 · 单击展开，右键打开菜单", ARRAYSIZE(tray.szTip));
    explorer = RegisterWindowMessageW(L"TaskbarCreated");
    if (!Shell_NotifyIconW(NIM_ADD, &tray)) {
        tell(L"无法添加托盘图标。请检查资源管理器后重试。"); DestroyWindow(window); return 1;
    }
    SetTimer(window, 1, 30000, nullptr);
    surface::start(window, storage);
    MSG msg{};
    while (GetMessageW(&msg, nullptr, 0, 0) > 0) { TranslateMessage(&msg); DispatchMessageW(&msg); }
    return (int)msg.wParam;
}
}

int WINAPI wWinMain(HINSTANCE app, HINSTANCE, LPWSTR, int) {
    SetProcessDpiAwarenessContext(DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2);
    if (FAILED(OleInitialize(nullptr))) return 1;
    int result = launch(app);
    OleUninitialize();
    return result;
}
