<div align="center">

<br />

<img src="docs/mofu-icon-clean.svg" alt="mofu" width="84" />
<br />
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/mofu-logo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/mofu-logo-light.svg" />
  <img src="docs/mofu-logo-light.svg" alt="mofu" width="210" />
</picture>

<p><strong>A calm, native 3D cat for your desktop.</strong><br />
Zero clutter, zero telemetry, no Electron. It keeps you company while you work and steps aside the second you need your screen.</p>

<p>
  <a href="https://github.com/Lysprd/mofu/releases/download/v1.5.1/Mofu-1.5.1-macOS.dmg"><strong>Download for macOS</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="https://github.com/Lysprd/mofu/releases/download/v1.5.1/Mofu-1.5.1-Windows-x64-Setup.exe"><strong>Download for Windows x64</strong></a> (<a href="https://github.com/Lysprd/mofu/releases/download/v1.5.1/Mofu-1.5.1-Windows-x64.zip">portable .zip</a>)
  &nbsp;&middot;&nbsp;
  <a href="https://lysprd.github.io/mofu/"><strong>Try it live in your browser →</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="https://buymeacoffee.com/lysprd"><strong>Buy me a coffee ☕</strong></a>
</p>

<br />

<img src="docs/mofu-desktop-demo.gif" alt="Mofu on a desktop: it chases the cursor, purrs with hearts when stroked, eats a fish treat, then sits in the corner with a Focus timer" width="820" />

</div>

<br />

## Why Mofu instead of another desktop pet?

Most desktop pets run a whole browser in Electron, get in the way during calls, or loop static pixel sprites. Mofu is built to feel alive **without ever getting in your way**.

| Benefit | What it means for you |
|---|---|
| **Never interrupts your work** | Auto-moves to your corner during video calls and full-screen video. Click-through overlay. Built-in **Focus & 25+5 Pomodoro** timer. |
| **Featherlight on your machine** | Native Rust 3D engine and native windows on both systems (no Electron, no browser runtime). Scales down automatically: **120 Hz** active → **30 Hz** resting → **10 Hz** asleep. |
| **100% private by design** | **100% local, zero background network** (on-demand GitHub Releases check only when you click *Check for updates*). No account, no telemetry. Never reads keystrokes, messages, URLs, window titles, or screen pixels. |
| **Actually alive in 3D** | Real procedural animation with inertia, ear springs, tail physics, and gestures — not recycled sprite sheets. |
| **Free, instant & shareable** | A few megabytes to download, no sign-up. Share any custom cat with a friend using an offline `MOFU-...` code. |

<br />

| | Download | Memory | Engine frame time | Background network requests |
|:--|:--:|:--:|:--:|:--:|
| **macOS** (Apple M1) | **8.1 MB** `.dmg`, Apple Silicon and Intel | **~39 MB** | **0.60 ms** | **0** |
| **Windows x64** | **5.6 MB** installer, **3.9 MB** portable | **~42 MB** | **0.52 ms** | **0** |

<br />

<p align="center">
  <img src="docs/mofu-demo.gif" alt="Three Mofu cats, Nori, Mochi and Yuzu, rendered live in 3D" width="760" />
</p>

<br />

## Make it yours

Shape your cat in the Studio with a live preview: **7 coats**, **4 iris colours**, **7 patterns** (Solid, Tabby, Spotted, Bicolor, Calico, Tuxedo, Siamese), a **fluff slider** from smooth to full **Angora**, proportions, and temperament. Start from five ready-made cats (**Nori, Mochi, Yuzu, Peach, Sesame**), each one click away on its own portrait card, or press **Surprise**. Six gesture buttons under the preview make it meow, groom, purr, spin, sleep or stretch. Every cat exports to a one-line `MOFU-...` code you can send to a friend — no server needed. The *Washi & Sumi* Studio is native on both systems: AppKit on macOS, Win32 on Windows.

