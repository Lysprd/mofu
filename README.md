<div align="center">

<br />

<img src="docs/mofu-icon-clean.svg" alt="" width="84" />
<br />
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/mofu-logo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/mofu-logo-light.svg" />
  <img src="docs/mofu-logo-light.svg" alt="Mofu" width="210" />
</picture>

<p><strong>A small cat for your desktop, on Windows, Mac and Linux.</strong><br />
It runs after your cursor, purrs when you stroke it, naps when you stop,<br />and moves over when you need the screen. Free.</p>

<p>
  <a href="https://github.com/Lysprd/mofu/releases/download/v1.5.2/Mofu-1.5.2-Windows-x64-Setup.exe"><strong>Get it for Windows</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="https://github.com/Lysprd/mofu/releases/download/v1.5.2/Mofu-1.5.2-macOS.dmg"><strong>Get it for Mac</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="https://github.com/Lysprd/mofu/releases/download/v1.5.2-linux-preview/Mofu-1.5.2-Linux-x64.tar.gz"><strong>Get it for Linux (beta)</strong></a>
  <br /><br />
  <a href="https://lysprd.github.io/mofu/"><strong>Play with it in your browser</strong></a>
</p>

<br />

<img src="docs/mofu-desktop-demo.gif" alt="Mofu on a desktop: it chases the cursor, purrs with hearts when stroked, eats a fish treat, then sits in the corner with a Focus timer" width="820" />

</div>

<br />

## Download

