# SemaTor 1.1.633

## 1.1.633 — Second-screen tracker and smarter disk swaps

### Enhanced game spotlights

- **Alien Trilogy (PlayStation):** On supported dual-screen Android and Thor Linux devices, choose Game options → Enhancements → View → HUD display → Second screen. The lower display shows the live tracker, ammo and health, and the upper display makes room for the game. Install the optional signed Alien Trilogy HUD add-on to use the film tracker look and sound.
- **Star Fox (SNES):** The supported USA Rev 2 cartridge now starts the SemaEngine renderer when Vulkan is active in the public build. Try Enhanced and look for the scenery and projected shadows in Training.
- **Virus (Atari ST):** A single Remastered effect such as New Ground now works at Original width and draw distance.

### SemaOS and dual-screen controls

- **System switcher:** Press Ctrl+Tab in the launcher to open the system cards. Use the arrow keys to browse, Enter to switch, or Esc to close. What's new is first in the SemaOS menu and Quit SemaTor is last.
- **Dual-screen Android:** The lower F11 and F12 menus run on a separate thread. They can accept input and scroll while the game thread is busy.

### Automatic disk swapping

- **Atari ST:** Mixed loose and ZIP disk sets can swap automatically. Raw disk requests need a single matching companion. Ejecting drive B keeps it empty until you insert a disk or restore a save with drive B mounted.
- **Amiga:** Named volume requests need a single match. When possible, SemaTor uses an empty secondary drive and preserves written disks and dedicated save disks.
- **Commodore 64:** KERNAL LOAD requests need a single matching companion. The built-in 1541 retains its connection when swapping to a physical disk image and clears the previous disk's polling history on insertion.