<p align="center">
  <img src="docs/Mofu-1.3-studio.png" alt="The illustrated Mofu Studio: five starter cats, saved profiles and six gesture buttons next to a live preview" width="740" />
  <br />
  <sub>The Studio on Windows. The macOS one has the same layout.</sub>
</p>

<br />

### Twelve procedural 3D accessories

A **Jiji collar**, a **knitted scarf**, a **Totoro leaf**, a **felt beret**, a **winter tangerine**, **round brass glasses**, a **ninja bandana**, a **straw hat**, a **little crown**, **headphones**, a **red bowtie**, and a **sakura flower**. Modelled in 3D so they follow every turn, pounce, and nap.

<p align="center">
  <img src="docs/mofu-accessories.gif" alt="Mofu wearing the beret, the tangerine and the brass glasses" width="760" />
</p>

<br />

## Everyday interactions & toys

| | |
|---|---|
| **Stroke & purr** | Move the cursor slowly over Mofu to hear it purr (synthesised locally, off by default). |
| **Shake → dizzy** | Shake the cursor briskly side to side to send Mofu into a playful dizzy spin with stars. |
| **Focus & Pomodoro** | `⌃⌥⌘F` (macOS) / `Ctrl+Alt+Win+F` (Windows). 25 + 5 min Pomodoro or custom timers, tucked in your chosen corner. |
| **Yarn ball** | Throw it across the screen. Mofu chases it and bats it back. |
| **Fish treat** | Mofu trots over and nibbles it in three bites. |
| **Laser pointer** | A soft red dot to chase across your workspace. |
| **Paw print cursor** | Swap your pointer for a paw print or a dot until you pause or quit. `⌃⌥⌘K` / `Ctrl+Alt+Win+K` brings yours back. |
| **Window Perch & Duo** | Perch along the top edge of your active window, or invite a second cat for company. |

Everything above works on macOS and Windows. The few macOS-only extras are the menu bar icon (Windows has a tray icon) and the Shottr screenshot shortcut.

See [GUIDE.md](GUIDE.md) for all shortcuts, accessories, and privacy details.

<br />

## Install

1. **macOS 13 or later (Apple Silicon and Intel):** download [Mofu-1.5.1-macOS.dmg](https://github.com/Lysprd/mofu/releases/download/v1.5.1/Mofu-1.5.1-macOS.dmg), open it, and drag Mofu to *Applications*. Mofu is not notarized by Apple yet, so macOS blocks it the first time: open it once, click *Done*, then go to *System Settings › Privacy & Security* and click *Open Anyway*.
2. **Windows (x64):** run [Mofu-1.5.1-Windows-x64-Setup.exe](https://github.com/Lysprd/mofu/releases/download/v1.5.1/Mofu-1.5.1-Windows-x64-Setup.exe). No administrator rights. It installs Mofu for your account, adds it to the Start menu, offers *Launch at login* and opens the Studio. Remove it any time from *Settings › Apps*. Prefer no installer? Unzip the [portable .zip](https://github.com/Lysprd/mofu/releases/download/v1.5.1/Mofu-1.5.1-Windows-x64.zip) and run `Mofu.exe`.
3. **Or try it right now:** [lysprd.github.io/mofu](https://lysprd.github.io/mofu/) runs Mofu’s own Rust engine in WebAssembly.

Later versions are one click away with **Check for updates…** in the menu or the Studio. On a Mac, or with 1.3.1 or earlier, download 1.5.1 by hand once: the macOS packages before 1.5.1 could not open on other computers.

<br />

---

<p align="center">
  <sub>
    © 2026–2027 Lysprd (<a href="LICENSE">LICENSE</a>) &middot;
    Procedural foundations adapted from PawCursor (<a href="THIRD_PARTY_LICENSES.md">MIT</a>) &middot;
    <a href="https://buymeacoffee.com/lysprd">Support Mofu ☕</a>
  </sub>
</p>
