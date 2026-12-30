# Guide Mofu 1.3

[Feuille de route](ROADMAP.md) · [Relais](HANDOFF.md) · [Page produit](docs/index.html) · [Commandes de build](README.md)

Mofu est un compagnon de bureau 3D procédural en **Rust en processus** (`engine-rs/`), léger (~2,8 Mo sur macOS Apple Silicon, ~1,5 Mo en zip sur Windows x64, sans runtime externe) et 100 % local. Le socle historique `0.16.1` (`baseline-0.16.1`) reste intact et indépendant.

---

## Démarrage rapide

- **macOS Apple Silicon** : ouvrir `build/Mofu-1.3.app` (ou `build/Mofu-1.3-macOS.dmg`). L'icône vectorielle monochrome de tête de chat apparaît dans la barre des menus (yeux ouverts actif, yeux fermés en pause).
- **Windows x64** : extraire `build/Mofu-1.3-Windows-x64.zip` et lancer `Mofu.exe` (garder `mofu_engine.dll`, `Mofu.ico` et les `.wav` à côté).

### Raccourcis globaux (macOS & Windows)
- **`⌃⌥⌘M`** (macOS) / **`Ctrl+Alt+Win+M`** (Windows) : ouvrir le **Studio Mofu**
- **`⌃⌥⌘F`** (macOS) / **`Ctrl+Alt+Win+F`** (Windows) : lancer ou mettre en pause le **Mode Focus** (mémorise la dernière durée choisie, 25 min par défaut)
- **`⌃⌥⌘K`** (macOS) : rétablir le pointeur système si le pointeur point est actif
- **`⌃⌥⌘4`** (macOS, avec Shottr) : capture de zone sans Mofu

---

## Presets, Accessoires & Codes partageables (`MOFU-...`)

- **5 presets prêts à l'emploi** (Studio & sous-menu **Profils**) : **Nori**, **Mochi** (Feuille Totoro), **Yuzu** (Foulard), **Pêche** (Collier Jiji) et **Sésame**.
- **6 accessoires 3D procéduraux** (menu `Accessoire` & Studio `Style → Essentiel`) : **Collier rouge Jiji** (clochette dorée), **Foulard** à double pan, **Feuille Totoro** nervurée, **Béret** feutré, **Mandarine** (*mikan*) et **Lunettes** rondes dorées.
- **Partage & découverte** (Studio `Style → Profils`) : bouton **Surprise** (chat harmonieux en 1 clic), **`↩`** Annuler, **Copier code** / **Importer** (`MOFU-...`, 100 % local, zéro serveur).

---

## Mode Focus, Pomodoro, Perchoir & Contexte

- **Mode Focus & Pomodoro `25 + 5 min`** : session éphémère (15 / 25 / 45 / 60 min ou Pomodoro enchaîné `25 min Focus + 5 min pause jeu ☕`), bouton **`+5 minutes`**, choix des **4 coins** mémorisé séparément, pause auto à la veille.
- **Auto-coin plein écran / visio** (actif par défaut) : dès que tu passes en plein écran (YouTube, Netflix, VLC, visio…), Mofu se range tout seul dans ton coin préféré et revient à la sortie.
- **Mode Perchoir** (menu & Studio `Suivi`) : Mofu vient s'asseoir sur le bord supérieur de ta fenêtre active (géométrie seule, zéro titre lu) sans jamais se téléporter au clic.
- **Contexte local** : batterie faible (≤ 20 % → calme/sieste rapide, branchement → étirement + « prrp »), rythme tardif (après 23 h), réaction naturelle au volume (oreilles attentives / clignement doux).

---

## Mini-jouets, Voix & Mode Duo

- **Friandise poisson**, **Pointeur laser doux**, **Pelote de laine Ghibli** et **Mode Duo** (inviter un 2e compagnon isolé sans encombrer la barre des menus) : tous accessibles depuis le menu ET l'onglet `Apps` du Studio.
- **Voix féline synthétique locale** (`Meow.wav`, `Purr.wav`, `Chirp.wav`) : ronronnement doux en caresse prolongée et petit « prrp » d'éveil en fin de Focus (toujours soumis au toggle `Sons` et muets en Focus).

---

## Confidentialité & Local par défaut

- **Ce qui est lu localement** : position du pointeur en mémoire vive, nom de l'application active (classé en 12 familles génériques, jamais enregistré), indicateurs audio/géométrie locaux (si activés).
- **Ce qui est conservé sur disque** : uniquement tes réglages, tes profils et, si tu actives *Mémoriser mes habitudes*, quatre moyennes numériques (tranches de 6 h).
- **Jamais consulté ni enregistré** : aucun texte, aucun titre de fenêtre, aucune URL, aucune frappe clavier, aucun enregistrement audio ou capture d'écran, aucun trajet de souris, aucune télémétrie réseau.
- **Captures & partage d'écran** : l'option *Masquer dans les captures compatibles* utilise `NSWindowSharingNone` (macOS, non garanti sous ScreenCaptureKit macOS 15+) ou `SetWindowDisplayAffinity` (Windows). Pour une confidentialité absolue pendant un partage d'écran, mettre Mofu en pause retire complètement la fenêtre.

---

## Gestes & Interactions

- **Caresse** : aller-retour lent sur la tête ou le dos sans cliquer → ronronnement et cœurs.
- **Clics** : mobilisent les pattes ou font reculer Mofu s'il est proche.
- **Molette / Trackpad** : roulé fluide (deltas accumulés, cohérent à 60 et 120 Hz).
- **Pelote de laine** : activable depuis le menu ou le Studio ; cliquer ou lancer pour jouer.
- **Studio adaptatif** : suit automatiquement le mode clair ou sombre de macOS (papier chaud le jour, jardin crépusculaire la nuit), compatible VoiceOver et navigation clavier.

---

## Provenance & Licences

Le modèle procédural, les appuis, les gestes et la poursuite sont adaptés de [PawCursor v2.3.0](https://github.com/miniongk/PawCursor/tree/v2.3.0) (© 2026 miniongk, licence [MIT](Paw/LICENSE)). Les licences Go et `x/image` sont conservées dans le dépôt et les paquets distribués.
