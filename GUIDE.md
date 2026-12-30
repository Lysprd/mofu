# Mofu 1.3 — User Guide

[Live browser demo](https://lysprd.github.io/mofu/) · [Releases](https://github.com/Lysprd/mofu/releases/latest) · [Overview](README.md) · [Licenses](THIRD_PARTY_LICENSES.md)

Mofu is a native procedural 3D desktop cat built in Rust (**2.9 MB** on macOS Apple Silicon, **1.5 MB** zipped on Windows x64, **~39 MB** memory, **0.62 ms** per frame on Apple Silicon). Everything runs 100% locally with zero network code.

> **Language note:** Version 1.3 ships with a French app interface.

---

## Install & Quick Start

- **macOS (Apple Silicon):** open `Mofu-1.3-macOS.dmg` and drag `Mofu-1.3.app` to *Applications*. The first time, right-click it and choose *Open*. A monochrome cat icon appears in the menu bar (open eyes when active, closed eyes when paused).
- **Windows (x64):** extract `Mofu-1.3-Windows-x64.zip` and run `Mofu.exe` (keep `mofu_engine.dll`, `Mofu.ico` and the `.wav` files in the same folder).

### Global shortcuts
- **`⌃⌥⌘M`** (macOS) / **`Ctrl+Alt+Win+M`** (Windows): open the **Mofu Studio**
- **`⌃⌥⌘F`** (macOS) / **`Ctrl+Alt+Win+F`** (Windows): start or pause **Focus Mode** (remembers your last duration, 25 min default)
- **`⌃⌥⌘K`** (macOS): restore the system pointer if the session dot pointer is active
- **`⌃⌥⌘4`** (macOS, with Shottr): area screenshot without Mofu

---

## Everyday Gestures

- **Follow & trot:** move your cursor across the screen; Mofu walks, trots, or pounces naturally.
- **Stroke & purr:** move the cursor slowly back and forth over Mofu without clicking for purring and floating hearts.
- **Shake → dizzy:** shake the cursor briskly side to side to send Mofu into a playful dizzy spin with stars.
- **Click:** Mofu swats playfully or steps aside if you click right next to it.
- **Scroll wheel / trackpad:** triggers a smooth somersault roll.
- **Rest & nap:** stop moving and Mofu sits, lies down, and naps — slowing the engine from **120 Hz → 30 Hz → 10 Hz**.

---

## Customisation, Accessories & `MOFU-...` Codes

- **5 starter cats:** **Nori**, **Mochi** (Totoro leaf), **Yuzu** (Knitted scarf), **Pêche** (Jiji collar), and **Sésame**.
- **6 procedural 3D accessories** (macOS Studio & menu bar, Windows tray menu): **Jiji collar**, **Knitted scarf**, **Totoro leaf**, **Felt beret**, **Tangerine**, and **Brass glasses**.
- **Studio & sharing (macOS):** neutral *Washi & Sumi* Studio with live preview, coat/eye/pattern/proportion sliders, **Surprise** button, Undo, and offline `MOFU-...` codes you can copy and share with friends (no server involved).

---

## Focus, Perch & Toys

- **Focus Mode & Pomodoro `25 + 5 min`** (macOS & Windows): ephemeral timers (15 / 25 / 45 / 60 min or chained 25 min focus + 5 min play break), `+5 min` extend, 4-corner choice, automatic pause on sleep. Hover near Mofu on macOS to peek at the timer pill.
- **Auto-corner in full screen / calls** (macOS & Windows): Mofu quietly moves to your chosen corner when you enter full screen or join a call, and returns afterward.
- **Yarn ball** (macOS & Windows): throw it across the screen; Mofu chases it and bats it back.
- **Fish treat, Laser pointer, Window Perch & Duo Mode** *(macOS)*: drop a 3-bite fish treat, shine a soft red laser dot, perch Mofu along the top edge of the active window, or invite a second companion cat.
- **Local synthesised voice:** `Meow.wav`, `Purr.wav`, and `Chirp.wav` are generated on your machine, off by default, and always muted during Focus.

---

## Privacy

- **Read locally in RAM only:** cursor coordinates, foreground app name (mapped to 12 generic categories, never logged), battery level, and optional audio/window-edge flags.
- **Stored on disk:** your preferences, profiles, and (only if you enable *Remember my habits*) four numeric 6-hour activity averages.
- **Never read or sent:** no keystrokes, no screen pixels, no messages, no URLs, no window titles, no microphone recording, no telemetry, no network code.
- **Screen sharing:** *Hide in compatible captures* uses `NSWindowSharingNone` (macOS) or `SetWindowDisplayAffinity` (Windows). Note that ScreenCaptureKit on macOS 15+ may still capture `NSWindowSharingNone` windows — pausing Mofu completely removes the window for guaranteed privacy.

---

## Attribution & Licenses

Mofu is © 2026 Lysprd ([LICENSE](LICENSE)). Procedural geometry, footwork, and gesture foundations are adapted from [PawCursor v2.3.0](https://github.com/miniongk/PawCursor/tree/v2.3.0) (MIT). See [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) for full notices.
