#pragma once
// 文件名只来自系统对话框或应用自己的目录。网页不能指定路径。
#include <commdlg.h>
#include <shlobj.h>
#include <shlwapi.h>
#include <wincrypt.h>
#include <string>
#include <vector>

namespace files {
using std::string;
using std::wstring;
constexpr DWORD islandLimit = 256 * 1024, textLimit = 8 * 1024 * 1024;

inline wstring storage() {
    wchar_t base[MAX_PATH];
    if (FAILED(SHGetFolderPathW(nullptr, CSIDL_LOCAL_APPDATA, nullptr, 0, base))) return {};
    wstring dir = wstring(base) + L"\\OpenWorldCorner";
    if (!CreateDirectoryW(dir.c_str(), nullptr) && GetLastError() != ERROR_ALREADY_EXISTS) return {};
    DWORD attr = GetFileAttributesW(dir.c_str());
    if (!(attr & FILE_ATTRIBUTE_DIRECTORY) || (attr & FILE_ATTRIBUTE_REPARSE_POINT)) return {};
    return dir;
}

inline wstring choose(HWND owner, bool save, const wchar_t* ext, const wchar_t* suggested = L"") {
    wchar_t path[4096]{};
    lstrcpynW(path, suggested, ARRAYSIZE(path));
    OPENFILENAMEW panel{};
    panel.lStructSize = sizeof(panel);
    panel.hwndOwner = owner;
    panel.lpstrFile = path;
    panel.nMaxFile = ARRAYSIZE(path);
    panel.lpstrDefExt = ext;
    panel.lpstrFilter = !wcscmp(ext, L"png") ? L"方寸图片\0*.png\0"
        : !wcscmp(ext, L"json") ? L"本机记录或小清单\0*.json\0" : L"方寸小岛\0*.island\0";
    panel.lpstrTitle = save ? L"另存一份" : L"选择本机文件";
    panel.Flags = OFN_EXPLORER | OFN_NOCHANGEDIR | OFN_PATHMUSTEXIST | OFN_DONTADDTORECENT |
        OFN_HIDEREADONLY | (save ? OFN_OVERWRITEPROMPT : OFN_FILEMUSTEXIST);
    if (!(save ? GetSaveFileNameW(&panel) : GetOpenFileNameW(&panel))) return {};
    if (_wcsicmp(PathFindExtensionW(path), (wstring(L".") + ext).c_str()) || PathIsUNCW(path)) {
        MessageBoxW(owner, L"请使用本机路径并保留文件扩展名。", L"方寸", MB_ICONWARNING);
        return {};
    }
    return path;
}

inline wstring read(const wstring& path, DWORD limit) {
    DWORD flags = GetFileAttributesW(path.c_str());
    if (flags == INVALID_FILE_ATTRIBUTES || (flags & (FILE_ATTRIBUTE_DIRECTORY | FILE_ATTRIBUTE_REPARSE_POINT))) return {};
    HANDLE f = CreateFileW(path.c_str(), GENERIC_READ, FILE_SHARE_READ, nullptr, OPEN_EXISTING,
        FILE_FLAG_OPEN_REPARSE_POINT, nullptr);
    if (f == INVALID_HANDLE_VALUE) return {};
    LARGE_INTEGER size;
    DWORD got = 0;
    string bytes;
    if (GetFileType(f) == FILE_TYPE_DISK && GetFileSizeEx(f, &size) && size.QuadPart > 0 && size.QuadPart <= limit) {
        bytes.resize(size.LowPart);
        if (!ReadFile(f, bytes.data(), size.LowPart, &got, nullptr) || got != size.LowPart) bytes.clear();
    }
    CloseHandle(f);
    if (bytes.empty() || bytes.find('\0') != string::npos) return {};
    int n = MultiByteToWideChar(CP_UTF8, MB_ERR_INVALID_CHARS, bytes.data(), (int)bytes.size(), nullptr, 0);
    if (!n) return {};
    wstring text(n, 0);
    MultiByteToWideChar(CP_UTF8, MB_ERR_INVALID_CHARS, bytes.data(), (int)bytes.size(), text.data(), n);
    if (text.front() == L'\ufeff') text.erase(0, 1);
    return text;
}

inline string utf8(const wstring& text) {
    int n = WideCharToMultiByte(CP_UTF8, WC_ERR_INVALID_CHARS, text.data(), (int)text.size(), nullptr, 0, nullptr, nullptr);
    string bytes(n, 0);
    if (n) WideCharToMultiByte(CP_UTF8, WC_ERR_INVALID_CHARS, text.data(), (int)text.size(), bytes.data(), n, nullptr, nullptr);
    return bytes;
}

inline string picture(const wstring& text) {
    DWORD n = 0;
    if (!CryptStringToBinaryW(text.c_str(), 0, CRYPT_STRING_BASE64, nullptr, &n, nullptr, nullptr)
        || n < 8 || n > 24 * 1024 * 1024) return {};
    string bytes(n, 0);
    if (!CryptStringToBinaryW(text.c_str(), 0, CRYPT_STRING_BASE64, (BYTE*)bytes.data(), &n, nullptr, nullptr)
        || memcmp(bytes.data(), "\x89PNG\r\n\x1a\n", 8)) return {};
    return bytes;
}

// 完整写入同一目录的新文件，再原子替换。取消或磁盘写满时原文件还在。
inline bool write(const wstring& path, const string& bytes) {
    if (bytes.empty()) return false;
    GUID id{};
    if (FAILED(CoCreateGuid(&id))) return false;
    wchar_t key[48];
    if (!StringFromGUID2(id, key, ARRAYSIZE(key))) return false;
    const wstring tmp = path + L"." + key + L".tmp";
    HANDLE f = CreateFileW(tmp.c_str(), GENERIC_WRITE, 0, nullptr, CREATE_NEW, FILE_ATTRIBUTE_NORMAL, nullptr);
    if (f == INVALID_HANDLE_VALUE) return false;
    DWORD n = 0;
    bool ok = WriteFile(f, bytes.data(), (DWORD)bytes.size(), &n, nullptr) && n == bytes.size() && FlushFileBuffers(f);
    CloseHandle(f);
    if (ok && MoveFileExW(tmp.c_str(), path.c_str(), MOVEFILE_REPLACE_EXISTING | MOVEFILE_WRITE_THROUGH)) return true;
    DeleteFileW(tmp.c_str());
    return false;
}
}
