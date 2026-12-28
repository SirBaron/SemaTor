# SemaTor

Play classic computer and console games on Windows, Linux and Android. SemaOS gives each system its own desktop and game library, with optional picture, motion and audio enhancements for supported editions.

**[Download the latest release](https://github.com/SirBaron/SemaTor/releases/latest)** · [Enhanced games](https://sirbaron.github.io/SemaTor/games/) · [Website](https://sirbaron.github.io/SemaTor/) · [Discord](https://discord.gg/DdHfSGrdFc)

![The Atari ST Games library and Jukebox open together on the SemaOS Neon desktop](./docs/images/releases/1.2.0/semaos-st-neon-3440x1440.png)

*The Atari ST home in Neon.* [View the GEM theme](./docs/images/releases/1.2.0/semaos-st-gem-3440x1440.png)

## Install and play

Choose your platform in the [release downloads](https://sirbaron.github.io/SemaTor/#download).

| Platform | Installation |
| --- | --- |
| **Windows x64** | Extract the Windows ZIP and run `Install SemaTor.exe` for a per-user install. Open `SemaTor.exe` directly for portable use. |
| **Windows ARM64** | Extract to a new folder and run `SemaTor.exe` directly. The installer can replace an existing x64 installation. |
| **Linux x86-64 or ARM64** | Extract the matching ZIP and run `sh install.sh` from the extracted folder. The installer uses Python 3. |
| **Android ARM64** | Use the built-in updater or install the APK over the existing app. Keep the app installed to preserve your data. |
| **AYN Thor with SemaOS** | Use the built-in updater. First-time setup uses the separate Thor SemaOS image. |

1. Open SemaTor and choose your language and system.
2. Add your own game files to the **Games** library. **Game Details** shows the detected edition and profile.
3. During play, press <kbd>F11</kbd> for **Session** and <kbd>F12</kbd> for **Game Options**. On a handheld, open those menus from the on-screen controls.

Atari ST and Amiga boot with SemaTor’s built-in firmware. The desktop guide covers library setup and shortcuts. [SemaOS guide](https://sirbaron.github.io/SemaTor/desktop.html)

<details>
<summary>Update an existing installation</summary>

Download the update through **App updates** in SemaOS, then select **Install update and restart**. Keep your `Games`, `Media`, `User` and `Add-ons` folders when replacing a portable installation. [GitHub Releases](https://github.com/SirBaron/SemaTor/releases)

</details>

## New in 1.3.8

Six Atari ST games now keep the widescreen camera inside the map, including **The Seven Gates of Jambala**, **Potsworth & Co.** and **Alien World**. **Technocop** and **Enduro Racer** have smoother roadside movement. **Narco Police** adds an optional setting to reduce firing flashes.

[Full release notes](https://sirbaron.github.io/SemaTor/changelog.html#release-1-3-8)

## Added in 1.3.7

This update polishes **Enduro Racer**, **Technocop**, and **Deep Space** on Atari ST across Smooth Motion, widescreen, and Draw Distance.

- **Enduro Racer**: stable world-key tracking with ground-contact and perspective scale interpolation, forward per-scanline kerb warping, horizon hill interpolation, fixed wing rebasing, and HUD-only diffing (no bottom-left kerb notch or stationary start-line jitter).
- **Technocop**: 1-rect-per-scanline Driving road warp (`<= 256` Vulkan rects) with 16.16 fixed-point road/dash stepping and 1:1 sprite scale interpolation; 5-row On-Foot building bounds scan so doorways and elevators never black out widescreen wings; seamless 240 px mirrored outdoor mountains; and foreground tile occlusion on rebased widescreen sprites.
- **Deep Space**: full H/V-flip and 2-way/4-way quadrant mirroring for round suns and planets, read-only offscreen and Draw Distance sprite resolver (real scaled sprites in widescreen wings instead of square dots), tight 3 px beveled bulkhead end-caps, uniform 1,400-star spherical wing shell, tightened alert/score HUD occlusion boxes, and crisp top-right curved cockpit cable.

[Full release notes](https://sirbaron.github.io/SemaTor/changelog.html#release-1-3-7)

## Added in 1.3.6

This update adds 12 new enhanced Atari ST games, blank ST disk creation, in-window PlayStation playback, and several Atari ST and Console Mode fixes.

- **12 new enhanced Atari ST games**: **Enduro Racer**, **Technocop**, **The Seven Gates of Jambala**, **Conqueror**, **Harlequin**, **Potsworth & Co**, **Special Forces**, **Alien World**, **Narco Police**, **War in Middle Earth**, **Deep Space**, and **Gauntlet III: The Final Quest** — with GPU Smooth Motion, widescreen, audio separation, cheats, and achievements where supported.
- **Create blank ST disk**: add and insert formatted 720 KB double-sided or 360 KB single-sided `.st` save/character disks directly from the in-game Session and Disks menus, backed by hardened floppy formatting (`Flopfmt` and WD1772 track writes).
- **Atari ST fixes**: **Armour-Geddon** road jitter, **Onslaught** second boss parallax Smooth Motion / split audio resync / widescreen room-edge clamp, **Batman: The Movie** 4:3 ladder / Joker ending / widescreen enemy spawn / death and scene fades, and **Buggy Boy** water bridges, tunnels, and 3D walls.
- **In-window PlayStation (SemaPlay)**: PlayStation games now run inside SemaTor's single shared window on Linux and Windows instead of spawning a separate window.
- **Console Mode**: full Wi-Fi Transfer UI overhaul with add-on filters, search, sorting, bulk actions, and default focus on **Numbers match** during pairing; fixed Settings System D-pad scrolling jumping back at Video settings.

[Full release notes](https://sirbaron.github.io/SemaTor/changelog.html#release-1-3-6)

## Added in 1.3.5

This update fixes Wi-Fi Transfer reliability and Console Mode prompts, and redesigns the Desktop Wi-Fi Transfer window.

- **Console Mode prompts** on large handheld screens now show Decline and Accept clearly side by side when confirming pairing codes or incoming files.
- **Large add-on packs** get more time for verification and installation over Wi-Fi Transfer on slower handheld storage.
- **Transfer errors** now show specific causes (connection refused, firewall or port timeout, pairing declined, or rejected code) with quick troubleshooting checks.
- **Desktop Wi-Fi Transfer** has been redesigned to match SemaOS’s dark, GEM, and Amiga SemaBench themes, with segmented tabs, framed inputs, six-digit pairing tiles, and sharper button contrast.
- **Hover borders and LAN discovery** are cleaned up on rounded buttons and on Linux systems with virtual or VPN interfaces.

[Full release notes](https://sirbaron.github.io/SemaTor/changelog.html#release-1-3-5)

## Added in 1.3.4

This update fixes several Atari ST games and makes the heavier enhancements much lighter to run.

- **Starglider II** shows its planets, moons and sun in widescreen and Smooth Motion, and tunnel walls stay whole.
- **Batman The Movie** can be finished in widescreen.
- **Onslaught** scrolls its boss battle background smoothly and has layered clouds in the fortress levels.
- **Turrican II** keeps the player steady while you hold the fire beam and no longer flashes the original picture.
- **Virus**, **Virus Remastered** and **Immersive Mode** need much less graphics power for the same picture.
- **Atari ST game menus** keep the same options in the same place, with clearer names and help.

[Full release notes](https://sirbaron.github.io/SemaTor/changelog.html#release-1-3-4)

## Added in 1.3.3

Onslaught now has Smooth Motion in boss battles, wider enemy and item entry points, and fixes for fortress parallax, the skyline and Infinite Energy. Starglider II keeps its enhanced view when you enter planetary tunnels.

Windows ARM64 now ships with the other downloads and has a signed in-app update. Snapdragon gameplay and display timing still need hardware testing.

## Added in 1.3.2

Windows now detects adaptive refresh support on the game monitor and includes saved display and pacing settings in Alt+F12 diagnostics. There is also an experimental native Windows ARM64 download for testers.

## Added in 1.3.1

Lotus III on Atari ST no longer flashes a pale line at the horizon with Smooth Motion on. You can leave Background Parallax on or off.

## Added in 1.3.0

Open F12 in a supported game to try the new options. This release adds 49 Atari ST and STE profiles, enhancements for 28 Amstrad CPC games and 833 achievements across both platforms. It also improves compatibility for the CPC, ZX Spectrum and Commodore 64. [See the full list of games and their options](https://github.com/SirBaron/SemaTor/releases/tag/v1.3.0).

## Added in 1.2.6

Easier system switching with a dismissible first-run callout and cross-system Games strip, a non-blocking desktop scan panel with live per-system counts, Windows Drives navigation, OneDrive and long-path fixes, and SemaTor.exe naming.

## Added in 1.2.5

Immersive Mode keeps the monitor moving smoothly through launch and restores the recessed mouse and joystick ports on the SemaTor 68X. **Black Lamp** has steadier character movement with Smooth Motion, and **Console Mode** lets you switch systems while the library is still scanning.

## Added in 1.2.4

- **Five Atari ST games** get Smooth Motion and 51 achievements. Super Hang-On and James Pond II – Codename RoboCod also support widescreen up to 32:9 and Fit.
- **Immersive Mode** adds the SemaTor 68X badge, a more detailed case and recessed power and floppy lights that glow on the surrounding plastic.

## Added in 1.2.3

On Android, swipe left or right to switch systems or tap the larger arrows. Console Mode has sharper text, and the 3D floppy intro now starts at Low detail and 50% resolution on new installations. You can change both under **Settings → Immersive Mode**.

Take a closer look at the SemaTor ST in Immersive Mode. The case now has a recessed floppy slot, a separate eject button and a vented underside. The keyboard, mouse and side ports have also been refined.

## Added in 1.2.2

The Desktop Play dialog stays visible above game covers. In Console Mode, select **Update available** with L3, F9 or a tap to read the changelog and choose when to update. Open **Settings → Immersive Mode** in Desktop or Console Mode to set desk graphics, frame rate, resolution and camera hints. While seated, press **Scroll Lock** for flyby. On Medium or High, press **X** to explore the ST interior. **Esc** returns you to the chair.

## Added in 1.2.1

- **Console Mode** lets you browse games by cover or list, switch systems and launch with a controller. You can choose Desktop or Console Mode at startup and remember your choice.
- **Immersive Mode** brings supported Atari ST games to a live CRT on a virtual desk. Zoom with the wheel or right stick. Hold the middle mouse button or R3 to look around.

<p align="center">
  <img src="./docs/overview/console-mode.webp" width="48%" alt="SemaTor Console Mode game library">
  <img src="./docs/overview/immersive-mode.webp" width="48%" alt="Black Lamp playing at the Atari ST desk in Immersive Mode">
</p>

The Atari 2600, 5200 and 7800 join the system picker. Explore the new SemaPaint and SemaSynth studios, game-specific graphics presets and [full platform changelog](https://sirbaron.github.io/SemaTor/changelog.html).

## Supported systems

| Family | Systems |
| --- | --- |
| **Home computers** | Atari ST and STE, Amiga, ZX Spectrum, Commodore 64, Amstrad CPC 6128 |
| **Atari consoles** | 2600, 5200, 7800 |
| **Sega** | Mega Drive / Genesis, Master System, Game Gear, SG-1000 |
| **Nintendo** | NES, Super NES |
| **Sony** | PlayStation |

Compatibility varies by game and edition. SemaBench is the experimental Amiga preview. [Explore systems](https://sirbaron.github.io/SemaTor/systems/)

## Enhanced Profiles

Use **Game Options** to choose the features available for your copy of a game. Supported profiles can widen the authored playfield, add Smooth Motion between the game’s original updates, or draw 3D scenes at a higher resolution with anti-aliasing and extended draw distance. Some games also offer dedicated controls or separate music and effects levels.

Hold <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>O</kbd> during play to compare the original picture. On touchscreens, hold the upper-right corner. Match your disk edition or cartridge revision in the [verified games catalogue](https://sirbaron.github.io/SemaTor/games/).

![Overlander in 21:9 with its complete cockpit and extended roadside view](./docs/images/releases/1.2.0/overlander-21x9.png)

*Overlander on Atari ST in 21:9.*

<p align="center">
  <img src="./docs/images/releases/1.2.0/magic-pockets-lake.png" width="48%" alt="Magic Pockets on Atari ST in a lakeside platforming scene">
  <img src="./docs/images/releases/1.2.0/sonic-2-widescreen.png" width="48%" alt="Sonic the Hedgehog 2 on Mega Drive in widescreen">
</p>

*Magic Pockets on Atari ST and Sonic the Hedgehog 2 on Mega Drive.*

## SemaOS tools

- **Saves and library.** Use save states, rewind, favourites, recent games and play history. **F11 → Saved games → Undo last load** returns to the point before the last manual load.
- **Jukebox.** Browse music from supported disks, cartridges and files. SemaDrive supports MD+ soundtracks and SemaSuper supports MSU-1 packs for compatible games. [Jukebox guide](https://sirbaron.github.io/SemaTor/jukebox.html)
- **Creative tools and transfer.** Draw in SemaPaint, write music in SemaSynth, build a native ST disk in Maker, or transfer games and saves between paired devices on your local network. [Creator tools](https://sirbaron.github.io/SemaTor/creator.html) · [SemaOS guide](https://sirbaron.github.io/SemaTor/desktop.html)
- **Display settings.** Set up CRT bezels, scanlines and phosphor glow, or use Auto HDR on compatible Vulkan and HDR setups. [Atari ST and display guide](https://sirbaron.github.io/SemaTor/atari-st.html)

<details>
<summary>Display tuning and gameplay clips</summary>

- In **Display & motion**, enable **Black frame insertion** on a synchronized fixed-refresh display that runs at least twice the game’s field rate. **Gameplay presentation** separates source picture changes, lit frames, total presents and display refresh. **Save display profile** remembers settings for that display.
- In diagnostics, enable **Buffer gameplay clips**, then choose **Save last 20 seconds**. Use <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>R</kbd> to arm or disarm the buffer, and <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> to save. Choose **Capture 720p MP4** before playing for a higher-resolution clip. Desktop MP4 encoding uses FFmpeg. Android can share saved MP4s using the system share sheet.

</details>

<details>
<summary>Optional game add-ons</summary>

Place `xorg.semapack` for **Arkanoid II: Xorg Unbound** or `dungeon-master.semapack` for **Dungeon Master** artwork in `Add-ons` and restart SemaTor. Both packs use your own game disks. [Game catalogue](https://sirbaron.github.io/SemaTor/games/)

</details>

## ZX Spectrum Next KS3

The separate FPGA downloads include **SemaCore Light 0.17** for Atari ST and STE, **SemaDrive Light 0.12** for Mega Drive, and **SemaGear 0.08** for Master System and Game Gear. [KS3 downloads and setup](https://sirbaron.github.io/SemaTor/next.html)

## Support and credits

Open **Report a problem** from a game’s Details page or file an issue with your SemaTor version, platform, game edition and steps to reproduce it. The app opens a draft for you to review. Screenshots, GPU details and display settings help with picture issues. [GitHub Issues](https://github.com/SirBaron/SemaTor/issues) · [Discord](https://discord.gg/DdHfSGrdFc) · [YouTube](https://www.youtube.com/@SemaTorST)

Created by **David Baron**, with AI assistance in development, research and documentation. Thanks to eightiesjapan and Paul C for testing and detailed reports.

This repository contains the public builds, website, documentation and issue tracker. The application source is private. SemaTor © 2026 David Baron. [Licence and third-party notices](./LICENSE)
