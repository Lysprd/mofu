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
Zero clutter, zero telemetry, 2.9 MB. It keeps you company while you work and steps aside the second you need your screen.</p>

<p>
  <a href="https://github.com/Lysprd/mofu/releases/download/v1.3.1/Mofu-1.3-macOS.dmg"><strong>Download for macOS</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="https://github.com/Lysprd/mofu/releases/download/v1.3.1/Mofu-1.3-Windows-x64.zip"><strong>Download for Windows x64</strong></a>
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

Most desktop pets burn battery in Electron, get in the way during calls, or loop static pixel sprites. Mofu is built to feel alive **without ever getting in your way**.

| Benefit | What it means for you |
|---|---|
| **Never interrupts your work** | Auto-moves to your corner during video calls and full-screen video. Click-through overlay. Built-in **Focus & 25+5 Pomodoro** timer. |
| **Featherlight on CPU & battery** | Native Rust 3D engine (no Electron, no browser runtime). Scales down automatically: **120 Hz** active → **30 Hz** resting → **10 Hz** asleep. |
| **100% private by design** | **Zero network code, zero account, zero telemetry.** Never reads keystrokes, messages, URLs, window titles, or screen pixels. |
| **Actually alive in 3D** | Real procedural animation with inertia, ear springs, tail physics, and gestures — not recycled sprite sheets. |
| **Free, instant & shareable** | **2.9 MB** download. Share any custom cat with a friend using an offline `MOFU-...` code. |

<br />

| macOS app | Windows zip | Memory | Engine frame time | Network requests |
|:--:|:--:|:--:|:--:|:--:|
| **2.9 MB** | **1.5 MB** | **~39 MB** | **0.60 ms** on Apple Silicon | **0** |

<br />

<p align="center">
  <img src="docs/mofu-demo.gif" alt="Three Mofu cats, Nori, Mochi and Yuzu, rendered live in 3D" width="760" />
</p>

<br />

## Make it yours

Shape your cat in the Studio with a live preview: **7 coats**, **4 iris colours**, **4 patterns**, proportions, and temperament. Start from five ready-made cats (**Nori, Mochi, Yuzu, Pêche, Sésame**) or press **Surprise**. Every cat exports to a one-line `MOFU-...` code you can send to a friend — no server needed.

<p align="center">
  <img src="docs/Mofu-1.3-studio.png" alt="The Mofu Studio, with coat, eyes, pattern, accessory and size next to a live preview" width="740" />
  <br />
  <sub>Shown in English. Version 1.3 ships with a French interface.</sub>
</p>

<br />

### Six procedural 3D accessories

A **Jiji collar**, a **knitted scarf**, a **Totoro leaf**, a **felt beret**, a **winter tangerine**, and **round brass glasses**. Modelled in 3D so they follow every turn, pounce, and nap.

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
| **Fish treat** *(macOS)* | Mofu trots over and nibbles it in three bites. |
| **Laser pointer** *(macOS)* | A soft red dot to chase across your workspace. |
| **Window Perch & Duo** *(macOS)* | Perch along the top edge of your active window, or invite a second cat for company. |

See [GUIDE.md](GUIDE.md) for all shortcuts, accessories, and privacy details.

<br />

## Install

1. **macOS (Apple Silicon):** download [Mofu-1.3-macOS.dmg](https://github.com/Lysprd/mofu/releases/download/v1.3.1/Mofu-1.3-macOS.dmg), open it, and drag Mofu to *Applications*. The first time, right-click it and choose *Open*.
2. **Windows (x64):** download [Mofu-1.3-Windows-x64.zip](https://github.com/Lysprd/mofu/releases/download/v1.3.1/Mofu-1.3-Windows-x64.zip), unzip the folder, and run `Mofu.exe`.
3. **Or try it right now:** [lysprd.github.io/mofu](https://lysprd.github.io/mofu/) runs the exact same Rust engine in WebAssembly.

<br />

---

<p align="center">
  <sub>
    © 2026 Lysprd (<a href="LICENSE">LICENSE</a>) &middot;
    Procedural foundations adapted from PawCursor (<a href="THIRD_PARTY_LICENSES.md">MIT</a>) &middot;
    <a href="https://buymeacoffee.com/lysprd">Support Mofu ☕</a>
  </sub>
</p>
