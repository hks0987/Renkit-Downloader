# Renkit — Free Download Manager for Windows

<img src="assets/renkit_256.png" width="96" align="right" alt="Renkit logo">

[![Latest Release](https://img.shields.io/github/v/release/hks0987/Renkit-Downloader?label=Release&color=blue)](https://github.com/hks0987/Renkit-Downloader/releases)
[![Downloads](https://img.shields.io/github/downloads/hks0987/Renkit-Downloader/total?label=Downloads&color=brightgreen)](https://github.com/hks0987/Renkit-Downloader/releases)
[![Platform](https://img.shields.io/badge/Platform-Windows-0078D6?logo=windows)](#install-and-run)

**Renkit** is a fast, free **Internet Download Manager (IDM) alternative** for **Windows**, featuring a clean card-based UI with dark and light themes, multi-connection downloads, smart **expired-link recovery**, and a **Chrome / Edge browser extension**.

*Linux support is coming soon.*

---

## Why Use Renkit Instead of Other Download Managers?

Most download links expire after a few hours. When a large download stops and the link dies, most download managers fail and force you to start over from zero. **Renkit lets you paste a fresh link for the same file and seamlessly resumes right where it stopped.**

| Feature | Renkit | Typical Download Managers |
| :--- | :---: | :---: |
| **Price** | **Free** | Often paid / trial |
| **Resume Expired Links** | **Yes** (paste fresh link) | Usually fails / restarts |
| **Multi-Connection Speed Boost** | **Yes** | Yes |
| **UI & Themes** | Modern cards, Dark/Light + custom accent | Dated / cluttered tables |
| **Background Link Catcher** | Lightweight (opens only on download) | Always-running heavy tray apps |
| **ZIP Integrity Check** | Built-in post-download scan | Usually none |

---

## Features

- **Multi-Connection Engine:** Speeds up downloads with parallel connections, pause/resume, queues, speed limits, and proxy support.
- **Expired-Link Handling:** Right-click → *Replace expired link...* to paste a fresh URL and keep your progress.
- **Modern Card Interface:** Live progress bars with one-click Pause / Resume / Open / Retry / Details. **Details and Settings open directly inside the main window**—no endless popup boxes.
- **Smart Remaining Time & Speed:** Averaged speed and rounded ETA so numbers stay readable and don't jump around.
- **Sidebar Views & Instant Search:** Filter by file type, Active, Waiting, Needs attention, or Finished. Sort by date, name, size, status, progress, or last activity.
- **Light, Dark & Custom Accent Themes:** Match your system or pick any accent colour in Settings → Appearance.
- **Browser Extension (Chrome & Edge):** Intercepts downloads, copies links as backup, and passes referer and cookies for authenticated sites.
- **Duplicate Detection & ZIP Check:** Detects already-finished files, resumes unfinished ones with the new link, and checks ZIP files for damaged entries after download.
- **Quick Paste:** Press **Ctrl+V** anywhere in Renkit with a link copied to add it instantly.

---

## Install and Run

### Windows

1. Download **`RenkitSetup-2.3.2.exe`** (or the latest release) from the [Releases](https://github.com/hks0987/Renkit-Downloader/releases) page.
2. Run the installer and follow the setup wizard.
3. Launch **Renkit Downloader**.

No separate Python installation is required.

### Linux

Linux support is currently in development and coming soon.

### Browser Extension (Recommended)

1. Open `chrome://extensions` (or `edge://extensions`) and enable **Developer mode**.
2. Click **Load unpacked** and select the Renkit `extension` folder.
3. Click the Renkit toolbar icon to check connection status, toggle interception on/off, or click **Open Renkit**.

> **Links not arriving?** Open `http://127.0.0.1:18123/ping` in your browser—it should return `{"ok": true ...}`. If another download manager's extension grabs downloads first, disable it or right-click any link → *Send Link to Renkit*.

---

## Background Link Catcher

The link catcher is a tiny, windowless helper that starts with Windows, uses minimal memory, and **opens Renkit only when a download link arrives** from your browser (or brings it to the front if it's already open).

- Enable it during installation via the link-catcher option.
- Without it, Renkit still catches browser links whenever its window is open.
- Launching Renkit a second time never opens a duplicate window.

---

## Antivirus Warnings on `.exe` / `.msi` Downloads

Windows Security sometimes flags unfinished installer chunks from *any* new, unsigned program. Renkit stores temporary parts in a hidden `.renkit` folder next to your file. If a piece gets blocked, Renkit alerts you and **Resume** re-fetches it.

If you trust the download source, you can add the `.renkit` folder to **Windows Security → Virus & threat protection → Exclusions**. To verify an installer after it finishes, right-click the file → *Properties → Digital Signatures*.

---

## Updates & Privacy

- **Optional Update Checks:** Renkit checks GitHub Releases roughly once a day and notifies you when a newer version is available (never auto-installs). You can turn this off in *Settings → General*.
- **100% Local:** Renkit listens only on `127.0.0.1:18123` and accepts requests strictly from your browser extension.
- **No Tracking:** Renkit collects no personal data or telemetry. Browser cookies needed for authenticated downloads stay in memory only and are never saved to disk.

---

## Roadmap

- Linux support
- Firefox extension
- Drag-and-drop download box
- Multi-language translations
- Continued UI/UX refinements

---

## Support the Project

- **Star** this repository to help others discover Renkit
- **Report bugs & request features** in [Issues](https://github.com/hks0987/Renkit-Downloader/issues)
- **Donate:** Links coming soon

---

## License

Renkit is currently proprietary freeware; its source code is not publicly available at this time (open-source plans may be considered in the future).

Copyright © 2026 **hks0987**. All rights reserved. You may use Renkit for free; see `LICENSE` for terms.
