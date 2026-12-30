# Mofu 1.5 — User Guide

[Live browser demo](https://lysprd.github.io/mofu/) · [Release 1.5.0](https://github.com/Lysprd/mofu/releases/tag/v1.5.0) · [Overview](README.md) · [Licenses](THIRD_PARTY_LICENSES.md)

Mofu is a native procedural 3D desktop cat built in Rust, for macOS (Apple Silicon) and Windows (x64). It uses about **39 MB** of memory on macOS and **42 MB** on Windows, and draws a frame in **0.60 ms** on an Apple M1 and **0.52 ms** on our Windows test PC. It is 100% local, with zero background network (on-demand GitHub Releases check only when you click *Check for updates*).

---

## Install & Quick Start

The downloads and the settings folder keep the `Mofu-1.3` name in 1.5.0, so an update finds your existing cat and profiles.

- **macOS (Apple Silicon):** open `Mofu-1.3-macOS.dmg` and drag `Mofu-1.3.app` to *Applications*. The first time, right-click it and choose *Open*. A monochrome cat icon appears in the menu bar (open eyes when active, closed eyes when paused).
- **Windows (x64), installer:** run `Mofu-1.3-Windows-x64-Setup.exe`. It needs no administrator rights: it copies Mofu to `%LocalAppData%\Programs\Mofu`, adds a Start menu shortcut, turns on *Launch at login* the first time, and opens the Studio. Running a newer installer updates Mofu and keeps your settings, including your *Launch at login* choice.
- **Windows (x64), portable:** extract `Mofu-1.3-Windows-x64.zip` and run `Mofu.exe` (keep `mofu_engine.dll`, `Mofu.ico` and the `.wav` files in the same folder).
- **SmartScreen:** the Windows files are not code-signed yet, so Windows may warn you the first time. If you downloaded them from the official Releases page, choose *More info*, then *Run anyway*.
- **Uninstall on Windows:** switch off *Launch at login* in the Studio, quit Mofu, then delete `%LocalAppData%\Programs\Mofu` and the Start menu shortcut. Your settings are in `%AppData%\Mofu-1.3`.

### Updates
Choose **Check for updates…** in the menu bar or tray menu, or in the Studio’s *System* tab. Mofu then asks GitHub Releases for the latest version. If there is one, it asks before downloading, installs it and reopens. Your settings and profiles are kept. It never checks on its own. This works from 1.3.2 onwards; earlier versions need one manual download.

### Global shortcuts
- **`⌃⌥⌘M`** (macOS) / **`Ctrl+Alt+Win+M`** (Windows): open the **Mofu Studio**
- **`⌃⌥⌘F`** (macOS) / **`Ctrl+Alt+Win+F`** (Windows): start or pause **Focus Mode** (remembers your last duration, 25 min default)
- **`⌃⌥⌘K`** (macOS) / **`Ctrl+Alt+Win+K`** (Windows): bring your own cursor back if you picked *Paw print* or *Dot*
- **`⌃⌥⌘4`** (macOS, with Shottr): area screenshot without Mofu

---

## Everyday Gestures

- **Follow & trot:** move your cursor across the screen; Mofu walks, trots, or gallops after it without jumping on its own. *Pounce* is still in the gestures menu.
- **Stroke & purr:** move the cursor slowly back and forth over Mofu without clicking for purring and floating hearts.
- **Shake → dizzy:** shake the cursor briskly side to side to send Mofu into a playful dizzy spin with stars.
- **Click:** Mofu swats playfully or steps aside if you click right next to it.
- **Scroll wheel / trackpad:** triggers a smooth somersault roll.
- **Rest & nap:** stop moving and Mofu sits, lies down, and naps — slowing the engine from **120 Hz → 30 Hz → 10 Hz**. On Windows the top rate follows your display and is capped at 60 Hz on battery or while the Studio is open.

---

## Customisation, Accessories & `MOFU-...` Codes

- **5 starter cats** (Studio, *Style › Profiles*): one click on a portrait to adopt **Nori**, **Mochi** (Totoro leaf), **Yuzu** (Knitted scarf), **Peach** (Jiji collar), and **Sesame**.
- **12 procedural 3D accessories** (in the Studio and the menu): **Jiji collar**, **Knitted scarf**, **Totoro leaf**, **Felt beret**, **Tangerine**, **Brass glasses**, **Bandana**, **Straw hat**, **Crown**, **Headphones**, **Bowtie**, and **Sakura**.
- **7 coat patterns** (Studio, *Style › Essential*): **Solid**, **Tabby**, **Spotted**, **Bicolor**, **Calico**, **Tuxedo**, and **Siamese**. *Intensity* and *Auto* in *Refine* set how strongly the pattern shows.
- **Fluff** (Studio, *Style › Refine*): a slider from **Smooth** to full **Angora**, with a thicker tail, cheeks, ruff and ear tufts. *Reset* brings back the smooth coat.
- **6 quick gestures** (Studio, under the preview): **Meow**, **Groom**, **Purr**, **Dizzy**, **Sleep**, and **Stretch**. The others are in *All gestures…*.
- **Studio & sharing:** the same *Washi & Sumi* Studio on both systems, built with native AppKit on macOS and native Win32 on Windows (no Electron, sharp on every display scale). Live preview, coat/eye/pattern/proportion sliders, **Surprise** button, Undo, and offline `MOFU-...` codes you can copy and share with friends (no server involved). Codes made in 1.3 still work. A code that uses a new pattern or accessory needs 1.4.0 or later on the other side.

---

## Focus, Perch & Toys

- **Focus Mode & Pomodoro `25 + 5 min`** (macOS & Windows): ephemeral timers (15 / 25 / 45 / 60 min or chained 25 min focus + 5 min play break), `+5 min` extend, 4-corner choice, automatic pause on sleep. Hover near Mofu to peek at the timer pill.
- **Auto-corner in full screen / calls** (macOS & Windows): Mofu quietly moves to your chosen corner when you enter full screen or join a call, and returns afterward.
- **Yarn ball** (macOS & Windows): throw it across the screen; Mofu chases it and bats it back.
- **Fish treat, Laser pointer, Window Perch & Duo Mode** (macOS & Windows): drop a 3-bite fish treat, shine a soft red laser dot, perch Mofu along the top edge of the active window, or invite a second companion cat.
- **Cursor** (macOS & Windows; Studio, *Play › Toys*, or the *Cursor* submenu): **Paw print**, **Dot**, or **Your own**. It lasts until you pause or quit Mofu. On Windows, if Mofu ever stops unexpectedly, your cursor comes back the next time it starts.
- **Local synthesised voice:** `Meow.wav`, `Purr.wav`, and `Chirp.wav` are generated on your machine, off by default, and always muted during Focus.

---

## Privacy

- **Read locally in RAM only:** cursor coordinates, foreground app name (mapped to 12 generic categories, never logged), battery level, and optional audio/window-edge flags.
- **Stored on disk:** your preferences, profiles, and (only if you enable *Remember my habits*) four numeric 6-hour activity averages.
- **Never read or sent:** no keystrokes, no screen pixels, no messages, no URLs, no window titles, no microphone recording, no telemetry.
- **Network:** none in the background. Only *Check for updates…* contacts GitHub, when you click it.
- **Screen sharing:** *Hide in compatible captures* uses `NSWindowSharingNone` (macOS) or `SetWindowDisplayAffinity` (Windows). Note that ScreenCaptureKit on macOS 15+ may still capture `NSWindowSharingNone` windows — pausing Mofu completely removes the window for guaranteed privacy.

---

## Attribution & Licenses

Mofu is © 2026 Lysprd ([LICENSE](LICENSE)). Procedural geometry, footwork, and gesture foundations are adapted from [PawCursor v2.3.0](https://github.com/miniongk/PawCursor/tree/v2.3.0) (MIT). See [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) for full notices.
