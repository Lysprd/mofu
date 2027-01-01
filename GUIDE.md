# Mofu guide

[Play in your browser](https://lysprd.github.io/mofu/) · [Release 1.5.2](https://github.com/Lysprd/mofu/releases/tag/v1.5.2) · [Overview](README.md) · [Questions](README.md#questions) · [Licences](THIRD_PARTY_LICENSES.md)

Mofu runs on Windows 10 and 11 (64-bit), on macOS 13 or later (Apple Silicon and Intel) and on Linux (64-bit, [in beta](#linux-beta)). Everything here works on Windows and Mac, unless it says otherwise. The Linux section says what is different there.

---

## Install

### Windows, with the installer

1. Run `Mofu-1.5.2-Windows-x64-Setup.exe`. It doesn’t ask for administrator rights.
2. If a blue screen says Windows protected your PC, click *More info*, then *Run anyway*. [Why this happens](README.md#why-does-windows-show-a-blue-warning).
3. The Studio opens. Close it when your cat is ready: Mofu stays, with an icon near the clock.

Mofu goes to `%LocalAppData%\Programs\Mofu` and to the Start menu. The installer also offers to start it with Windows (*Launch at login*).

### Windows, without the installer

Unzip `Mofu-1.5.2-Windows-x64.zip` and run `Mofu.exe`. Keep the other files in the same folder.

### Mac

1. Open `Mofu-1.5.2-macOS.dmg` and drag `Mofu.app` to *Applications*. If you still have `Mofu-1.3.app` there, move it to the Trash.
2. Open Mofu. The first time, macOS blocks it. Click *Done*. [Why this happens](README.md#why-does-my-mac-block-it).
3. Go to *System Settings › Privacy & Security*, scroll down and click *Open Anyway*. You only do this once.

A small cat appears in the menu bar. Its eyes are open when Mofu is awake and closed when it’s paused.

### Linux, beta

1. Unpack `Mofu-1.5.2-Linux-x64.tar.gz` and open a terminal in its folder.
2. Run `sh install.sh`. It doesn’t need root.
3. Open Mofu from your applications menu.

Mofu follows your cursor on X11, and on KDE Plasma with Wayland once you click *Install bridge* in the Studio, under *System*. On GNOME, Sway and Hyprland with Wayland it stays in a corner, because apps can’t know where the cursor is there.

Strokes, clicks, app reactions and *Perch* need X11. Cursor styles, hiding from screen sharing, fading while you type and global shortcuts aren’t on Linux. `mofu help` lists commands that you can bind to your own shortcuts, and `mofu doctor` says what your desktop supports.

So far we’ve only run it on test machines, never on a real desktop. [Tell us](https://github.com/Lysprd/mofu/issues/new/choose) how it goes on yours.

### Update

Choose **Check for updates…** in Mofu’s menu or in the Studio, under *System*. Mofu asks GitHub for the latest version, and asks you before it downloads anything. Your cats and settings are kept.

It never checks by itself, unless you turn on *Tell me about new versions*, just below. Mofu then asks GitHub once a day and shows a small dot when there’s something new. Nothing is downloaded until you say so.

This works from version 1.3.2 on Windows and 1.5.1 on a Mac. With an older one, download the new version by hand once.

On Linux, *Check for updates…* tells you about a new version, and you install it yourself.

### Uninstall

- **Windows:** open *Settings › Apps*, find Mofu and choose *Uninstall*. Your settings stay in `%AppData%\Mofu-1.3` until you delete that folder. The name hasn’t changed since 1.3, so updates find your cats.
- **Mac:** quit Mofu and move it to the Trash.
- **Linux:** run `sh install.sh --remove` from the archive. Your settings stay in `~/.config/Mofu-1.3`.

---

## Shortcuts

| | Windows | Mac |
|:--|:--|:--|
| Open the Studio | `Ctrl+Alt+Win+M` | `⌃⌥⌘M` |
| Start or pause Focus | `Ctrl+Alt+Win+F` | `⌃⌥⌘F` |
| Bring your own cursor back | `Ctrl+Alt+Win+K` | `⌃⌥⌘K` |
| Screenshot without Mofu, with Shottr | | `⌃⌥⌘4` |

---

## Light or dark

Click the moon or the sun at the top right of the Studio. To follow your system instead, go to *System › Display*.

---

## Everyday life

- **Follow.** Move the cursor and Mofu walks, trots or gallops after it.
- **Stroke.** Move the cursor slowly over Mofu, without clicking. It purrs.
- **Shake.** Shake the cursor quickly from side to side. Mofu gets dizzy.
- **Click.** Mofu swats, or steps aside if you click right next to it. Your click still goes to what’s under it.
- **Scroll.** Mofu rolls.
- **Stop.** Mofu sits, lies down, then falls asleep.

Mofu fades while you type and when you point at text.

---

## Your cat

Everything is in the Studio, under *Cat*.

- **Starter cats:** Nori, Mochi, Yuzu, Peach and Sesame. One click to adopt.
- **Coat:** seven colours, and seven patterns (Solid, Tabby, Spotted, Bicolor, Calico, Tuxedo, Siamese). Once you pick a pattern, *Blend* sets how strongly it shows, and in which second colour.
- **Fluff:** from *Smooth* to full *Angora*.
- **Shape:** small, medium or large, then the ears, eyes, tail and outline, one by one.
- **Accessories**, under *Showroom*: bell collar, scarf, leaf, beret, tangerine, glasses, bandana, straw hat, crown, headphones, bowtie, sakura, winter hat, witch hat and party hat. A cat that wears nothing puts on a hat by itself in December, around Halloween and on New Year. Turn off *Festive hats* under *Feel › Fine-tune* if you’d rather not.
- **Stroke it:** hold the mouse button down on the cat in the Studio and move. It purrs.
- **Gestures:** Meow, Groom, Purr, Dizzy, Sleep and Stretch are under the preview. The others are in *All gestures…*.
- **Small surprises:** stop after a quick move and Mofu may crouch, wiggle and pounce, and now and then it misses. It kneads and turns around before a nap, blinks slowly when you stroke it gently, and greets you when you come back after twenty minutes. Once in a long while it dashes around your pointer. Turn off *Adapt to my rhythm* under *Feel › Fine-tune* for a calmer cat.
- **Profiles:** name your cat and save it. Keep as many as you like.

### Share your cat

Under *Cat › Profiles*, *Copy link* gives a link that opens your cat on Mofu’s page, where anyone can play with it. *Copy code* gives the same cat as a `MOFU-…` code. Your friend copies either one and clicks *Import*. The cat is written in the link itself, so nothing is kept on a server.

Codes from 1.3 still work. If a cat wears something added in 1.4, your friend needs 1.4 or later, and 1.5.2 for the three hats.

---

## Focus

Turn the dial to choose a length, from 5 minutes to an hour, then press *Start*. Mofu goes to the corner you choose and stays quiet. Point near it to see the time left. You can add 5 minutes, and the timer pauses when the computer sleeps.

**Pomodoro 25 + 5** goes round and round. After 25 minutes Mofu stretches and comes out to play. Five minutes later it goes back to its corner, and the next 25 minutes start. Stop whenever you like.

## Calls and full screen

During a call, Mofu hides at the edge of the screen: only its eyes and ears show. When you hang up, it hops back. You can turn this off with *Calls*, under *System › Reactions*.

In front of a full-screen video, a game or slides, Mofu leaves the screen. Under *System › Display*, you can ask it to wait in its corner or to stay instead.

| | Calls it notices, while they use the microphone |
|:--|:--|
| **Windows** | Zoom, Microsoft Teams, Webex, Discord, Slack, WhatsApp, Signal, Telegram, Messenger |
| **Mac**, macOS 14.2 or later | Zoom, Microsoft Teams, Webex, Discord, Slack, FaceTime |

A call in a browser tab, like Google Meet, goes unnoticed: Mofu doesn’t know what’s in your browser. Start Focus or pause Mofu instead. On macOS 13 to 14.1, only full screen is noticed.

## Toys

- **Yarn.** Throw it. Mofu chases it and bats it back.
- **Treat.** A fish, eaten in three bites.
- **Laser.** A soft red dot to chase.
- **Perch.** Mofu sits on top of the window you’re using and lets its tail hang over the edge.
- **Duo.** A second cat moves in. It joins the first one in the corner during Focus, and hides whenever the first one does. Leave your pointer still for a while and they come together, greet and play. Choose Duo again to say goodbye.

## Cursor

In the Studio, under *Feel*, swap your arrow for a *Paw print* or a *Dot*. Mofu remembers your choice. Your own cursor comes back while Mofu is paused and when it quits, and for good when you choose *Your own* or use the shortcut. If Mofu ever stops by accident on Windows, your cursor comes back the next time it starts.

## Sounds

Mofu can meow, purr and chirp. Sounds are off until you turn them on, and always off during Focus.

---

## Privacy

Mofu has no account and no tracking. This is everything it looks at, and it all stays on your computer.

| | What Mofu uses | What it never reads |
|:--|:--|:--|
| **Pointer** | Where it is, clicks, scrolling, and whether it’s the text cursor | |
| **App in front** | Its name, matched with one of 12 families such as *Music* or *Calls*, and where its window sits | Window titles, addresses, messages, documents |
| **Sound** | Which known music apps are playing and which call apps use the microphone, and the volume going up or down | The sound itself |
| **Typing** | How long ago the last key or input was | Which key |
| **Power** | Battery level, charger, sleep and lock | |
| **Time** | The hour, to settle down sooner late at night | |
| **Screens** | How many, their size and their position | What’s on them |
| **System** | The reduced motion setting. On a Mac, that an app has just opened, to keep out of its way | |

You can turn off app reactions, or only some of them, in the Studio under *System › Reactions*.

**Saved on your computer:**

- your settings and your cats
- if you turn on *Learn my habits*, eight numbers: how active each part of the day is, and how much you use each quarter of the screen. When you step away, Mofu naps in the corner you use the least
- on Windows, a `crash.log` file if Mofu crashes. It’s in the settings folder and is never sent

**Online:** only when you click *Check for updates…*, or once a day if you turned on *Tell me about new versions*. Mofu then contacts GitHub.

**Screen sharing:** *Hide from screen sharing* asks the system to leave Mofu out of screenshots and calls. Some tools show it anyway, so pause Mofu if it must not appear.

---

## How often Mofu is drawn

While it runs, as often as your screen allows, up to 120 times a second. Sitting still, 30 at most. Asleep, 10 at most. On battery, or with the Studio open on Windows, it stays at 60. Paused, it isn’t drawn at all.

Measured in December 2026, with Mofu 1.3: 42 MB of memory and 0.52 ms to draw one frame on our Windows PC, 39 MB and 0.60 ms on an Apple M1. Yours will differ.

---

© 2026–2027 Lysprd ([licence](LICENSE)). Mofu’s shape, footwork and gestures started from [PawCursor v2.3.0](https://github.com/miniongk/PawCursor/tree/v2.3.0) (MIT). Full notices are in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
