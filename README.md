<div align="center">

<img src="docs/Mofu-1.0-icon.svg" alt="Icône Mofu" width="108" height="108" />
<br />
<img src="docs/Mofu-1.0-logo.svg" alt="mofu" width="248" />

### Un compagnon félin 3D procédural, fluide et 100 % local pour votre bureau.

[![Version](https://img.shields.io/badge/version-1.3.0-1F2024?style=flat-square)](https://github.com/Lysprd/mofu/releases/latest)
[![macOS](https://img.shields.io/badge/macOS-Apple%20Silicon%20(2.9%20Mo)-1F2024?style=flat-square)](https://github.com/Lysprd/mofu/releases/latest)
[![Windows](https://img.shields.io/badge/Windows-x64%20(1.5%20Mo)-1F2024?style=flat-square)](https://github.com/Lysprd/mofu/releases/latest)
[![Performance](https://img.shields.io/badge/rendu-0.62%20ms%20%C2%B7%20120%20Hz-5A5852?style=flat-square)](#performances)
[![Privacy](https://img.shields.io/badge/confidentialit%C3%A9-100%25%20local%20%C2%B7%200%20r%C3%A9seau-4E7A66?style=flat-square)](#confidentialit%C3%A9)

<br />

**[Télécharger pour macOS (.dmg)](https://github.com/Lysprd/mofu/releases/latest)** &nbsp;·&nbsp; **[Télécharger pour Windows x64 (.zip)](https://github.com/Lysprd/mofu/releases/latest)** &nbsp;·&nbsp; **[Guide utilisateur](GUIDE.md)**

<br />

<img src="docs/mofu-demo.gif" alt="Nori, Mochi et Yuzu — rendu procédural temps réel Mofu" width="660" />

*Nori (Collier Jiji), Mochi (Feuille Totoro) et Yuzu (Foulard) — animés en 3D procédurale temps réel, zéro sprite.*

</div>

---

## Pourquoi Mofu ?

Mofu est un chat de bureau ultra-léger (**2,9 Mo** sur macOS Apple Silicon, **1,5 Mo** sur Windows x64), propulsé par un moteur **Rust** temps réel jusqu’à **120 Hz** (ProMotion) avec rendu matériel `IOSurface` + ARM64 NEON — sans Electron, sans runtime externe et sans aucune connexion réseau.

Il suit votre curseur avec inertie et caractère, se perche sur votre fenêtre active, se range tout seul dans un coin en plein écran ou en **Mode Focus Pomodoro**, et se personnalise en un clic depuis un Studio inspiré du papier *washi* japonais.

---

## Studio Washi & Sumi

<p align="center">
  <img src="docs/Mofu-1.3-studio.png" alt="Studio Mofu — interface minimaliste Washi et Sumi" width="740" />
</p>

- **Pelage & Regard** : 7 pelages + couleur sur mesure, 4 motifs (*Uni, Tigré, Taches, Bicolore*), 4 iris + couleur libre.
- **5 préréglages prêts à l’emploi** : *Nori, Mochi, Yuzu, Pêche, Sésame*, bouton **Surprise**, **`↩` Annuler** et **codes partageables `MOFU-...`** (100 % hors-ligne).
- **Onglet Focus dédié** : sessions `15 / 25 / 45 / 60 min`, **Pomodoro 25 + 5**, `+5 min`, choix des 4 coins, **Auto-coin plein écran** et **Perchoir**.

---

## 6 accessoires 3D procéduraux

<div align="center">
  <img src="docs/mofu-accessories.gif" alt="Nouveaux accessoires 3D animés — Béret, Mandarine et Lunettes" width="660" />
  <br /><br />
  <img src="docs/Mofu-1.3-accessoires.png" alt="Planche comparative des 6 accessoires 3D Mofu" width="780" />
</div>

*Collier rouge Jiji · Foulard à double pan · Feuille Totoro · Béret feutré · Mandarine (mikan) · Lunettes rondes dorées*

---

## Interactions & vie quotidienne

| Fonctionnalité | Détail |
|---|---|
| **Mode Focus & Pomodoro** | `⌃⌥⌘F` range Mofu dans votre coin favori avec pilule minuteur au survol, puis reprise ludique de 5 min avec un petit « prrp ». |
| **Auto-coin & Perchoir** | Se range automatiquement en plein écran (YouTube, visio, compatible encoche MacBook) ou se perche doucement sur votre fenêtre active. |
| **Jouets & Mode Duo** | **Friandise poisson** (trot doux + grignotage en 3 bouchées), **Pelote de laine**, **Pointeur laser** et **Mode Duo** (deux chats côte à côte). |
| **Voix féline locale** | Ronronnement synthétique en caresse prolongée et petit cri doux à la fin du Focus (100 % généré localement, muet en Focus). |
| **Sensible au contexte** | Batterie faible (≤ 20 % calme), rythme nocturne, oreilles attentives au volume système. |

<p align="center">
  <img src="docs/Mofu-0.19-gestes.png" alt="Planche des pelages, motifs et gestes Mofu" width="780" />
</p>

---

## Performances

| Plateforme / Mesure | Valeur mesurée |
|---|---|
| **Poids disque** | **2,9 Mo** (macOS `.app`) · **1,8 Mo** (`.dmg`) · **1,5 Mo** (Windows `.zip`) |
| **Mémoire (RAM)** | **~39 Mo** RSS en fonctionnement continu |
| **Temps de rendu moteur** | **0,62 ms** médiane par image (Rust natif `apple-m1`) |
| **Cadence adaptative** | **120 Hz** ProMotion en mouvement · **30 Hz** dès 1,8 s d’immobilité · **10 Hz** en sieste profonde |

---

## Raccourcis clavier

| Raccourci (macOS) | Raccourci (Windows) | Action |
|---|---|---|
| `⌃⌥⌘M` | `Ctrl+Alt+Win+M` | Ouvrir / fermer le **Studio Mofu** |
| `⌃⌥⌘F` | `Ctrl+Alt+Win+F` | Démarrer / mettre en pause le **Mode Focus** |
| `⌃⌥⌘K` | — | Rétablir le pointeur système |
| `⌃⌥⌘4` | — | Capture de zone sans Mofu (via Shottr) |

---

## Confidentialité

Mofu est **strictement local** :
- **0 octet** envoyé sur le réseau, aucun compte, aucune télémétrie.
- **Ne lit jamais** vos messages, titres de fenêtres, frappes clavier ni pixels d’écran.
- Option **Masquer en capture** pour vos appels vidéo.

---

## Installation

1. Téléchargez la dernière version dans **[Releases](https://github.com/Lysprd/mofu/releases/latest)**.
2. **macOS (Apple Silicon)** : ouvrez `Mofu-1.3-macOS.dmg` et glissez **Mofu** dans *Applications*. *(Signature locale : au premier lancement, clic droit → Ouvrir si Gatekeeper demande confirmation.)*
3. **Windows (x64)** : extrayez `Mofu-1.3-Windows-x64.zip` et lancez `Mofu.exe`.

---

## Licence & attributions

© 2026 Lysprd — Tous droits réservés sur l’application Mofu, son Studio et son identité visuelle ([LICENSE](LICENSE)).  
Les fondations du modèle procédural sont adaptées de **PawCursor** (licence MIT) — voir [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) pour l’ensemble des notices open-source (PawCursor, Go, `x/image`).
