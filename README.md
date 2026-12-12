![SemaTor](./banner.png)

# SemaTor

**Atari ST, Mega Drive, Amiga, NES and SNES.**

Play your **NES, SNES, Atari ST and Mega Drive / Genesis** games in SemaTor on Windows, Linux and Android. Amiga emulation is available through the experimental SemaBench preview. Supported games have individual settings for widescreen, Smooth Motion and enhanced graphics.

Bring your own games. None are included, and no Atari TOS ROM or Amiga Kickstart ROM file is needed. Feature support varies by game, edition and display hardware.

Created by David Baron with AI assistance in development, research, documentation and this website.

[Download SemaTor 1.2.0](https://github.com/SirBaron/SemaTor/releases/tag/v1.2.0) · [Website](https://sirbaron.github.io/SemaTor/) · [Discord](https://discord.gg/DdHfSGrdFc) · [YouTube](https://www.youtube.com/@SemaTorST) · [Report a problem](https://github.com/SirBaron/SemaTor/issues)

**1.2.0 public preview: Windows x64, Linux x86-64, Linux ARM64 and Android.** This repository holds the website, public documentation and issue tracker. SemaTor's source is private. See the [release notes](./CHANGELOG.md) for what changed and the known limits. Thanks to eightiesjapan and Paul C for testing and sharing detailed reports.

1.2.0 adds six interface languages, region filters and library improvements, and more touch and controller controls. [What's new](./CHANGELOG.md)

![SemaOS, the Atari ST desktop, with a game's Details page](./semaos-desktop.png)
*SemaOS on the Atari ST home. Your own disks wear handwritten labels; no games are bundled.*

## System homes

The system picker opens libraries for Atari ST and STE, Amiga 500 and 1200, Mega Drive, Master System, Game Gear, NES, SNES, PlayStation, ZX Spectrum, Commodore 64 and Amstrad CPC 6128. NES and SNES share the SemaCom desktop. The app reopens the desktop you used last.

### NES and SNES

| SemaCom · NES | SemaSuper · SNES |
| --- | --- |
| ![Super Mario Bros. tracks in the SemaCom Jukebox](./docs/gameplay/semacom-nes.webp) | ![SemaSuper desktop for SNES](./docs/systems/previews/snes.webp) |
| Open an NES cartridge image or ZIP. Keep saves, use supported cheats and play individual songs from supported cartridges in the Jukebox. | Open an SNES cartridge image or ZIP. Supported games have their own widescreen and picture options. |

Super Mario World, Super Mario All-Stars, Super Mario Kart and Yoshi’s Island have game-specific picture options. Available effects and widths depend on the game and scene. [Explore NES](https://sirbaron.github.io/SemaTor/systems/nes.html) · [Explore SNES](https://sirbaron.github.io/SemaTor/systems/snes.html)

### Atari ST, Mega Drive and Amiga

| Atari ST (SemaOS) | Mega Drive (SemaDrive) | Amiga (SemaBench preview) |
| --- | --- | --- |
| ![Atari ST desktop](./home-atari-st.png) | ![Mega Drive desktop](./home-mega-drive.png) | ![Amiga desktop](./home-amiga.png) |
| The original. No TOS ROM needed. | Cartridges, with a coast or night scene. | An Amiga 500 with our own Kickstart replacement. Experimental: many games run, many do not yet. |

[More about SemaDrive](https://sirbaron.github.io/SemaTor/systems/mega-drive.html) · [More about SemaBench](https://sirbaron.github.io/SemaTor/systems/amiga.html)

## Enhanced games

[Browse verified games and editions](https://sirbaron.github.io/SemaTor/games/). Match your edition by disk label, compilation, region or cartridge revision. Game Details shows the profile SemaTor detected.

Enhancements are made game by game and checked against the original. A picture option never changes the game's logic or sound.

- **Widescreen:** real extra playfield, never a stretched picture. 16:9, 21:9 and up to 32:9 where the game allows it; fixed screens stay 4:3.
- **Smooth motion:** extra pictures between the game's own updates, matched to your display's refresh rate in supported games, plus frame generation and run-ahead.
- **Sharper 3D:** supported 3D games are redrawn on your graphics card at up to 4x resolution, with anti-aliasing and farther draw distance.
- **CRT and HDR:** bezels, scanlines, phosphor glow, and Auto HDR on compatible Vulkan/HDR setups.
- **Keep your place:** save states, rewind and per-game settings.

| | |
| --- | --- |
| ![Turrican II in widescreen](./enhanced-turrican-2-widescreen.png) | ![Vroom with a CRT bezel](./enhanced-vroom-crt.png) |
| *Turrican II (ST), widescreen.* | *Vroom (ST), CRT bezel.* |
| ![Starglider at 4x resolution](./enhanced-starglider-4x.png) | ![Sonic the Hedgehog in widescreen on Mega Drive](./enhanced-sonic-widescreen.png) |
| *Starglider (ST), 4x resolution with anti-aliasing.* | *Sonic the Hedgehog (Mega Drive), widescreen.* |

[Browse every current game enhancement](https://sirbaron.github.io/SemaTor/games/index.html), searchable by game and feature, with cheats kept separate. Screenshots are real captures from the app; the pictures are the games' own and may be shown at a different size.

## Jukebox

One music player for all three systems: Atari ST (YM/SNDH), Mega Drive cartridges and Amiga disks and modules. Browse and search, shuffle, keep favourites, watch the visualiser, or minimise it into the menu bar. Nothing is bundled: it plays music found on the disks, cartridges and files you add. [See what is supported](https://sirbaron.github.io/SemaTor/jukebox.html).

SemaDrive plays MD+ soundtracks for compatible Mega Drive cartridges. For `Game.md`, place `Game.cue` beside it and keep the audio files in the locations named by the cue. SemaSuper plays MSU-1 soundtracks for compatible SNES cartridges. For `Game.sfc`, use `Game.msu` and numbered tracks such as `Game-1.pcm`. Open **F12 → Sound → Soundtrack pack** to enable the pack and set its volume for that game. To preview tracks independently, open the cue or MSU file in the Jukebox. On Android, select the pack folder so the Jukebox can read its companion files.

### Display, capture and recovery

- In **Display & motion**, enable **Black frame insertion** on a synchronized fixed-refresh display that runs at least twice the game's field rate. **Gameplay presentation** shows how many native source pictures changed per second, how many lit pictures were presented (including repeats), how many total presents included black frames, and the display refresh in Hz. The BFI row explains when the display or settings prevent insertion. **Save display profile** remembers aspect, picture mode, CRT settings, preferred rate and black frame insertion for that display.
- Hold **Ctrl+Shift+O** during play to see the machine's original picture. On a touchscreen, hold the upper-right corner for about a third of a second. Release the keys or lift your finger anywhere to return to the enhanced view. Gameplay continues throughout the comparison.
- Enable **Buffer gameplay clips** in diagnostics, then choose **Save last 20 seconds**. The keyboard shortcuts are **Ctrl+Shift+R** to arm or disarm and **Ctrl+Shift+S** to save. The `clips` folder under user data receives a 320×180, 15 fps AVI with stereo audio and a companion text file with inputs and current profile settings. Saving early exports the available gameplay. Choose **Capture 720p MP4** before playing to retain the displayed picture at 1280×720 and export H.264 video with AAC stereo. Desktop encoding uses FFmpeg on the system path. Android uses its media codecs and offers **Share gameplay clip** for saved MP4s, including comparison pairs. Changing format clears the current buffer.
- Open **F11 → Saved games → Undo last load** to return to the recovery point made before the last successful manual load.
- **Controls → Controller layout** shows live button presses, raw stick and trigger values, and shared bindings. The CRT Studio test picture includes small score text and a moving diagonal landscape for judging sharpness and motion.

![The Jukebox on the Mega Drive desktop](./jukebox.png)
*The Jukebox on the Mega Drive desktop, with the example library from the screenshots.*

## Wi-Fi transfer

Send games and their saves from one desktop to another over your own network. Android phones join in with the same app. Pair by comparing six digits on both screens, pick games with filters (or all enhanced games), and choose what happens to saves that already exist. On the desktop it is a normal movable window, so the rest of SemaOS stays usable. Transfers are verified and resumable, but they are not encrypted: use a trusted network.

![Wi-Fi Transfer window in SemaOS](./wifi-transfer.png)
*Wi-Fi Transfer as a SemaOS window, looking for a nearby device.*

## SemaOS

SemaTor starts in **SemaOS**, a desktop of its own with Games, Enhanced, Favourites, Recent, Continue, Drives, Jukebox, Pictures, Notes and more. Use the mouse, the keyboard or a gamepad. Details shows play time, saves with pictures, notes, the profile and its enhancements and music for each game.

SemaOS also has creative tools: SemaPaint, SemaSynth, Maker and a 68000 Program Lab. [Explore the Creator tools](https://sirbaron.github.io/SemaTor/creator.html) to see how to build a native ST/STE game disk.

## Install the desktop preview

| Platform | Release attachment | Start here |
| --- | --- | --- |
| Linux x86-64 | `SemaTor-1_2_0-linux-public-preview.zip` | Extract, open a terminal in that folder and run `sh install.sh`. The default installation is `~/Games/SemaTor`. |
| Linux ARM64 desktop | `SemaTor-1_2_0-linux-aarch64-public-preview.zip` | Extract and run `sh install.sh`; Python 3 is required. |
| Windows x64 | `SemaTor-1_2_0-windows-public-preview.zip` | Extract the ZIP and run `Install SemaTor.exe` to install for your account. Run `SemaTor.exe` from the extracted folder for portable use. |
| Android ARM64 | `SemaTor-1_2_0-android-arm64.apk` | Open the APK to install it. For an update from 1.1.644, install it over the existing app or check **App updates**. |

**AYN Thor running SemaOS:** use the built-in updater for routine releases. A fresh SemaOS install requires a separate Thor OS image.

SemaTor carries its own SDL3. On Linux you only need Python 3 for the installer. Put your own games in **Atari ST**, **Mega Drive**, **Amiga** and the other system folders beside SemaTor, or add folders from SemaOS. On first launch, 1.1.633 moves legacy default game folders to the new system names. Keep your **Games**, **Media**, **User** and **Add-ons** folders when updating.

**Updating:** the button at the top right of the SemaOS menu bar shows **Up to date** or **Update available**. Select it to download, then **Install update and restart**. Signed updates keep your games, saves, settings and custom artwork. GitHub downloads stay available. If an older Windows interface is unreadable, extract the new ZIP over your installation, keeping Games, Media, User and Add-ons.

**Bring your own games.** Atari ST disk images (ST, IMG, MSA, DIM, STX, or inside ZIPs), Mega Drive cartridge images and Amiga ADF/IPF disks. Most ST disks run; if one does not, please report it. This is a preview series: Linux has had hands-on testing; Windows has been built and checked automatically but still needs broader real-machine testing. SemaBench (Amiga) is experimental and its compatibility varies by game.

**Optional game add-ons:** To play the Xorg Unbound expansion for Arkanoid II, place `xorg.semapack` in the library’s `Add-ons` folder. For Dungeon Master’s replacement artwork, use `dungeon-master.semapack` in the same folder. Restart SemaTor after installing or removing a pack. Supply your own game disks. Original gameplay is available without either pack.

## Phones and handhelds

The **Android APK** (arm64) is attached to each [GitHub release](https://github.com/SirBaron/SemaTor/releases) beside the desktop downloads. Download the `.apk` file and install it on your phone or handheld (Android asks you to allow installs from your browser or file manager). It is a public preview: performance depends on the device, and it is not on Google Play yet. Talk about Android on [Discord](https://discord.gg/DdHfSGrdFc).

![Phone interface in development: Atari ST and Mega Drive libraries](./phone-ui.png)
*Phone interface, development preview, with example library entries.*

## Help improve compatibility

In SemaOS, right-click a game (or open its Details) and choose **Report a problem**. It opens a prefilled GitHub draft that you review and submit with your own GitHub account; no disks or logs are uploaded automatically.

Open a [bug or game report](https://github.com/SirBaron/SemaTor/issues). Include the SemaTor version, OS, GPU and driver, the game and the disk's name, steps to reproduce, relevant CRT, smooth-motion and sound settings, and the last version that worked if you know it. Screenshots help. An optional local report is under **F12 → Support & diagnostics**; review it before attaching. Please do not upload game disks or ROMs.

## Credits and licence

SemaTor © 2026 David Baron. All rights reserved; see [LICENSE](./LICENSE). Third-party notices are included under `Media/licenses` in the public builds. Atari, Atari ST, Sega, Mega Drive, Genesis and Amiga are trademarks of their respective owners. SemaTor is not affiliated with or endorsed by them.
