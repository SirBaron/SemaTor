# SemaTor 1.1.630

### Emulation and sound

- **Atari ST and STE.** Faster YM sound and video work cut host CPU work by up to 16% in the tested games. Dungeon Master, Gods and Kick Off 2 saw the largest gains in that group.
- **Amiga.** AGA games Aladdin and Alien Breed II used about 7–10% less host CPU work in testing.
- **Mega Drive, Master System and Game Gear.** The 68000, shared sound chips and video drawing cost less to emulate. Tested Mega Drive games used about 10–17% fewer host instructions. Sonic 2 also benefited in widescreen. The follow-up reduces idle YM2612 work and speeds up the SVP chip in Virtua Racing. Those paths reproduced the reference frame, audio and machine hashes on x86-64 and ARM64.
- **NES and Commodore 64.** The NES draws frames with less host work, especially in games using the MMC5 and Sunsoft FME-7 mappers. Commodore 64 disk-drive and idle-cycle optimisations reduce overhead while keeping drive timing and game state.
- **SNES.** Picture and sound workers sleep while idle and start when a game needs them. Enhanced modes also reuse more of the work from the predicted frame.
- **PlayStation.** The CPU, geometry engine, graphics, sound and movie decoder use fewer host instructions. PlayStation dithering now follows the console's colour rules.

### Vulkan and platform support

- **PlayStation high-resolution 3D on Vulkan.** The same graphics route is built for Windows, Linux x86-64, Linux ARM64 including Thor, and Android. It supports the existing high-resolution and geometry options, and adds the Pixel-art clean texture filter. The Vulkan route reduces GPU work and keeps the rendered picture on the GPU. Smooth Motion searches at guest resolution while drawing with the high-resolution picture. Crash Bandicoot and Tekken 3 reached the 120 and 144 Hz display rates in desktop tests. Screenshots and previews can capture the high-resolution result, and loading holds the previous picture while the new scene is rebuilt.
- **Lower memory traffic with CRT looks.** The shared Vulkan renderer keeps the CRT and menu work together and writes some game pictures directly into the CRT source. On the PC at 1080p, the measured traffic estimate fell from 83.6 to 52.0 MB per picture in Gods Enhanced Plus and from 42.9 to 27.8 MB for Star Fox with CRT. Vulkan pipeline caching also reduces repeated compilation.
- **Vulkan-only rendering.** The old Renderer setting is retired. Safe start still opens with picture extras disabled for that run. Android's second screen now uses Vulkan, and its menus have restored-profile, damaged-file and Wi-Fi transfer improvements.
- **Thread placement on supported handheld CPUs.** Game and audio work can use the fast cores while library and shader jobs run on slower cores during gameplay. Thread roles are shown in the Performance tab. Core placement and game identity were checked with a simulated layout on the PC.
- **Thor device checks.** The Star Fox 1.1.629 intro was GPU-bound with the Everything preset both with CRT on and with it off. A same-save comparison on the physical Thor is still needed to measure 1.1.630 gameplay. The separate lower-panel scrolling and Performance overlay patch is awaiting device verification.

### Thanks to our testers

- Thank you to eightiesjapan and Paul C for testing and for the detailed reports.
