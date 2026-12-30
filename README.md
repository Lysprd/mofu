<div align="center">

<br />

<img src="docs/mofu-icon-clean.svg" alt="mofu" width="84" />
<br />
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/mofu-logo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/mofu-logo-light.svg" />
  <img src="docs/mofu-logo-light.svg" alt="mofu" width="210" />
</picture>

<p><strong>A small cat for your desktop.</strong><br />It follows your cursor, purrs when you stroke it, and moves over when you need the screen.</p>

<p>
  <a href="https://github.com/Lysprd/mofu/releases/download/v1.3.1/Mofu-1.3-macOS.dmg"><strong>Download for macOS</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="https://github.com/Lysprd/mofu/releases/download/v1.3.1/Mofu-1.3-Windows-x64.zip"><strong>Windows x64</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="https://lysprd.github.io/mofu/"><strong>Try it in your browser</strong></a>
</p>

<br />

<img src="docs/mofu-desktop-demo.gif" alt="Mofu on a desktop: it chases the cursor, purrs with hearts when stroked, eats a fish treat, then sits in the corner with a Focus timer" width="800" />

</div>

<br />

## Why keep a cat on your desktop

**It stays out of your way.** On a call or in full screen, Mofu goes to the corner by itself. With Window Perch on, it sits along the top edge of the window you're working in. In Focus mode it keeps time quietly: 25 minutes on, 5 off.

**It's light.** The engine is native Rust and slows down with the cat: up to 120 Hz when it moves, 30 Hz when it sits, 10 Hz when it sleeps.

| macOS app | Windows zip | Memory | Engine time per frame |
|:--:|:--:|:--:|:--:|
| **2.9 MB** | **1.5 MB** | **~39 MB** | **0.62 ms** on Apple Silicon |

**It's private.** No account, no telemetry, no network code. Mofu uses your cursor position, the name and position of the app in front, and your battery level. It never reads your keystrokes, your screen, or your window titles.

<br />

<p align="center">
  <img src="docs/mofu-demo.gif" alt="Three Mofu cats, Nori, Mochi and Yuzu, rendered live in 3D" width="760" />
</p>

<br />

## Make it yours

The Studio sets coat, pattern, eyes, proportions and temperament with a live preview. Start from one of five cats (Nori, Mochi, Yuzu, Pêche, Sésame) or press Surprise. Every cat fits in a `MOFU-...` code you can send to a friend, with no server involved.

<p align="center">
  <img src="docs/Mofu-1.3-studio.png" alt="The Mofu Studio, with coat, eyes, pattern, accessory and size next to a live preview" width="740" />
  <br />
  <sub>Shown in English. Version 1.3 ships with a French interface.</sub>
</p>

<br />

### Six things to wear

A Jiji collar, a knitted scarf, a Totoro leaf, a felt beret, a winter tangerine, and round brass glasses. Each is modelled in 3D and moves with the cat.

<p align="center">
  <img src="docs/mofu-accessories.gif" alt="Mofu wearing the beret, the tangerine and the brass glasses" width="760" />
</p>

<br />

## Things to do together

| | |
|---|---|
| **Stroking & shaking** | Move the cursor slowly over Mofu to hear it purr (synthesised locally, off by default). Shake the cursor quickly to make it dizzy. |
| **Yarn ball** | Throw it across the screen. Mofu chases it and bats it back. |
| **Focus** | `⌃⌥⌘F` on macOS, `Ctrl+Alt+Win+F` on Windows. 25 + 5 min Pomodoro or custom timers, tucked in your chosen corner. |
| **Fish treat** *(macOS)* | Mofu trots over and eats it in three bites. |
| **Laser pointer** *(macOS)* | A soft red dot to run after. |
| **Window Perch & Duo** *(macOS)* | Sit on top of the active window, or invite a second cat for company. |

See [GUIDE.md](GUIDE.md) for all shortcuts, accessories, and privacy details.

<br />

## Install

1. Get the latest build from [Releases](https://github.com/Lysprd/mofu/releases/latest).
2. **macOS (Apple Silicon):** open `Mofu-1.3-macOS.dmg` and drag Mofu to *Applications*. The first time, right-click it and choose *Open*.
3. **Windows (x64):** unzip `Mofu-1.3-Windows-x64.zip` and run `Mofu.exe`.

<br />

---

<p align="center">
  <sub>
    © 2026 Lysprd (<a href="LICENSE">LICENSE</a>) &middot;
    Procedural foundations adapted from PawCursor (<a href="THIRD_PARTY_LICENSES.md">MIT</a>)
  </sub>
</p>
