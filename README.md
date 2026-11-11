# Renkit

<img src="assets/renkit_256.png" width="96" align="right" alt="Renkit logo">

A free download manager for **Windows**, with a clean card-based interface in **dark and light** themes. It downloads with several connections, resumes after interruptions, and copes with links that expire.

**Linux support is coming soon.**

## Why I made this

Many download links are temporary and expire after a few hours. When a big download stops and its link has expired, most programs just fail and everything already downloaded is wasted. Renkit lets you paste a **fresh link for the same file** and continues where it stopped.

## Features

- Multi-connection downloads, pause/resume, waiting list (queue), speed limit, proxy support
- **Expired-link handling**: asks for a new link and carries on (right-click → *Replace expired link...*)
- **Remaining** shows the time left *and* the % left, and keeps the last value for paused downloads
- Cards with a live progress bar and one-click Pause / Resume / Open / Retry / Details. **Details open in a side panel inside the main window** (speed, connections, link, file info)
- Sidebar views (Everything, file types, Active, Waiting, Needs attention, Finished) and instant search
- **Sort** by date added, name, size, status, progress or last activity (ascending or descending, remembered)
- Right-click menu: *Show progress details*, open, show in folder, rename/move, download again, remove
- **Light and dark themes** and **any accent colour you pick** (Settings → Appearance), or follow your system
- **Settings open inside the main window** (the sidebar switches to the settings sections)
- **Steady speed and time left**: speed is averaged over a few seconds and the time left is rounded, so numbers don't jump
- Browser extension (Chrome / Edge): sends downloads to Renkit, copies the link to your clipboard as a backup, passes referer and cookies for sites that need them
- Smart duplicate handling (finished file → tells you; unfinished → resumes it with the new link)
- Checks ZIP files after download and names any damaged files inside
- Press **Ctrl+V** with a link copied to add it instantly

## Install and run

**Windows:** Download the latest installer from the **Releases** page.

### Windows

1. Download `RenkitSetup-1.0.0.exe` from the [Releases](https://github.com/hks0987/Renkit-Downloader/releases) page.
2. Run the installer.
3. Follow the installation instructions.
4. Launch Renkit Downloader.

No separate Python installation is required.

### Linux

Linux support is coming soon.

### Browser extension (optional but recommended)

1. Open `chrome://extensions` (or `edge://extensions`) and turn on **Developer mode**.
2. Choose **Load unpacked** and select the Renkit `extension` folder.
3. Click the Renkit icon in the toolbar: it shows whether Renkit (or the link catcher) is listening, and has an on/off switch and an **Open Renkit** button.

**Links not arriving?** Open http://127.0.0.1:18123/ping in your browser; it should show `{"ok": true ...}`.

Another download manager's browser extension may grab downloads first, so turn it off or right-click a link → *Send Link to Renkit*.

## Link catcher (Renkit doesn't have to stay open)

The link catcher is a tiny helper with no window. It waits for downloads from your browser extension and **opens Renkit only when a link arrives** (or brings it to the front if it is already open). It starts with your computer and uses very little memory.

- Install: use the link-catcher option provided during installation.
- Without it, Renkit listens for browser links itself, but only while its window is open.
- Starting Renkit a second time never opens a second copy; it just shows the one that is running.

## Antivirus warnings on .exe / .msi downloads

Windows Security sometimes flags unfinished installer pieces from *any* new, unsigned program. Renkit keeps unfinished parts in a hidden `.renkit` folder next to your file (like a browser does). If a piece is still blocked, Renkit tells you, and **Resume** fetches it again.

If you trust the source, you can add the `.renkit` folder to Windows Security → Virus & threat protection → Exclusions. To check a file is genuine, right-click the finished file → Properties → Digital Signatures.

## Updates

Renkit checks the GitHub Releases page about once a day and shows a bar when a newer version exists. It only tells you: nothing is installed without you. Turn it off in Settings → General, or use **Check now**. This sends a normal web request to GitHub.

## Privacy and safety

- Everything runs on your computer. Renkit listens only on `127.0.0.1:18123` and only accepts requests from your browser extension.
- The extension asks for access to all sites because reading the cookies a download needs requires it. Cookies stay in memory and are not saved to disk.
- Only download files you have the right to download.
- Renkit collects no data. The optional update check is a normal web request to GitHub (you can turn it off).

## Status

Early release. Windows is currently supported. Linux support is planned.

**Bug reports are very welcome.**

## Roadmap

- Linux support
- Firefox extension, drag-and-drop box, translations
- Better UI/UX

## Support the project

I'm building this in my free time and want to keep improving it.

- **Star** the repo and share it
- **Report bugs** and ideas in *Issues*
- **Donate:** links coming soon

## Development and open-source plans

Renkit is currently a proprietary application and its source code is not publicly available. I may make the project open source in the future.

## License

Copyright (c) 2026 hks0987. All rights reserved. You may use Renkit for free; see `LICENSE` for what is not allowed.

Made by hks0987.