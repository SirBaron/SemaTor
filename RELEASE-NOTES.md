# SemaTor 1.1.628

A big release: work from every part of SemaTor landed at once. Everything new is off by default unless it fixes something, and the original game is always one switch away.

### PlayStation (SemaPlay)

- **Many more games start and play**, among them Tekken 3, Ape Escape, Metal Gear Solid, Gran Turismo, Spyro, Castlevania: Symphony of the Night (Japanese text through a built-in public-domain font), Wipeout XL, Colin McRae Rally, Driver 2, MediEvil, Klonoa, Mortal Kombat 3, Crash Team Racing, Abe's Oddysee and Exoddus, Parasite Eve and Xenogears (movies), Super Puzzle Fighter II Turbo and Wild Arms (memory card), Blood Omen, Jumping Flash! 2, Armored Core, Dragon Warrior VII, Marvel vs. Capcom and Bust-A-Move 4.
- **Every common disc format**, loose or inside a .zip or .7z: CHD, PBP (also multi-disc), ECM, CloneCD, Alcohol, M3U playlists, ISO and lone BIN/IMG images. Cue sheets with WAVE, FLAC, MP3 or Ogg audio tracks work too.
- **Zipped discs unpack by themselves** on the first start, with a short note; later starts are instant. The disc cache stays under 8 GB (2 GB on phones) and removes the least-played discs first. If the drive is too full, a message says how much room is needed.
- **Multi-disc games:** change discs in game with F11 > Change disc. Save states remember which disc is in the drive.
- **DualShock analog controller** support, with an Analog mode setting for each game.
- **More accurate hardware:** a rewritten sound chip (reverb and envelopes), CPU timing with memory wait states and the instruction cache, and a picture whose position and size follow what the game sets.
- **About a third of the CPU work** it needed before, and up to five times less in some scenes, with identical results. Triangle drawing is faster too, pixel for pixel the same.
- **New F12 > Game options > PlayStation (all games) page:** precise geometry (no more wobbling corners), perspective-correct textures, anti-aliasing up to 8x, and render resolution 2x, 3x, 4x or Window. Each game's rows show whether a value comes from "all games" or "this game". All off by default and picture only. These options use the Linux GPU route; Windows and Android keep the original picture for them.
- **PlayStation menus now match the other systems:** save slots and banks, rewind, the Controls pages and "Empty" slot cards.
- Save states and replays from 1.1.627 still load.

### Alien Trilogy

- **New SemaTor 3D renderer** (F12 > Game options > Enhancements > Renderer). SemaTor draws the 3D world itself from the game's own scene: a new picture every refresh at 60, 120 or 144 Hz, with immediate mouse look. Game logic and sound are unchanged. It works at 4:3, 16:9, 21:9 and 32:9, with render resolution up to 4x or Window and anti-aliasing up to 8x. Off by default; needs Vulkan. It replaces 1.1.627's Linux camera preview, without its seams, split textures and black edges in fast turns.
- **Alien Trilogy Enhanced is a normal game profile** with the four presets, plus Free look and Modern FPS controls switches.
- **Movies play smoothly** with about three times less CPU, and pacing stays an even 60 Hz while sound plays. In play the game uses about half the CPU it did, because PlayStation graphics now run on their own thread.
- Texture filtering is picture-only and never changes the game. Widescreen at Original resolution is sharper, with evenly spaced HUD bars.

### SNES (SemaSuper)

- **Widescreen with the world and enemies alive across the whole wide view** in Super Metroid, F-Zero (rivals in the margins), Mega Man X, X2 and X3, The Legend of Zelda: A Link to the Past (overworld), Super Castlevania IV, Contra III (side-scrolling stages), ActRaiser (action stages), Kirby Super Star (scrolling rooms) and more rooms of Yoshi's Island. Scenes that cannot be widened honestly stay 4:3, such as Mode 7 stages and fixed rooms.
- **Separate music and effects**, each with its own volume, in Super Mario World, A Link to the Past, Super Metroid, Super Mario All-Stars, Yoshi's Island, Star Fox, Super Mario Kart and Donkey Kong Country 1 to 3. Music notes that sound effects used to cut out come back, with the game's own echo.
- **Smoother motion:** Smooth Motion has sub-pixel in-betweens at Original resolution, Mode 7 included. Pilotwings gains Smooth Motion. Characters in Chrono Trigger, Secret of Mana and Final Fantasy III no longer tear into slivers, and Secret of Mana has a new profile.
- **Much less CPU:** about 42–55% fewer host instructions in Star Fox, Mario Kart, Super Mario World, Chrono Trigger, F-Zero, Donkey Kong Country, Super Metroid and Axelay, and 45% fewer in Kirby's Dream Land 3 and Yoshi's Island. Enhanced modes cost less too: the GPU builds a version of its shaders for just the options you have on, and the picture is unchanged.