| | File | Needs |
|:--|:--|:--|
| **Windows** | [Installer](https://github.com/Lysprd/mofu/releases/download/v1.5.2/Mofu-1.5.2-Windows-x64-Setup.exe), <!--size:setup-->5.7 MB<!--/--><br />or [portable .zip](https://github.com/Lysprd/mofu/releases/download/v1.5.2/Mofu-1.5.2-Windows-x64.zip), <!--size:zip-->4.0 MB<!--/--> | Windows 10 or 11, 64-bit |
| **Mac** | [Disk image (.dmg)](https://github.com/Lysprd/mofu/releases/download/v1.5.2/Mofu-1.5.2-macOS.dmg), <!--size:dmg-->9.7 MB<!--/--> | macOS 13 or later, Apple Silicon or Intel |
| **Linux**, beta | [Archive (.tar.gz)](https://github.com/Lysprd/mofu/releases/download/v1.5.2-linux-preview/Mofu-1.5.2-Linux-x64.tar.gz), <!--size:linux-->4.6 MB<!--/--> | 64-bit Intel or AMD, glibc 2.34 or later |

The SHA-256 of each file is on the [releases page](https://github.com/Lysprd/mofu/releases) and on [the site](https://lysprd.github.io/mofu/#home).

**On Windows**

1. Run the installer. It doesn’t ask for administrator rights.
2. Windows may show a blue screen that says it protected your PC. Click *More info*, then *Run anyway*. [Why?](#why-does-windows-show-a-blue-warning)
3. The Studio opens. Pick your cat and close the window. Mofu stays, with an icon near the clock.

**On a Mac**

1. Open the `.dmg` and drag Mofu to *Applications*.
2. Open Mofu. The first time, macOS blocks it. Click *Done*. [Why?](#why-does-my-mac-block-it)
3. Go to *System Settings › Privacy & Security*, scroll down and click *Open Anyway*. You only do this once.

Later, **Check for updates…** in Mofu’s menu installs new versions for you. If your Mac has a version before 1.5.1, download this one by hand once.

### On Linux (beta)

Unpack the archive, open a terminal in its folder and run `sh install.sh`. It doesn’t need root. Mofu is then in your applications menu.

It’s new, and so far we’ve only run it on test machines, never on a real desktop. Expect a few rough edges, and [tell us about them](https://github.com/Lysprd/mofu/issues/new/choose).

| Desktop | Does Mofu follow the cursor? |
|:--|:--|
| Any X11 session | Yes |
| KDE Plasma on Wayland | Yes, once you click *Install bridge* in the Studio, under *System* |
| GNOME, Sway or Hyprland on Wayland | No. Apps can’t know where the cursor is there, so Mofu stays in a corner. Toys, Focus and the Studio still work |

<br />

## See

**Dress it.** Seven coats, seven patterns, four eye colours, fifteen accessories, and fluff from smooth to full Angora. Start from one of five cats (Nori, Mochi, Yuzu, Peach, Sesame) or press *Surprise*. Any cat fits in a `MOFU-…` code that you can send to a friend.

<p align="center">
  <img src="docs/mofu-accessories.gif" alt="Mofu wearing twelve of its accessories: bell collar, knitted scarf, leaf, felt beret, tangerine, brass glasses, ninja bandana, straw hat, little crown, headphones, red bowtie and sakura flower" width="820" />
</p>

<p align="center">
  <img src="docs/Mofu-1.3-studio.png" alt="The Mofu Studio: five starter cats, saved profiles and gesture buttons next to a live preview" width="740" />
  <br />
  <sub>The Studio on Windows. It has the same layout on a Mac.</sub>
</p>

**Play with it.**

| | |
|---|---|
| **Stroke** | Move the cursor slowly over Mofu. It purrs. Sounds are off until you turn them on. |
| **Shake** | Shake the cursor from side to side and Mofu gets dizzy. |
| **Treat, yarn, laser** | A fish to eat in three bites, a ball to throw, a red dot to chase. |
| **Perch** | Mofu sits on top of the window you’re using. |
| **Duo** | A second cat moves in. |

**Work with it.**

| | |
|---|---|
| **Focus** | Mofu sits quietly in a corner and keeps time. `Ctrl+Alt+Win+F` on Windows, `⌃⌥⌘F` on a Mac. |
| **Pomodoro 25 + 5** | 25 minutes of quiet, then Mofu comes out for a 5 minute break, and back again. |
| **Calls** | Mofu goes to its corner during a call and comes back when you hang up. [Which calls?](#which-calls-does-it-notice) |

Shortcuts, settings and the rest are in [the guide](GUIDE.md).

<br />

## Questions

### Why does Windows show a blue warning?

It’s called SmartScreen. It stops apps it doesn’t know yet when they aren’t signed with a paid publisher certificate. Mofu doesn’t have one. If your file comes from [our releases page](https://github.com/Lysprd/mofu/releases), click *More info*, then *Run anyway*. If it comes from anywhere else, delete it.

### Why does my Mac block it?

Apple checks apps whose makers pay for its developer programme. Mofu isn’t part of it yet, so macOS asks you to decide. Click *Done*, then *Open Anyway* in *System Settings › Privacy & Security*.

### My antivirus flags Mofu

You’re right to ask. Mofu isn’t signed, and a few of the engines on VirusTotal react to this kind of installer. We built an empty one with the same tool, with no Mofu inside, and it set off alerts too.

With 1.5.2, Microsoft’s engine on VirusTotal flags the Windows installer and the Mac file too. Microsoft Defender finds nothing on our own PC, and we’ve asked Microsoft to look into it.

None of this can prove your file is clean. Compare its SHA-256 with the one on the [releases page](https://github.com/Lysprd/mofu/releases), and scan it yourself if you like.

Please don’t turn your antivirus off for a cat. If it blocks Mofu, leave it blocked and [tell us what it says](https://github.com/Lysprd/mofu/issues/new/choose).

### Is it really free? Is it open source?

Free, yes. No ads, and nothing to buy inside. If you like it, you can [buy me a coffee](https://buymeacoffee.com/lysprd).

Open source, no. The code is private, and this page holds the downloads, the site and the guide. Mofu builds on some open source work, [credited here](THIRD_PARTY_LICENSES.md).

### What does Mofu look at?

Your pointer, the name of the app in front and where its window sits, which known music or call apps use sound, how long ago you last typed, the battery, the hour, and your screens’ layout. It never reads your keys, your screen, your messages or your window titles. [The full list is in the guide.](GUIDE.md#privacy)

All of it stays on your computer. Mofu only goes online when you click *Check for updates…*.

### Which calls does it notice?

Zoom, Microsoft Teams, Webex, Discord and Slack, plus FaceTime on a Mac, while they use the microphone. On a Mac this needs macOS 14.2 or later. A call in a browser tab, like Google Meet, goes unnoticed.

### How heavy is it?

| Measured in December 2026, with Mofu 1.3 | Memory | Time to draw one frame |
|:--|:--:|:--:|
| Our Windows PC | 42 MB | 0.52 ms |
| Apple M1 | 39 MB | 0.60 ms |

Yours will differ. Mofu is a native app, drawn in Rust. It draws up to 120 frames a second if your screen does, and slows down when it sits or sleeps.

### Something else?

[Report a problem or share an idea](https://github.com/Lysprd/mofu/issues/new/choose). For a security problem, read [SECURITY.md](SECURITY.md) first.

<br />

---

<p align="center">
  <sub>
    © 2026–2027 Lysprd (<a href="LICENSE">licence</a>) &middot;
    Movement adapted from PawCursor (<a href="THIRD_PARTY_LICENSES.md">MIT</a>) &middot;
    <a href="https://buymeacoffee.com/lysprd">Buy me a coffee</a>
  </sub>
</p>
