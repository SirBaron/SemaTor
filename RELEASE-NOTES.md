# SemaTor 1.1.631

### New systems and game fixes

- **Amstrad CPC 6128.** SemaStrad joins SemaOS with its own desktop and the shared F11 and F12 menus. Supported CPC disks and standard tape files can launch with built-in firmware. Some protected disks, custom tape loaders and other formats still need work.
- **ZX Spectrum and Commodore 64.** Built-in firmware and Library Play now handle more tape, snapshot and disk editions. Switch between Fast and Authentic loading in the shared game menu where supported.
- **Atari ST.** Parasol Stars now boots the affected Ocean edition. Starglider's depot interrogation viewer keeps its enhanced model rendering. Onslaught's layered clouds move subtly with vertical scrolling.
- **SNES.** Star Fox reduces redundant picture work and uses a more efficient Vulkan path for supported scenes. Super Mario All-Stars keeps its widescreen scenery aligned with the native scene.
- **PlayStation.** Native-resolution Vulkan rendering and a lighter packed-movie upload path reduce readback, including in Alien Trilogy. Alien Trilogy's Modern FPS controls use the left stick for movement, the right stick for aim and the right trigger to fire.

### Display and controls

- **Vulkan and OpenGL.** Vulkan remains preferred. If Vulkan cannot start or recover, OpenGL can continue displaying the original game picture. Vulkan-only enhancements show why they are unavailable.
- **Thor.** Game Tools and the lower menus respond independently of gameplay. The Performance tab shows the CPU ceiling for the active power profile. The upper volume bar is smaller, and lower-screen touch handling is more reliable during SNES gameplay.
- **Shared menus.** Improved scroll and picker focus, clearer save and exit confirmations, and a consistent Everything preset warning.

### Known issues

- An enhanced Alien Trilogy save can briefly show a garbled HUD or weapon picture when loaded after a fresh start. The picture recovered in the reproduced case.
- Star Fox performance on Thor still depends heavily on the selected effects, resolution and antialiasing. The experimental mesh-shadow and PlayStation ARM64 JIT paths are tracked with the private Thor builds.