### Mega Drive (SemaDrive)

- **Separate music and effects**, with effects no longer cutting the music: Sonic 2, Sonic 3, Sonic & Knuckles, Sonic 3 & Knuckles, Golden Axe, Rocket Knight Adventures, Castlevania: Bloodlines and about 70 more cartridges. Over a hundred more are recognised automatically and offered "On (auto-detected)"; the option steps aside by itself if the music drifts.
- **Golden Axe:** new HUD STYLE "Corners". The status bar leaves the play area, the stage fills the whole picture (also in widescreen), and health, magic, lives and portraits move to small corner panels in the game's own art.
- **Earthworm Jim 2:** infinite lives, energy and ammo cheats.
- 68000 emulation needs about 15–19% less host work, with identical results, and the sound chip and video rows are cheaper to emulate.

### Atari ST and STE

- **Onslaught Enhanced:** separate music and effects, with no more music drop-outs during sampled effects; widescreen at 16:9, 21:9 and Fit window with the battle alive across the whole view; Smooth Motion at your display's rate on the GPU; Background parallax at 75%, 50% or 25% in two styles, Classic and Layered depth; infinite energy and infinite ammo cheats.
- **Golden Axe:** new FULL SCREEN (CORNER HUD) option with widescreen at 16:9 or wider. The status bands go, the playfield fills the screen (16:9 shows 23 more real rows of the stage), and corner panels use the game's own art.
- **Starglider 2:** no more flickering shadows, vanishing polygons or see-through buildings, and the floor holds together with Draw Distance. In Starglider 1 and 2 every enhanced picture is drawn on the GPU, and Smooth Motion keeps 60, 120 and 144 Hz even at the highest settings.
- **Buggy Boy:** tunnels and walls move smoothly at your display's full rate (143 different pictures a second at 144 Hz, up from about 90), without thin lines or gaps at the joins, on every course and at 16:9 and 4:3.
- **Kick Off 2:** the pitch stripes no longer jump. Final Whistle loads and finds its Kick Off 2 base disk by itself.
- **Real TOS (optional):** boot your own TOS ROM image, as a global setting in Settings > System and per game. None is included. Enhanced profiles step aside while it is on.
- **More accurate ST and STE hardware:** blitter bus sharing, MFP and interrupt timing (Pacmania's STE top border now opens), the keyboard chip running games' own keyboard programs (Highly Side), the ST mouse and keyboard, and STE enhanced joypads (pad A from your controller, its keypad on the number pad). Dungeon Master runs under TOS 1.62 and STX disks load at the right speed. Old save states still load.
- **STE compatibility pass** over 127 STE titles, with fixes for Utopos and Tuzzle.
- 68000 emulation needs about 8–14% less host work and the YM sound mixing is cheaper, with identical results.
- **Lighter GPU shaders** for the Super ST colour and sharp CRT looks, Armour-Geddon's 3D scene and Turrican II's environment, with much less work on mobile GPUs. Armour-Geddon no longer stalls for seconds while its shader is built.

### ZX Spectrum and Commodore 64

- **No ROM files needed:** SemaTor's own Spectrum ROM, C64 KERNAL, BASIC and character set, and its own 1541 disk drive DOS (SemaDOS). Firmware you supply is still used first.
- **More C64 games run without firmware**, among them Zak McKracken, Maniac Mansion, IK+ (which saves its high scores), Demon Stalkers, Summer Games I and II, Monty on the Run and Boulder Dash. Winter Games' fast loader works. Disk drive timing is fixed, so fast loaders no longer lose bytes (Giana Sisters, Uridium, Pitstop II and Impossible Mission get further).
- **Spectrum:** Elite, Prince of Persia, Myth and New Zealand Story load on the built-in ROM. Tapes start and stop by themselves, so multi-load games such as R-Type, Out Run and New Zealand Story get through. Optional fast tape loading and loading sound (both off by default), a Model "Auto" choice for tapes, TR-DOS .trd and .scl disks with saved changes, .szx snapshots, and Treasure Island Dizzy now loads on the 128K.
- **C64:** automatic disk side change (on by default), fast loading, .d71 and .d81 disks, and Joystick port "Auto" (Winter Games, Impossible Mission, Paradroid and Uridium now take fire). Raster effects are drawn correctly (Winter Games' intro logo), SID volume-register samples are audible, and Kikstart III and other T64 games start correctly.
- Jet Set Willy's colour-code card is answered automatically (Skip copy protection, on by default).
- **On-screen keyboards** for the Spectrum (48K and 128K faces) and the C64, on the desktop (F11 > On-screen keyboard, with mouse or controller) and on phones. New Spectrum joystick interfaces: Cursor and Keys Q A O P.

### Presets for every game

- **Four tiers on every system:** Original, Enhanced, Enhanced Plus and Everything. Render resolution, draw distance and anti-aliasing step up with each tier (phones stop at 2x in Enhanced Plus). Control preferences and cheats always stay your own choice.
- Your own settings are kept. If you used "Recommended", it now reads Enhanced Plus or Custom.

### Library, archives and formats

- **Library scans are much faster:** identifying games uses several cores (a 52,000-entry library went from about 37 minutes to under 6), and the screen no longer freezes while the scan writes its log.
- **The Amiga music index** is built in parallel and reads only the disk tracks it needs: about 12 times faster.
- **.7z works everywhere .zip does** (Mega Drive, Master System, Atari ST, Amiga, PlayStation, Jukebox and the library). RAR archives, multi-part sets included, are read by SemaTor's own decoder, and ZIP files packed with LZMA now open. Zipped Amiga IPF disks are found again.
- **Clearer messages:** a file is "damaged" or "another system's file" instead of "unsupported", the NES message names an unknown board, and Mega Drive .smd dumps named .md, .bin or .gen are recognised. A game that cannot start returns to its home with a message instead of an error box.
- **New "Volume control" filter** in the library, and a details line that says which games have separate music and effects (verified or auto-detected).
- The unpacked-games cache stays under 1 GB, and Jukebox cartridge music keeps a reference instead of a copy of the ROM, so much less disk space is used. Idle desktops use about half the CPU, and first visits to each system's home are smoother.
- **"Choose your library"** system cards scroll sideways with pulsing edge arrows (swipe, wheel, keys, d-pad or LB/RB). The taskbar and filter chips page the same way instead of hiding items.
- **Creator:** music import converts Soundtracker, 6- and 8-channel MOD, S3M, XM, IT, STM and MTM modules to a 4-channel ST module and says what it simplified. The Amiga synth can take its samples from inside ZIP and 7z archives.

### Speed on every system

- NES emulation needs about two thirds less host work, the Master System and Game Gear about half, the Spectrum about half and the C64 with a disk drive about half, with identical results. Together with the 68000, SNES and PlayStation work above, older PCs, laptops, phones and handhelds gain the most.

### Android

- **Every desktop system is on Android:** ZX Spectrum, C64 and PlayStation homes, their Jukebox pages and phone import (Copy or Link, .7z included).
- **Touch controls** for the Spectrum, C64 and PlayStation (two analog sticks and an Analog/Digital switch that follows the game's Analog mode), plus touch presets for 25 more Atari ST games and Onslaught.
- Each library is shown in its system's colours (Settings > Library colours: System colours or Neutral). Keyboard haptics have their own setting.

### Handhelds and SemaOS

- Phones and handhelds name the menus "Session" and "Settings" instead of F11 and F12.
- On dual-screen handhelds, PlayStation, Spectrum and C64 games use the lower-screen game controls, and every system gets its own bottom screen: media card, save and load state, quick actions and a live Performance view.
- A Performance overlay shows frames per second, the 1% low and temperatures where the device reports them (Settings > Display, off by default).
- Settings > System > Check for updates can now check and install directly, with a download progress bar.
- On the AYN Thor with SemaOS: a Super Eco power profile that steps up to Eco by itself when a game cannot keep full speed, a calmer idle desktop to save battery, light sleep that pauses and resumes the game, an on-screen volume notice and key-tap vibration.
- The desktop stops animating while its window is hidden or fully covered.

### Known limits

- The PlayStation (all games) picture options need the Linux GPU route for now.
- Starglider can still show a few small edge blinks at the highest settings.

### Thanks to our testers

- Thank you to eightiesjapan and Paul C for testing and for the detailed reports. Their names stay on the "Thanks to our testers" page in What's new.

Download the ZIP for Windows x64, Linux x86-64 or Linux ARM64, or install the signed Android ARM64 APK. Existing desktop installations can use the built-in updater. Supply your own games.
