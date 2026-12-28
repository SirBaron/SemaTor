## 1.3.8 — Atari ST widescreen and motion fixes

### Atari ST
- **Widescreen cameras** — The Seven Gates of Jambala, Potsworth & Co., Alien World, Harlequin, Gauntlet III and Special Forces now keep the camera within the map. Sprites move with the playfield while the HUD stays centred.
- **The Seven Gates of Jambala** — Jumping no longer interrupts enhancements.
- **Technocop** — Driving keeps a steadier widescreen view as the game swaps display buffers. The road and horizon scroll more smoothly, and passing trees on the first stage change size and leave the screen without the sudden jump.
- **Enduro Racer** — Roadside objects track more smoothly as they change size and pass the camera.
- **War in Middle Earth** — The centre of the map and its widescreen edges now pan together while the original display catches up.
- **Deep Space** — The cockpit keeps its widescreen framing during busy firing sequences.
- **Conqueror** — Improved terrain coverage, motion between frames and the alignment of particles and shadows. Updated the anti-aliasing help.
- **Narco Police** — The new Reduce firing flashes option softens the flashes while keeping the muzzle effect. It is off by default and does not remove all flashing.

## 1.3.7 — Atari ST Enduro Racer, Technocop, and Deep Space polish

### Atari ST Game Fixes
- **Enduro Racer**: replaced nearest-neighbour object matching with stable world-key tracking (roadside objects, rivals, and player bike) with ground-contact and perspective scale interpolation, added forward per-scanline road kerb warping and horizon hill interpolation, fixed `orig_x & 15` wing rebasing, and pinned HUD diffing strictly to HUD zones to eliminate the bottom-left kerb notch and stationary start-line jitter.
- **Technocop**: switched Driving road warping to a 1-rect-per-scanline span warp (`<= 256` Vulkan rects) with exact 16.16 fixed-point road/dash stepping and 1:1 sprite scale interpolation to eliminate 4:3 fallback flickers; expanded On-Foot building bounds scanning to all 5 visible rows so doorways and elevators never black out widescreen wings; extended the outdoor car-entrance left wing with a seamless 240 px mirrored mountain range; and applied foreground tile occlusion masks (`$257be`) to rebased widescreen sprites.
- **Deep Space**: added full sprite opcode (`0x41`–`0x48`, `0x57`–`0x59`) H/V-flip and 2-way/4-way quadrant mirroring so giant suns and planets render round instead of clipped quarter-discs; implemented the read-only offscreen and Draw Distance sprite resolver so distant and peripheral 3D objects render real scaled sprites across widescreen wings instead of square dots; replaced synthetic grey side slabs with tight 3 px beveled bulkhead end-caps; balanced the widescreen starfield with a 1,400-star spherical wing shell; tightened hanging alert/score HUD occlusion boxes; and preserved the top-right curved cockpit cable cleanly in front of passing suns and sprites.

## 1.3.6 — Twelve new enhanced Atari ST games, blank ST disk creation, in-window PlayStation, and fixes

### New Enhanced Atari ST Games
- Added 12 enhanced Atari ST profiles with GPU Smooth Motion, widescreen, audio separation, cheats, and achievements where supported: **Enduro Racer**, **Technocop**, **The Seven Gates of Jambala**, **Conqueror**, **Harlequin**, **Potsworth & Co**, **Special Forces**, **Alien World**, **Narco Police**, **War in Middle Earth**, **Deep Space**, and **Gauntlet III: The Final Quest** (including automatic manual-check entry on Gauntlet III).

### Atari ST Floppy Formatting & Blank Disk Creation
- Added **Create blank disk...** to the in-game Session and Disks menus (desktop, Console Mode, and mobile) so you can create and insert formatted 720 KB double-sided or 360 KB single-sided `.st` save and character disks with a custom name.
- Hardened Atari ST floppy formatting (`Flopfmt` and WD1772 track writes) so games that format character or save disks work reliably.

### Atari ST Game Fixes
- **Armour-Geddon**: fixed road jitter at certain viewing angles in enhanced 3D mode.
- **Onslaught**: added Smooth Motion to the second boss-battle parallax layer, fixed music and sound-effect separation after loading a save state or audio resync, and clamped widescreen scrolling at room borders so the 4:3 edge no longer scrolls into view.
- **Batman: The Movie**: fixed the ending cathedral ladder in 4:3 mode, fixed the Joker's ending fall and roof-edge catch in widescreen, restored the late enemy spawn behind you in widescreen, removed the static death flash during fade-out, and made platform and vehicle fade-ins/fade-outs stay in widescreen.
- **Buggy Boy**: smoothed water bridges, tunnels, and 3D walls in enhanced mode.

### Console Mode, Wi-Fi Transfer & PlayStation
- **PlayStation (SemaPlay)**: games now run inside SemaTor's single shared window on Linux and Windows instead of spawning a separate window, preventing Steam Big Picture and handheld game modes from stealing focus.
- **Console Mode Wi-Fi Transfer**: full UI overhaul with cleaner cards and emblems, add-on filtering, sorting, search, bulk actions, improved row layout, and default focus on **Numbers match** during 6-digit pairing.
- **Console Mode Settings**: fixed D-pad scrolling on the System settings page jumping back to the parent category menu at the Video settings row.

## 1.3.5 — Wi-Fi Transfer fixes and Desktop redesign

- Fixed a Console Mode prompt issue on large handheld screens where confirming the six-digit pairing code or incoming files could accidentally decline the transfer. Decline and Accept now sit clearly side by side.
- Improved Wi-Fi Transfer reliability for large signed add-on packs on slower handheld storage by giving verification and installation more time before timing out.
- Wi-Fi Transfer now shows clear, specific error details (connection refused, firewall or port timeout, pairing declined, or rejected code) along with quick troubleshooting checks when a transfer stops.
- Redesigned the Desktop Wi-Fi Transfer window to match SemaOS’s theme system across dark themes, GEM, and SemaBench Amiga skins, with segmented tabs, framed input fields, six-digit pairing tiles, cleaner device discovery, and sharper button contrast.
- Removed a visual border glitch around rounded Wi-Fi Transfer buttons on hover, and improved local network address ordering on Linux systems with virtual or VPN interfaces.

## 1.3.4 — Atari ST fixes and lighter enhancements

- Starglider II now shows its planets, moons and sun in widescreen and Smooth Motion, with smooth round edges at higher resolutions. Hyperspace streaks stay visible, and tunnel walls no longer drop out beside the ship.
- Batman The Movie can now be finished in widescreen. The Joker no longer escapes before you reach the ladder, and a long batrope no longer wraps round to the other side of the screen.
- Onslaught boss battles now scroll their background smoothly along with the fighters. The small clouds in the fortress levels have joined the layered parallax.
- Turrican II no longer moves the player about while you hold the fire beam with Smooth Motion on, and the original picture no longer flashes through the enhanced or Amiga artwork. Reduce slowdown does more to keep the game at a steady speed.
- Virus and Virus Remastered enhancements need much less graphics power for the same picture, roughly half in Remastered with everything on.
- Immersive Mode and its loading scene are also much lighter to run, and a brief freeze in the loading scene is fixed.
- Atari ST game menus (F12) now keep the same options in the same place with the same names and clearer help. Options that depend on another one say what they need and remember your choice, and Max all now includes every Draw distance.
- Powermonger’s Show lords option now starts switched off. Your saved choice is kept.
- Console Mode’s Wi-Fi Transfer page now fits large screens, and its Receive button works.

## 1.3.3 — Onslaught and Starglider II on Atari ST

- Onslaught now uses Smooth Motion in temple boss battles, including the boss’s moving arms, the player and projectiles. The arena keeps its original size.
- Onslaught enemies and falling items now enter across the wider playfield instead of appearing at the old 4:3 edges.
- Fixed fortress cloud parallax and a floating skyline that could remain after switching Background Style back to Classic.
- Onslaught’s Infinite Energy now protects the player during temple battles too.
- Starglider II now keeps enhanced rendering, widescreen and Smooth Motion active when you fly into planetary tunnels.
- Windows ARM64 is included alongside Windows x64, Linux x64, Linux ARM64 and Android ARM64. Snapdragon gameplay and display timing still need hardware testing.

## 1.3.2 — Windows display detection and diagnostics

- Windows now checks the game monitor for adaptive refresh support when Variable refresh screen is set to Auto. Choose Yes manually if your monitor supports VRR but detection misses it.
- Windows Alt+F12 diagnostic ZIPs now include saved display and frame pacing settings. The settings snapshot excludes paths, account details and unrelated files.
- Windows on ARM users can try the experimental native ARM64 preview. Extract it into a fresh folder and run SemaTor.exe directly. The installer can replace an existing x64 installation. Snapdragon gameplay and display timing still need hardware testing.
- Linux x64, Linux ARM64 and Android receive the same release history. There are no gameplay changes in this update.

## 1.3.1 — Lotus III horizon fix

- Fixed a flashing pale line between the skyline and the grass in Lotus III on Atari ST. Smooth Motion now changes the colours at the horizon in step with the scenery. The fix works with Background Parallax on or off.
- You can keep your current F12 settings. Race timing, controls and saved games are unchanged.

## 1.3.0 — 77 game profiles, 833 achievements and expanded system compatibility


- Changes since 1.2.6 include **49 new Atari ST and STE game profiles**, **28 Amstrad CPC games with enhancements** and **833 achievements** across those games. Open F12 while playing a supported edition to see its options. Each entry lists the game’s achievement count and available options.

### Gameplay and graphics

- Smooth Motion uses the GPU to draw intermediate positions for supported moving objects. It keeps the original game timing and falls back to native pictures when it cannot predict a scene reliably. Coverage varies by game, scene and hardware.
- Ghouls ’n Ghosts keeps the wide camera inside the level at both ends. Marble Madness keeps Full Course visible when the timer changes. Obsession can show the full pinball table and score. Dragon Breed can show the taller playfield. Legends of Valour adds a wider view and dashboard field of view controls. During turns, the enhanced view uses a complete scene when the original display contains parts of two frames.
- RBI Baseball 2 expands the fielding view and keeps batting at its original width. Lotus III supports up to 21:9. Fixed arenas and puzzle boards retain their authored boundaries. Star Raiders extends the forward view for targets and effects. The cockpit and flying dust stay in the original central area, so the sides can be empty in open space.
- Added game-specific music and effects controls, restored interrupted music voices in supported games and improved audio state after loading saves. Added touch layouts and more precise mouse controls for selected games.
- Bob Winner now predicts the opponent separately from the player and checks the next pose before drawing it. It keeps a valid prediction available while the next one is being calculated and clears old predictions when loading a save. Warhawk starts predicting movement earlier and keeps the first refresh aligned with the game’s original frame. Pang keeps the bubble intact when a rising harpoon changes the sprite layout. Defenders of the Earth keeps scrolling smoothly behind the side borders in 4:3. Improved rival positioning in Lotus III, scaling in Hard Drivin’ II and the timing of movement in Operation Wolf, Dive Bomber and European Football Champ. CPC games including Dizzy now draw moving sprites with finer positioning and smoother edges. Achievement popups use more consistent text sampling and colour blending across Vulkan drivers.

### Menus, library and saves

- Fixed the Explorer buttons for adding and removing library folders. Adding a folder now starts a scan, including for Atari ST disks in ST, MSA and ZIP files.
- Redesigned Settings across the system desktops with grouped navigation, clearer icons, theme-aware colours, two-column controls and inline display settings. Refined GEM, SemaBench and Atari 2600 styling, text fitting, backup controls and first-start hints.
- Expanded the profile catalogue to handle up to 65,536 entries. Fixed missing F12 options and corrected default mouse sensitivity descriptions. GPU-dependent controls reflect renderer availability.
- Added exact disk matching for supported CPC achievements, including archived games. Offline CPC cheats are session settings. Prevented demo unlocks in Everyone’s a Wally and tied the Dynamite Dan II energy award to a pickup.
- Improved recognition of alternate ST releases including RoboCod, Silkworm, Oids and Super Hang-On. Distinguished Shufflepuck Cafe from North & South and improved companion-disk handling for Dive Bomber. SunDog now checks actual takeoffs and landings for achievements and can find older disk-based saves when the name index is missing.

### Existing games and reliability

- MicroProse Golf remains playable with its original settings while its ST enhancements and achievements are on hold. Fixed Super Cars II cars drawing over bridge railings during interpolated movement. Fixed stale game data during background rendering in Dungeon Master and OutRun, and kept Buggy Boy’s 60 Hz setting consistent across resets.
- Reduced startup memory pressure in the combined desktop build and isolated background prediction from live sound and profile state. Fixed inaccurate lengths in recorded WAV files when a picture test exits early.
- Added checks for disk contents when identifying alternate and protected media. Keep your original game disks and use the supported disk pairs for multi-disk games.

### Compatibility

- **Atari ST and STE** — Fixed open-border display and video counter behaviour, interrupt handling, timer stalls affecting music, sound command timing, joystick polling and held Fire after restore. Improved mouse callbacks, floppy handling, desktop graphics and disk loading. Fixes include Doodle Bug loading, The Last Ninja combat, Operation Wolf disk changes, Space Harrier side panels and SunDog window redraws.
- **Amstrad CPC** — Improved BASIC program loading, quoted text, self-modifying programs, error handling, file and directory commands, disk file lengths, firmware calls and timed events. Improved banked memory handling for cheats and motion. In 1942, terrain now scrolls in smaller steps between frames, including where new scenery enters at the top.
- **ZX Spectrum** — Expanded built-in 48K and 128K firmware support for BASIC execution, expression stacks, variables, text and graphics output, keyboard input, channel handling and error recovery.
- **Commodore 64** — Improved BASIC strings, arrays, loops, DATA, INPUT, line handling, memory sharing with machine code and KERNAL calls. Improved serial loading and disk filename handling.
- **PlayStation** — Improved BIOS calls, interrupt and controller handling, timers, thread switching, disc directories, boot settings and GPU and CD synchronization.

### Atari ST and STE

- The list groups related F12 options and combines supported editions. The available widths and settings depend on the edition and scene.

- **Alpha Waves** (12 achievements) — Skip manual check, Smooth Motion, Render resolution, Anti-aliasing, Widescreen, Unlimited time, Extra flight points.
- **Backlash** (10 achievements) — Infinite lives, Rapid fire, Separate music and effects, Smooth Motion, Widescreen.
- **Bob Winner** (10 achievements) — Infinite lives, Infinite energy, Separate music and effects, Survive fatal hits, Smooth Motion.
- **Bomb Jack** (10 achievements) — Infinite lives, Invincibility, Quick power coin, Longer power, Smooth Motion, Separate music and effects, Round select.
- **Continental Circus** (13 achievements) — Infinite time, No collisions, Unlimited continues, Always qualify, Auto accelerate, Separate music and effects, Smooth Motion, Widescreen.
- **Defenders of the Earth** (10 achievements) — Infinite lives, Infinite energy, Hold to fire, Power blaster, Smooth Motion, Separate music and effects, Widescreen.
- **Dive Bomber** (11 achievements) — Separate music and effects, Infinite ammo, No damage, Infinite time, Skip intro, Open sight, Smooth Motion.
- **Doodle Bug** (14 achievements) — Smooth Motion, Widescreen, Separate music and effects, Infinite energy, Infinite lives, Infinite continues.
- **Dragon Breed** (12 achievements) — Separate music and effects, Infinite lives, Unlimited time, Rider shield, Smooth Motion, Full playfield.
- **Dragon Scape** (10 achievements) — Free flight, Free fire, Collision shield, Separate music and effects, Smooth Motion, Widescreen.
- **Dyna Blaster** (12 achievements) — Infinite lives, Invincible, Infinite time, Separate music and effects, Widescreen, Smooth Motion, Full arena.
- **European Football Champ** (10 achievements) — Infinite time, Short matches, Widescreen, Smooth Motion, Separate music and effects.
- **Flight of the Intruder** (12 achievements) — Smooth Motion, Render resolution, Anti-aliasing, Widescreen, Draw distance, Systems armour.
- **Gauntlet** (10 achievements) — No health drain, Invincibility, Keys are not used up, Potions are not used up, Widescreen, Smooth Motion, Separate music and effects.
- **Ghouls 'n' Ghosts** (12 achievements) — Infinite lives, Invincible, Infinite time, Level skip, Separate music and effects, Widescreen, Smooth Motion.
- **Hard Drivin' II** (12 achievements) — Separate music and effects, Smooth Motion, Render resolution, Anti-aliasing, Widescreen, Draw distance, Mouse sensitivity, Infinite time.
- **Head Over Heels** (17 achievements) — Separate music and effects, Smooth Motion, Infinite lives, Invincibility, High jump.
- **Indy Heat** (12 achievements) — Separate music and effects, Smooth Motion, Infinite turbos, Infinite fuel, Infinite credits.
- **Klax** (10 achievements) — No drop penalty, Wider catch, Practice speed, Unlimited continues, Smooth Motion, Separate music and effects.
- **Leander** (11 achievements) — Infinite lives, Infinite armour, Level skip, Separate music and effects, Widescreen, Smooth Motion.
- **Legends of Valour** (12 achievements) — Separate music and effects, Mouse sensitivity, No hunger, No thirst, Safe sleep, Wider field of view, Widescreen.
- **Lethal Xcess** (15 achievements) — Infinite lives, Invincible, Rapid fire, Separate music and effects, Smooth Motion, Full playfield.
- **Lotus III - The Ultimate Challenge** (10 achievements) — Skip manual check, Stronger brakes, Infinite time, Infinite fuel, Widescreen, Separate music and effects, Smooth Motion, Background parallax, Faster race drawing, Always advance.
- **Marble Madness** (13 achievements) — Infinite time, Separate music and effects, Full course, Smooth Motion, Skip a course.
- **Metal Mutant** (15 achievements) — Separate music and effects, Smooth Motion, Infinite energy.
- **Midnight Resistance** (10 achievements) — Infinite lives, Invincibility, Infinite ammo, Infinite backpack, Widescreen, Smooth Motion, Separate music and effects.
- **Millennium 2.2** (12 achievements) — Separate music and effects, Backup power, Double mining, Fast research, Fast production, Infinite shields, Render resolution, Anti-aliasing, Widescreen, Smooth Motion, Smooth 3D 50 fps, Smooth 3D 25 fps.
- **Obsession** (10 achievements) — Infinite balls, No tilt, Quick plunger, Separate music and effects, Full table, Smooth Motion.
- **Operation Stealth** (12 achievements) — Separate music and effects, Smooth Motion.
- **Operation Wolf** (15 achievements) — Smooth Motion, Widescreen, Unlimited bullets, Unlimited grenades, Quick grenades, Unlimited health, Camp crash fix, Mouse sensitivity.
- **Ork** (14 achievements) — Infinite lives, Infinite energy, Infinite ammo, Cheat keys, Separate music and effects, Smooth Motion, Widescreen.
- **Pang** (15 achievements) — Infinite lives, Infinite time, Separate music and effects, Bubble shield, Smooth Motion, All destinations.
- **Pit-Fighter** (14 achievements) — Infinite credits, Cheat keys, Separate music and effects, Smooth Motion, Widescreen.
- **Premier Manager 2** (14 achievements) — Free ground work, Fast construction, Direct pointer, Separate music and effects.
- **RBI Baseball 2** (10 achievements) — Three ball walks, Two strike baseball, Two out innings, Separate music and effects, Smooth Motion, Widescreen.
- **Rod-Land** (11 achievements) — Infinite lives, Contact shield, Separate music and effects, Smooth Motion.
- **Shufflepuck Cafe** (12 achievements) — Smooth Motion, Steadier paddle, Slower returns, First to five, Practice defence, Mouse sensitivity.
- **Son Shu Shi** (14 achievements) — Infinite lives, Unlimited time, Full energy, Smooth Motion, Full playfield, Separate music and effects.
- **Space Harrier** (12 achievements) — Infinite lives, Invincible, Infinite continues, Separate music and effects, Widescreen, Smooth Motion.
- **Star Raiders** (11 achievements) — Infinite energy, Widescreen, Smooth Motion, Draw distance.
- **SunDog: Frozen Legacy** (10 achievements) — Direct pointer, Flight fuel reserve.
- **The Adventures of Robin Hood** (14 achievements) — Skip manual check, Separate music and effects, Smooth Motion, Free gifts, No bow penalty.
- **The Bard's Tale** (12 achievements) — No spell cost, Long light, Quiet houses, Direct pointer, Separate music and effects.
- **The Last Ninja** (12 achievements) — Smooth Motion, No combat damage, Infinite lives.
- **The Sentinel** (12 achievements) — Shield, Free construction, Smooth Motion, Render resolution, Anti-aliasing, Widescreen, Mouse sensitivity.
- **Treasure Island Dizzy** (12 achievements) — Invincible, High jump, Air control, Separate music and effects, Smooth Motion.
- **Warhawk** (17 achievements) — Separate music and effects, Smooth Motion, Infinite energy, Auto fire.
- **Warlock the Avenger** (15 achievements) — Contact protection, Safe river, Unlimited spells, Separate music and effects, Smooth Motion, Widescreen.
- **Wizkid - The Story of Wizball II** (12 achievements) — Infinite lives, Infinite energy, Smooth Motion, Separate music and effects, Round select.

### Amstrad CPC

- All 28 titles have Smooth Motion controls. The list shows offline assists for supported disks. Cauldron 2 uses the UK alternate disk for the cheats. Both supported UK disks have achievements.

- **1942** (12 achievements) — Infinite lives, Infinite rolls.
- **1943** (6 achievements) — Infinite energy (P1), Infinite loops (P1).
- **ATV Simulator** (11 achievements) — Unlimited time.
- **Barbarian 1** (12 achievements) — Infinite health (Mode 1).
- **Bruce Lee** (10 achievements) — Infinite lives, Infinite energy.
- **Bubble Dizzy** (5 achievements) — Infinite lives.
- **Cauldron** (16 achievements) — Infinite lives.
- **Cauldron 2** (20 achievements) — Infinite lives, Infinite magic.
- **Chuckie Egg** (14 achievements) — Infinite lives.
- **Defend or Die** (5 achievements) — Infinite lives, Infinite smart bombs.
- **Dizzy - Prince of the Yolkfolk** (5 achievements) — Infinite lives, Infinite energy.
- **Dizzy - The Ultimate Cartoon Adventure** (15 achievements) — Infinite lives.
- **Dynamite Dan** (5 achievements) — Infinite lives.
- **Dynamite Dan 2** (5 achievements) — Infinite energy.
- **Elidon** (5 achievements) — Infinite lives.
- **Everyone's a Wally** (5 achievements) — Infinite lives, Infinite endurance.
- **Fantasy World Dizzy** (5 achievements) — Infinite lives.
- **Fast Food Dizzy** (5 achievements) — Infinite lives.
- **Gryzor** (5 achievements) — Infinite lives.
- **Island of Dr. Destructo** (5 achievements) — Infinite lives, Unlimited days.
- **Jack and the Beanstalk** (5 achievements) — Infinite lives.
- **Jack the Nipper** (5 achievements) — Infinite lives, Prevent nappy rash.
- **Jack the Nipper in Coconut Capers** (5 achievements) — Infinite lives.
- **Jet Set Willy** (14 achievements) — Infinite lives.
- **Magicland Dizzy** (5 achievements) — Infinite lives, Infinite energy.
- **Manic Miner** (21 achievements) — Infinite lives, Full air while collecting.
- **Spellbound Dizzy** (5 achievements) — Infinite lives, Infinite energy, No fall damage.
- **Treasure Island Dizzy** (5 achievements) — Invincible.

## 1.2.6 — Easier system switching, clearer scanning and library fixes

### Library and first-time setup

- First-time users see a dismissible **Click here to change systems** callout anchored to the system switcher until they switch systems or dismiss it.
- While a library scan runs, a non-blocking panel on the desktop background (under open windows, with only **Stop** clickable) shows live totals per system and stays briefly as a summary with one-click switches when done. Console Mode and phone show matching progress and summaries.
- Every home's Games window shows an **Also in your library** strip when other systems have games. When a home is empty but other systems have games, it lists direct buttons to open those systems.
- The **Atari Consoles** card in Choose your library now shows the SemaGrain, SemaKey and SemaSprite logos, like every other system card.
- Desktop **Add a folder…** now opens your system's native folder picker and falls back to SemaOS Explorer when needed.
- The guided tour now explains that each system has its own desktop, adding folders once scans every supported system, and how to switch systems.

### Windows and library pathing

- Explorer, the in-app file picker and Settings **Browse** now let you step up from a drive root to a **Drives** view on Windows to switch between drives (for example `C:` to `D:`).
- A library folder stays available when one of its subfolders can't be opened, such as System Volume Information on a drive root, a very deep folder or a name outside your Windows language. That subfolder is skipped and the scan reports skipped files instead of marking the whole folder Offline.
- Moving a portable SemaTor folder no longer walks `Media/` onto itself on startup, and skipping or closing during boot keeps the window responsive if a saved folder is on a disconnected network drive.
- OneDrive Files-On-Demand folders and saves are now handled properly, and external Atari 2600/5200/7800 `.rom` files, mixed-folder Amstrad CPC `.dsk` images and external PlayStation folders are detected accurately.
- Faster startup and folder browsing on offline network shares and large folders, support for ZIP archives over 2 GiB on Windows, and responsive waiting when stopping a Jukebox import.
- On Windows, SemaTor shows its own name in Task Manager and Windows messages instead of POSIX WinThreads for Windows, and Windows 10/11 can open games in very deep folders when long paths are enabled.
## 1.2.5 — Smoother launches, Black Lamp and Console Mode

### Immersive Mode

- The monitor keeps moving at your selected frame rate until it finishes changing shape, even when the launch fade ends or Instant floppy loading is active.
- The disk intro and seated view skip more hidden geometry. On High, the renderer waits until the keyboard is visible to refresh its shadows.
- The mouse cable now runs through a moulded recess under the SemaTor 68X. Both nine-pin sockets have clear openings, and the rubber foot stays on the lower shell when you lift the keyboard.

### Atari ST games

- **Black Lamp** has less sideways jitter on the player and enemies with Smooth Motion enabled. Movement now follows the character as the animation changes pose.

### Console Mode

- You can switch systems with **LB/RB** or the on-screen arrows as soon as the library scan finds games for another system. You can keep browsing while the scan finishes.

## 1.2.4 — Five enhanced Atari ST games and the SemaTor 68X

### Atari ST games

- **Super Hang-On**, **James Pond II – Codename RoboCod**, **Silkworm**, **Paradroid ’90** and **Cadaver** now have GPU Smooth Motion on supported Vulkan setups. Together they add 34 optional settings and 51 achievements. The enhancements start switched off.
- **Super Hang-On** and **RoboCod** support 16:9, 21:9, 32:9 and Fit. Races open up beyond the original road view. RoboCod follows the available map and keeps fixed boss arenas at their original width.
- RoboCod’s moving platforms stay together as they change direction. Large bosses and mirrored characters move more smoothly. Silkworm keeps its attack timing and native screen edges through all eleven waves.
- **Super Hang-On**, **Silkworm**, **Paradroid ’90** and **Cadaver** have separate music and sound effects controls.
- **Cadaver** can now load the Great Tower and display its walls correctly on the affected M3 levels disk. Disk Compatibility also restores Level 3 colours. Recovering the damaged status panel requires a matching local Amiga copy. Load a save from before entering the affected level. The original disks stay unchanged.

### Immersive Mode

- The desk computer has a brushed silver **SemaTor 68X** badge, reshaped rear vents, clearer key legends and finer detail on the drive and mouse. The lower shell now closes around the front corners and recessed controller ports.
- The green power and amber disk lights shine through recessed lenses and cast a soft glow on the case at every detail level. The amber glow follows floppy activity and fades away at idle.

## 1.2.3 — Android Console Mode and Atari ST desk details

### Android

- Console Mode draws menus at the phone’s pixel resolution on typical landscape displays at default zoom. Small labels use sharper lettering.
- The system arrows are larger and easier to tap. Swipe left for the next system or right for the previous one on Home, in a game library or in Settings. The home tile row still scrolls through shortcuts.
- The Atari ST disk intro now uses the selected graphics detail. Android defaults to **Low** and **50%** resolution for the 3D scene, cutting its pixel count by about three quarters. Existing choices are preserved. Change them under **Settings → Immersive Mode**. Menus and standard gameplay keep their own resolution.

### Atari ST and STE

- The SemaTor desk model has a recessed floppy slot, a separate eject button, moulded disk symbols and a disk that sits deeper in the drive.
- The keyboard has clearer legends. The mouse has a slimmer shell, and the MIDI sockets and cartridge slot have new surrounds and markings.
- The case has reshaped vents, a vented underside, rubber feet, screw seats, a SemaTor identification plate and controller symbols beside the recessed sockets.
- A new **50%** desk resolution option halves the width and height of the live 3D scene. Desktop keeps its original graphics defaults.

## 1.2.2 — Console updates, Desktop Play and Immersive Mode

### Desktop and Console Mode

- Fixed a Desktop launch issue where library artwork could cover the Play dialog after you chose a disk. The smaller dialog stays over the active Games window.
- Console Mode shows **Update available** beside the clock when it finds a compatible release. Press **L3** or **F9**, or tap the badge, to read the changelog. Choose **Update now** or **Later**. The badge stays available if you decide to wait.
- Scroll with the D-pad, mouse wheel or a swipe. Use the shoulder buttons or Page Up and Page Down to move a page at a time. The update buttons stay in place as you read.
- Open **Settings → Immersive Mode** in either interface to choose how Atari ST games start, change desk detail and resolution, set a frame rate or turn off camera hints. **Match display** follows the screen refresh rate.

### Atari ST and STE

- The disk animation and the seated view now share a live 3D scene. The intro uses the selected game’s artwork on the disk label and keeps the room moving through the handover. Removing the prerecorded desk sequences reduces the download size.
- **Buggy Boy** now draws the whole start banner at close range. Smooth Motion keeps the road stripe visible beneath the car shadow.
- Zoom without changing the camera lens. Ultrawide monitors allow a closer view, and the CRT casts a soft reflection into the recess beside the glass.
- Hold the middle mouse button to look around. Release to keep the angle and click again to centre. Scroll to zoom. Camera hints wait until the disk is in and you’re seated. They fade on input and return after 30 seconds of inactivity.
- **Scroll Lock** lets you fly around the desk with the mouse and WASD. Hold Shift to speed up or Ctrl to slow down. Esc returns you to the chair. Flyby controls stay separate from the emulated keyboard and mouse.
- On Medium and High, use **X** in flyby to lift the case and explore the computer layer by layer. **Shift + X** reverses one step. Low keeps the case closed. High adds detailed surfaces, lettering, circuit traces and shadows.
- Look inside for sockets, spring clips, memory modules, the floppy drive, ribbon cables, shielding and a populated circuit board. The vented lower shell, recessed ports and case seams have also been remodelled.
- The modelled mouse stays on its pad as its cable follows your movements. The light on the drive follows emulated floppy activity, drive sounds follow the camera, and the metal shutter opens as the disk slides in.
- The desk has a wood finish, a frame and legs. The flyby watermark includes the emulator name.

### Installation and updates

- Windows and Linux accept signed update downloads up to 1 GiB. The Android installer also accepts larger APK updates and still checks the package, version and signing certificate.
- The direct Android APK uses the same Console update badge with touch and controller controls. Android asks for permission to install the downloaded app when required.

## 1.2.1 — Console Mode, Immersive Mode and Atari ST studios

### SemaOS

### Desktop and Console Mode

- **Choose how to start.** Desktop and Console Mode have previews of the actual interfaces. Pick a mode each time or tick **Don't ask me again**. The top face button toggles the checkbox on a controller. You can restore the prompt in Settings or open Console Mode from the desktop or Start menu.
- **Browse with a controller.** Console Mode keeps your shelf as you swipe between systems. Switch between lists and covers, jump by letter, and open a compact game menu for Play, Details, achievements, favourites, sources and artwork. Library management stays separate from the main play actions.
- **Read without losing your place.** Use the shoulder buttons for Details tabs and the right stick to scroll long descriptions. The title and play controls stay put. Smaller fallback art leaves more space for text. Local descriptions and offline credits stay readable over bright wallpapers.
- **Find settings faster.** Settings opens with a usable selection. Shoulder navigation, focus when returning to a page, touch arrows and centred action labels are more consistent. Prompts follow the selected controller layout.
- **Desktop polish.** The system switcher makes better use of wide screens. Window controls, shortcuts, notifications, Notes, Hardware Check, artwork and game details have clearer spacing and focus. The new Atari homes have their own branding. Sega retro backgrounds, controls and preview caches follow the selected system.
- **Library tools.** Open achievement details directly, check library coverage in Statistics, and use Details to report a problem or draft a request for an enhanced profile. Recover evicted Atari ST archive members in the background through Documents.

### First play and game options

- Pick a **view** independently of **graphics quality**. Supported games expose their available combinations of original framing, 16:9, 21:9, 32:9 and Fit. Changing quality keeps the selected aspect ratio.
- The revised setup offers **Original, Low, Medium, High and Ultra** on supported profiles. Review individual picture, motion, audio, loading and game-specific options before choosing Play. Full Screen and HUD controls appear where supported. Cheats remain separate.
- **More** moves focus to the next visible setting. Directional input and pointer clicks cycle through widths in the same order, including 32:9 before Fit in Powermonger. Use **F12 → Game options** to revisit the full set.
- **F11** opens session controls. Saved picture preferences take priority over a system default where supported.

### Jukebox, artwork and performance

- Browse composers, game soundtracks, series and SNDH subtunes from Console Mode. Playback controls remain available with full-screen visualisers. The Atari ST tour shows a live spectrum while the Jukebox plays and stays quiet when idle.
- Cover changes invalidate stale artwork. Scaling, clipping and transparency fixes improve selected tiles and moving shelves. Achievements avoids scanning unrelated disks and creating cover folders just to display a page.
- Live backgrounds can use Vulkan while SemaOS reuses unchanged desktop layers. Shared text and overlay drawing, cached shelf artwork, fewer repeated library lookups and less idle work reduce redraw costs.
- In two 1080p tests with a 63,868-entry catalogue, the Console Games page took **12.5% less time to redraw** on average after the shelf changes. Other pages varied. These measurements exclude initial loading and display presentation.

### Android

- The Android app starts in **Console Mode** for a fresh library and honours an existing Desktop preference. The default list shows titles with one selected preview.
- Both activities use landscape orientation, including after resize or resume. Rotate the device between the two landscape directions.
- Touch and controller navigation share the same pages. Tap the system arrows, swipe between systems or use the centred footer actions for Play, Details, Artwork and Back.
- Layout and input checks used simulation. Physical phone, tablet and controller coverage remains open.

### Atari ST and STE

### Immersive Mode and loading

- Choose **Play** or **Play in Immersive Mode** from Desktop or Console Mode and optionally remember the choice. The animated ST loading sequence is enabled by default for new settings. The seated intro slows down at the desk and hands the picture to the live CRT.
- The game runs on curved glass inside a lit bezel. A narrow dark margin protects the corners. Light from the picture reaches the surround, keycaps respond to typing, and the lamp, its cable and shadows move with the wider cabinet. Supported Vulkan HDR output retains the bright CRT signal.
- **Zoom** with the mouse wheel or move the right stick up and down. **Look around** by holding the middle mouse button or R3 while moving the mouse or stick. Release to recentre. Zooming out keeps the camera at the height of the screen.
- The cabinet follows the selected F12 aspect setting. Electrical arcs and sound accompany the change. It stays wide when a room or title screen returns to 4:3. Fit uses the 32:9 cabinet. Supported portrait modes also offer 9:16 and 9:21.
- The six themed desk environments also appear in the live ST screensaver. The tour adjusts to the viewport, reuses geometry across resizes and ignores incidental controller motion when checking for wake input.
- The intro now prepares gameplay presentation before the film starts, reuses the display surface and keeps the fade moving during fast disk loading. In one Zynaps comparison at 3440×1440 on an RTX 4090, the measured gap between submissions fell from **486 to 35 ms** in normal play and **357 to 41 ms** at the desk. These results cover the handoff only. The separate resizing animation preloads its electrical sound when Immersive Mode starts. Keeping the fixed keyboard shadow when only the lamp moves reduced shadow-map draws from 100 to 51 in a 32:9 Zynaps test. All 85 frames matched the prior picture.

### Disks and game setup

- Atari ST disks start without the generic confirmation prompt. Built-in TOS can resume supported idle monochrome saves. The launcher recognises more verified game editions and disk combinations.
- **Turrican II on Atari ST** keeps its existing Amiga imports in **F12 → Game options**. Place your supported Amiga ZIP or IPF in the Amiga folder or drop it onto the game window. Choose Amiga music, effects, pickup voices, positional sound and experimental art individually. First-start presets omit these media-dependent options, including on Ultra. Unmapped graphics and effects keep their ST originals.

### Games and enhanced profiles

- **Midwinter and Midwinter II** — Water follows the island and camera height, distant objects stay visible behind ridge joins, and the renderer prepares the selected anti-aliasing path earlier. Midwinter II retains 2× terrain during turns and discards stale startup views.
- **Xenon II** — Fixed shots passing through enemies in the extra rows of Vertical Mode.

- **Midwinter and Midwinter II** — Improved distant terrain, shoreline joins, motion and overlays. Optional Retro Waves animates the sea. Midwinter II can extend the sea to meet the beach in supported views.
- **Interphase** — Objects near the right edge stay visible through wide turns.
- **Turrican II** — Smooth Motion keeps the last valid artwork during late updates and anchors the HUD as the camera moves.
- **Xenon** — Portrait mode fills the extended floor with matching deck tiles, removing repeated turret bases. Turrets and hatches now stay intact as they cross the top and bottom of the portrait view.

- **Black Lamp** — Outdoor widescreen offers 16:9, 21:9 and Fit. Road enemies enter relative to the wider view. Smooth Motion follows sampled input, and Vulkan Full Screen moves the player, score, lives and health onto the playfield.
- **Batman The Movie** — Steadier traffic, corrected ladder animation and a better anchored HUD. Infinite Lives covers supported stages. The vehicle profile gains Extended Gameplay.
- **Mercenary III - The Dion Crisis** — Add 32:9, extend draw distance to 16× or 32× and open the cockpit sides. Optional STE-style shading, haze, moving skies, stars, ground textures, building windows, shuttle lights, shadows and spaceport markings change the look of Metis. Transitions into orbit and turns near walls keep more scenery continuous.
- **Powermonger** — Compact HUD puts the captains over a square minimap and arranges 20 commands in two columns. The edge layout uses full-size captains. Changing layouts clears held presses. Grass colours and command artwork are more stable.
- **Interphase** — Match Display, 25 and 50 fps choices track the requested rate more closely. Patterned faces, lighting changes, impacts and ellipses at the viewport edge hold together better.
- **Elite and Frontier** — Updated help explains anti-aliasing with Vulkan, render resolution and display-rate Smooth Motion.
- **Super Cars II** — Improved centring on long and narrow circuits and corrected car shading in mid-air.
- **Buggy Boy** — More stable roads and objects at tunnel seams and after resolution, motion or width changes. Fit retains the last row on ultrawide displays.
- **Stunt Car Racer and Armour-Geddon** — Fixed gaps in nearby road surfaces and camera height between track updates in Stunt Car Racer. Armour-Geddon places its horizon at the selected scenery range before camera rotation.
- **Starglider and Starglider II** — Isolated mouse throttle input in the first game and improved orbital point motion in the sequel.
- **Wizball and Turrican II** — Preserved Wizball sprite colours and improved Turrican II actor motion in the extended view.
- **Carrier Command, Lords of Doom, Flood and Knights of the Sky** — Optional skips for supported manual, poster or insignia checks. The original prompts remain available.
- **SkyChase** — Play the verified ST edition with two independent flight views, a central radar and pad controls for both pilots. Analog sticks follow the original pitch and roll ramps. Optional wider views, Smooth Motion, higher 3D resolutions, anti-aliasing, heavier wireframes and shaded jets with throttle-linked exhaust leave the instruments readable. Free Flight Fuel applies to the left pilot. Eleven achievements track native human matches.
- **Xenon and Xenon 2** — Vertical Mode offers Original and Full player areas. Full extends movement into the extra visible rows. Formation activation, collisions, shots and ground objects follow the playable area. Xenon 2 supports both verified disk layouts, with corrected checkpoint gating, rear-shot clipping, ground-hit flashes, star ordering and multipart boss animation. Death shadows and respawn behavior retain their native timing. Indexed Vulkan rendering and Smooth Motion are available for the supported playfields.
- **Fire and Ice** — Optional 16:9, 21:9 and Fit Window reveal more of the level. Wide Gameplay separately allows actors to activate and remain active across the wider view. Smooth Motion follows the camera and ordered actors, including jumps and animation changes. The original picture remains available for unverified frames. Steady Speed preserves the game's own timing. Verified idle waits can be batched without changing guest timing. Audio playback checks also cover tracks without a known duration.
- **Entombed** — Widescreen, Fit Window and Smooth Motion extend the tomb view while keeping the bottom status strip in place. Wider views activate objects earlier. Independent cheats offer infinite lives, ammunition, reusable keys, extra hourglass time and starting supplies. Fourteen achievements cover the tombs and their exits.
- **Lotus Turbo Challenge II** — Widescreen and Smooth Motion extend and animate roads, scenery, traffic and weather. Single-player Background Parallax separates cloud decks, skyline and weather across all eight courses, including the Night skyline and Marsh ridge and mist. Faster Race Drawing, Infinite Time and Always Advance are optional. The tyre manual check can be restored by turning off Skip Manual Check and restarting.
- **Wings of Death** — Smooth Motion follows matched actors and terrain, including multi-part wings and animation changes. Auto Fire, Infinite Energy, Infinite Lives and Stage Select are separate options. Use the original two-disk STX set and swap when requested. The original play corridor remains intact.
- **Knights of the Sky** — Adjustable mouse sensitivity and analog joystick steering use the game's native flight inputs. Wide cockpit and chase cameras, up to 8× draw distance, optional higher-resolution 3D, anti-aliasing and Smooth Motion follow the cockpit camera, including the horizon and chase-view aircraft. Menus and instruments retain their native presentation.
- **Falcon and its Counterstrike and Firefight mission disks** — Widescreen and up to 8× draw distance extend the flight view. Updated cockpit rendering offers Smooth Motion, higher render resolutions and anti-aliasing, with mouse sensitivity choices. Falcon also offers separate ammunition, missile/bomb and fuel cheats.
- **Darius +** — Keep the logo’s Space-key polling intact while sampled audio is active. The native input path no longer consumes the key before the logo can read it.
- **Nigel Mansell's World Championship** and **Gunship** — Optional startup manual-check skipping leaves the original questions available when disabled.

### Startup, disks and system compatibility

- **BASIC** — Corrected built-in TOS printer/save defaults, mouse operands and Line-A forms for startup.
- **Avalon** — Corrected STOS STE ROM detection and the desktop VBL handoff. **Droid** — Joystick fire no longer enters the demo direction lookup.
- **Impact / Impact Menu 78** — Corrected console NUL handling for the music driver and preserved the interrupted scroller pointer. **Tracker** — TOS 1.00 ACIA continuations now reach keyboard packet dispatch. **Leader Board Tournament** — Joystick-plug responses are scoped to the matching handler.
- **Pulsion 146 and Safari 1** — Corrected stack alignment after menu audio. **Fuzion 143** — Recover the damaged menu music order from the intact repeated phrase. **Pang (Vectronix 035)** — Corrected the loader directory scan and low BPB mirror for direct DMA.
- **Hudson Hawk on Elite 21** — Retry the missing menu entry on the matching disk editions. **Football Director** — Launch the application instead of the screen-copy routine. **Ranx** — Start the verified executable before its helper overwrites its return site.
- **Advanced Fruit Machine Simulator** — Avoid a stale OS timer request while TOS variables are overlaid. **The Immortal** — Resolve the play disk on a read/write GEMDOS open. **Mad Flunky** — Supply the expected synthetic ROM font. **Iron Lord** — Restore its native bootstrap with built-in TOS.
- **Flood** — Offer the original start path without the poster check. **Blue War III** and **Total Eclipse** — Correct program placement around the supervisor stack and native boot Pexec respectively. **Championship Run** — Use the native desktop load base. **Starball** — Correct desktop load placement.
- **Nibe** — Select the verified ST executable. **Star Trek** — Correct Line-A bounds and start the game program. **Ancient Art of War in the Skies** — Start SKIES.TOS from the verified first disk while retaining installer selection.
- **Mickey Mouse** — Keep the bootstrap and live VBL clear of the unpack destination. **Jupiter** — Defer the exact stale ACIA callback during loader overwrite. **Special Forces** — Guard against torn floppy DMA address samples. **D-Bug 020** — Preserve the unpack jump across VBL interrupts.
- **Megahawk UMS** — Launch UMS.PRG instead of FORMAT. Support sequential resources and validated icons. **Fuzion 157 Trex Warrior** — Start the verified menu program directly.
- **Chariots of Wrath**, **Quadrel**, **ST Karate** and **Flying Shark** — Correct guarded VBL pointer handling, premature music toggles, the specific full-length STX read completion and program placement respectively.
- **Gauntlet** — Pair the correct second disk. **Sokoban** — Select the real SCREEN.01. **Dal'X** — Support bounded packed files in memory. **Batman** — Recover the verified three-bit loader read. **The Shoe People** — Recover loader/menu and verified Trampy activity on the matching damaged disk. Later activity remains unverified.
- **Adrenalin UK CD 07** — Keep one OS tick pending across the verified self-erasing loader jump. **Fantastic World and Star Command** — Correct the startup and disk-swap paths. Star Command reaches its interactive new-game prompt. **Masque** — Respect seek verification when choosing duplicate STX sector IDs. **High Roller** — Read DEMO.DAT on Disk 2. **Crime Does Not Pay** — Preserve the DMA prefix of oversized STX records.

### Core and media improvements

- Keyboard polling remains available when a game masks its interrupt. Vector probes leave the live CPU counters untouched. The original boot and gameplay input paths are retained for other games.
- Built-in TOS now handles more accurate GEMDOS console reads, partial lines and seek position, file modes, free-block alignment, process return and resident allocation ownership. Supervisor calls preserve the proper return frame and callback registers. Trap frames respect the 24-bit address bus.
- BIOS/XBIOS and hardware improvements cover keyboard and joystick packet dispatch, mouse operands, Line-A pattern planes and cursor state, VDI justified text, writable font chains, Shifter register readback, independently unchanged screen addresses, PSG port selection and bus timing.
- STX reads respect recorded ID marks, address-only records, one-sided head stride and unformatted track revolutions. STT sector records are supported. Disk directory handling improves secondary-table recovery, missing-cylinder stride, blank entries, root length and literal wildcard names. Ambiguous protected writes are guarded.
- Boot handling respects the SemaOS memory limit and supports explicitly labelled monochrome disks. Selected exact editions can use 1 MiB. Reset headers, keyboard tables, BIOS vectors and open-bus reads more closely match the built-in TOS paths. Archive members can be restored without altering the user's media.
- Enhanced rendering uses supported Vulkan paths with original-picture fallback where a frame cannot be validated. Options vary by game and edition. Some wider playfields change when enemies become active. Smooth Motion and picture-only settings preserve game logic and sound.

### More game and disk fixes

- **Wipe Out and Bonanza Bros** benefit from corrected floppy interrupt and missing-sector status handling. **The Power, Yolanda and Fire Mission** get fixes for timers or sample playback.
- **Circus Games** selects the correct AUTO program when names repeat. **Transworld, I.S.S., Titan, MicroLeague and Outzone** get directory, title matching, program placement or resource alignment fixes. **Arcade Trivia Quiz, Trivial Pursuit and Explora II** get input, selection or sample-read corrections.
- **Steve Davis and Tournament Golf** get past an AUTO startup fault. **Bubbles** reaches its menu, though leaving it idle can still produce a blank display. **Dragon’s Lair III** starts the game on the recognised disk instead of its check utility.
- **Maddog Williams** can use a locally supplied matching CHAPTER.3 file to recover a damaged room. **Touring Car Racer** can use matching local data for its Toyota preview. These files are not included.
- **MIDI Maze II, Mummies Playtime, Meurtre and Snooker** have fixes for specific disk variants. Compilation and demo fixes also improve STOS mouse dispatch, compressed track recovery and launch paths for **Artura and Poker Dice**.
- Matching damaged disks can receive corrections in guest memory. The original disk is preserved. Use `--original-disk` to bypass the compatibility registry.

### SemaPaint Studio

- Eight desktop tabs in Dark and GEM organise drawing, stencils, sheets, transformations, sprites, maps and tiles. Preview ST and STE palettes, save colour cycles in SPT v4 and edit PI2, PI3 and SPU artwork.
- Arrange up to 64 frames on four film tracks. Save SPF projects, export GIF or uncompressed full-screen SEQ, preview linked Maker work and follow SemaSynth rows. Touch keeps the combined view.

### SemaSynth Studio

- **Write for three or six voices.** The standard ST uses one YM chip. Super ST adds a second virtual YM. All six lanes support tracker editing, noise, two effects columns, automation, mute, solo, MIDI and per-position transpose.
- **Arrange by ear or by grid.** Drag named sections and individual voice clips, select nonadjacent clips with Shift, preview destinations and undo a group move in one step. Repeat or remove ranges, insert space and cue by row. Region tools work across patterns.
- **Compose in the piano roll.** Add chords, arpeggios, retriggers, rhythmic fills, step levels, tempo-preserving swing, echoes and canons. Store named phrases and add harmony in released gaps. The scale guide, Events, Master timeline and printable Score offer different views of the piece.
- **Design sounds.** A wider patch browser shows envelopes, channel use and instrument details. Chip Lab adds starter sounds, timed register pairs, noise sequences, draft recovery and checks for competing uses of a chip. Jump from a warning to the affected voice on either bank.
- **Record and edit.** Use pre-roll, a click, punch ranges, multiple takes, STE sample capture, MIDI expression, custom banks and program libraries. Fixes cover overlapping notes, pedal releases, port changes, event insertion, hidden rows, interpolation and undo.
- **Mix and share.** The stereo Mix workspace supports six lanes, linked stems, takes, comping, fades and bounce. Collect referenced WAVs in a portable folder or relink missing files. Save and backup failures are handled before switching projects.
- **Export and check.** Export audio, MIDI and WAV stems. Checked stock ST SNDH export compares emulated replay across subtunes and repeats. A six-voice piece requires two chips. Archive imports can sound different from their source even when register snapshots agree.
- Dark and GEM themes gain framed graphs, clearer labels, native icons, animated tab and drag feedback, reduced motion and safer cancellation when focus changes.

### Atari consoles

The three cartridge systems each have a native core, branded home, large printed titles when cover artwork is missing and a five-second launch sequence. The cartridge seats with a click and the workbench CRT becomes the game display. Saved CRT optics, narrow reflective trim and light-gun aiming bounds follow the picture.

### Atari 2600 - SemaGrain

- Joystick and paddle support, cartridge hardware compatibility and illustrated paper inserts. Checks cover 14 cartridge editions, including Adventure, Breakout, Kaboom!, Pitfall II, River Raid and Warlords.

### Atari 5200 - SemaKey

- Use the keypad during play. The display crop recognises stable borders while protecting sparse score rows. Ten checked editions include Centipede, Defender, Pac-Man and Super Breakout.

### Atari 7800 - SemaSprite

- Controller and light-gun support with aiming tied to the active CRT. Twelve checked editions include Ballblazer, Barnyard Blaster, Crossbow, Food Fight, Galaga and Ninja Golf.

### Other systems

### PlayStation - SemaPlay

- First-start setup and Game options now use the same picture and sound presets. Low, Medium, High and Ultra step through supported resolution, geometry and anti-aliasing options. In Alien Trilogy, Original uses Original PS1 and the other presets use SemaTor 3D. Aspect ratio remains an independent choice.
- Alien Trilogy setup exposes its supported widescreen and motion options alongside the game’s enhancement settings. Wider views remain experimental at 21:9 and 32:9, with the inventory at its original proportions.

### Mega Drive / Genesis - SemaDrive

- First-start setup follows the selected cartridge’s available options and visible choices. Altered Beast’s separate music and effects setting is linked correctly in setup.
- Sonic widescreen and Road Rash Smooth Motion choices are saved and restored per game.

### Master System, Game Gear and other Sema8 systems

- A game without its own picture mode follows the shared CRT and bezel preference. Choosing a picture mode for that game preserves its override.
- Game Gear likewise keeps a game’s own LCD or picture selection when one is set.

### Amiga - SemaBench and SemaSynth

- A confirmation prompt returns for unverified Amiga games.

- Amiga music opens in the separate SemaBench workspace. Open a module as a song or collect its instruments, with Amiga sample editing kept separate from the Atari YM studio.
- Importing a replacement song protects the previous draft. Adding samples keeps the current arrangement, and a failed or cancelled import leaves it intact.


### Achievement changes

- 90 new Atari ST achievements across Batman The Movie, Black Lamp, Entombed, Knights of the Sky, Lotus Turbo Challenge II, Mercenary III, SkyChase and Wings of Death.

## 1.2.0 — Languages, library and handheld controls

- **Languages.** First-time setup offers English, French, Spanish, German, Italian and Polish. The setting also applies to Session, Game Options, achievement descriptions and per-game help. Change it later in SemaOS Settings.
- **Games library.** Search, sort and filter by region, with quicker startup and rescans. SemaOS remembers catalogue and window state when you switch systems or return from a game.
- **Touch and controllers.** Swipe to scroll lists and navigate Session and Game Options with a controller. Confirmation buttons accept touch. The Thor’s lower display refreshes while you play.
- **Achievements.** System-themed badges, larger handheld popups and scrolling text for longer titles. Locked achievements can be unlocked manually. Large libraries open the Achievements window faster.
- **Installers.** Windows has a per-user installer. Linux and Windows can open supported uncompressed game files directly in SemaTor. ZIP files stay with your archive tool.
- **Atari ST.** The qualified Elite edition of Overlander adds analog steering, separate music and effects controls, fuel cheats, achievements, widescreen and Vulkan picture options. Magic Pockets adds background parallax. Mercenary III and The Untouchables include fixes for wider moving scenes.
- **SemaDrive.** Smooth Motion and native presentation pacing improved. Sonic 2 retains the full Emerald Hill Act 2 boss encounter at the intended widescreen framing.
- **Commodore 64 save states.** A Boulder Dash+ save state from 1.1.644 was rejected in testing. A newer state loaded and reached gameplay.

Existing SemaOS Thor installations receive this version through the Linux ARM64 updater.

## 1.1.644 — Android Library and Starglider II

- **Android Library.** Open gallery gives the disks and cartridges more room and shows each system’s live background and colours. The game title sits in the toolbar, and Switch system opens the system picker. One SemaDrive card leads to four separate Sega libraries. Compilations appears in Atari ST. Choose **Library Settings → Appearance → Use Classic layout** to return to the previous view.
- **Android folders.** Adding a folder can open the system whose games it contains. SemaTor recovers saved folder links when Android still holds permission, handles a granted subfolder inside a registered parent, and finds games inside nested ZIPs.
- **Starglider II.** Smooth Motion keeps the horizon steady through a bank and draws the transition behind scenery and foreground objects.
- **Controller shortcuts.** Hold **Back / Select** and press **Y** for Session or **Start** for Game options. On the direct-download APK, the startup update check is on by default and offers Download or Later when a compatible version is available.

Existing SemaOS Thor installations receive this version through the Linux ARM64 updater.

## 1.1.643 — Amstrad CPC compatibility

- **Octoplex.** The verified UK disk now draws the first playfield correctly after Fire while preserving the original title and ready screens.
- **Paperboy.** The verified UK disk shows its original loading artwork for the stock loading-screen duration.
- **The Way of the Tiger.** The verified disk now responds to keyboard controls in combat when started with the built-in firmware.
- **Teenage Mutant Hero Turtles.** The verified UK disk can pass the manual check automatically. Use **F12 → Gameplay → Copy protection** to play through the original prompt.
- **More CPC disks boot.** The built-in firmware and BASIC cover more of the calls used by original games, including verified editions of Gauntlet, Batman, Cluedo, Monopoly and Steve Davis Snooker. This release also improves disk controller and display timing.

Existing SemaOS Thor installations receive this version through the Linux ARM64 updater.

## 1.1.642 — Atari ST mouse sensitivity and Amstrad CPC fixes

- **Atari ST mouse sensitivity.** The Controls picker can switch back to any sensitivity, including Original. The fix applies to all Atari ST games.
- **Amstrad CPC joystick keys.** Set **F12 → Controls → Keyboard mode** to **Joystick**, then open **Joystick keys** to bind all four directions and both fire buttons. Keys such as Left Ctrl can be assigned, and each game remembers its bindings. For an assigned F10, F11, F12 or Pause, hold Ctrl+Shift to use the SemaTor shortcut.
- **Starquake.** The verified UK Amstrad CPC disk now boots through its BASIC loader and reaches gameplay from the Library.

Existing SemaOS Thor installations receive this version through the Linux ARM64 updater.

## 1.1.641 — Amstrad CPC controls and display

- **Keyboard joystick.** In an Amstrad CPC game, choose **F12 → Controls → Keyboard mode → Joystick**. Use the arrow keys to move, Right Ctrl to fire and Right Alt for the second fire button. Native CPC remains the default.
- **Picture framing.** Classic CPC scanout now positions games such as Manic Miner correctly. Choose **F12 → Display → Border crop → Fit active picture** to trim coloured CPC borders while keeping the picture in proportion.
- **Loading pictures.** Brief loading pictures stay visible for two extra seconds by default. **F12 → Loading → Loading picture** offers the original timing or one to fifteen extra seconds, saved per game. Press a key or button, or tap, to continue sooner.

Existing SemaOS Thor installations receive this version through the Linux ARM64 updater.

## 1.1.640 — Thor Android display and Wi-Fi Transfer

- **Thor Android.** Choose **Automatic**, **60 Hz** or **Highest available** for the upper screen. SemaTor shows the active display rate separately from the game frame cap. Fullscreen bars recover after switching apps, and reconnecting the lower screen keeps the chosen frontend. Android keeps SemaOS controls clear of screen cutouts and rounded corners.
- **SemaOS Settings.** Desktop and Android use the same common page order for every system. Display controls sit together, machine options and backups are under System, and compact layouts respect the chosen scale. All system homes show selectable wallpaper previews in Appearance.
- **Wi-Fi Transfer.** Receive games on Android internal storage or a writable SD card, or choose a library folder on desktop. Android can receive signed add-ons directly into its private library. Star Wars and The Empire Strikes Back MIDI transfers are available when both devices run this update.

Existing SemaOS Thor installations receive this version through the Linux ARM64 updater.

## 1.1.639 — Arkanoid II Smooth Motion and Thor HDR

- **Arkanoid II: Revenge of Doh.** For the supported Atari ST edition, open **Game options** and set **Smooth Motion** to **Match display** under **Motion and speed**. The optional Vulkan enhancement also works in **Xorg Unbound** with its signed campaign add-on. The original game still controls collision and timing.
- **First-start controls.** Setup now shows Direct Touch and the available paddle or pointer controls for supported Atari ST, Amiga and Sega games.
- **Android Library.** Single-screen phones can choose the SemaOS desktop in Settings, then return using the Android Library icon. The early-compatibility button is easier to find on both layouts.
- **SemaOS desktops.** Wi-Fi Transfer, setup dialogs and shared windows use clearer buttons and keyboard focus outlines. The Amiga library now gives instructions for Amiga disks.
- **AYN Thor.** Upper-screen HDR tops out at 650 nits. Saved 800-nit preferences automatically use 650. The hardware volume notice stays on the upper screen while a game uses the lower screen for its HUD.

Existing SemaOS Thor installations receive this version through the Linux ARM64 updater.

## 1.1.638 — Amiga TurboLoad and easier compatibility reports

- **Amiga floppy loading.** TurboLoad is on by default and can kick in again between levels. Normal and TurboLoad + skip intros are still available in Game options, and saved choices carry over.
- **Settings.** Atari ST firmware choices appear in the Atari ST home. Other systems show settings and help that apply to them.
- **Atari ST compatibility.** The Library can tell the verified Dungeon Master, Chaos Strikes Back, and Oids floppies apart even though they share a loader. The original boot sequence is preserved.
- **GitHub reports.** Drafts include the media format and Library scan result, with a content fingerprint where available. Review the draft before sending it.

Existing SemaOS Thor installations receive this version through the Linux ARM64 updater.

## 1.1.637 — Amstrad Plus and better touch controls

- **Amstrad.** SemaStrad now plays supported Amstrad CPC Plus and GX4000 cartridges. The Library recognizes loose and zipped cartridge images and lists verified editions in Game Details.
- **Touch controls.** Desktop and Android share the same on-screen controls. Alien Trilogy’s Modern FPS layout has separate move and aim sticks and named action buttons. Supported Mega Drive and Super Nintendo profiles show the controls used by each game.
- **Crop to Black.** ZX Spectrum removes the hardware border while keeping the active picture and HUD. PlayStation cropping now also works on high-resolution output.
- **Amiga and Master System.** Amiga floppy sounds use the shared drive sound set. The Master System Light Phaser follows the picture’s position and scale.
- **Compatibility.** A compact “Early version, not all games work” button explains the built-in firmware work and links to Discord and GitHub for reports. It can be turned off in Settings.

Existing SemaOS Thor installations receive this version through the Linux ARM64 updater.

## 1.1.636 — A dedicated Library for every Android system

- **Android Libraries.** All 12 systems use the same Library layout, with their own game lists, live backgrounds, and colours. Mega Drive, Master System, Game Gear, SG-1000, NES, and SNES each have their own **All games** list.
- **Touch controls.** Swipe across the system picker to browse. Tap a card to open its Library.
- **Library header.** Battery charge, local time, the SemaTor version, and a shortcut to the SemaTor Discord are in the compact top bar.
- **Android imports.** Cartridge archives go into the selected system's folder. Recognized loose cartridges go into the folder for their format.
- **Dual-screen Android.** Choose **Android Library** or **SemaOS Thor** in Settings. The Android Library shortcut on the SemaOS desktop and lower launcher switches back to the Android Library.

Existing SemaOS Thor installations receive this version through the Linux ARM64 updater.

## 1.1.635 — Android Library and 4:3 fixes

- **Android game folders.** Startup recreates missing folders for all 12 systems. Copied and linked games appear in the correct system Library, and the sidebar counts match the game list.
- **PlayStation discs.** Link an SD-card folder to play discs in place, or copy supported images, playlists and their companion files into PlayStation.
- **4:3 Library.** The Library fills the usable screen, with menu controls inside the safe area and the regular theme behind it.
- **Android updates.** The GitHub updater finds public APKs by release version and verifies the APK's package, signing certificate and version code before installing.

If you're on the GitHub APK from 1.1.634, download 1.1.635 and install it over the existing app. Subsequent public releases can be found through **App updates**.

## 1.1.634 — Atari ST Library, Frame Generation and Thor controls

### Atari ST and SemaOS

- **Floppy drives.** Drag a Library disk or desktop game shortcut onto **A:** or **B:**, then open the drive to browse it. Selecting or playing another game keeps the workspace disk in place. Archived disks reopen under their original filenames.
- **Damaged copies.** The Games grid hides a damaged duplicate when a compatible playable copy is visible. The Damaged filter can still find it.
- **Amstrad CPC Library.** SemaTor recognizes disks and binaries in the installed **Amstrad CPC** game folder, including compatible media in ZIP archives. Rescan to correct older entries classified as ZX Spectrum.
- **Wi-Fi Transfer.** The system filter includes ZX Spectrum, Commodore 64 and Amstrad CPC.

### Picture and AYN Thor

- **Frame Generation.** The Vulkan presenter uses scheduled display slots to place generated images between completed game frames. Amstrad CPC now offers Frame Generation in the shared menu.
- **Thor HDR brightness.** Games share the upper desktop's HDR white level when the screen is in HDR. This also applies to Sharp pixels and Simple filters with Auto HDR off.
- **Thor controls.** The Performance tab shows load and clocks per CPU. Game Tools offers quick access to power and fan profiles.
- **Updating Thor.** Existing SemaOS Thor installations receive this version through the normal Linux ARM64 updater.

The SemaTor site has a refreshed Atari ST and STE showcase, system pages and an updated Enhanced Games catalogue.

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

## 1.1.632 — A fresh look for games and the Library

### Enhanced game spotlights

- **Star Fox (SNES):** Enhanced flight draws supported scenery and projected shadows through the Vulkan mesh renderer. Try Enhanced and look for the shadows as you fly through Training.
- **Super Mario All-Stars (SNES):** Widescreen keeps the extra scenery following the original camera in each of the four included games. Choose a widescreen aspect ratio and try the opening stages.
- **Alien Trilogy (PlayStation):** Explore the first mission with SemaTor 3D, impact glow and room acoustics. With the optional Alien Trilogy HUD add-on installed, turn on Alien film tracker in Game options to see and hear radar contacts as the scan crosses them. Modern FPS controls add direct weapon selection, Use, and shortcuts for the lamp, night vision and grenades.

### Community shout-out

- **nIkO and Austral OS:** Thanks to nIkO from the SemaTor Discord for sharing his work on Austral OS, the community operating system for the Atari VCS. Follow the project on [GitHub](https://github.com/austral-os/austral-os) or join the [Austral OS Discord](https://discord.gg/Tw2jDEnrnD).

### Picture setup and the Library

- **Picture setup for each game.** The next time you play a game, you can choose its enhancements and CRT look again. Android uses Lightweight CRT, and Thor offers Lightweight and explicit Full CRT choices.
- **Game folders use system names.** Existing default game folders move into the new Library structure. A migration screen shows progress on desktop and Android.
- **Guided tour.** Learn how to open Session and Game options, save your progress, and swap disks, discs or tapes. Reopen it from Help on desktop or Library Settings on a phone.
- **Android dual-screen handhelds.** On compatible devices such as AYN Thor, SemaTor uses the upper screen for the Library and gameplay and puts the launcher and game controls on the lower screen.
- **Wi-Fi Transfer.** Send signed SemaTor add-on packs alongside games to a device on your local network.
- **SemaTor Discord.** Open the community invite from the menu bar or the phone launcher.

### Compatibility and controls

- **Alcatraz (Amiga).** The Library keeps matching disk images together. The supported Alcatraz edition switches to disk 2 automatically. You can also change the disk from Session.
- **SimCity (Atari ST).** Widescreen keeps map controls, scrollbars, and placement aligned while switching between 16:9, 21:9, Fit window and the original view. The city view can be restored from a new save after relaunching.
- **Atari ST desktop.** The GEM loading screen now uses an SF314 floppy drive. MegaStar's desktop document association passes the selected game file to its loader.
- **ZX Spectrum, Commodore 64 and Amstrad CPC.** Built-in firmware and machine timing updates cover additional Library launches, imported snapshots, display interrupts, CIA timing and BASIC routines.

## 1.1.631 — SemaStrad, game compatibility and rendering updates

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

## 1.1.630 — Faster emulation and lighter Vulkan rendering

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

## 1.1.629 — Faster 68000, lighter GPU work, Thor updates that stick

A smaller follow-up to 1.1.628: speed and polish, with identical results. Everything new is off by default unless it fixes something, and the original game is always one switch away.

### Speed

- **Faster 68000 emulation** for the Atari ST and STE, the Mega Drive and the Amiga (A500 and A1200): each CPU instruction needs about a fifth to a quarter less host work. Whole games need up to 9% less host work (6–7% in Xenon 2, Sonic 2, Turrican II and Aladdin; games that spend little time in the CPU gain less). Results are identical, checked instruction by instruction against the previous interpreter.
- **Less GPU work for the Atari ST picture:** clears are folded into the next drawing pass, an unchanged picture is not uploaded again, and the CRT look skips a needless read of the screen. On average the GPU moves about a fifth less memory a frame (ST with enhancements off: half), with pixel-identical pictures.
- **Lighter 3D shaders:** the polygon renderer used by Starglider, Falcon, Stunt Car Racer and the other polygon games now builds a version for the anti-aliasing level and surface you use (about 30% less GPU time per picture in Starglider and Falcon), and Virus gets its own specialised world pipeline. Both are built in the background, and the pictures are identical.

### AYN Thor with SemaOS

- **In-app updates now take on the Thor.** The 1.1.628 update downloaded and restarted, but the Thor then went back to the previous version: the public build did not report its upper-screen picture the way SemaOS's first-start check expects, so SemaOS set the update aside. 1.1.629 reports it, so the update stays.
- If SemaOS ever sets an update aside, SemaTor now says so once: "SemaTor X could not start on this Thor and was set aside. You are on Y", with the reason in the update details.

### Android

- **.rar archives** can be copied into the library from the phone import, including volume sets (.part1.rar, .part2.rar or .rar, .r00, .r01 ...).

### Thanks to our testers

- Thank you to eightiesjapan and Paul C for testing and for the detailed reports. Their names stay on the "Thanks to our testers" page in What's new.

Download the ZIP for Windows x64, Linux x86-64 or Linux ARM64, or install the signed Android ARM64 APK. Existing desktop installations can use the built-in updater. Supply your own games.

## 1.1.628 — PlayStation leaps ahead, SNES widescreen and sound, Spectrum and C64 without ROMs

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

## 1.1.627 — New system homes, handheld controls and Atari ST rendering fixes

- SemaSpec and SemaByte 64 bring ZX Spectrum and Commodore 64 games into the shared desktop library, with machine settings, save slots, Jukebox and display controls.
- The private desktop source includes the SemaPlay disc library, memory cards, save states and Continue. The verified US edition of Alien Trilogy supports an optional widescreen camera and Modern FPS controls.
- Total Eclipse keeps the sky and aircraft geometry together during smooth turns. Jimmy White’s Whirlwind Snooker restores the cursor and improves ball contours and table rendering at higher resolutions.
- RoboCop keeps its wide view during the gun animation and lets the firing range finish with Infinite Time enabled. RoboCop 3 restores aiming sights and improves driving, flying and combat views. Starglider keeps docking and ship-loss transitions intact.
- Shared Settings groups controls by section. Save slots ask for confirmation before loading or overwriting an occupied slot. On supported Thor configurations, Settings includes stick lighting, fan controls and upper-display options. The handheld Jukebox adds archive browsing and visualisers.
- The private GPi Light source includes a 320×240 launcher, system switching, save slots and optional Wi-Fi transfer for the original GPi Case and Pi Zero W.

## 1.1.626 — Faster SNES rendering on Thor

- SemaSuper reduces the work needed to combine SNES picture layers and copies less Super FX scene data. On Adreno GPUs, Original resolution with anti-aliasing off uses a faster Vulkan rendering path.
- In a warmed-up Star Fox Armada run on a physical Thor at 256×224 with anti-aliasing off, Vulkan presented 120.00 frames per second, up from 24.16. The time spent combining pixels fell from 43.25 ms to 1.415 ms. The rate counts presentations, which can include repeated game images.

## 1.1.625 — SNES render resolution and Thor Game Tools

- SNES Smooth Motion and widescreen now respect the Original render resolution. Switching enhancement presets preserves the resolution you selected.
- On Thor, opening Game Tools keeps visible SNES gameplay running. Pausing deliberately keeps the last picture on screen. Game Tools and USB status reporting now show whether gameplay is actually paused.

## 1.1.624 — Faster SNES rendering

- SNES widescreen at Original resolution now renders on the original pixel grid and reuses unchanged scenes. Star Fox projects each polygon once per view, reducing GPU work at higher resolutions and anti-aliasing settings.
- Smooth Motion reuses sprite lists across scanlines. The SNES picture unit also skips secondary-screen work when it cannot affect the picture. In desktop replays, the enhancement worker used 18% less time in Star Fox and 28% less in Super Mario World.

## 1.1.623

- Under-the-hood fixes.

## 1.1.622 — Star Fox 2, soundtrack packs and Thor support

- Wi-Fi Transfer sorts Atari ST, Amiga, Mega Drive, Master System, Game Gear, SG-1000, NES and SNES games into the receiving system’s library. Update both devices to 1.1.622 for the new destinations.
- Star Fox 2 gains optional stage lighting, model shadows, hull reflections, smoother ship geometry and a widescreen HUD. Both Star Fox games can render flight at the fitted window resolution.
- Mega Drive MD+ and SNES MSU-1 soundtrack packs are supported. Black frame insertion and scanlines that follow the original system resolution are available across systems.
- The F11 and F12 menus share controls across systems. Game Details lists verified disk and cartridge filenames and hashes, and identifies editions with Enhanced profiles.
- The AYN Thor gets lower-screen controls, a keyboard and a trackpad. Mega lo Mania adds an interactive island map, sector reports and optional map scanlines on Android.
- Thor devices running the SemaOS microSD build based on 1.1.621 use the signed Linux ARM64 update. In SemaOS, choose Download update, then Install and restart. Battery and clock indicators are also available on desktop and handheld PCs.
- Xorg Unbound and the Dungeon Master replacement artwork are now separate optional add-ons.

## 1.1.621 — System picker and Heroes of the Lance

- Click the desktop system picker once to open it. It stays open while you move to a system card. Click a card to switch, or click outside to dismiss.
- Heroes of the Lance on Atari ST gains a Skip manual check option for the verified European IPF and three-disk v1.0 ST editions. It is on by default and can be changed in F12 under Gameplay. Disk C is still required.

## 1.1.620 — NES and SNES join SemaTor

### SemaCom and SemaSuper

- Play your own NES and SNES cartridges. The new home includes game libraries, saves, cheats and Jukebox support for selected games. Retro Grid and Starlight Arcade have updated artwork and animation.
- Star Fox has optional widescreen flight, smooth motion, higher-resolution polygons, projected shadows, sunlight, canopy reflections and engine glow. On Corneria, turns move the distant mountains gently sideways while wind carries two cloud layers overhead. Fixed scenery colour stabilizes building panels during a flyby. An optional ground gradient smooths the original colour bands on planetary floors. Enhanced flight keeps distant box walls and arch panels visible and joins walker limbs through their animation. On stages with a ground-dot grid, extended draw distance carries it farther toward the horizon and tapers the distant dots. With projected shadows enabled, wire pylons and grounded walkers cast their shapes onto the planet surface. Extended draw distance brings buildings, arches and wire pylons into view earlier. Always highest model detail and fixed scenery colour are separate options.
- Star Fox 2 has its own enhancement profile, including lighting for flight and Walker views. Super Mario World, Super Mario All-Stars, Super Mario Kart and Yoshi's Island have game-specific picture options. Available widths and effects depend on the game and scene.

### Other systems

- Mega Drive gains game-specific cheat controls. This release also includes Atari ST input and game-profile fixes and Amiga compatibility updates.

Download the ZIP for Windows x64, Linux x86-64 or Linux ARM64, or install the signed Android ARM64 APK. Existing desktop installations can use the built-in updater. Supply your own games.

## 1.1.619 — Stunt Car road fix and Powermonger rain

### Atari ST games

- **Stunt Car Racer.** The road just in front of the car no longer opens up or shows the kerb through it.
- **Powermonger.** New RAIN option. Original rain now fills the whole widescreen picture; 3D rain is a light fall on the map itself, with small splashes, ripples and snow that keep the map readable, and never over the panels.
- **Start-up hints.** The controller hint shown at the start of Powermonger, Out Run, Vroom, Midwinter, Speedball 2 and Populous is no longer cut off.

### Thanks to our testers

- Thank you to eightiesjapan and Paul C for testing and for the detailed reports. Their names stay on the "Thanks to our testers" page in What's new.

Download the ZIP for your desktop or the signed arm64 APK for Android. Existing desktop installations can use the built-in updater. Supply your own game files.

## 1.1.618 — Virus Remastered, quick presets, smoother Mega Drive

### Virus

- **Remastered.** A new look for David Braben's 1988 classic, every part its own switch in F12 > Game options. Sky with a sun glare and stars; climb into black space with a glowing atmosphere, dive back for a fiery re-entry. Haze, a real cloud layer you can fly through, rolling farmland with the virus creeping across it tile by tile, and a faceted sea with a smooth coastline. Sun lighting, soft sun shadows (Shadow Distance: Near, Medium, Far, Max), engine glow under the craft, and glow on bright things. HD models in the classic faceted style: trees, houses, shelters, pylons and a leaping fish; your craft keeps its original shape. Explosions, sparks and exhaust become soft glowing points.
- **New HUD.** The world goes fullscreen with a new overlay in three styles: Corners, Strip or Cockpit, all with live score, lives, missiles, fuel, altitude and the radar.
- The game itself is untouched: logic, physics, fuel, damage, score and sound stay the same. Every remaster option is off until you choose it.

### Quick presets for every game

- **F12 > Game options > Presets** now offers the first-start choices at any time: **Original** (the game as it was made), **Recommended** (the safe picks), **Everything** (every option at its highest setting) and, where a game has them, **Remastered**. Your choice is saved per game, and any option can still be changed by hand.
- Cheats and control preferences such as Invert Y Axis and Keep Upright stay as you set them in every preset.
- TurboLoad is now on by default for every game and in every preset, Original included. Turn it off in Game options if you want real-time loading.

### Mega Drive

- **Smooth Motion** keeps an even pace at 120, 144 Hz and above, with no repeated pictures, and the in-between pictures land exactly on time. Sonic and other games that move every frame no longer hitch. The default method is now FidelityFX optical flow; a method you already chose stays.
- **Widescreen.** Extended gameplay is now part of Widescreen itself, with no separate row. Rocket Knight Adventures keeps enemies alive across the whole wide view. Sonic 3 no longer stops at the end of Angel Island 2 in 21:9, and its bosses wake at their original distance. Sonic 2's Chemical Plant and Aquatic Ruin backdrops fill the wide margins. Road Rash II no longer flicks to 4:3 on hills, and the far road edge no longer turns white. Castlevania: Bloodlines is improved in the wide view.
- **Region.** A new Region option (Auto, USA, Europe, Japan) per cartridge, with PAL 50 Hz timing for Europe. Save states remember the region. Another World (Europe) now runs as a PAL game.

### Atari ST games

- **Powermonger.** Widescreen no longer flips back to 4:3 while you zoom. Wheel zoom and held scrolling are faster. Edge scrolling works on all four edges, with a new Edge Scroll Zone option (Default, Large, Small). Every map object now matches the buildings' scale.
- **Stunt Car Racer.** With Smooth Motion on, SemaTor now draws the track itself in 3D from the game's own track data, so the roads stay solid and still at any refresh rate (no more tearing). The distant hills stay whole, Smooth Motion keeps the display's rate, the GPU is ready from the start, and quitting is clean.
- **Star Wars.** In widescreen the towers at the sides appear in their places and can be shot.
- **Mega lo Mania.** The pointer no longer flies across the screen with Command Centre on.
- **Batman The Movie** stays in widescreen during action. **Infestation** keeps Smooth Motion on while you fire. **Armour-Geddon** keeps its enhancements when your vehicle is destroyed. **Starglider 2** gains a Draw Distance option.

### Android

- Game Gear, Master System, Mega Drive and Amiga games run smoother on older phones such as the Snapdragon 865. They now ask the phone for full speed, show exactly one game frame per screen refresh on 60/120 Hz screens, and stay off the slow cores.
- Frame generation is always off by default, and switches itself off if a phone can't keep up.
- Touch controls react faster when pressed.
- Screen looks say when a phone can't show them.

### SemaOS

- SemaBench: enhanced Amiga games now show in the Enhanced list and get the ENHANCED badge.
- The game catalogue lists all 29 enhanced Mega Drive games.

### Thanks to our testers

- Thank you to eightiesjapan and Paul C for testing and for the detailed reports. Their names stay on the "Thanks to our testers" page in What's new.

Download the ZIP for your desktop or the signed arm64 APK for Android. Existing desktop installations can use the built-in updater. Supply your own game files.

## 1.1.617 — Powermonger instant land entry

- With Skip Manual Check enabled, starting a conquest takes you straight to the chosen island. Turning it off restores the original printed-map question.

## 1.1.616 — Powermonger camera controls, Star Wars and Empire flight

### Powermonger

- **Mouse and camera.** The wheel zooms continuously between the original camera levels. Houses follow their terrain as you zoom and pan, and keep a consistent scale as the game crosses a zoom level.
- **Picture options.** Render Resolution offers Original, 2×, 4× and Window. The GPU draws the landscape at the selected resolution while preserving the original sprite pixels. STE Detail adds stepped grass strokes and moving gusts. Retro Waves is a separate, optional water effect.
- **Widescreen controls.** The pointer can cross the wider landscape. Commands still use the original play area. Use the overview map to bring a distant target into reach.
- **Intro, demo and scrolling.** Space or Enter skips the title. Attract mode shows the game's original demo picture, and loading a village restores the enhanced landscape. With the CRT bezel and Original mouse controls, moving the pointer to the screen edge scrolls the map and the wheel changes zoom.
- Hold the wheel button and drag to turn, or use the arrow keys to scroll. Skip Manual Check answers the printed-map question when starting a land. Turn it off in Game options to answer the question yourself.

### Star Wars and The Empire Strikes Back

- **Star Wars.** Smooth Motion carries the green trench walls, red panels and crossbars past the cockpit as you fly. The Death Star surface dots now follow the ground through steering and wraparound and continue into both widescreen views. If you load a Star Wars save made during Game Over, the cockpit returns at widescreen width, but scenery outside the original screen is missing. Reaching Game Over during play preserves that scenery.
- **The Empire Strikes Back.** The Executor's outline stays together during the introduction. Hoth ground markers follow the bank of the camera into the distance. The walkers' legs follow their joints through each pose. Approaching enemies now pass behind the cockpit guns. After Hoth, the distant Star Destroyer, turning TIE fighters and rotating projectiles move between game frames. The Game Over lettering appears over the widescreen scene.
- **Custom Soundtrack.** In F12, open Game options → Audio → Custom Soundtrack. Put your own MP3 or MIDI files in Add-ons/Star Wars or Add-ons/The Empire Strikes Back. You can replace individual scenes and keep the game's sound for the rest. Loading a save selects the music for the restored scene. For example, use trench.mp3 for the Death Star trench or walkers.mid for the Hoth walker battle.
- Empire can play one song continuously through the probe droids and walkers on Hoth, or from the Star Destroyer into the asteroid field. You can also supply separate tracks for those encounters and for Game Over.

### SemaOS

- The system views use new illustrations for the Master System, Game Gear and Amiga. SemaBench also uses the Amiga illustration in its desktop menu.

Download the ZIP for your desktop or the signed arm64 APK for Android. Existing desktop installations can use the built-in updater. Supply your own game files and optional music.

## 1.1.615 — Faster SemaOS libraries and expanded Jukebox support

### Desktop, libraries and controls

- **Library and Favourites** — Large collections open and search faster. Each desktop window keeps its own results and preserves the launcher’s active search and counts. Favourites and Recent restore faster after a scan. Editing a favourites file larger than 4 MiB keeps entries beyond the old limit.
- **Desktop rendering** — Windows skip controls outside their visible area and draw overlapping shadows more efficiently. The Arcade background reuses its skyline while stars move; SemaDrive’s game grid keeps its GPU-rendered cards over animated backgrounds. The desktop also handles a missing window size during resize, and the public updater avoids checking for its executable on idle frames.
- **Pictures and Statistics** — Click a screenshot once to open it. To remove one, choose Delete beneath its thumbnail and confirm. Statistics updates when a game starts or a session ends, without periodically recounting an unchanged library.
- **Artwork, bezels and first-start setup** — Fetch Artwork stays above the game grid. It preserves custom covers, fills missing title screens and snapshots separately, and reports actual downloads. Master System uses the SemaSystem logo on its CRT bezel; Game Gear uses SemaGear. The first-start sheet fits more choices and control help into the available screen space.

### Jukebox

- **Master System** — The searchable album browser now has 1,311 selectable songs and cues across 125 of 280 audited cartridge editions, adding 122 multi-track albums to the previous three. The other 155 editions keep their live Game music entry. Six previously silent cartridge routes were recovered. Of the 1,311 selections, 360 have numbered labels; the rest have titles or scene descriptions.
- **Mega Drive** — The Jukebox knows the first complete loop or ending for 631 tracks across 68 editions, including all tracks in the verified Altered Beast, Sonic, Sonic 2 and OutRun editions. Autoplay can advance at that point. Tracks without verified timing show Unknown and use the existing playback controls.
- **Amiga and system switching** — Searching or switching tabs reuses the album list. If the selected album disappears during a scan, the remaining tracks are visible immediately. The system selector opens above the now-playing panel.

### Game enhancements included from 1.1.614

- **Powermonger** gained live Fit width, smoother hills and individual walkers, map-anchored ground textures, optional STE terrain lighting and wind, and Painted Sunset skies in the world and throne room.
- **Star Wars** gained connected TIE and tower meshes, smoother Death Star surface flight and approach, and widescreen cockpit fire. **The Empire Strikes Back** keeps vector edges joined during turns.
- **Interphase** improved Smooth Motion inside and beyond the tunnel. **Virus** improved fast-flight craft motion and distant terrain at up to 24× draw distance.
- **Xenon 2** keeps its intro at normal speed with TurboLoad. **Turrican II** finds its Amiga Art companion in nested libraries. **Arkanoid** supports direct paddle input in six ST profiles. **Ecco the Dolphin** draws moving objects into the wider playfield.
- The 1.1.614 changelog details the Amiga game changes for **Superfrog, Ruff ’n’ Tumble, Legion, Buggy Boy, The Settlers, SWOS, UFO: Enemy Unknown, Mortal Kombat II, Syndicate, Moonstone** and **Slam Tilt**.

Download the ZIP for your desktop or the signed arm64 APK for Android. Existing desktop users can use the built-in updater. Supply your own game files.

## 1.1.614 — Sega libraries, direct controls, TurboLoad and enhanced games

### Atari ST and Mega Drive games

- **Powermonger** — Fit width now responds during play. The wider view handles terrain fallback and draws roads, hills, weather and the HUD in the right order. Smooth Hills rounds the slopes; Anchored Original keeps ground patterns fixed to the map as you turn. Optional STE Detail adds shaded hills, painted grass, animated water, cloud shadows and wind in the vegetation. Painted Sunset adds a weather-sensitive sky behind the landscape and throne-room windows. Smooth Motion moves individual walkers between their game positions. The setup menu also shows the correct option states and mouse controls.
- **Star Wars** — Smooth Motion keeps TIE fighter edges connected and pairs whole towers as the Death Star surface scrolls. The distant Death Star moves smoothly during the first-wave dogfight and the approach to the trench. Widescreen moves the cockpit wing tips to the outer edges and anchors laser fire to the widened cockpit.
- **The Empire Strikes Back** — Vector model edges now stay joined through turns with Smooth Motion enabled.
- **Interphase** — Smooth Motion captures the tunnel’s shaded wires and cage bars, preserves the full aiming sight, and pairs objects more reliably after the tunnel exit. Scene cuts return to the original frame.
- **Virus** — Fast flight and turns handle moving craft more smoothly. Terrain transitions at long draw distances produce fewer cracks, and scene geometry stays on the GPU between refreshes. The draw-distance selector was verified through 24×.
- **Xenon 2** — TurboLoad lets the animated intro play at its original speed. First-start setup and F12 show the full loading choices. Automatic disk switching also recognises numbered ZIPs containing unnumbered disks and responds to repeated reads at a disk change.
- **Turrican II, Arkanoid and Ecco the Dolphin** — Turrican II finds its Amiga Art companion in configured and nested libraries. All six supported Atari ST Arkanoid profiles gained direct mouse and touch paddle controls. In Ecco’s supported Mega Drive edition, fish, spikes and other moving objects continue into the widescreen margins.

### Amiga games and SemaBench

- **Superfrog and Ruff ’n’ Tumble** — Both have playable 16:9 and 21:9 widescreen in verified stages: Forest, Castle and Ancient in Superfrog, and the forest in Ruff. Enemies can enter at the wider edge. Superfrog’s Smooth Motion covers verified movement in all six worlds. The profiles also include jump or separate music and effects options.
- **Legion and Buggy Boy** — Legion gains smooth widescreen scrolling on the campaign map; town dialogs stay 4:3. Buggy Boy improves steering prediction, the car’s motion over changes in road height, and crash motion on its widescreen courses.
- **The Settlers, Sensible World of Soccer ’96–’97 and UFO: Enemy Unknown** — Smooth Motion covers settlement camera drags, SWOS kickoff play, and UFO Battlescape camera steps and cursor movement. The verified European and French Settlers editions can answer the three-symbol manual check automatically. SWOS gets a separate writable save disk, and UFO preserves writes during mission transfers.
- **Mortal Kombat II, Syndicate, Moonstone and Slam Tilt** — Mortal Kombat II improves fighter motion and arena pans beneath the scoreboard and adds separate fight music and effects levels. Syndicate smooths walking agents and camera pans at Mercenary Camp. Moonstone smooths verified Practice and Wheat Field combat and adds a shoulder-button overhead chop. Ball and camera motion were verified on Slam Tilt’s Mean Machines table.
- **Amiga compatibility and controls** — SemaBench can gather numbered disks when a loose disk image is opened. Startup and disk handling improved for the verified English Legion disks, the original Electronic Zoo Cardiaxx and the original Mortal Kombat II on its 1 MB chip-only configuration. Two Amiga players can share a keyboard and one gamepad. The A1200 preview improves EC020 instruction handling, AmigaDOS command execution and AGA playfield, palette and sprite display.

### Libraries, controls and scanning

- SemaOS now finds games in nested library folders. Mega Drive, Master System and Game Gear each have their own app folder, library filters, hidden games and cartridge edition choices. Master System and Game Gear have new icons and show SemaGear branding on launch. The Amiga desktop uses the SemaBench bezel.
- Use the − and + buttons in the F11 or F12 header to resize the menu in 10% steps. Portrait layouts reserve space for touch controls.
- Thanks to eightiesjapan and Paul C for testing and reporting what they see in play.
- Game-library and Jukebox scans can process files across CPU cores. Library scans follow links to individual game files. Master System music discovery includes Out Run’s three radio choices and high-score tune, and Sonic Chaos has 16 verified Sound Test songs.
- Android’s SemaDrive and SemaBench use the shared SemaCore touch controls. Supported Atari ST, Amiga and Sega profiles can accept direct mouse or touch input. This includes paddle controls in the supported Arkanoid editions.
- The website’s enhanced-game directory includes Amiga profiles. The Spectrum Next page lists all three KS3 cores, their installation steps and board requirements, and shows SemaDrive widescreen testing.
- The six systems share in-game menu navigation. SemaGear can replay recorded input. Verified strategy profiles remember mouse sensitivity in Game options. Sega music scans report progress per system and hide editing controls that do not apply to live cartridge tracks.

Download the ZIP for your desktop or the signed arm64 APK for Android. Existing desktop users can use the built-in updater. Supply your own game files.

## 1.1.613 — Space and Ctrl fixed, Mega Drive widescreen, SemaGear, Amiga fixes and thanks to our testers

- **Space and Ctrl no longer pause ST games.** In SemaTor keyboard mode your joystick keys (directions and fire) now only work the joystick; Space reaches the game only where it has a real function (e.g. Xenon's Transform). Native ST keyboard mode is unchanged. Known limit: games whose Space mixes a prompt with pause (Double Dragon, Maniac Mansion, Arkanoid II) need fire or Native ST mode for those prompts.
- **Mega Drive widescreen (SemaDrive desktop):** more cartridges show real extra playfield beside the original view. Off by default and set per game; picture only unless EXTENDED GAMEPLAY is on. A game capped at 16:9 or 21:9 is shown centred with plain black bars in a wider window, never stretched.
  - Vectorman, Vectorman 2, Sparkster, Mickey Mania and Earthworm Jim: Off / 16:9 / 21:9 / Fit window (up to 854 pixels wide), with EXTENDED GAMEPLAY. In Earthworm Jim only the scenes drawn on a fixed 320-pixel backdrop stay 4:3.
  - Ristar: one Widescreen switch that fits the window (up to 854), with EXTENDED GAMEPLAY.
  - Dynamite Headdy: up to 16:9 (428 pixels), picture only (no EXTENDED GAMEPLAY). The tower stage, title cards, locked rooms and boss arenas stay 4:3.
  - Kid Chameleon: up to 21:9, no EXTENDED GAMEPLAY row.
  - Ecco the Dolphin: up to 21:9, no EXTENDED GAMEPLAY row; title and password screens stay 4:3.
  - ToeJam & Earl: up to 21:9 with EXTENDED GAMEPLAY; the full-screen map stays 4:3.
  - Sonic 3D Blast: up to 21:9 with EXTENDED GAMEPLAY.
  - Earthworm Jim 2 stays 4:3: every backdrop is a fixed 320-pixel plane that never scrolls, so there is nothing real to show beside it.
  - ToeJam & Earl in Panic on Funkotron stays 4:3: its tiles load on demand and its scenery is drawn by objects that exist only on screen.
  - Streets of Rage 3: the HUD is no longer drawn twice at 21:9 and no longer goes missing in off-centre scenes (motorway, club boss, escape); room walls are no longer blanked.
  - Golden Axe: stage-reveal screens no longer show wide wings beside a black centre.
  - Road Rash II: widescreen no longer drops to 4:3 when riding on the grass.
  - Known limit: EXTENDED GAMEPLAY level completion sampled, not fully proven, in Ristar, Vectorman 2, Earthworm Jim and ToeJam & Earl.
- **Star Wars:** widescreen no longer cuts text, TIEs and explosions in half at the old 4:3 edge; the starfield now fills the wide view. TIE fighters no longer smear and the wide view no longer drops to 4:3 in TIE waves.
- **Lemmings 1 and 2:** with Extended Gameplay the mouse works in the wide margins; skills and fast scrolling no longer flash back to 4:3.
- **Simulcra:** widescreen no longer drops to 4:3 in some later missions.
- **Elite 2 / Frontier:** wide view no longer flashes to 4:3 or jitters; Smooth Motion now runs on the GPU at display rate.
- **Interphase:** Smooth Motion in-betweens now hold together: dither moves with surfaces, objects no longer blink, horizon follows the view.
- **Virus:** Smooth Motion no longer doubles particles and stars or splits the ship; new Draw distance 24X with a soft horizon.
- **SemaGear (Master System and Game Gear):** the Mega Drive home now also plays Master System, Game Gear and SG-1000 cartridges, with their own libraries, folders and sessions. Game Gear games get an LCD screen look and SemaTor's own handheld bezel (picture only). An FM SOUND UNIT option (off by default, per cartridge) plays the Japanese FM music where a game has it; Light Phaser games are supported. More than 500 cartridges were swept for fixes.
- **Jukebox:** a system drop-down (desktop and phone) to switch between each system's music, now including Master System and Game Gear.
- **SemaBench (Amiga preview):** each game can keep its own memory setting (F12 > Speed & saving > Memory); IPF disks with weak bits read as on a real drive; Gobliins 2, Highway 42 and Warlords display correctly again; more games start thanks to fixes in the DOS filesystem, exec and timer.device; commands copied to RAM: no longer wait for the disk.
- **Thanks to our testers:** What's new now has a lasting thank-you page for the people who test SemaTor and send detailed reports, starting with Paul C. It is shown once whenever a name is added, and every What's new page has a "Thanks to our testers" button.

## 1.1.612 — Thank you, Paul C

- **Thank you, Paul C:** a big shout-out to tester Paul C, whose detailed reports on 1.1.611 led straight to many of the fixes below: Hunter on the keyboard, Elite II's widescreen and options, smooth motion in Infestation, Interphase and Armour-Geddon, Simulcra's lower edge, Virus on a gamepad, Starglider's INVERT Y AXIS, and Max all / Original for a game's enhancements. What's new has a thank-you page for him.
- **First-start setup:** the first time a game with enhancements starts, a short animated page offers Original, Recommended or Everything, with each option explained. It can be turned off for all games and shown again from Settings.
- **Floppy loading:** the Floppy loading option (Normal / TurboLoad / TurboLoad + skip intros, using current names) cuts disk waits without changing the game. Less host work per emulated 68000 instruction makes every game a little lighter on the CPU.
- **Max all / Original:** SemaOS Details can switch every picture, motion and sound enhancement of a game on, or all of them off, in one step. Rows that change the game are left as they are.
- **Star Wars and The Empire Strikes Back:** arcade-look options (vector glow, depth cueing, arcade colours, beam, cockpit, line width), an optional arcade sound mix and a finer flight-stick dead zone.
- **Lemmings 2:** GPU picture in Classic mode with whole lemmings at the screen edges. **Simulcra:** a GROUND RANGE row brings the ground out to the objects' reach. **Elite II:** widescreen and resolution options fixed. **Hunter:** keyboard controls default to SemaTor mode again and no longer glitch.
- **Smooth motion and input:** smoother in-between pictures in Infestation, Interphase and Armour-Geddon; INVERT Y AXIS turns steering only, never Starglider's speed control; Virus has an ANALOG THRUST option on a gamepad; held keys are released on load.
- **Xenon and variable-refresh screens:** with G-Sync/FreeSync a game that draws every few fields is presented every ST field again, so the FPS counter and motion stay steady.
- **Mega Drive widescreen:** EXTENDED GAMEPLAY comes on with the wide view (it can still be switched off), Streets of Rage 2's top band shows the scene, and Aladdin's actors no longer blink in the wide margin.
- **Amiga (SemaBench preview):** many more games start and play, including audio.device sound, and Buggy Boy gets a widescreen view.
- **Floppy timing:** seek and sector timing follow measured hardware more closely.
- **Library:** the old pre-SemaOS desktop library has been removed; SemaOS keeps your filters and sort order. Zip files the library has not read yet can be picked from the disk list. The Android library is unchanged.
- **Wi-Fi transfer:** filters and selection respect the chosen system, identical copies from different folders no longer fail, and the list sorts alphabetically by default.
- **Android:** the signed Android APK is now published with the desktop downloads. Games copied to the phone can be removed from Settings.

## 1.1.611 — Wi-Fi sharing in your desktop

- Wi-Fi Transfer is a movable, resizable and minimizable SemaOS window with colors matched to the current desktop. Other desktop apps stay usable while it is open; phones keep the full-screen view.
- Polished highlights and animated discovery show when nearby devices are being found. Scan now requests an immediate refresh; automatic discovery continues in the background.
- Desktop game selection uses a compact filter sidebar and scrollable game table. Search, system, No compilations, Enhanced only and selected-only filters narrow the list. Compilation filtering uses library metadata, not guesses from filenames.
- Select shown and Clear shown act on matching results; Clear all selected resets the selection. All enhanced games adds enhanced games from the whole collection, regardless of the current filters. Shift-click selects ranges. Choices survive filter/device changes, and hidden selections remain counted in the Send total.
- After transferred files are staged and verified, the receiver asks before replacing different existing saves. Keep existing saves is the default; Replace + backup preserves the original before replacement and checks that it has not changed since review. Identical games and saves are skipped, and different existing game content is preserved.
- Pairing and file acceptance remain separate decisions. Compatible transfer protocols can connect across different app versions. Android packages remain private tests; physical-device transfer and performance testing remain outstanding.
- An animated transfer indicator shows completed-file counts and progress when known, and a waiting animation while connecting. Completion is shown only after delivery finishes.
- The optional Transfer sounds setting is remembered across desktops. Short musical YM-style cues mark transfer start, completion and errors, without a beep for every file.
- Transfer scenes use the existing Atari ST, Mega Drive and Amiga machine artwork. Named game covers or disk/cartridge artwork travel between the machines, with glossy retro glow and trails. The remembered Effects setting defaults on; turning it off keeps a lighter animation. Waiting and completion have their own states, while actual transfer progress remains visible underneath.


## 1.1.610 — Easier Wi-Fi sharing and shared touch controls

- Refined the Wi-Fi sharing popup for desktop and full-screen phone layouts, with themed shortcuts on all three SemaOS desktops.
- Grouped guided pairing and game selection more clearly, added selected and transferred item counts, disabled actions when unavailable, and made Back return to the meaningful previous step.
- Mega Drive and Amiga use the shared SemaTor touch-control editor: move, resize, rename, add/remove and save controls, with separate per-game portrait and landscape layouts. Editing pauses gameplay; Amiga trackpad input is retained.
- Fixed shared touch overlays bypassing the Vulkan renderer, which could leave controls invisible. SDL and Vulkan rendering and editor regression tests passed; physical Android device testing remains outstanding.

## 1.1.609 — Remember your desktop and completed music scans

- SemaTor reopens the last-used Atari ST, Mega Drive or Amiga desktop instead of always returning to the initial system choice.
- Each desktop retains its open apps, window positions and sizes, maximized/minimized state and empty layouts. Explorer restoration preserves its window geometry and stacking; closing the application saves the current layout.
- Interrupted library scans retain completed soundtrack-source checks. Unchanged sources are skipped next time; new or modified files are checked and unfinished generated-album sources are retried.
- Desktop icon layouts are shared across Atari ST, Mega Drive and Amiga: visible defaults close hidden-tool gaps, Line Up fills available vertical space before starting another column, and saved icon positions take priority. Reset Layout affects only the current desktop.

## 1.1.608 — Amiga copper skies and reliable library scanning

- Resize the Jukebox game-name sidebar by dragging its divider in every music system; the width is saved, and double-click resets it.

- Amiga's moving desktop backgrounds now use a richer AGA-style copper sky, replacing the three broad blue bands while retaining crisp pixels and the existing stars and bobs.
- Game-library scans checkpoint completed discoveries, including interrupted scans and unavailable folders. Unchanged soundtrack sources are cached so routine checks do not repeatedly open the same disks.
- Library scanning distinguishes disk checks, soundtrack checks, album/track preparation and saving. Preparing Amiga game music can involve running the game's own player; cancellation now interrupts that startup work.
- Xenon's obsolete layered-music control is removed from the menu and old saved layered settings are ignored. Modern Sound Engine and the separate 60 Hz music clock remain available.

## 1.1.607 — Nearby Wi-Fi pairing, Amiga SemaSynth and compatibility fixes

- Select a nearby SemaTor receiver and compare six digits on both screens instead of typing an IP address and long code. File acceptance remains a separate step. Manual connection is retained for older compatible versions and networks that block discovery. App versions may differ when their transfer protocols are compatible.
- SemaBench gains the shared SemaSynth studio with four native Paula channels, a themed sample browser and waveform/loop preview. Open supported MOD songs from Amiga Jukebox for editing, import their sample banks, or capture samples from supported game-music players. ST and Amiga drafts remain separate; WAV, MP3 and MOD exports are available.
- Jukebox refresh no longer interrupts an active soundtrack scan or playback. Periodic library rescans are removed; startup and explicit refresh remain. Android gains the Amiga Jukebox home and improved visualiser controls. Soundtrack import follows library scans, including additional configured folders, without duplicating existing albums.
- Hundreds of verified Mega Drive song and cue labels replace placeholders, with corrected Streets of Rage 3 labels and unchanged playback commands.
- SemaDrive fixes CPU suspension during main-bus DMA for F1 Europe, sound-CPU control timing for the missing Jammit intro, and Sports Talk Baseball EEPROM recognition and older save-state migration.
- Experimental Virtua Racing support adds normal startup and portable save states for the specifically verified USA cartridge. Other revisions are not covered. SVP timing, interrupt and DMA details retain known limits; bounded startup/race checks are not a full-game compatibility guarantee.

Amiga MOD conversion approximates some tracker effects; unsupported cells are reported. Captured samples do not reconstruct a complete custom-player song. Wi-Fi transfers authenticate but do not encrypt game data; use a trusted LAN. Physical Android transfer testing remains outstanding. No games are included. This build provides Windows x64, Linux x86-64 and Linux ARM64 desktop packages; Android and FPGA builds are separate.

## 1.1.606 — Wi-Fi sharing, library fixes and stronger system compatibility

- Transfer selected games or whole libraries, with their saves, between desktop and Android in either direction. All three systems share pairing, search and selection, verified resumable transfers, duplicate skipping and save backups. Connect by IPv4 address and pairing code on a trusted local network; transfers are authenticated but not encrypted. App versions may differ when they support the same transfer protocol. Save loading still follows each emulator's compatibility rules.
- Thirteen shared desktop audits improve system isolation, large-library Continue lists, source-aware Find results, file pickers, Explorer selection and sessions, picture refresh and thumbnail limits, Notes and manual data preservation, settings controls and file-operation performance. Library scanning does less repeated work and keeps system identities separate; artwork matching preserves custom art and avoids incorrect sequel matches.
- SemaDrive Jukebox restores configured-folder scans and missing catalogue names, expands verified music coverage and cue data, preserves albums during rescans, and adds three visualiser choices. Amiga Jukebox gains clearer scan paths, measured controls, a Phosphor visualiser and shuffled Paula trivia/screensavers. All homes retain shared controls and source-aware music routing.
- Amiga homes gain the complete matte ivory, cobalt and amber icon family and consistent folder casing. Compact Display settings show full values, and window corners are easier to resize.
- SemaDrive corrects interlace-2 fields, PAL save timing, pending CPU stalls, cartridge DMA mapping, DMA fill order, left-column blanking, oversized plane maps, Realtec banking, fine scrolling and sound-device reset/mirrors/bus ownership. Existing damaged Joe Montana states need a fresh cartridge restart.
- Amiga compatibility improves Exec pools, deferred Kickstart interrupts, DOS handler metadata, CLI stack sizing, gameport ownership and asynchronous I/O, string gadgets, screen data, installed resources and library registration. SemaBench remains a preview; coverage varies by game and edition.
- Android fixes diagnostics sharing, scoped-storage actions, SNDH selection and allowed-CPU-mask restoration. The private APK and Play test bundle use the same integrated source, with separate package/signing channels. Actual phone transfer and device performance checks remain to be completed.

Known limits: SemaDrive still has unsupported SVP/Virtua Racing, residual Barkley placement issues, pre-existing F1 Europe race rendering and missing early Jammit intro audio. Automated checks do not certify complete games or complete Mega Drive compatibility. No games are included. Android and Spectrum Next packages remain separate from public desktop downloads.

Desktop updates from 1.1.603 or newer support the larger theme package; 1.1.602 or older should first update through 1.1.603 or use the full ZIP while preserving the User folder.

## 1.1.605 — Android test candidate

- Combined the Amiga and SemaDrive Jukebox updates with the Google Play app-bundle build workflow for private Android testing. This version was not a public desktop release.

## 1.1.604 — Three desktop homes, Amiga themes and compatibility fixes

- SemaOS, SemaDrive and SemaBench share Continue actions, saved-game cards, notes and correctly scoped Find results. Amiga Details opens its own settings and imported soundtrack albums. ST drive commands stay on the ST desktop.
- All five Amiga looks are included: SemaBench Night, Blue Four, Dark Violet, Grey Bevel and Moonlit Workbench. Moonlit scenery and Dark Violet stars have optional GPU animation with a still fallback. New ivory Amiga disks support printed and marker labels; SemaDrive now respects printed labels too.
- Hunter retains enhanced scenery behind its hover inventory. Controls offers a per-game Keyboard mode: SemaTor or Native ST; Hunter defaults to Native ST to avoid clashes with original game keys.
- Simulcra improves object and shadow continuity, including far geometry at maximum 8x draw distance. This is picture-only; no new general refresh-rate certification is claimed.
- Amiga Jukebox scans the configured games folder and subfolders for compatible game soundtracks and modules, preserving existing albums and avoiding duplicates.
- Amiga compatibility corrections cover 68000 instruction fetch, audio DMA completion, Workbench/copper ownership, graphics masks, fonts, DOS lists and shell startup. The core remains experimental; coverage varies by game and edition. Incompatible older Amiga state layouts are rejected rather than loaded unsafely.
- Shared loader identity now requires disk proof, preventing unrelated ST games using the same menu loader from receiving the wrong game identity. Shared phone libraries also retain their system's desktop styling and import scope.

Update from 1.1.603 for the larger theme package. Users on older versions can install the full public-preview ZIP, preserving their User folder. No games are included. Android and Spectrum Next test builds remain separate private distributions.

## 1.1.603 — Enhancements off by default, SemaBench preview, Starglider and copy-protection skips

- Every enhancement now starts off in every profile: Smooth Motion, widescreen, extended gameplay, render resolution, draw distance, mouse sensitivity, separate music and effects. Turn one on and it stays on for that game. CPU BOOST and run-ahead also start off; STEADY SPEED stays on. Choices you made earlier are kept; settings you only left at the old defaults now start off.
- Copy-protection: SKIP rows, on by default, answer or bypass the manual checks of Starglider 2, Elite (v1.3 and SuperGAU 386), Midwinter I and II, Populous II (including the D-Bug 078 build), F-19 Stealth Fighter v1.02, The Secret of Monkey Island and Civilization (the turn-50 quiz). Switch a row off for the original check.
- Starglider 1 and 2: Match display keeps the display's rate with variable refresh. Render resolution now really draws at the higher resolution, and render resolution, anti-aliasing and draw distance use the GPU at any Smooth Motion setting. New INVERT Y AXIS option. The VRR fix applies to every 3D port.
- Infestation: render resolution and anti-aliasing draw at the higher resolution again. New 2x draw distance (off by default) that also draws far moving objects.
- Separate music and effects (off by default) for IK+, Rick Dangerous and Rick Dangerous II.
- Disks: games that wait for their next disk by polling drive A get it automatically (Afterburner). Civilization's disk sets are found again. A one-off file probe no longer swaps disks (Frantick), and Forgotten Worlds gets disk 2 at its prompt. Disks put into drive A from F12 or automatically are writable again, so save disks work.
- ST light gun: the RS-232 West Phaser, aimed with the mouse and detected automatically.
- SemaDrive: Menacer and Justifier light guns with the mouse (Auto-calibrate gun on by default), a hardware-accurate H counter, 68000/VDP timing closer to BlastEm, and Z80 RAM word access as on the console. Widescreen, reflections and separate audio now start off.
- SemaBench (preview): the Amiga core with Kickstart 1.3 system structures, Workbench screen, many game fixes (Ishar, Millennium 2.2, Quadralien, Zoom, Operation Wolf and more), a Disk boot option (Real A500 by default), the Amiga Jukebox with its own visualiser and a catalogue of Amiga game music, and GPU-drawn games windows. SemaBench saves from earlier builds cannot be loaded.
- Shared fixes: a run-ahead thread race, the SemaDrive display-rate query, and several outdated tests.

Known limits: SemaBench is a preview. Datastorm keeps rebooting, and some Amiga catalogue tracks may not import on this core. The SemaDrive light-gun timing has passed the full play check; its BlastEm sound check is not finished. Copy-protection skips cover the games listed above only. No games are bundled. The Android build is not part of this release.

## 1.1.602 — Checked terrain, wider Simulcra and current controls

- Midwinter and Midwinter II: improves checked terrain rendering, high-resolution polygon coverage and anti-aliasing, including AA at Original resolution. Adds optional clean terrain shading and adjustable surface grain, with fixes for stretched grain bands, snow detail and transparent terrain rows. Native appearance remains available.
- Midwinter II: adds the checked 2x draw-distance path and improves scene-generation matching, predicted endpoints and fallback after failed private renders. The 3x/4x/8x distance modes remain unavailable. Midwinter editions also gain optional, guarded manual-security bypass settings; Off retains the original check.
- Hunter and Simulcra: anti-aliasing now works independently at Original render resolution. AA Off preserves the original rendering path; higher render resolution is no longer required to enable AA.
- Simulcra: adds 16:9, 21:9 and 32:9 world/HUD layouts with owned predicted geometry, matched shadow interpolation and authored distant map objects. Reuses forward prediction at native view width and separates overview-camera capture. Adds a default-off reverse-steering correction for the exact supported edition.
- Buggy Boy: composes retained scenes on the GPU with continuous object motion, corrects scenery/sprite ownership and stale references after failed capture, and preserves the native car-animation poses during smoothing.
- Armour-Geddon: fixes terrain matching between frames by keeping repeated terrain models separate from preceding objects and preserving their identities as the camera moves. Virus: adds independent render-resolution and anti-aliasing controls.
- Controls and input: shows current keyboard/gamepad bindings with readable Atari ST and Mega Drive action labels, including portrait layouts. The current-controls page is read-only; configuration remains under Settings → Controls. Opposing primary joystick directions cancel consistently after input sources are combined.
- Game Details and references: makes verified disk editions searchable and completes the verified Midwinter disk sets. Refreshes action-label/reference metadata for supported ST and Mega Drive editions; coverage remains partial and this does not add a manual-reader screen or change mappings.
- Shared fixes: preserves all supported enhancement flags in scripted launches and restores, and reduces redundant screen reads when clearing the native ST console. Renderer integration captures immutable checkpoints from the existing run-ahead worker; profile exports and regression checks were updated for the shipped options.

Known limits: remaining Simulcra motion/shadow/flight-edge issues and Midwinter motion cadence are deferred; Midwinter II 3x/4x/8x is not included. Cold shader compilation can temporarily use CPU fallback. This release does not claim a new clean visual audit or general 60/120/144 Hz certification. No games are bundled.

## 1.1.601 — 18 profiles, SimCity controls and input fixes

- Adds profiles for Armour-Geddon, B-17 Flying Fortress, Carrier Command, Castle Master, F-29 Retaliator, Frontier, Hard Drivin', Infestation, Interphase, Maclean Pool, Maclean Snooker, Midwinter, Midwinter II, No Second Prize (demo), Powermonger, RoboCop 3, Shuttle, and Total Eclipse (Replicants crack). Per-game options vary; supported paths include selected Smooth Motion, render resolution, anti-aliasing, widescreen, draw distance, mouse sensitivity, audio and HUD controls.
- SimCity adds independent 70 ms map-camera easing at native and wide layouts. This eases the map camera only; trains, helicopters, boats and other native objects retain their game update cadence. Experimental large maps default off and remain incompletely verified, including dense-city, disaster and long-play behavior.
- Adds an optional user-file MIDI playlist in the automatically created `Add-ons/SimCity midi` folder, with Music controls and General MIDI or OPL2 output. OPL2 uses original GM-family FM mappings, not an exact SimCity 2000 sound-card or patch-bank reproduction; no game music or patch bank is included.
- Fixes pointer and Music click handling, scrollbar gestures and related mouse input. CRT no-bezel mode returns the cabinet area to the game picture.
- Carries forward SemaDrive HUD, parallax and authored-view fixes, shared menus, handheld touch choices, and game-specific 3D presentation improvements.
- Total Eclipse improves checked-scene presentation for the supported Replicants build, retaining the last checked 3D scene before 2D overlays and falling back on failed frame checks. This is bounded start-area coverage; interiors and enemies were not walked and the visual audit is not clean.
- Smooth Motion easing in SimCity applies to the map camera; it does not make all objects move at display rate. Frontier and Maclean Snooker remain baseline implementations; no general motion fix is claimed for them.

## 1.1.598 — More cartridge soundtracks

- Expands SemaDrive jukebox import to all 19 currently profiled game entries: 415 additional track selections, 486 total. Adds Sonic 3, Sonic & Knuckles, Sonic 3 & Knuckles, Golden Axe I/II, Streets of Rage 1–3, Shinobi III, Gunstar Heroes, Thunder Force IV / Lightening Force, Castlevania: Bloodlines, Rocket Knight Adventures and Aladdin.
- Plays each soundtrack through its cartridge's native sound driver on an independent emulated board. Both verified Thunder Force regional revisions support music import; gameplay support is unchanged.
- Uses Aladdin's native sound-test names. Other newly imported tracks retain their original music command labels. Empty slots, voice-only entries and confirmed aliases are omitted.
- Pages the supported-games list so every entry remains accessible in smaller jukebox windows. Existing imports, favourites and the original five game profiles keep their identities.

Import your own supported cartridges or ZIPs using Import games or Browse file. No games or soundtrack recordings are bundled.

## 1.1.597 — Verified Mega Drive enhancements and GPU worlds

- Adds production Mega Drive enhancements for the verified revisions of Streets of Rage 1–3, Shinobi III, Gunstar Heroes, Bloodlines, Rocket Knight Adventures, Aladdin, Sonic 3, Sonic & Knuckles, Sonic 3 & Knuckles and Lightening Force (USA).
- Widescreen follows verified authored gameplay bounds. Fixed rooms, cutscenes and Aladdin special stages retain native framing. Corrects Sonic and Altered Beast finite scene boundaries.
- Adds independent Mega Drive music and sound-effect levels and improves supported GPU motion presentation without advancing game simulation or audio for extra display frames.
- Adds Hunter, Simulcra and Virus GPU presentation. Virus adds widescreen sky particles and a single Original / 2× / 3× / 4× / 8× draw-distance control. Extended enemy activation, attacks and collisions are not fully verified beyond the original view.
- Adds the EPIC Android Actions-button option under Game options.
- Refreshes the jukebox with an independent Atari ST / Mega Drive switch, a compact playback layout and saved play/pause state. Starting in SemaDrive selects its soundtrack library.
- Refreshes the website with machine filters and animated SemaDrive scenery.

Only exact supported cartridge revisions receive the corresponding enhancements. Scene coverage follows the documented verified scope. Physical Android and monitor high-refresh behavior are not newly hardware-qualified by this release's PC checks. No games are bundled.

## 1.1.596 — SemaDrive arrives

- A dedicated Mega Drive / Genesis home joins SemaOS, with a system switcher, cartridge library, region-aware artwork, enhanced-game filters and animated themes. ST creative apps stay together in their own suite.
- Shared Session and Settings menus keep the same layout and controls across machines. Mega Drive has cartridge restart, save slots, rewind, controller settings and CRT Studio, with a blue accent. Shoulder buttons switch Session/Settings.
- Mega Drive FM, PSG and sampled sound playback receive hardware-emulation improvements, including the Sonic startup voice. Cartridge scanning handles supported raw and ZIP formats more reliably.
- Altered Beast gains extended widescreen gameplay, independent enhanced music/effects, optional full-level hard mode and boss-theme choices. Road Rash II and Sonic 1/2 receive widescreen fixes, including hills, tile seams and Sonic running beyond the extended view at the act finish. Sonic 2's special-stage halfpipe remains centered at its original aspect ratio.
- SemaDrive Jukebox imports supported editions of Sonic 1, Sonic 2, Altered Beast, Road Rash II and OutRun from your own cartridges. Albums are retained, grouped by game and series, with favourites, recent tracks, search, a visualiser and configurable autoplay. Import games scans the Mega Drive folder and reports progress. Unknown track lengths are labelled honestly.
- Animated coastal and arcade themes add masked water movement, drifting clouds, lights, cameos and licensed ambience. Appearance can hide the SemaDrive logo. Ambience yields to jukebox playback.
- Android adds machine selection, separate Mega Drive library and jukebox, and system-specific touch layouts with per-game button choices.
- EPIC gains verified-profile Smooth Motion for space and surface missions, full model detail, separate music/effects controls and phone action controls. Original simulation timing is retained.
- Added CRT Shader - No Bezel, retaining the CRT preset collection without the cabinet. Removed Super ST Colour from the options. Fixed R-Type pickup motion and improved enhanced-cover sheen.
- Runtime packages omit source, raw enhancement profiles, research tools and native debug symbols. GPU shader debug metadata is stripped without changing executable shader instructions. No games, ROMs or game music are included.

These changes have automated and bounded gameplay coverage; they are not a claim of every-game compatibility, completed campaigns or physical Android-device certification.

## 1.1.595 — RoboCop bottom HUD and widescreen gameplay

- RoboCop now uses three enhanced layouts: 16:9, 21:9 and 32:9. One silver bottom HUD replaces the top credits and side panels; score, equipment, arrest timer and power remain live. The full score label and weapon icon are retained.
- Horizontal gameplay expands with the view, including enemy activation and retirement. The original vertical view, game speed, collision map and actor limits remain unchanged. No extra top scenery is invented or repeated.
- Replaced solid green damage-mask flashes on RoboCop and enemies with the original sprite artwork plus a brief pale edge highlight in widescreen presentation. Original hit and invulnerability timing is unchanged.
- Independent HUD updates no longer cause the original HUD to flicker into enhanced gameplay. Scene transitions still use the original picture where a captured scene cannot be verified.
- Shadow of the Beast I music can be imported into the jukebox through Insert Amiga Disk from the verified original Europe and Europe Alt music disks or their two-disk ZIPs. Each edition provides Intro, Outdoors, Caves and Castle, played from your own cached disk data. The alternate edition also works with the in-game music companion. Beast II/III imports and Amiga artwork are still in development.
- Checked 1,468 captured RoboCop frames across six stage starts at all three layouts, original-engine expanded enemy activation, memory/thread sanitizers and three actual threaded gameplay runs. This is bounded route testing, not a completed campaign or physical-phone certification.

## 1.1.594 — Beast Amiga music and configurable jukebox autoplay

Includes the RoboCop and game-directory work below; 1.1.593 was a development checkpoint, not a public desktop release.

- Shadow of the Beast can play the original Amiga intro, outdoor, cave and castle music from an owner-supplied original Europe Disk 2 IPF or two-disk ZIP. Music and ST effects retain separate volume controls. Missing or unsupported media retains native audio; no game media is bundled.
- Fixed the remaining corrupted Beast intro text: mixed-resolution scanout now keeps every text pixel through presentation with Smooth Motion enabled or disabled.
- Jukebox tracks with unknown duration no longer pretend to be three minutes long. The configurable autoplay timer offers 3, 5, 10 (default), 15 or 30 minutes, or Off. It affects unknown-length tracks only, pauses with playback, and is ignored by Repeat One. Known song durations still take precedence.
- Desktop and phone jukeboxes show unknown duration honestly, disable percentage seeking for those tracks, and retain the timer setting. SemaSynth imports remain bounded to 5 minutes 30 seconds.
- Amiga artwork and its additional background and foreground parallax layers are deferred to the following public build.

## 1.1.593 — RoboCop expanded view and Smooth Motion

- Redesigned the GitHub game directory with compact feature comparisons, combined filters, pagination and shareable edition-detail panels. Only the selected page of games is rendered, keeping large collections manageable.

- RoboCop gains expanded original scenery and existing actors, with a centered HUD and no stretching or changes to enemy activation.
- Lock-free Smooth Motion interpolates camera and actor positions while retaining the original game speed. Sprite animation, spawns and animated scenery keep their native cadence without interrupting camera interpolation.
- Separate music/effects volume follows the original PSG voices and sampled intro speech. Equal gains preserve original audio; no replacement soundtrack is added.
- Added optional Infinite Energy for ordinary hits and Infinite Time, both off by default, plus a pad B jump shortcut and control guide.
- Verified 1,468 complete frames across six stage starts at four widths and 6,000 original-renderer camera replays. Original RAM, native image and equal-gain audio remain bit-identical. These are bounded routes, not a completed campaign; unsupported scenes use the original picture.

## 1.1.592 — Strider upgrade and Shadow of the Beast fixes

- Strider adds an expanded view that reveals original scenery and existing actors without stretching the picture or changing enemy activation rules.
- Replaced its older Smooth Motion renderer with immutable captured scenes and lock-free presentation. Camera and character movement interpolate at the selected presentation rate while original game speed and animation artwork are retained.
- Added independent volume for original music, chip effects and sampled effects. Equal music/effects volume preserves the original audio; the game's original voice sharing remains intact.
- Added optional Infinite Time alongside Infinite Lives, plus a control guide and pad B jump shortcut. Cheats remain off by default.
- Verified 1,123 captured frames from all five stage starts at four widths and 2,947 original-renderer camera replays. This is bounded route coverage, not a completed-campaign claim. Unsupported scenes retain the original picture.
- Fixed Shadow of the Beast's garbled intro text: mixed low/medium-resolution frames now preserve the scrolling text's 640-pixel mode.
- Fixed Beast Smooth Motion dropping interpolation when animation artwork changes or enemies appear. Camera motion and matching actors now continue independently, with original animation frames and game logic retained.
- Beast now inserts the requested disk at its verified disk prompt; press Fire when ready. Unknown code and unrelated scenes do not trigger a swap.


## 1.1.591 — Shadow of the Beast expanded view and Smooth Motion

- Shadow of the Beast adds expanded scenery and lock-free Smooth Motion for captured camera, parallax and actor movement, including vertical camera scrolling in interiors. Original gameplay speed and enemy activation rules are retained; unverified frames use the original picture.
- Separate volume controls follow the original digital title music and gameplay effects. No extra soundtrack is added. Optional Infinite Energy prevents ordinary hit and poison damage; instant-death hazards remain dangerous.
- The game now has a control guide and a pad jump shortcut. Its second disk belongs in drive A when requested.
- Corrected floppy-controller handling of a seek sent during motor spin-up. The original Shadow of the Beast disk check now reads the requested track, preventing the incorrectly reversed cave picture.

## 1.1.590 — Gauntlet II expanded view and Smooth Motion

- Gauntlet II adds a captured maze renderer, expanded view and camera/actor Smooth Motion using the shared frame-rate setting. Original gameplay timing and off-screen monster activation rules are retained.
- Separate volume ownership follows the original intro music and gameplay effects/speech drivers; no extra soundtrack or simultaneous playback is added.
- Existing infinite health, retained keys and retained potions options remain available. Unknown rendering code or an unverified scene uses the original picture.

## 1.1.589 — Faster Creator workflows, precise sample loops and reliable playtests

Changes since public 1.1.587. Includes the tested 1.1.588 development work; 1.1.588 was a local test package, not a public release.

- Browse an object type's placed instances across rooms and jump to the exact placement. Navigation reveals hidden placements and retains map locks without changing the project.
- Duplicate objects using the actual room bounds, including wide rooms. Create a named reusable type directly from an independent object, keeping its position and rules; one Undo restores it.
- Code navigation adds Ctrl+G to jump to a line, backwards search with Shift+F3, match counts and search controls that fit compact windows with larger fields in touch mode.
- Room audio adds Include all / Exclude all PCM controls, selected sample byte counts, direct editing links and visible MOD compatibility guidance. Re-selecting unchanged audio settings no longer creates empty undo steps.
- The Sample Editor keeps ST digi loop markers aligned through resampling, cut/paste, trim and tuning. Audio Undo/Redo and linked editing restore loop positions. The waveform now shows the loop range; importing another WAV clears unrelated markers.

- MOD instrument loops now follow sample edits and resampling, and loop-only changes support Done, Cancel and Undo. A conflicting MOD edit remains open. Set/clear loop is undoable, Select loop reveals its range, and the selection panel shows duration. WAV exports still contain audio only.
- Rounded seconds in sample precision fields now apply to the correct sample frame, including at the end of the audio.
- Program Lab adds Go to Line (Ctrl+L) and backward search (Shift+F3); its Ctrl+G find-next shortcut is preserved. Maker Go to Line preselects its value, and instance paging returns to the top.
- Paused playtests retry a completed preview picture when the shared frame buffer was busy, without advancing the guest or blocking on the parent.
- Oversized single sound effects are refused before they can overflow their 16-bit word count. The 128 KB bank can still hold multiple effects; one effect is limited to 131070 bytes.
- Linked STE sound effects now load and retain their loop start through edits and rate conversion, with Done/Cancel/Undo and conflict protection. Their loop always ends with the sample, as STE playback requires.
- Sample keyboard navigation adds frame steps, Ctrl+Left/Right for 10 ms steps, Shift selection, Home/End, Ctrl+L to select the loop and Ctrl++/-/0 for zoom/fit. Tab switches precision fields. Navigation leaves audio and Undo history unchanged.
- Maker search match counts reuse unchanged results, keeping large source buffers responsive while checking exact text changes.
- SemaPaint colour replacement respects the selected rectangle, identifies its scope in the menu and preserves Redo when nothing changes. Select all and Deselect are available in the Edit menu.


## 1.1.588 — Local development checkpoint

Local Creator suite test package only. The completed changes and release packages are published as 1.1.589, preserving the identity of the earlier development APK.

## 1.1.587 — A clearer Creator studio, faithful hardware checks and library repairs

Changes since public **1.1.586**. This update concentrates on desktop authoring, clearer editing workflows, native-game correctness and reliable disk/library handling.

- Damaged SCP disk images now reject out-of-range track and flux offsets safely. Failed magnetic-image decoding also releases its temporary storage.

### Maker: desktop workspaces and navigation

- Redesigned the project dashboard, workspace pages and project library with clearer grouping, quieter panels and useful shortcuts in both Violet and GEM themes.
- Replaced text dropdown markers with proper menu indicators. Improved page headings, spacing, responsive layouts and Build feedback.
- The project library has dedicated filters for rooms, scenes, artwork, code, rules, types and sounds. Search includes named modules, object/game code and disabled rule drafts.
- Exposed the complete artwork bank, all 48 code units and all 64 rules in navigation. Late pages and filtered lists select the right asset after project changes.
- Rebuilt the Code page around the editor: more visible lines, a line gutter and status, tools alongside on wide desktops and below on compact windows. Code-unit controls are paged to keep the editor in view.
- Code editing adds block indent/outdent, automatic indentation on Enter and Ctrl+/ to toggle SemaBASIC or assembly comments. Selected code is preserved, full-buffer edits are atomic and each block edit supports Undo.
- Fixed overlapping command IDs that could make ordinary Code commands select an unrelated unit.
- Object properties can open or create each type event's SemaBASIC code, retaining the correct owner and existing source.
- Object types now show the objects you have defined, with unused slots available on demand. New type creation and duplication include clear capacity checks; duplication copies the type's rules and event code together and supports a single Undo.
- Fixed module shortcuts opening the wrong Code control, sprite selection stopping at the original bank and room-audio panels stacking unnecessarily on wide desktops.
- Fixed rule selection, paging, reordering and room duplication/remapping that still assumed the old 32-rule limit.
- The sprite workspace adds independent animation preview, onion skin, grid controls and frame reordering, with Undo and responsive layouts for all supported sprite sizes.

### Native Creator games

- Fixed winning and losing pictures that could remain erased, incomplete or hidden by the player's damage flash.
- One-screen arcade games now present completed buffered pictures, preventing active bullets from disappearing between erase and redraw. The extra screen buffer is included in the target memory budget.
- Fixed disappearing sprites when a fixed-screen game draws text or graphics in its Draw event. Completed pictures are presented from a hidden screen, persistent drawings keep their existing behaviour and game logic follows the native field clock. The additional memory is included in build limits.
- Added the SemaBASIC `SOLID(x, y)` terrain query. It uses world pixel coordinates, follows live `MAP` changes and treats points outside the room as blocked.
- The two-player starter now checks the second player's corners against painted internal walls, including diagonal sliding.
- Build failures remain readable on the Build page, with navigation back to the offending rule or source line.

### SemaPaint and palette editing

- Refined the painting workspace, tools, palette and preview presentation.
- Added pixel-level grid support and clearer zoom/grid controls for ST-resolution artwork.
- Exposed the ST's 512-colour and STE's 4,096-colour choices while retaining the indexed palette limits of the selected picture mode.
- Separated adding a colour from editing an existing palette entry. Used slots and available capacity are visible; changing a used entry clearly affects the pixels that reference it.

### SemaOS, Capture Gallery and Hardware Check

- Reworked Capture Gallery's composition and browsing workspace, with clearer framing, caption and export controls.
- Refined the top menus, removed duplicated View/Create app destinations, added keyboard navigation and kept long menus reachable on small windows.
- Redesigned Hardware Check and clarified the difference between observed activity, estimates and physical-machine verification.
- Hardware Check now enforces the selected RAM boundary for CPU reads, writes and instruction fetches, device transfers and OS file buffers. A 512 KB test runs with the 512 KB boundary enforced.
- Auto Space now uses emulated time, reliably pressing at intervals during the test. Previously its instruction-based timing could put every press after the run had ended.
- Restored Hardware Check’s captured-screen preview by decoding its PPM output on desktop and Android. In-memory picture decoding now uses the same pixel limit as file decoding.
- Explorer refuses overlong paths instead of silently navigating to or exporting a truncated filename.

### Games, Android and library reliability

- Fire and Ice's recognized ICS edition detects its initial DATA disk request directly and inserts the uniquely matched disk 2 earlier. The game's Space/Fire confirmation remains under the player's control.
- Next disk follows disk numbers among exact companions and wraps to disk 1. Missing or ambiguous twins leave the current disk inserted; loose same-title variants and save disks are excluded.
- Refined companion matching for secondary Disk A/B labels while preserving edition/crack identities. Android provider-only paths are covered in both directions.
- New games start with Frame Generation Off; an explicitly saved choice remains in effect.
- Fixed Rick Dangerous 2's Android title-screen input route and Double Dragon's Smooth Motion visibility during enemy death flashing.
- Unreadable or incomplete linked-folder scans retain unavailable catalogue entries and favourites until access returns, instead of treating the missing listing as an empty folder. Incomplete scans do not replace the saved catalogue.
- Linked folders consistently remain read-only with Android All files access as well as the document provider. Explorer still allows copying files out to a writable folder.
- Android disk copying rejects incomplete or changed-size provider streams and cleans up partial files. Long Unicode filenames are shortened on complete characters within the filesystem byte budget, keeping their disk extension.
- Android folder operations recover cleanly after Java allocation/provider exceptions, releasing temporary references and rejecting incomplete metadata instead of carrying the failure into later reads.

## 1.1.586 — Desktop studio, native game creation, SemaSynth and smoother play

Changes since public **1.1.585**. This release brings a substantial expansion of the desktop creative suite, native ST/STE game building and music authoring, together with rendering, input and compatibility fixes across SemaTor.

### Desktop workspaces and creative workflow

- Reworked Maker, Paint, Program Lab and Sample Editor around compact desktop menus, grouped tools and contextual inspectors, leaving more space for the document or canvas.
- Refined spacing, labels, selection and property panels in both Violet and GEM themes, including narrower and resized windows.
- Desktop authoring keeps its mouse-and-keyboard layout when a gamepad is used. Actual touch input retains adaptive controls without turning the desktop editors into controller menus.
- Paint gains docked layers and timeline controls, document menus and more usable canvas space.
- Maker replaces long button rows with workspace menus and compact Rules, Variables, Sounds and Object types inspectors. Dropdowns support keyboard operation.
- Object Events uses a compact split desktop layout. Room settings make better use of wide windows, with room audio beside the main properties and a scrolling fallback in compact windows.
- Rebuilt the Sample Editor workspace with clearer transport, zoom, selection, precision fields and sample tools. Added distinct waveform artwork for Violet and GEM.
- Program Lab and Samples improve access to controls in compact and touch layouts, with clearer playtest shortcuts and contextual guidance.
- Linked creative documents to their Studio projects, with clearer navigation between a project and its associated artwork, music and code.
- Added typed file drops and shared pixel-clipboard workflows between creative apps.
- Improved edit-in-another-app round trips between Maker, Paint, Code Reader, SemaSynth and Samples, including return/apply/cancel handling and protection against silent loss of edits.
- Connected Program Lab assets, Maker routines and debugger source origins so build and playtest work is easier to follow.
- Added searchable SemaSynth lessons to Help, including a playable STE sample lesson.

### Creator: game logic, starters and native effects

- Expanded object-type behaviours: rules can belong to a type, allowing instances to share their event logic.
- Added key and joystick event rules, control mapping and editable sound-effect definitions.
- Added an editable Puzzle starter: touch three numbered locks in order, then reach the door. Wrong-order contact resets the puzzle. Its rules, routines, variables, messages and artwork are ordinary project data.
- Added the editable two-player Twin switches starter. Both players hold their switches together, then meet at the unlocked door; keyboard and native joystick controls are included.
- Added visual native FOLLOW paths with numbered points over the room terrain. Unsupported attachment to a custom engine is rejected clearly.
- Added installable, editable sparks/particle effects, camera shake and persistent high scores for native games.
- Failed high-score writes remain pending and can retry, rather than silently losing the score.
- Added opt-in native pixel collision queries with SELF/OTHER event scope, alongside the existing collision tools.
- Fixed particle background restoration at the left screen edge, including clipped overlays.
- Improved long HUD-message drawing and avoided redrawing numeric HUD fields when the message actually covers them.
- Fixed room HUD numbering, repeated room-start rules, touch/contact bounds, invalid goal selection and a scrolling-speed mismatch.
- New starters create clean projects. Project replacement and editing have more consistent Undo behaviour, including message typing, failed actions and selecting an object without moving it.
- Changing rooms clears stale selections. Project names are made safe for generated filenames, and export-folder failures report an error.

### Creator: artwork, worlds and camera

- Import pictures as backdrops, scene images, tiles, sprite sheets or maps, with a before/after preview and memory-budget feedback.
- Support includes Degas, NEOchrome, Spectrum 512, PNG, BMP, GIF and SemaPaint pictures. Spectrum artwork is reduced to the target palette with a warning.
- Added target-aware ST/STE palette conversion, palette reuse, optional dithering, cropping/scaling and sprite-sheet transparency selection. Import is a single undoable action.
- Expanded banks to 64 sprite assets and 128 tiles. Sprites support 16×16, 32×16, 16×32 and 32×32 sizes with up to four animation frames.
- Added paged asset banks, size controls and separate storage for expanded sprite and tile slots. Existing terrain cannot accidentally be enlarged.
- Map imports can reuse mirrored tiles while preserving their orientation. Larger artwork is preserved through supported Paint and import workflows.
- Expanded projects support up to 48 objects and 64 rules. Native sprite drawing, clipping, erasing, collisions and playtest inspection understand the larger assets.
- Added rooms larger than one screen, up to 16 screens, with room-size controls, editor panning, a minimap and camera coordinates.
- Added camera-follow support and native scrolling-world generation, including double-buffered ST views, STE canvases and parallax support.
- Creator Smooth Motion and expanded views understand larger worlds and sprite sizes. Builds can include the matching SemaTor profile beside their disks and in exports.

### SemaBASIC, debugging and building games

- Added SemaBASIC editing and compilation to native 68000 code, with an in-editor reference, syntax colouring, a full reference and tutorial.
- Added code units on object and game events, reusable modules, typed procedures/functions and recursion.
- Expanded the language with LONG values, arrays, constant arrays, DATA/READ/RESTORE, strings and font-based PRINT/TEXT drawing.
- Added STOS-style game commands, world/camera access, a Main program and WAIT/VBL waits. STE-specific commands check the machine at runtime.
- Extended music and sound commands, including playback position, channels, volume and looping where supported.
- Playtest debugging now operates on the running child game, with breakpoints, instruction stepping and named live values. SemaBASIC supports source-line breakpoints, steps and watches.
- Expanded debugger object inspection to cover larger projects and corrected alarm/field selection.
- Build errors point back to the rule or routine that caused them. Assembler size, relocation and line limits stop the build at the relevant line.
- Generated games boot directly from AUTO. The 520 ST target checks its available program memory before producing an oversized game.
- Added packed programs and packed or disk-loaded room/scene resources, with memory checks that account for loading and unpacking.
- Added 360 KB and 720 KB disk layouts and games spanning up to nine disks, with room/scene disk assignment and complete disk-set exports.
- Disk prompts accept Fire or a key, including prompts before gameplay and intros. Cancellation and restored scrolling are handled more reliably, and collected builds retain their disk sets.

### Creator music, samples and per-room audio

- Added four-channel MOD import, preview and native STE playback, with project memory/rate feedback.
- Expanded MOD playback with stereo placement, sample volume/loops and additional supported tracker effects, including retrigger, note/pattern delay, tremolo and pattern loops.
- SemaSynth songs or individual patterns can become Maker MOD music. Instruments can become YM effects or STE samples, with unsupported conversion details reported.
- Added Use in Maker / Edit in SemaSynth workflows with undoable application and cancellation. Maker-generated MOD music can reopen its associated SemaSynth song.
- MOD instruments can open in the Sample Editor and return with their edited sample and valid loop selection.
- Improved ADSR and YM effect playback, long song identities, sample-loop handling and protection of game PSG effects while music timers run.
- Added per-room choices for the project song, silence or imported 50 Hz SemaSynth SNDH music, plus selection of which existing PCM effects load with the room.
- Room audio can load from disk or be packed into the program. Room changes stop the old audio before replacing its resources; scenes restore project music, while re-entering an already loaded room preserves track position.
- Room duplication, reordering, removal, save/open and Undo preserve room-audio choices.
- Room audio currently accepts SemaSynth SNDH files up to 128 KB and uses the existing 16-effect/128 KB sample bank. It cannot be combined with global MOD music. High-rate stereo MOD plus sample effects is restricted when it would exhaust the native CPU budget; MOD E0 and EF are not implemented.

### SemaSynth: composition and instrument editing

- Expanded the synthesis engine with instrument lanes, macros, WAVE/SID waveforms, sync-square, buzzer locking, glide, portamento and vibrato.
- Reworked instrument editing with cards, lanes, hardware views, presets and a waveform editor.
- Added pattern effects, variable pattern lengths, transpose, groove, sub-song editing and block tools.
- Pattern keyboard shortcuts act only while the pattern editor is shown, preserving the desktop's other shortcuts.
- Improved song looping, Loop here, noise-column editing, envelope shapes and author/year metadata.
- Improved the native SNDH player, timer selection, playback-rate support, sub-songs and game-driver integration, with CPU-budget information.
- Fixed SID waveform phase agreement between preview and export, SNDH metadata and cleanup of timers, interrupt state and sound-chip port bits.
- Improved YM voice mixing and consistency between SemaSynth preview and emulator playback. The separate experimental tone-counter behaviour remains disabled.

### SemaSynth: samples, STE, MIDI and music formats

- Added one- and three-channel 4-bit digi conversion, drum kits, Quartet playback and sample-editing tools.
- Preserved digi data when saving songs and improved conversion/noise-shaping behaviour with the active YM model.
- Added editable Quartet channel D and preserved all four sample voices through Maker MOD export.
- Added an STE sample-track editor and sequencing lane, stereo WAV import, native SNDH export and stereo audio export.
- Preserved stereo STE playback through preview, recording and A/B seeks, with shared DMA playback and tone-control handling in the runtime and Jukebox.
- Integrated STE sample tracks with Creator song ownership and checked their coexistence with Quartet playback.
- Added host MIDI input/output and recording/clock support, Standard MIDI File workflows and routing between the emulated ST MIDI port and host MIDI.
- Fixed MIDI export sequencing and note timing. Live MIDI follows actual preview events and variable-length pattern positions.
- Added YM2–YM6 and VTX import, including supported YM effects, plus YM6 export with effects and checked VTX export for register songs.
- Improved STE music playback in the Jukebox, including DMA sound, tone controls and machine identification used by STE tunes.

### Xenon and individual game fixes

- **Xenon:** Finer desktop background and motion sampling, with four spatial rows on desktop and the lighter three-row setting retained on Android.
- **Xenon:** Fixed reverse-driving replay-origin clipping, multipart-sprite placement and projectile matching around scrolling tiles.
- **Xenon:** Reused identical background work to reduce unnecessary preparation, separated spatial precision from timing, and restored effects audio correctly after loading a state.
- **Speedball 2:** Improved experimental Smooth Motion continuity, busy-presenter handling and fallback drawing when the GPU cannot supply a picture. Added recognition of the supported Replicants loader.
- **Double Dragon:** Improved experimental Smooth Motion, removed a backward step at a blank-frame boundary and kept the expanded view through GPU fallback. Early Enemy Activation is a separate choice from the visual Expanded View.
- **Golden Axe:** Kept widescreen output through GPU fallback. Phone touch/controller input no longer unintentionally starts player two.
- **R-Type:** Improved independent music/effect rendering efficiency. Existing controller setups gain the default B = Space mapping while preserving custom assignments.
- **Gods:** Preserved wide scenery strips and HUD icons through a torn field.
- **Oids:** Side panels follow the completed video field, avoiding a mismatch with the main picture.
- **Turrican II:** Retained wide scenery without black side areas when holding a GPU-rendered picture.
- **Toki, Xenon and Turrican II:** Improved CPU intermediate-picture fallback when the GPU route supplies no picture.
- Updated game-specific touch overlays and controller presets for Golden Axe, R-Type and Double Dragon.

### Rendering, performance and emulator reliability

- Moved more enhancement drawing away from the emulation lock, reducing contention between original game execution and picture preparation.
- Reduced repeated memory copying and scene-capture work across Smooth Motion, expanded views and game-specific overlays.
- This work covers Arkanoid II, Batman, Cannon Fodder, Double Dragon, Fire and Ice, Gods, Kick Off/Kick Off 2, Lemmings, Lotus, The New Zealand Story, Out Run, Populous II, Rainbow Islands, Return to Genesis, Sensible Soccer, Speedball 2 and The Chaos Engine, among others.
- Extended the same separation to specialist interfaces and overlays in Dungeon Master, Lombard RAC Rally, Mega lo Mania, Phantasie, SWIV, Time Bandit, Xenon 2 and Zak McKracken.
- Reduced capture/preparation overhead for Smooth 3D in Elite, Falcon, Formula One Grand Prix, Starglider/Starglider 2 and Stunt Car Racer.
- Threaded mode avoids waiting for unused enhancement pictures when enhancements are off, and exchanges settings, sound controls and display state more consistently.
- Frame generation presents complete pictures during busy UI updates, addressing mixed-picture menu flicker. Overload handling and respecting an explicitly disabled governor were improved.
- Wide-view presentation is separated from optional extended gameplay, so seeing more scenery and changing the playable area remain distinct behaviours where offered.
- Reduced rewind capture work by examining changed memory pages instead of repeatedly comparing the whole machine.
- Corrected MFP timer timing and interrupt-priority behaviour, including 60 Hz operation. XBIOS Vsync now waits with interrupts enabled as expected.
- Improved keyboard-controller reset/input handling and startup/save-state compatibility in the integrated runtime.

### Android testing build

- Android remains a separately distributed **private test APK**, not a public desktop-release attachment.
- Updated Classic-default migration for phone installations and reduced avoidable work in the mobile rendering path.
- Improved gameplay/menu display-mode requests, refresh-rate voting, surface lifecycle handling and frame deadlines.
- Touch controls no longer also press the emulated mouse-port button in joystick games.
- Link a folder reads the linked location in place instead of copying it. Avoided creating unintended User/games or User/media directories outside the Apple-specific layout.
- Improved portrait and narrow-screen labels, control sizing and access to STE sample controls.
- Performance diagnostics distinguish gameplay from menus, loading and pauses, making recorded timing more useful.

### Distribution and validation

- Public desktop packages and signed updates are available for Windows x64, Linux x86-64 and Linux ARM64. Windows portability fixes and required runtime artwork are included.
- Refreshed the website enhancement catalogue and release documentation. The catalogue describes available enhancements, not a guarantee that every game or edition is compatible.
- Public package checks exclude application source, debug symbols, private fixtures and development/reference assets; required runtime assets and licences remain included.
- Creator validation includes complete generated disks running on emulated 520 ST and STE targets, native drawing/gameplay checks and modern/GEM desktop layout checks. Occasional particle bursts pass these checks; sustained heavy effects can still exceed an original machine's 50 Hz budget.
- Xenon has extended live-run and captured-scene comparison coverage, including first-boss damage, but boss defeat, sector transitions and a complete campaign remain unverified.
- Physical phone/STE confirmation and broader full-campaign testing remain pending. Experimental enhancements and actual performance depend on the game, scene, selected effects and device; Smooth Motion does not promise a fixed frame rate or change the original simulation speed.

## 1.1.585 — Golden Axe, R-Type and a more polished SemaOS

- **Golden Axe:** GPU Smooth Motion follows scenery and actors with fractional horizontal and vertical movement. Expanded View adapts to the selected aspect ratio; the separate Expanded Play Area option allows movement in the wider scene. Original encounter gates and exits remain in place. Scrolling seams and level-edge judder are fixed, and the gamepad B button defaults to Magic while preserving custom bindings.
- **R-Type:** GPU Smooth Motion includes scenery, stars and objects. Choose extra scenery with the original combat area, or enable Expanded Play Area for wider movement and verified enemy/projectile boundaries. Ground-enemy entry, turning and removal now account for the wider view. Intentionally timed left-side arrivals and boss formations retain their original timing.
- **R-Type sound and stability:** Music and effects play together with independent volume controls, including when loading a mid-game save. Power-up-related ultrawide dropouts and distant scenery-cache failures are fixed. Stars extend into the additional view.
- **SemaOS tools:** Updated creative and utility apps include the sample editor, gallery, programming tools and debugging tools, alongside improvements to Paint, Explorer and the shared desktop.
- **Session and Settings:** Clearer text and contrast, reliable slider dragging, corrected directional-key navigation and performance-panel shortcuts. Steady menu redraws avoid repeated settings-file reads. Editor selections, tab scroll positions, file renaming and debugger step-over receive fixes.
- **Android packaging:** Runtime artwork and required licenses remain included; development/reference assets are excluded from the APK. Existing signing identity and user-folder compatibility are preserved.

Windows x64, Linux x86-64 and Linux ARM64 public builds include signed updates. Android remains a separate testing APK. Golden Axe and R-Type were checked using saved-game replays, original-renderer comparisons and bounded later-stage tests; this is not a complete campaign playthrough. GPU Smooth Motion does not change the original game speed or guarantee a fixed frame rate on every device. Golden Axe CPU boost remains a manual choice because it also changes gameplay speed.

## 1.1.584 — Populous II widescreen

- **Populous II widescreen:** Optional 16:9 and 21:9 battlefield views extend the isometric map with the game's own terrain, buildings, people and effects at their native size. The original stone control panel is kept and widened, and mouse clicks work across the added land.
- **Populous II camera and controls:** Smooth camera panning (on by default), mouse-wheel zoom from 50% to 150%, and edge scrolling. The original keyboard view controls still work.
- **Populous II statue question:** A new option, on by default, skips the manual's statue-number question. Turn it off to play with the original check. Gameplay and difficulty are unchanged.

Windows x64, Linux x86-64 and Linux ARM64 public builds include signed updates. The wider views are marked TEST in the enhancements menu: they were checked through the opening of the game, not a whole campaign. Populous II needs the default "Original drive" disk loading; the Fast setting can stop the game at its disk prompt.

# SemaTor release history

## 1.1.583 — GPU Smooth Motion, steadier racing and Android improvements

- **Vroom GPU Smooth Motion:** Road, scenery and cockpit presentation use the graphics-card path in supported views, including widescreen and Fit. Scene preparation, artwork reuse and frame pacing have been improved, with fixes for stationary flicker and clipped scenery.
- **Xenon GPU Smooth Motion:** Fractional background and object movement works with the Vertical enhancement. Fixes cover startup, level transitions, aircraft shadows, the lower background and boss placement within the original combat area.
- **The Chaos Engine:** GPU Smooth Motion supports widescreen and Fit. Auto CPU uses a protected 2x setting to reduce busy-scene slowdown. Display timing and retained scene history fixes address the scrolling snap-back seen with boosted CPU speed.
- **Frame-rate controls:** Desktop and Android have an adjustable FPS cap, separate from display refresh. Performance-panel controls and timing diagnostics have been improved. Actual performance still depends on the game, device and settings.
- **Android startup and library:** The shared SemaOS-style intro replaces the old splash, loading adapts to portrait and landscape, and animated library backgrounds work again. Game import, touch controls and orientation handling have also been updated.
- **Android Jukebox:** Portrait and landscape layouts, composers, favourites, recent plays, playlists and additional music tools. Supported Amiga music imports are available; the library returns to landscape when leaving the player.
- **Android controls and second screen:** Touch Turbo fire, the ST-style keyboard, and shared Session/Settings menus. Thor's second-screen keyboard and menu handling have been updated, including reconnect and held-input cleanup.
- **Phone stability and diagnostics:** Vroom touch-input and reset handling, rendering snapshots, surface transitions and diagnostic reporting receive fixes and improvements.

Windows x64, Linux x86-64 and Linux ARM64 public builds include signed updates. The Android testing APK is distributed through the SemaTor Discord, separately from this desktop release. GPU Smooth Motion is game-specific; these changes do not promise a fixed frame rate on every device. Physical Thor testing remains limited, and the reported CRT-only HUD shimmer is still under investigation.

## 1.1.582 — New desktop menus, live picture controls and turbo fire

- **New F11/F12 menus:** A two-pane Session and Settings interface, with four physical menu sizes and a bottom-of-screen position.
- **Live picture controls:** Adjust CRT settings in the new menu while watching the game behind it, without switching to a separate studio page.
- **GEM theme:** A muted green patterned background, warm cream panels and clearer selection contrast.
- **Gamepad menu controls:** Back/View + Y opens Session; Back/View + Start opens Settings. LB/RB switch tabs, B goes back or closes the home page, and Start resumes. Left on the D-pad no longer closes the menu.
- **Turbo fire:** Assign Turbo fire (hold) to a controller button for repeated presses, while keeping normal Fire available separately for games that use a held press.

Windows x64, Linux x86-64 and Linux ARM64 public builds and signed updates. Android remains in private testing and is not included in the public release.

## 1.1.581 — The Chaos Engine one-disk edition recognised

- **The Chaos Engine:** the one-disk Cynix/Superior edition (RAM-disk and hard-drive version) is now recognised, with all enhancements: cheats, 16:9/21:9/Fit widescreen and Smooth Motion.

Windows x64, Linux x86-64 and Linux ARM64 public builds and signed updates. Android remains a private phone-test APK; it is not included in the public release.

## 1.1.580 — Faster threaded runtime and Turrican II on the graphics card

- **Faster Threaded runtime:** every game tick used to wait for the screen thread just to report the game’s enhancement status, even when nothing had changed, so a busy screen thread slowed the game down. The tick now sends the status only when it changes. Every game runs lighter in the Threaded runtime, most of all on slower machines and phones (on a desktop test: 4.2 ms a tick down to 3.2 ms).
- **Turrican II at full speed:** with widescreen and Smooth Motion on, Turrican II now keeps full speed on slower hardware. It makes one copy of the game’s memory per frame instead of two, and the check of its drawing moved off the emulation thread. On a desktop its tick went from 7.7 to 5.1 ms; on a test phone the game went from 37 to 50 ticks a second (full speed) and the sound dropouts from 173 to 3.
- **Lighter snapshot:** the snapshot of each game tick that the pictures are composed from now reuses the parts that did not change: about 0.37 MB copied per tick for Turrican II instead of 1.9 MB.
- **Smooth Motion on the graphics card far more often:** Turrican II’s in-between pictures are now drawn by the graphics card almost every time. Its safety check turned down 6-7% of them over a difference in an internal effect flag only, never in a colour; those are now accepted, so in testing not one picture fell back to the slower processor route (66-78 per run before). The check also runs on a sample of pictures rather than every one, which halves its cost.
- **Nothing else changes:** the games themselves, their timing and their sound are exactly as before (checked byte for byte against the Classic runtime).

Windows x64, Linux x86-64 and Linux ARM64 public builds and signed updates. Android remains a private phone-test APK; it is not included in the public release.

## 1.1.579 — Turrican II GPU Smooth Motion and lighter picture preparation

- **Turrican II on the GPU:** Smooth Motion now uses indexed Vulkan composition in Original, Fit and wider views, including Amiga artwork, native sprite masks, scanline colours and environmental effects. Layers are prepared once per game interval and reused for its display-rate pictures. The GPU route takes priority over the older Auto/Processor preference. CPU replay remains the fallback for an unavailable compatible renderer or a rejected scene check.
- **Picture processing on the GPU:** Colour processing, comparison view and Super ST 2x/3x/4x work with the new renderer. Ordinary display-rate Smooth Motion stays on the GPU through these stages. Original 50 Hz pictures with frame generation and explicit diagnostic captures retain their required readback paths.
- **Less repeated CPU work:** Shared native-screen decoding reuses unchanged bitplanes and palettes. Enhanced pictures avoid duplicate uploads, snapshots copy changed RAM blocks into their owned buffers, and common CPU timing calculations do less work. These changes apply on desktop and Android while preserving emulated timing and game behaviour.
- **Turrican II threaded rendering:** Smooth Motion and Fit compose from owned snapshots beside the running emulation. Camera, artwork and reset state stay with the selected snapshot; loading a state or starting another game invalidates retained drawing data.
- **Sound reliability:** Native output cannot replay an already consumed audio range after a delayed flush. State loads clear old resampler/fade history, paused time no longer biases the producer-rate estimate, and device-status publication avoids racing an output reopen. Native/SDL labels report the actual backend. Existing ST gain, filters and stereo mixing are preserved.
- **Input and save requests:** One-shot requests are consumed atomically, and Save/Load keeps the slot selected when the action was pressed. Input-ring overflow reconciles held controls so a dropped release cannot leave a key or button stuck.
- **Phone test: saves and menus:** Visible landscape Save/Load actions open the correct slot page. Settings use Display, Picture, Sound, Controls, Game options, and System & diagnostics, with advanced choices inside. Choice previews avoid temporary settings writes; touch focus, scrolling, navigation and diagnostics sharing receive fixes.
- **Phone test: loading and placement:** The SemaTor loading screen stays correctly sized during game-launch preparation. Fast-core controls cover registered game threads, performance updates run on the UI owner, top controls follow rotation, and Turrican fire presets no longer send an extra mouse click.
- **More useful diagnostics:** GPU picture counts report completed composition, captures record the actual GPU image, and native shortages are counted even when resampler lookahead remains queued. A status-indicator bug that could draw into an offscreen image is fixed.

Windows x64, Linux x86-64 and Linux ARM64 public builds and signed updates. Android remains a private phone-test APK; it is not included in the public release. Further game-specific GPU conversions follow separately.

## 1.1.578 — Threaded runtime, one frame rate setting and native sound

- **One frame rate:** the frame cap, the Smooth Motion rate and the motion rate are now one Frame rate for all games (F12 > Display and SemaOS Video settings): Match display (the new default: one picture for every refresh of your screen - 144 a second on a 144 Hz screen), 60, 120, 144 or 240, or any of the old caps under Tools > Frame rate (advanced). Smooth Motion’s in-between pictures, the Fire & Ice, Buggy Boy and Wizball motion and frame generation all fill exactly these pictures; the game’s own speed never changes.
- **Your settings carry over:** a frame cap you chose is kept as the frame rate. The old default of 60 becomes Match display (pick 60 again if you want it). A Smooth Motion rate of 60-240 under the default cap becomes the frame rate, and 50 Hz exact pictures stay available under Tools > Frame rate (advanced) > Smooth Motion pictures. Older SemaTor versions can still read the settings.
- **Sync to display and Variable refresh:** Sync to display (new, on by default) makes games wait for the screen before each picture, so there is no tearing on a fixed-refresh screen; off shows each picture at once for the lowest delay. One Variable refresh screen setting (Auto, Yes for VRR, G-SYNC and FreeSync, or No for a fixed refresh, which Beam racing needs) replaces the two switches that could disagree. Frame generation works out its own multiplier from the frame rate and the game’s rate.
- **Fast forward speed (new):** 2x, 3x, 4x, 6x (the default, as before), 8x or Max, under Machine.
- **Match display on high-refresh Windows monitors:** Windows now reads the display’s real refresh rate, so Match display uses the full rate on monitors that were reported as 60 Hz.
- **Threaded runtime (new, on by default):** the emulation and its sound run on their own thread, and the pictures are composed alongside from a snapshot of each game tick, so a slow display or a busy menu no longer holds the game back. The game itself, its timing and its sound are exactly the same as before. Runtime: Threaded or Classic under F12 > Debug; it applies when the next game starts. Nine enhanced games compose their pictures without ever holding the game: Xenon, Xenon 2, Zynaps, Toki, Turrican, Strider, Rick Dangerous II, Buggy Boy and Wizball.
- **Steadier Smooth Motion:** Smooth Motion steps down only when game ticks really run late (it mistook frame-locked games such as Xenon for an emulation falling behind), and its in-between pictures follow the rate the screen is really shown at. A new Smooth Motion drawing setting picks Auto (the default), Processor or Graphics card for games that can draw their in-between pictures either way.
- **Native sound output:** sound now goes straight to Windows (WASAPI) and follows a change of the default sound device, with SDL as a fallback (Sound output: Native or SDL). The sound engine also gained fixes: a bug that ran the sound 1% slow, recovery after a stall, and a resampler that dulled the high notes.
- **Auto HDR for every picture mode:** Auto HDR (ordinary pictures given HDR highlights) is now its own setting with its own strength, for Sharp pixels, Simple filters and the CRT cabinet alike. It needs an HDR display; on SDR the setting says so and nothing changes.
- **Vertical modes:** Simple filters and the CRT cabinet now work in the Xenon and Xenon 2 vertical modes, and Xenon 2’s vertical mode is steadier.
- **New SemaOS start-up:** one animated SemaOS start-up instead of two, with the work done alongside it, so the desktop is ready sooner.
- **Game fixes:** Xenon’s stall at the start of a level is split up so the picture keeps moving; Buggy Boy, Zynaps and Toki cost less to run.
- **Diagnostics:** Save diagnostics (F12 > Debug > Performance & diagnostics) writes one text file with the device, graphics and settings, the last two minutes of play and the end of the log, to attach to a problem report. The diagnostics also show SemaTor’s GPU usage.
- **Reliability:** many fixes found in a code review and a long verification pass, among them game sessions that now start clean after returning to the library.

Windows x64, Linux x86-64 and Linux ARM64 public builds and signed updates. The Android phone build remains in private testing; it is not a public Android or Play Store release.

## 1.1.577 — Phone test: steadier music, Smooth Motion at the phone's rate, full speed from Android

- **Phone test: music:** on a phone, a host hitch of 90 ms or more threw away the music beyond 80 ms (the tune fell behind the game and the sound queue ran dry); the music now catches up to 160 ms at once. The sound rate also follows a producer that is off by up to 1%, and the extra buffering a burst of stalls earned drains away sooner.
- **Phone test: Smooth Motion:** the in-between pictures kept stepping down to 50-60 Hz: Smooth Motion took Xenon's frame-locked game frames (fewer ST blanks a second by design) for an emulation falling behind, and on phones its rate followed the frame cap instead of the 120 Hz the phone presents at. Now it steps down only when ticks really run late or the game thread is busy, and samples at the presentation rate.
- **Phone test: full speed from Android:** the game and presentation threads stay on the phone's fast cores (F12 > Phone > Game on fast cores), the presenter thread runs at urgent display priority, the performance-hint session targets the real presentation interval and announces workload changes, Android's game service hears loading/playing, the screen's refresh request is sent again after the library or a resume, and binder calls for the diagnostics no longer run on the game thread.
- **Phone test: presentation thread on:** phones now present on their own thread by default; fresh installs start with frame generation at 2X (GPU compute HQ), since phone panels have no 50 Hz multiple. Saved settings are kept.
- **Phone test: diagnostics:** Phone performance & hardware shows in-play figures (not the menu's own pictures), the longest stretch the game thread works without a break, emulation tick average/worst and rate over the last 2 s, sound cushion, stalls and measured rate, the sound thread's priority, a Frame generation row (method, game -> shown, or why it is inactive) and a Smooth Motion row (rate, in-betweens a second, why it stepped down). The FPS counter reads GAME 50 > SHOWN 120 with what fills the gap.

Android phone-test APK only; not a public release. Desktop builds also gain the Smooth Motion step-down fix and the clearer FPS counter.

## 1.1.576 — Vertical modes, Smooth Motion at any refresh rate, FidelityFX, sturdier sound and Linux ARM64

- **Smooth Motion at any refresh rate:** every Smooth Motion game now draws its in-between pictures for the moment each display refresh is shown, at 60, 90, 120, 144, 240 Hz and in between, without changing game speed, timing or sound. A new per-game "Smooth motion rate" row offers Match display (default), 60, 120, 144, 240 Hz or the previous 50 Hz exact pictures. Heavy scenes step down gracefully instead of stuttering, and frame generation no longer interpolates on top.
- **Vertical modes (experimental):** Xenon and Xenon 2 can fill a tall window or a monitor turned upright. The original view sits slightly above the bottom by default, with the stretch already flown below and what is coming above; choose Bottom, 10%, 15%, 20% or Middle under "Original view position". Xenon 2 shows upcoming formations flying in, every member on its own way with its own animation, and the wall enemies animate in the extra rows. A "Shot range" option lets shots travel their original distance beyond the 4:3 view. Both games stay vertical from the title and attract flyby to game over. Restart after changing the option.
- **FidelityFX Optical Flow:** a new experimental frame generation method using AMD’s open-source FidelityFX optical flow on any Vulkan GPU (AMD, Intel or NVIDIA). NVIDIA Optical Flow is unchanged.
- **Sturdier sound:** the sound queue is kept steady with tiny rate corrections instead of pausing and refilling, absorbs brief stalls, follows headphones or Bluetooth devices being plugged in or removed, and reliably comes back after the window regains focus.
- **Presentation thread:** on Vulkan, waiting for the display and submitting frames now happen on their own thread, so the game and its sound keep a steady pace while the display catches up. F12 > Debug > Performance & diagnostics can switch it off.
- **Smoother interface:** save-slot previews, SemaOS thumbnails and Continue cards load in the background, menu and library uploads are smaller, and the Jukebox scope and desktop music visualiser cost much less while looking the same.
- **Widescreen:** pausing a widescreen game keeps the widescreen picture, and the Zynaps title colour bars now run across the full width. A raster timing fix removes a faint colour flicker above Zynaps’ panel; colour changes written just after a line’s last pixel now count from the next line, as on the ST.
- **SemaOS and menus:** GEM windows look more like real GEM dialogs, the Jukebox has icon playback buttons and a sidebar that scrolls in small windows, and the F11/F12 menus fit small windows better.
- **Linux ARM64 (new):** a native Linux ARM64 build for Arm Linux devices such as Valve’s Steam Frame, with its own signed updates. It has been tested under emulation; real Arm hardware reports are welcome.

Windows x64, Linux x86-64 and Linux ARM64 public builds and signed updates. Android remains a separate test preview; it is not a public Android or Play Store release.

## 1.1.575 — Vertical layout for both Xenons, phone polish, hardware page, FidelityFX

- **Vertical modes (experimental):** the original view now sits slightly above the bottom by default, with the stretch already flown below it and what's coming above; choose Bottom, 10%, 15%, 20% or Middle under "Original view position". Xenon 2 previews upcoming enemy waves, which fly in from the top edge; the shop, bosses, level ends and star screens stay vertical. Xenon 1's title and attract pages sit in the middle of the tall view.
- **Phone:** Jukebox in SemaOS's look with its scope; Library settings, Saved games, Enhancements, Collections as proper dialogs (real GEM dialogs in GEM); pages always fit their window; pickers for more options; fades on Vulkan; smoother launch into games; touch wording in help.
- **Phone performance:** menus draw faster and redraw every frame while moving; presentation locked to the display; Android performance hints; a new F12 > Debug "Performance & hardware" page shows renderer, refresh rate, frame times, thermal state and audio.
- **Frame generation:** new experimental "FidelityFX Optical Flow" method (AMD, open source) for any Vulkan GPU; NVIDIA Optical Flow is unchanged.
- **SemaOS desktop and F11/F12:** tidy-ups, icon buttons in the Jukebox, names that fit on small windows.

Android phone-test APK only; physical device testing is required.

## 1.1.574 — Xenon 2 vertical mode, smoother phone presentation

- **Xenon 2 vertical mode (experimental):** a taller view above the original playfield, drawn by the game's own background and sprite code, with upcoming enemy formations shown as previews. Your shots stop at the original screen top, as on the ST. It stays vertical from title to game over and is light enough for phones. Restart after changing it.
- **Xenon vertical mode:** no more single-frame flashes of the landscape picture.
- **Phones:** frames are presented in step with the display, and a running game asks the phone for a refresh rate that fits its 50/60 Hz fields, for steadier motion.

Android phone-test APK only; physical device testing is required.

## 1.1.573 — Phone UI in SemaOS's look, steadier Xenon vertical mode

- **Phone menus:** F11/F12 rebuilt as one scrolling, sectioned list with switches, option pickers, inline help that is never cut off, save slots with screenshots, a key grid and a two-pane landscape layout. Icons, eased animations and a Reduce motion switch (F12 > Phone). Desktop menus are unchanged.
- **Phone library:** drawn with SemaOS's own code: its desktop, windows, disk cards (cover art, printed or handwritten labels), a Details page with badges, card sizes and SemaOS's launch hand-over. The five phone themes are SemaOS's, including a proper GEM look.
- **Xenon vertical mode (experimental):** the game stays in the vertical layout from start to finish (title, attract, static, restart prompt, game over), which removes the brief flicks to the landscape picture. The player's shots stop at the original screen top again outside boss fights, as on the ST.

Android phone-test APK only; physical device testing is required.

## 1.1.572 — Phone menus and experimental Xenon vertical mode

- **Phone menus:** refreshed F11/F12 sheets, consistent Back/Resume navigation, clearer setting controls and matching key/save-name dialogs. Desktop menus are unchanged.
- **Phone orientation:** library and Jukebox stay landscape; games follow device rotation and Android rotation lock.
- **Xenon vertical mode (experimental):** enable from the game enhancements. Taller gameplay fits the window and relocates original HUD artwork below the action. Includes extended enemy/projectile and boss handling, and correct native restart/title transitions. Restart after changing the option. CRT and frame generation are bypassed; full campaign validation is pending.
- Includes the per-game touch-control editor and supplied launcher icon from 1.1.571.

Android phone-test APK only; physical device testing is required.

## 1.1.571 — Phone touch-control editor preview

- **Per-game controls:** tap Edit controls to select, drag and pinch-resize buttons or the joystick over the paused game. Add ST keys, joystick actions and mouse buttons, change button shapes, or remove controls.
- **Saved layouts:** portrait and landscape have separate layouts for each game. Done saves them in the portable User settings folder; Cancel discards changes. Reset restores the current orientation's default controls.
- **Android icon:** the phone test APK uses the supplied SemaTor ST artwork at all five launcher densities.

Android phone-test APK only. Desktop UI and the detached control deck retain their existing behaviour. Physical phone testing is still required.

## 1.1.570 — Steadier Xenon audio and refreshed app icons

- **Xenon audio:** fixes missed music callbacks while Steady Speed holds the game CPU. The independent music callback now runs correctly without waking or changing the held game CPU.
- **Audio efficiency:** caches unchanged sound-chip oscillator rates and Timer A periods, and uses exact integer sample timing. These shared engine changes preserve the generated audio samples.
- **Application icons:** uses the SemaTor ST artwork for Windows executable and taskbar icons and Linux window and application-launcher icons. Normal, debug and public Windows builds embed the icon; the loose ICO is no longer shipped in the desktop runtime.

Windows x64 and Linux x86-64 public builds and signed updates. Desktop layouts are unchanged. Android phone library, Jukebox and touch-menu work remains a separate test preview; it is not a public Android or Play Store release.

## 1.1.569 — Android phone preview

- **Phone library:** returns to the classic game library, with SemaOS colour themes and GEM, Jukebox, music imports and Android update checks.
- **Phone menus:** separate touch layouts for Session and Settings, with the game visible alongside landscape adjustments. Desktop menus are unchanged.
- **Android playback:** Jukebox background playback uses a media service and lock-screen controls; games and rendering remain held while the app is in the background.
- **Audio and CPU:** clears stale STOP/prefetch state in Xenon's independent music callback; caches unchanged synthesis rates and Timer A intervals without changing guest timing; restores the game audio device after returning to the app.
- **Phone graphics:** caches touch-stick coverage and avoids repeatedly blending empty overlay regions.

Android device qualification is in progress. This preview is separate from the published desktop release.

## 1.1.568 — Clearer game titles and steadier motion

- **Library cards:** larger, centred game titles now wrap onto two lines, with subtitle breaks where possible. Year and publisher remain in Details. Gold Enhanced cards and the top/bottom caption setting are preserved.
- **Startup loading:** the SemaTor loading overlay retires as soon as the first game picture appears. It stays off for the rest of that session, including later fades to black or white and disk activity.
- **Wizball:** fixes the doubled ball during bounce interpolation with Smooth Motion enabled.
- **The Chaos Engine:** keeps widescreen side views paired with completed game pictures when screen buffers are reused, preventing death/respawn flicker. Smooth Motion also covers slower source frames in crowded areas while preserving the original game and audio timing.

Windows x64 and Linux x86-64 public builds and signed updates. Enhancements remain specific to supported game editions and scenes. Android APK qualification remains separate.

## 1.1.567 — Smoother games, clearer sound and a better library

- **Sound and timing:** fixes uneven audio delivery and incorrect resampling when a game uses 60 Hz. ST refresh (Auto / 50 Hz / 60 Hz), playback speed and the desktop frame-rate cap are now separate controls.
- **Fast forward and loading:** Pause / Break toggles fast forward; an unassigned right-stick click (R3) does the same on a gamepad. Blank disk-loading screens show animated guidance inside the CRT bezel, local cover art or SemaOS disk labels, useful tips and a fade into the game. Slow loading does not count as an error.
- **Chaos Engine:** fixes the loader losing its receive interrupt, restoring controls when starting from disk 1 and continuing through the disk change. Restart from disk 1 if an older save was made with input already stuck.
- **Wider, smoother games:** Zynaps gains widescreen FIT with an expanded playable area for the ship, enemies, shots and collisions. Toki can combine widescreen and Smooth Motion. Turrican extends actor activation and terrain collisions into the wider view. Turrican II improves widescreen / Smooth Motion / optional Amiga-graphics combinations and final-boss movement.
- **More game fixes:** smoother Xenon 2 background scrolling, less repeated rendering in The New Zealand Story, steadier Gods motion, and corrections to Batman and Sensible Soccer widescreen transitions. Smooth 3D also supports the verified Elite v1.01 and alternate Starglider editions.
- **Game Details and Continue:** redesigned Details lets you change enhancements and per-game options before playing, with cheats kept separate. Continue shows four recent saves above a searchable game library; open a game to see its saves.
- **A more comfortable interface:** compact desktop buttons and F11/F12 panels, independent cover sizes for each window, restored gold enhanced cards, and larger centred game titles. Captions default to the bottom, with a top-position option.
- **Jukebox:** returns to the same track and playback position after a game. Get SNDH links to the official archive and guides you through importing a downloaded ZIP.

Windows x64 and Linux x86-64 public builds and signed updates. Enhancements remain game- and edition-specific; some scenes fall back to the original view. Android startup and portable-folder fixes are included in the private source, but Android APK/device qualification remains separate and there is no Android download in this release.

## 1.1.566 — Game fixes and games-first phone mode

- **Chaos Engine:** adds optional Smooth Motion for gameplay, using isolated rendering passes while keeping the original game timing.
- **The New Zealand Story:** preserves smooth-motion history and activates actors visible in the widened side views.
- **Xenon:** reuses identical smooth-motion background subrow draws to avoid unnecessary rendering work.
- **Batman:** adds widescreen support for the Axis Chemicals and cathedral stages of the supported two-disk edition.
- **Library and controls:** keeps companion disk names readable after ZIP extraction, corrects session quit and launcher destination labels, and fixes keyboard input reporting. SemaOS gains improved touch actions and gamepad scrolling.
- **SemaOS phone mode:** games, Continue, Jukebox and Options come first in portrait or landscape. Creator tools are hidden by default and can be enabled under Options → Behaviour. Auto/Phone/Desktop selection is available; existing projects and desktop window positions are preserved.

Windows x64 and Linux x86-64 public builds and signed updates. Android APK/device qualification remains separate; this release does not include an Android download.

## 1.1.565 — Vroom widescreen stability

- **Vroom widescreen:** keeps the side views visible when the dashboard updates independently of the driving scene, fixing intermittent flashes back to the native view.
- **Vroom scenery:** aligns generated tunnel and building endpoints with the widened road. Applies with smooth motion on or off; the original driving physics remain unchanged.
- **Vroom controls:** moves pause from X to right-stick click. Unchanged saved default layouts migrate automatically; custom button layouts are retained.

## 1.1.564 — Vroom and Windows update hotfix

- **Vroom widescreen:** restores WIDESCREEN FIT THE WINDOW in F12 → This game → Enhancements. The FIT-only option was hidden by the combined widescreen selector logic.
- **Vroom track:** removes HIGH RESOLUTION TRACK and ignores old requests for it. Widescreen and smooth motion retain the original track rendering.
- **Windows updates:** reads the live download size while the file is still being written, so the progress bar advances during the download instead of jumping from zero to complete.

## 1.1.563 — Sharper motion, wider games and a tidier library

Changes since 1.1.562. Game enhancements remain optional and depend on the supported disk edition.

- **Smooth motion:** new options for Speedball 2, Cannon Fodder, Turrican II, Wizball, Zynaps, Rick Dangerous II and Lemmings. Xenon and Xenon 2 background scrolling now keeps its sharp pixel detail through the smooth-motion path.
- **Fit your screen:** more games support FIT THE WINDOW, reaching 32:9 where their scenery permits it. Views respect supported game boundaries and retain their HUDs. Vroom gains optional widescreen, continuous high-resolution track detail and smooth motion.
- **Frame generation:** improved handling of sharp motion and Super ST colour, exact source frames, transitions and game-session restarts. CRT effects remain the final display stage.
- **Library:** game editions and companion disks share a main game card. This includes Vroom's data disk, Civilization, Llamatron's memory variants, Bubble Bobble's Extended Screens variant and Nebulus/Tower Toppler. Original disk choices remain accessible; genuine sequels remain separate. Searches work across the grouped entries.
- **Phantasie:** fixes the overworld terrain and mouse pointer, preserves the game's full viewport, and adds optional interface improvements.
- **Compatibility:** more profiles use SemaTor's TOS-compatible machine, including Buggy Boy, Captain Blood, F1 Grand Prix, Deuteros, M1 Tank Platoon, F-19 Stealth Fighter and Blood Money. Fixes also cover disk changes, saved enhancement state and Rick Dangerous II ammunition options.
- **Presentation fixes:** Lotus keeps its widescreen view stable; Buggy Boy's drawing worker and the frame-generation worker restart correctly between sessions.
- **Jukebox:** tunes with no supplied duration display a playback limit, such as "3m limit", instead of presenting that fallback as the song's length.

## 1.1.562 — Smooth motion for Turrican, Rainbow Islands and Xenon; Turrican II at 32:9; an update prompt; options that switch together; a front end that never waits

Changes since 1.1.561. Unless noted, each enhancement is an option that is off until chosen; it is drawn by the game's own code and leaves the game exactly as it was when off.

- **Smooth motion** for Turrican (also in its wide view, and still stopping at a level's edge), Rainbow Islands and Xenon - a picture every ST refresh, 50 a second. Xenon's playfield is also never shown torn with the option on.
- **Xenon:** STEADY SPEED (an even 16.7 frames a second where the ST wobbled) and ST SPEED EXACT. Games whose loop does not wait for the display now hold to the display's own blanks, which also fixed Xenon running 16% fast.
- **Widescreen:** Turrican II reaches 32:9 with FIT THE WINDOW, stopping at a level's edge; The Chaos Engine gets FIT THE WINDOW up to 21:9 width.
- **Frame generation, last in line:** frame generation now works from whatever picture is shown - smooth-motion and widescreen pictures included - so on a fast monitor it adds its in-betweens on top of smooth motion instead of being switched off.
- **Update prompt:** when a newer SemaTor is out, the library and SemaOS say so as soon as they are up, with a few lines of what is new, and offer Update now or Not now. Update now downloads, checks and installs it and opens the new version; Not now asks again at a later start, at most once a day. Never during a game, offline, or with update checks turned off.
- **Options that go together switch together.** Switching on an option that needs another now switches that one on too, and switches off what it cannot run with, with a one-line note saying so - in the library, SemaOS and F12, by keyboard, mouse or pad. Xenon's SMOOTH MOTION turns on STEADY SPEED and turns off ST SPEED EXACT; Toki's SMOOTH MOTION and its widescreen views switch each other off; Out Run's SMOOTH 3D and ST SPEED EXACT likewise; Lombard RAC Rally's WIDE WINDSCREEN turns on HIGH RES ROAD. Switching a needed option off switches off what needs it.
- **Damaged disks:** a disk that cannot be read (a ZIP cut short, an image that does not decode) shows a DAMAGED badge, a plain explanation and, when another copy of the same game reads, "Play <that copy> instead"; a Damaged filter finds them. SemaTor never changes or deletes your files.
- **A front end that never waits:** starting a game, Rescan and adding or removing a folder no longer wait for a library check - even one stuck on a missing network drive - and quitting never hangs on one. Folders list much faster (a 14,500-game folder in milliseconds), covers found for another edition now show on Windows, and cover downloads that GitHub limits stop politely. With a 14,000-game library a rescan takes about a third of the time, a first scan a fifth less, start-up half as long, and scrolling the library is smoother.
- **First start:** an empty library and Games window now say SemaTor comes with no games and show both ways to add yours - add a folder, or copy disks into the games folder and rescan.
- **Smaller screens:** on a first start at 1024x768 or 1280x720 SemaOS arranges itself to fit, with the making tools in one folder; at any size the first Games window opens beside the icons, and a narrow Games window keeps Rescan, the sort and Filters behind a "..." menu.
- **Keyboard and gamepad:** every new control - the graphics backend and reset buttons, their questions, the library's Graphics & reset page, F12's backend switch (now asked in the menu, no pop-up) and the screenshot size - works without a mouse; the first press acts when the focus is already on a control. Back from a game, SemaOS shows the game you just played.
- **Safer files:** settings, music indexes, SemaSynth exports and covers are written to the side and renamed, so a crash cannot leave a half-written file; background work pauses properly while a game runs.
- **Stability:** an audit of the new code fixed 19 rare problems - smooth-motion and widescreen pictures that could read past their buffers, Turrican II drawing an old picture after a save state was loaded, and library checks that could be lost or left paused around a game.
- **Profiles:** Bubble Bobble, Populous II, Another World, Indiana Jones and the Last Crusade, Maniac Mansion, Pirates!, SimCity, Kick Off, Civilization, Starglider 1 and 2, Zak McKracken, Arkanoid II, Gauntlet II and Super Sprint now run on the accurate TOS machine with every option checked.
- **Saves:** save states from earlier versions still load.

## 1.1.561 — Every game shows its picture with OpenGL, Vulkan by default; smooth motion for Strider, Gods and Toki; settings reset

Changes since 1.1.560. Unless noted, each enhancement is an option that is off until chosen; it is drawn by the game's own code and leaves the game exactly as it was when off.

- **No picture with OpenGL, fixed:** with the OpenGL backend - the default on Windows and Linux until now - games played their sound but showed a black picture. They show it again. Vulkan is now the default everywhere, and the first start of this version moves every existing installation to Vulkan once; choosing OpenGL afterwards sticks, and SemaTor still falls back to OpenGL by itself when Vulkan cannot start.
- **Choose the graphics backend and reset to factory defaults:** SemaOS (Settings > System) and the library's Graphics & reset page offer OpenGL or Vulkan (a restart switches), and two resets - game settings, or everything including the look - each confirmed on the page, with the old files kept in a dated backup folder. Your games, library folders, save states, play times, favourites, notes, covers and the Jukebox are never touched; a game-settings reset keeps the backend you chose.
- **F12 no longer crashes** on the Performance HUD row; Vulkan now dims the game behind F11/F12 and draws SemaOS's GEM pointer, as OpenGL did.
- **Smooth motion** for Strider (motion every blank instead of every fifth), Gods and Toki, alongside 1.1.560's games.
- **Widescreen to 32:9:** FIT THE WINDOW for Out Run and Kick Off 2. In Turrican, Toki, Batman and The New Zealand Story the wide view now stops at a level's edge - the original picture moves aside instead of the view showing past the level.
- **Xenon:** INFINITE LIVES and INVINCIBLE; it now runs on the accurate TOS machine.
- **Screenshots** are saved at the ST's real resolution (320x200 for low resolution) by default; F11 > Save / Load > Screenshot size offers "As shown" with filters.
- **TOS 1.62:** SemaTor now reports itself as TOS 1.62 and keeps the running program and the keyboard's shift state where TOS does, so programs that check the TOS version take the right path.
- **Front ends:** clearer library status lines and labels, filter lists that keep keyboard focus, no doubled library folders, and settings, favourites, play times and folder lists that are never replaced when they cannot be read; the library's old "Reset window layout" button, which actually reset every setting, is gone.
- **Stability:** wide pictures up to 32:9 in every widescreen game are held safely, and a number of rare crashes and races found by an audit are fixed.
- **Profiles:** Captive, Damocles, Defender of the Crown, Hunter, Last Ninja 2, North & South, Lombard RAC Rally, Nebulus, Oids, Mega lo Mania and Falcon (F16.IMG) now run on the accurate TOS machine with every option checked.
- **Saves:** save states from earlier versions still load.

## 1.1.560 — Smooth motion, widescreen to 32:9, separate music and effects; SemaTor stays open when something fails

Changes since 1.1.559. Unless noted, each enhancement is an option that is off until chosen; it is drawn by the game's own code and leaves the game exactly as it was when off.

- **Smooth motion:** a new SMOOTH MOTION option draws pictures in between the game's own frames - scenery and characters placed part of the way to the next frame, drawn by the game's own drawing code - for The New Zealand Story, Batman - The Movie (platform levels, the Batmobile and the Batwing), Xenon 2 and Sensible Soccer. Anything that appears, vanishes or jumps is shown on the game's own frames. Lotus gets real extra frames: 50 frames a second for one player and in two-player races.
- **Widescreen to 32:9:** FIT THE WINDOW fills the window's shape, up to 32:9, for Batman (now including the Batmobile and the Batwing), Lotus, The New Zealand Story, Sensible Soccer, and new 16:9 / 21:9 / FIT views for Toki and Turrican. The side strips now always belong to the frame on screen (they could be a frame ahead), and Lotus and Sensible Soccer can put their HUD at the screen edges.
- **Separate music and effects:** Toki, Turrican, Batman and The New Zealand Story play their music and sound effects at the same time without one cutting into the other; Batman no longer makes you choose between music and effects.
- **Speed and cheats:** steady speed, FAST and ST SPEED EXACT options for Lotus, The New Zealand Story (FAST 25 fps), Batman (including the vehicles) and Sensible Soccer (a 2x boost by default); infinite energy and time for Batman; cheats for Toki and Turrican.
- **Lotus presentation:** RACE VIEW ONLY (one player, the race alone) and GARAGE PICTURE in a corner.
- **Filters:** every SemaOS games window and folder, and the library, can be filtered - Cheats, Enhanced, Widescreen, publisher, year, genre, format, played, favourites - quickly even with 14,000 games. A Cheats icon on the desktop in both styles; the library's side panel shows saves and notes.
- **Stability:** a crash now leaves a report in support.log (kept as support-crash.log at the next start) instead of closing silently. Every other reason a game session ends is written down, and SemaTor returns to the library instead of closing. Background work (covers, scans, music) pauses while a game starts and runs. The library and SemaOS retry instead of closing or blocking when the window, the graphics device or a slow network drive fails, and brief graphics-device losses are retried.
- **Disks that now start or get further:** a .zip opened directly (command line, Open with, drag and drop); program names with a colon on Automation and other menu disks; Automation 169 (Fusion); Spectrum 512 (and its keyboard); Atomic Disk 1's reboot; The New Zealand Story's one-disk crack; the Strider half of Black Tiger & Strider; GEM programs installed on the desktop start with their document; 3D Construction Kit II and other Setscreen users. After a disk's AUTO programs, SemaTor now does what TOS's desktop does: a folder program starts only when DESKTOP.INF names it, or when it is the disk's only program after helper-only AUTO programs.
- **Profiles:** about 30 older profiles - Xenon 2, Speedball 1 and 2, Rainbow Islands, Lemmings, Gods, Turrican II, Dungeon Master, Chaos Strikes Back, Kick Off 2, Populous, IK+, Elite, Prince of Persia, Monkey Island, Out Run, Stunt Car Racer, The Chaos Engine - now run on the accurate TOS machine with every option checked, and more disk editions of profiled games get their profile (the French and German Kick Off 2 cracks, Dungeon Master v1.0, the Turrican demo with its own identity).
- **Saves:** save states from earlier versions still load.

## 1.1.559 — Widescreen Batman, New Zealand Story, Sensible Soccer and Lotus; library folders in SemaOS; many more disks start

Changes since 1.1.558. A second check of a large ST collection found most of these; each fix was compared against working disks before it went in.

- **Widescreen:** Batman - The Movie (both platform levels), The New Zealand Story, Sensible Soccer and Lotus Esprit Turbo Challenge (one- and two-player races) get 16:9 and 21:9 views. The extra picture at the sides is drawn by each game's own code - real scenery and live enemies or players, not stretched or invented - and with the option off the games run exactly as before.
- **SemaOS library folders and rescanning:** add and remove game folders in Settings > Library or from Explorer (Add to library), and rescan with F5 or the Games window's Rescan button. New disks appear while the check runs, the taskbar shows its progress and a note says how many were found. A check interrupted by starting a game carries on afterwards. On Windows a folder can no longer be added twice in different letter case.
- **Starting a game from SemaOS:** a choice of hand-over in Settings > Behaviour > When a game starts. Sunset hand-over (the windows dissolve into the retro scene and the game's disk sets in front of the sun), GEM drive (the disk slides into an ST drive in a GEM window) or Title card; Match the desktop, the default, picks the sunset on the Retro themes and the GEM drive on the GEM style. They follow the desktop's colours and play while the game boots, so starting is no slower; a key or click skips them. The start-up screen is now drawn at the window's full resolution.
- **Disk cards in the library:** the library now offers SemaOS's disk labels - cover art, a blue disk with a printed label, or a hand-written marker-pen label - drawn the same way in both, from one shared setting. The library's side panel also shows how often and how long a game was played and which disk of a set it is.
- **Games that now start or get further:** Turbo Out Run, Lotus Turbo Challenge II, Barbarian (Palace, both builds, including The Ultimate Warrior), F-16 Combat Pilot, Asterix in the Dungeons of Doom, Super Hang-On, Alternate Reality - The City, Hard Drivin' and Dungeon Master v1.0 (the cracked editions that keep the game in memory across a reset), Bivouac, Black & Mortimer, Livingstone 2, Pacman on E's and Automation 131.
- **Menu disks:** menus that hide their games behind names with a colon (:RANGER.PRG) start them now - Rocket Ranger from Automation 184 among about 50 such disks; menus that keep packed game files beside their menu program boot again; Automation 200's menu no longer crashes when the mouse moves.
- **Robocop** no longer slows to a crawl at its disk-2 prompt.
- **GEM programs:** fewer GEM calls are refused, and dialogs answer the keyboard and mouse as TOS's do; The Colonel's Bequest shows its menu bar.
- **Cheats and speed:** infinite lives for Strider, Rick Dangerous II (also bombs and ammo) and The New Zealand Story; Strider gets FAST (12.5 fps) and ST EXACT speed options. Steady speed now measures game frames correctly in games that wait for the frame in a loop (Wizball).
- **Profiles:** a game with a profile now runs on the same accurate TOS machine as a game without one; the older profiles keep their tuned setup until each is checked. The Turrican II playable demo is no longer listed as Enhanced.
- **Saves:** save states from earlier versions still load.

## 1.1.558 — More disks start, and a Cheats category

Changes since 1.1.557. This release also includes 1.1.556's and 1.1.557's changes (stereo sound, the friendlier Jukebox and experimental frame generation, which remains optional and off by default).

A check of every disk in a large ST collection found these, and each fix was compared against working disks before it went in.

- **Menu disks that run their menu from AUTO:** disks whose only program is in the AUTO folder behind a boot sector now start their menu, as on an ST. Many Automation menu disks showed nothing before.
- **Games that unpack onto a RAM disk:** some loaders unpack a game to a drive they create themselves and start it from there. These now run - among them Illusion, DragonForce, The Light Corridor, Bubble Bobble and Spy vs Spy 3 from compilation disks, Asgard and Alphamax.
- **Raster timing:** the raster timer now fires at the end of each displayed line, as the ST's does. Colour splits are steadier and effects that follow the picture beam work.
- **Keyboard chip timing:** Artura no longer freezes on its first screen.
- **Floppy start-up:** Archipelagos (both releases) gets past its loader.
- **More games that now start:** 10th Frame, Advanced Rugby Simulator, Advanced Ski Simulator, Amaze, and programs built with the Alcyon C compiler now end cleanly.
- **GEM programs:** a program that opens its graphics with unusual settings now draws (Automation 039's Poker shows its message, Autoduel's menu its border).
- **Cheats category:** a game whose profile has only cheats now shows a lilac CHEATS badge and sits in its own Cheats category, so it is no longer listed as Enhanced.
- **Saves:** save states from earlier versions still load.

## 1.1.557 — Stereo sound and a friendlier Jukebox

Changes since the experimental 1.1.556 prerelease.

**Experimental manual prerelease. SemaTor 1.1.555 remains the stable release.** It includes 1.1.556's experimental frame-generation changes, which still have the known issue described under 1.1.556.

- **Stereo for ST music:** Sound > Stereo spreads the ST sound chip's three voices across the speakers. Auto keeps bass, drums and sampled sounds centred and places the melody voices left and right; Classic A-B-C and A-C-B are the traditional layouts. Stereo width sets how far apart they sit. Off, the default, is the original mono sound, unchanged.
- **Mono-compatible:** a stereo layout only moves voices between the speakers; mixed back to mono it is the original sound.
- **Amiga blend:** the Amiga plays each voice fully left or fully right. Sound > Amiga blend mixes some of each side into the other, so a melody is not alone in one ear. Off, the default, is the original.
- **Jukebox stereo:** Stereo and Amiga blend buttons for YM, SNDH and Amiga tunes, remembered between sessions.
- **Songs in the archive:** a tune with several songs opens in the list with one click, showing every song - with its name and length when the file includes them - so any song is one click away. Click the tune again to close it.
- **Sorting everywhere:** every Jukebox list, Favourites included, sorts by its column headings; click a heading again to reverse the order.
- **Tidier Jukebox:** the sound options sit together, duplicate buttons are gone, and Scan A/B is retired - inserted disks are still checked for music automatically.
- **Per-game stereo profiles:** a game's profile can choose its own layout, and can place sound effects at their on-screen source once that game has been researched.

## 1.1.556 — Experimental frame generation and Fire and Ice music

Changes since the previous public release, 1.1.555.

**Experimental manual prerelease. SemaTor 1.1.555 remains the stable release.**

- **Fire and Ice in Jukebox:** Import the supported two-IPF Amiga disk ZIP to add 23 tracks. Imported tracks are cached for later playback; the original disks are preserved. This adds verified Fire and Ice support, not support for every Amiga music format.
- **Experimental frame generation:** Revised visibility handling improves the captured Turrican II rifle and character breakup when moving past scenery. This is a candidate improvement, not a complete fix for frame-generation artifacts.
- **Known frame-generation regression:** The focused 396-case detail test changes from 13 baseline failures to one new crossing failure, with two extra sampled foreground pixels. The remaining failure is disclosed rather than counted as a pass; animated objects and overlapping scenery can still show artifacts.
- **Small gradient correction:** Reliable motion can now transport subtle gradients instead of holding nearly identical endpoint colours. Known-motion tests show a correction of at most one colour level; the captured real Turrican II pair was unchanged. This does not establish a fix for the reported bridge or sky flicker.

You must supply your own supported game disks. No game artwork or music is bundled.

## 1.1.555 — Jukebox audio hotfix

Changes since the previous public release, 1.1.554.

- **Audible imported Amiga music:** Fixed silent playback of supported Turrican II Amiga tracks in SemaOS Jukebox. Stereo output and volume now work correctly, including for tracks already imported.
- **Clear playback limits:** Imported Amiga tracks now show “7m limit” or “3m limit” in Music and Favourites. These are playback windows, not measured song lengths.

## 1.1.554 — Rendering efficiency, Turrican II and disk music

Changes since the previous public release, 1.1.553.

- **More responsive presentation:** Supported Vulkan views can present completed frames during longer CPU ticks, without changing the game's instruction timing.
- **Less work per frame:** Reduced repeated screen capture, image conversion and uploads. Vulkan reuses unchanged ST pictures and prepared wide-view textures while keeping palette changes, CRT effects and recovery working.
- **More efficient frame generation:** Vulkan Frame Blend and supported fades can stay on the GPU. NVIDIA frame generation and its software assistance do less repeated work, and Turrican II's wide view prepares the displayed phases as needed while retaining its HUD and water detail.
- **Lighter CPU and run-ahead work:** Reduced interpreter bookkeeping and the cost of saving and restoring prediction state. Existing instruction timing and save-file compatibility are retained.
- **More Turrican II artwork:** Added scenery for all three flying stages, animated panels in the first flight, the ship and shield, further enemy and boss parts, and the remaining custom vertical, gate and final-boss pieces. These use artwork from your own verified Amiga disk at normal and wide widths.
- **Independent Amiga sounds:** Action effects and pickup voices now have separate playback. Optional positional Amiga effects and voices follow their on-screen sources; music retains its original stereo mix and ST fallback sounds remain unchanged.
- **Music from inserted disks:** SemaOS Jukebox checks newly inserted ST disks for supported YM/SNDH music, with Scan A and Scan B for manual retries. Imported tracks remain available after ejecting a disk or restarting.
- **Turrican II in the Jukebox:** Insert a supported Turrican II Amiga IPF, or a ZIP containing it, to add the title and ten stage selections. Tracks use the existing transport and volume controls, with theme-matched import/status controls and safe cache removal.

Your original disks remain untouched, and no game images, artwork or music are included. Amiga Jukebox support initially covers the verified Turrican II edition; its listed durations are playback windows rather than measured song lengths. Unmapped artwork keeps its native fallback, and Turrican II retains its original gameplay timing.

These changes reduce verified processing and transfer work. They are not a guarantee of higher frame rates or perfectly even physical-display pacing. Windows continues to need broader real-machine testing.

## 1.1.553 — Turrican II bridge fix

Changes since the previous public release, 1.1.552.

- **Moving bridge artwork:** Fixed dark rectangles beneath the moving bridge in Turrican II when Amiga artwork is enabled. The bridge’s sky fill now matches the enhanced scenery, while its other pixels retain their original artwork. Applies to both first-world stages and normal/widescreen views.

## 1.1.552 — Expanded Turrican II artwork

Changes since the previous public release, 1.1.551.

- **Expanded Amiga scenery:** Turrican II now uses artwork from your Amiga disk across all eight walking stages and the first flying stage’s static scenery, with normal, 16:9 and 21:9 views.

- **Enemies and power-ups:** Added 382 mapped actor pose slots across 60 banks, including all 11 shared pickups, enemies and selected boss parts. Matching Amiga poses follow the original animation slots; hit flashes retain native rendering.

- **Separate effects and voices:** Amiga action sound effects and spoken pickup announcements have independent switches. Existing effects settings retain action sounds; voices start off until selected. Music remains separate and keeps its switching continuity.

- **Experimental coverage:** Custom bosses and unmapped secondary parts, the flying ship, animated flying terrain and the other two flying stages’ terrain still use ST artwork. Original 25 Hz gameplay remains; the withdrawn 50 Hz mode stays disabled.

## 1.1.551 — Turrican II hotfix

Changes since the previous public release, 1.1.550.

- **Original gameplay timing:** Removed the experimental Turrican II 50 Hz option after reports of broken player movement and animation. The normal 25 Hz mode remains. Older enabled settings cannot reactivate the experiment; an active old save returns to normal timing at a safe frame boundary.
- **Music that carries on:** Switching between ST and Amiga music now keeps the companion soundtrack advancing, so switching back to Amiga music continues instead of restarting. Track changes still follow the game. Loading a saved state continues to restart the mapped Amiga tune.

- **Cleaner Amiga artwork:** Corrected sprite transparency in the extended view so shots and moving enemies no longer bring rectangular patches of ST background through the Amiga scenery. Native sprite colours and gameplay are retained.
- **Stable title borders:** Run-ahead now restores the captured screen borders with the predicted state. This fixes the title picture jumping between bordered and unbordered sizes with Crop black off. CRT sizing also accounts for opened borders before fitting the picture inside the bezel. Ordinary save/load and rewind still discard future border pixels.

## 1.1.550 — Release-note presentation

Changes since 1.1.549.

- **A familiar welcome:** The update page returns to the shaded two-column cards, full-width header and prominent version badge. Retro follows the original purple styling and selected palette; GEM uses polished silver-grey surfaces.
- **Every missed update:** Each version retains its own page, with Back, Next and Skip all, saved progress and scrolling for longer notes. Small windows use a single readable column.

## 1.1.549 — Rendering, music timing and clearer updates

Changes since 1.1.548.

- **Turrican II Amiga music:** Removed a duplicate sequencer update that made the title music play too fast without raising its pitch. The original audio interrupt now controls this tune; gameplay speed and the other music banks keep their own timing.

- **NVIDIA frame generation:** Fixed a GPU resource-lifetime bug when games switch between normal and opened-border picture sizes. It could leave games such as Turrican II and SWIV black with invisible menus.

- **Consistent CRT picture:** Original and generated frames use the same continuous CRT filtering, keeping the selected tube softness when frame generation is enabled or disabled. Turrican II also uses matching source scaling for native and generated frames, with corrected CPU-generated cropping and HUD filtering.

- **Display recovery:** If Vulkan fails during a game, SemaTor switches to software rendering for the rest of the run, keeping the game state and menus available. Saved renderer preferences are retained.

- **Updates at a glance:** Individual changes have separate cards with clear titles, a version badge and theme-matched colours. Retro uses rounded cards; GEM keeps its square styling. Older catch-up pages are split into readable items too.
- **Better use of space:** A lone item fills the available width. Full notes remain scrollable, with Back, Next, Skip all and remembered progress.

## 1.1.548 — Engine reliability and Turrican II options

Changes since the previous public release, 1.1.547.

- **Safer GEMDOS file handling:** Closing a direct device handle no longer writes outside the handle table. Closing a redirected standard handle restores its normal device and releases the file when its last binding closes.
- **Faster file reads:** Small sequential GEMDOS reads keep file buffering instead of repeatedly seeking to the end and back. Shared handles, read/write alternation and oversized read-to-end requests keep their existing checks.
- **Floppy saves:** XBIOS can write ordinary STX sectors and read them back, including requests crossing a side boundary. Protected, damaged or ambiguous sectors are refused before either disk representation changes. Partial BIOS writes now invalidate the affected disk cache even if a later sector fails.
- **Safer disk-save files:** Identical edits to different disks are saved independently. Failed writes are retried, and a failed replacement keeps the previous save. Mounting or ejecting a disk flushes pending changes; temporary disk probes preserve the original save state. Corrupt save sector numbers are rejected. Original disk images remain untouched, and periodic save checks compare each sector once instead of twice.
- **Inserted disks remember saves:** Disks inserted later in the game, including drive B, now restore and retain that game's disk changes. STX restoration updates both disk views. Starting another game clears the previous game's binding.
- **Rendering reliability:** Vulkan reports failed texture operations correctly with SDL3 and rejects textures belonging to another renderer before accessing their resources.
- **Boxed release notes:** What's new uses cards again in both Retro and GEM, with two columns where space permits. Missed-release pages, scrolling, Back, Next, Skip all and remembered progress remain available.
- **Targeted compatibility refresh:** The internal disk-compatibility revision advances for these foundation fixes. Previously unreadable or no-startup disks are reconsidered; successful cached identities are retained.
- **Compatibility corrections:** More accurate CPU bus/address errors, supervisor and callback context, GEMDOS process loading, cached BIOS disk geometry and classic AES resource calls. Bounded tests now reach play in Pac-land, The Immortal and Super Cars, and an animated Dragonflight intro; these are not full-game compatibility guarantees. Ranarama's initial crash is fixed, but its later display still needs work.
- **Rewind repaired:** Restored CPU/device state, timer origins, scheduler and audio resynchronisation now agree with the saved timeline. Rewind storage boundaries protect disk writes, and the actual application save/rewind controls have regression coverage.
- **Safer IPF decoding:** Malformed gap recipes are rejected before they can write outside the track buffer. Companion imports have bounded decoding work.
- **Turrican II companion media:** Optional Amiga music and separate effects/voices use your own verified companion disk. Optional first-level artwork provides Amiga scenery and player poses at normal and wide widths. No game music, artwork or disk images are included; original ST sound/art remain available, and water effects are independently selectable.
- **Experimental Turrican II timing:** An optional first-stage 50 Hz mode updates supported movement and projectiles at 20 ms intervals. It remains guarded and off by default; full-campaign, boss completion and later-stage compatibility are not certified. Companion music restarts its tune after a state restore rather than restoring the exact sample phase.

## 1.1.547 — Smoother SemaOS and desktop music

Changes since the previous public release, 1.1.546.

- GEM folders now use shaded grey artwork matching Explorer, with a small label plate and a contents mark. Desktop and nested folders share the same scaling and hover treatment.
- The menu-bar player and update status use smooth anti-aliased symbols and readable states in both Retro and GEM. Retro button outlines are also anti-aliased to match the desktop artwork.
- Live music spectrum bars sit at the bottom-right of the desktop, behind icons and windows. They follow Jukebox audio, fade when paused or muted, and use the selected Retro palette or a restrained GEM style. Settings > Appearance includes a saved on/off option.
- SemaOS does less background work: window coverage is calculated at window edges rather than every scanline, shadow blur tables are reused, and music spectrum analysis pauses when the visualiser is disabled, covered, muted or no longer on screen.
- The desktop's Bin is now named Trash, matching English TOS. Searching for Bin still finds it; its contents and saved layout are unchanged.
- Updating across several releases shows each missed release in order, with Back, Next and Skip all. Long notes scroll, and completed pages are remembered if you leave before finishing. The notes are bundled for offline reading.

## 1.1.546 — Interface scaling hotfix

**Changes since the previous public release, 1.1.545.**

- **Vulkan interface scaling fixed:** at 75% on a 3440×1440 desktop, SemaOS needs a 4586×1920 drawing surface. That exceeded a fixed 32 MiB upload buffer and stopped the renderer. Upload memory now grows to fit large canvases, including 4K desktops, and is reused safely after the GPU finishes each frame.
- **Large uploads remain intact:** multiple texture uploads in the same frame retain separate storage. The change also covers shared upload storage used by game rendering and CRT effects.
- **Settings and library cache stay intact:** this hotfix keeps your chosen theme, scale, desktop layout and cached disk identities. The internal disk-compatibility revision remains unchanged because disk-loading behaviour has not changed.

## 1.1.545 — Faster libraries, scoped artwork and Linux startup

**Changes since the previous public release, 1.1.544.**

- **Linux startup fixed:** removes an accidental AVX-512 / x86-64-v4 requirement introduced by the build machine's startup libraries. Builds now target baseline x86-64, including SDL and the updater. Normal operating-system and driver requirements still apply.
- **Keep your library cache:** product updates retain known disk identities, including migration from 544. A separate internal compatibility revision retries unreadable or no-startup disks after relevant disk/core changes; UI and music updates do not trigger that retry. Background folder checks still find additions, deletions and edits, and manual full Rescan remains available.
- **Large-library metadata:** collection overrides are read once per collection during a scan instead of reopening and parsing the same file for every disk.
- **Artwork for one window:** right-click a SemaOS game window or a game inside it and choose Fetch artwork for this window. Choose only missing artwork or replace existing fetched artwork; custom covers stay intact. The request respects search, includes offscreen titles and compilation contents, and shows its title count before starting. Both Retro and GEM use their own prompt styling.
- **Less idle CPU use:** SemaOS waits for input when it has no frame to present, avoiding a busy loop after a previous vsync measurement.
- **Safer music recording:** SemaSynth writes WAV files on a worker rather than in the audio callback. Write failures and queue overflow stop recording with a visible error; incomplete files remain separate from finished recordings.
- **Faster app browsing:** Workshop reuses directory listings until the disk or folder changes. SemaSynth reuses unchanged song headers and keeps the selected song when the list reorders. Windows song lists use the metadata already returned by directory enumeration.
- **Jukebox stability:** fixes allocation-failure handling while growing track metadata.

The expanded creative tools, embedded playtests, desktop organisation, scaling and both themes from 544 are retained. Linux x86-64 and Windows x64 ZIPs and signed in-app updates are supplied; games, saves, settings and custom artwork are preserved. No game disks or new Android/macOS binaries are included.

Validation covers generated large libraries, cache migration and selective retry, recording failures, both artwork-dialog themes, Linux and Windows under Wine. Baseline and Zen 3 CPU emulation supplement the Linux startup checks; the reported physical Ryzen 5800X and native Windows hardware are not available locally.

## 1.1.544 — SemaOS studio and desktop update

**Changes since the previous public release, 1.1.538.**

1.1.544 brings the expanded SemaOS creative tools, embedded playtesting, desktop scaling, themes and reliability work developed across builds 539–544 into one public update. The Windows interface fix from 538 is retained.

### SemaOS desktop, scaling and themes

- Whole-desktop percentage scaling keeps text, buttons, borders and icons together. Settings offers 75%, 100%, 125%, 150%, 175% and 200%; Ctrl+/− adjusts by 5% and Ctrl+0 resets. These shortcuts also work while app editors have focus. Smaller windows apply a fit limit, shown in Settings, to keep controls reachable.
- Small, normal and large desktop icons have consistent label placement, wrapping and spacing. Reflow preserves saved icon positions and also handles custom folders and game shortcuts.
- Settings is reorganised into Appearance, Display, Behaviour and System, with persistent navigation and scrollable content.
- Violet, Teal, Amber and Crimson Retro palettes now cover controls, windows and the animated sky, sun, mountains, stars and grid. GEM retains its own Atari-style typography, light windows and green desktop.
- Buttons, fields, window controls, menus, taskbar and scrollbars have consistent hover, pressed, selected and disabled states in both styles. Labels fit their controls, narrow toolbars wrap, and smaller app windows remain usable.
- Folder renaming supports selection, clipboard shortcuts and caret movement; renamed items stay visible. Folder contents scroll below their search bar, with a visible scrollbar and more room at the minimum window size.

### SemaPaint and disk artwork

- The 320 × 200 editor gains quieter 8/16/32-pixel grids, independent snap, selection/cut/copy/paste, flips, rotation, colour replacement, improved undo/redo and corrected ST/STE palette editing. Grid and snap sizes refer to image pixels; drawing guides are not exported.
- Browse supported artwork on the selected game disk, a drive or the Workshop disk. Edit PI1, NEO and recognised raw screens, then save into a new named disk copy while preserving the original disk and unrelated files.
- Inspect unpacked planar artwork inside ordinary disk files using a chosen byte offset, dimensions, one/two/four planes, three planar layouts and an optional palette offset. Writes are restricted to the selected file bytes in the new disk copy.
- Snapped selections cover the intended tile without an extra pixel. Paint strokes finish correctly on mouse release or focus loss, including when there is no final motion event.

### Maker: larger intros and games

- Save named projects containing artwork, settings and embedded music, with undo/redo and complete generated 68000 assembly that reassembles to the exported program. Builds create separate ST disk images.
- Intros support up to eight editable scenes, individual backgrounds, scrollers, cut/fade/reveal/palette-cycle effects and four moving sprite layers per scene.
- Games support up to eight levels, a 20 × 12 tile playfield, walls, hazards, collectibles, patrols, exits, timers, lives and three objective types. The playfield uses 192 lines, leaving eight for the HUD.
- Edit sixteen 16 × 16 assets with up to four animation frames each, and exchange backgrounds and sprite selections with Paint. The larger preview, scrolling controls and corrected file-picker input improve editing on smaller windows.

### Program Lab and embedded playtesting

- Open assembly source directly and start from four editable examples. The editor follows the caret across long lines, preserves syntax colours and reports unreadable or oversized source files. Builds use their own disk without disturbing Workshop edits.
- Maker and Lab offer **Build & playtest** inside a movable SemaOS window. Create > Playtest also opens disk copies, so editors stay available while the program runs.
- Pause, step one frame, stop, or rebuild and restart. Test ST 512 KB, ST 1 MB and STE 1 MB presets. Each session has its own working disk copy and data directory.
- Inspect and change Maker game lives, score, timer and player position. Lab can expose up to sixteen unsigned byte, word or long values through `live_` declarations. Compatible edits to those source values can be applied while the program runs; other code or layout changes require rebuild/restart.
- Click the game picture to capture keyboard, mouse and controller input; Ctrl+Esc or a click outside returns control to SemaOS. Game colours remain intact in both themes, guidance stays readable, and stopped inspector values are labelled and read-only.

### Disk Workshop, files and everyday apps

- Workshop gains a direct file picker, nested folders, file import/replace/move/rename/delete, recursive extraction and undo/redo. Invalid directory links, cross-linked chains and failed full-disk edits are rejected without changing the working disk.
- Explorer keeps complete filenames and handles larger lists, with path entry, search, history and sorting. Documents searches nested folders; Pictures exposes older screenshots and Continue retains more saved games.
- Notes adds selection, find, word wrap, copy/cut and export. Viewer adds search, wrapping, text size and image zoom, and keeps disk context when sending artwork to Paint.
- Code Reader adds bookmarks, line copy and routine navigation, and rejects malformed PRGs. Help adds search and contents; Console adds export and horizontal navigation.
- Jukebox gains named playlists, reordering and available-song playback. Missing tracks stay listed, and removing a playlist entry leaves the music file intact. Naming, scrolling and navigation fixes keep all 32 playlists reachable.
- SemaSynth saves report failures and avoid filename collisions. Keyboard notes release correctly after app or host focus changes, while intentionally latched Hold notes remain held. GEM keeps distinct channel colours.
- Details, Statistics, Jukebox and Synth fit smaller windows more reliably. Hardware Check keeps each run's configuration fixed and improves cancellation, report readability and incomplete-result handling. Machine and Video panels scroll, with Windows system-settings links.

### Reliability and interaction fixes

- Maximised windows follow desktop size and percentage scaling while retaining their restore size. Closed window slots can be reused without corrupting window order; reaching the 40-open-window limit produces a clear message.
- Saved layouts reject unsupported views and overflowing numbers. Desktop shortcuts preserve long paths. Deeply nested folders cannot be moved into their descendants, and damaged parent links recover items onto the desktop.
- Losing host focus releases transient drags and input cleanly. Shared shading respects clipping; empty artwork and music lists open safely.
- Find has clearer titles and context, includes Playtest and Interface scale, and opens the relevant Settings page. Find, update status and clock fit together on smaller desktops.
- Fixed reversed Notes/Console scrollbar dragging, unscrollable code/source pickers, long-line filtering, blank overscroll and overlapping controls. Failed saves retain edits, with improved recovery and exit checks across the creative apps.

### Updating and current limits

Windows x64 and Linux x86-64 public preview. The release provides both platform ZIPs and signed updates for the existing in-app updater. Settings, saves, artwork and library data are preserved. No game disks or new Android/macOS binaries are included.

Disk-art editing requires supported standalone pictures or known unpacked layouts; arbitrary compressed/protected graphics still need specific decoding. Live editing is limited to supported values. Automatic ST-to-STE conversion, general code hot reload and Windows/Linux game exports are not included.

Verified on Linux and Windows under Wine, including creative workflows, both themes, scaling, embedded playtests and signed update packages. Native Windows graphics/audio hardware testing remains outstanding.

## 1.1.538

Fixes black panels and unreadable text in SemaOS and the library on Windows. The fix also applies to other affected rendering backends and remains active after changing the interface scale.

## 1.1.537

Elite v1.01 on SuperGAU Compilation 386 gets its own profile: SemaTor tells it apart from Elite v1.3, which uses the same loader, and switches to the right options when the game is in memory. Two builds that share an options file keep each other's saved settings. 99 profiles for 75 games.

## 1.1.536

More disks run: a disk whose first file table is damaged is read through its second copy (Vectronix 910), a disk's shape comes from its boot sector when the rest is not a filesystem (SuperGAU 521), and a menu's chosen game loads right above the menu as on an ST (Blue Software 19, A-Ha Menu, Vectronix 745, Circus Games). Keyboard checks take an ST's time, so games that time their screens by them show them for as long as they should (Out Run's title and hall of fame). A save state made with a game's second disk in drive B loads in a new session and puts that disk back by itself (Gods). Profiles can tell apart two builds of a game behind the same loader (Elite v1.3 and v1.01).

## 1.1.535

Profiles: 12 new profiles cover more versions of the profiled games - Chaos Strikes Back, Stunt Car Racer on the E.M.T. compilation, Elite v1.01, F-19 v1.02, Kick Off 2 v1.4e, Starglider [a], Captain Blood (Mindscape), Hunter (Replicants), Populous II (D-Bug 078), Llamatron's menu-disk builds and Time Bandit 0.96b - and every profiled game's other editions were checked and fixed; 98 profiles for 75 games in all. A program asked for with its folder starts exactly that file (a compilation with two programs of the same name). Disk sets lettered A, B, C change disks by themselves like numbered ones (F-19 Europe). A save state that needs another disk now says which drive it wants.

## 1.1.534

- **More game options:** Game options and cheats beyond the 16th in a profile now work, including Wizball's US edition cheats.
- **Programs find their files:** Programs opened from SemaOS or a compilation start in their own folder.
- **Profiles at the right time:** A profile recognised through a launcher or menu waits for the game itself before applying.
- **Consistent profiles:** Profiles load in the same order everywhere.
- **ST-compatible file reads:** Files with a disk chain shorter than their listed size open as on an ST, including custom Dungeon Master dungeons.
- **Cleaner startup:** Running SemaTor with --help no longer creates a data folder.
- **Out Run:** Widescreen stays on beneath the in-race menu. The title loads in about 15 seconds instead of 41. On a gamepad, Y starts a race or opens the menu, and the right stick pauses.

## 1.1.533

Picture: SUPER ST COLOUR (F12 > Picture, per game) shows the game at 2x, 3x or 4x its pixel count: every original pixel stays, and the new pixels between two close colours take their mix, so dithered shades turn smooth while outlines and text stay sharp - on every resolution, including widescreen views. It replaces the old dither blending and smoother-gradient options. Frame generation now works at any picture size and in every mode (CPU, GPU, NVIDIA optical flow): widescreen views, medium and high resolution, opened borders and Super ST colour all get in-between pictures. AUTO HDR for the CRT cabinet turns ordinary pictures into HDR highlights on an HDR display. Colours changed in the middle of a line (Spectrum 512 pictures) appear where they belong. The CRT picture no longer softens when the F12 menu is open, while paused or in widescreen views.

Games: Enhancement profiles now cover 86 versions of 69 games - see the new list of every profile and the disk it was made for on the website. Out Run: widescreen 16:9 and 21:9, smooth 3D at 25 or 50 fps, the radio and the engine together, and the joystick works from the start. Blood Money: disk 2 goes in by itself and a second gamepad is player 2. Widescreen views for Lemmings, Kick Off, Kick Off 2 and Oids. Newly working or fixed include Civilization, SimCity, Damocles, Starglider 2, Stunt Car Racer, Pirates!, North & South, Defender of the Crown, Deuteros, Llamatron and The Chaos Engine's status panel. Multi-disk games get their next disk automatically in many more cases, a save state made on a game's second disk loads in a new session, and F12 > Disks offers a blank disk for games that save to one.

Library: When a game has several versions, SemaTor starts the one its profile was made for. The Enhanced shelf shows enhanced games kept in zips and games with cheats only. Game options and cheats are remembered reliably (they could be forgotten when a game loaded at another address), and options can be on by default.

SemaOS: A Create menu with new tools: SemaPaint (an ST pixel editor), the Maker (turn a picture, a song and a scroll text into a real Atari ST intro or a small game disk), the Code Reader, a Hardware Check that tells whether a disk would run on a real 520 ST, 1040 ST or 1040 STE, and Statistics. SemaSynth exports WAV, YM, SNDH and MP3. A second look for SemaOS in Atari's own GEM desktop style (Settings > Style). Surprise me picks a random game.

Fixes: SemaTor no longer freezes when a widescreen view is switched on with NVIDIA optical flow, and a game no longer stops when the F12 menu stays open. The VERY FAST disk loading setting is removed - games could crash on it; FAST remains.

## 1.1.532

Compatibility: hundreds more disks start or show their picture. SemaTor's 68000, floppy drive, interrupts and TOS now behave much more like a real ST - boot-sector entry registers, bus-error status, Supexec, the AUTO folder's load address, I/O access times and wait states, VBL and HBL interrupt timing, exact divide timing, DMA and WD1772 details, GEMDOS memory and wait behaviour - each measured against a reference. Newly working include the Medway Boys and Cynix protected menus (Dizzy, Creatures, Mean Machine), many Fuzion and Automation menus, OXYD on SuperGAU 355, 1st Division Manager, Marble Madness and Special Forces.

SemaOS: it no longer crashes after a while when SemaSynth and the Jukebox have both played (a tune ending shut the sound down under SemaSynth), or when you seek in a YM tune. Also: pad A opens desktop folders and icons, Compilations browse with the keyboard, taskbar buttons shrink instead of vanishing, minimised folders reopen, Details > Music shows exactly the game's tunes, saves reload for the selected game, a failed resume says so, per-game notes, and many smaller fixes.

## 1.1.531

Jukebox: tunes from the SNDH archive play again. The index kept the archive's old location, so after SemaTor was moved or installed elsewhere every tune "could not be read or unpacked" - the Jukebox now follows the archive to its new place (User/sndh or a games folder), and a missing archive is reported as missing.

## 1.1.530

SemaOS with a gamepad: the D-pad moves a focus over everything, A opens or starts, B goes back, X details, Y favourite, LB / RB switch windows, Start the menu, the right stick scrolls and its press opens a game's menu. A hint when a game waits on its title for one input. What's new after an update, with Restore my previous look. Report a problem from a game's menu. Details gathers the play count and time, the saves with their pictures, your notes, the enhancements and the game's music. New shelves: recently added, most played, never played. Next disk for games on several disks (F11 Disks, F12 Session). The joystick in the mouse port fires with the right button. Saves of disks that boot from their boot sector show in the library and Continue. Return to Genesis: Return, then 1 or 2, starts a game. Windows minimise; the Jukebox minimised is a mini player in the menu bar. An update button in the menu bar installs new releases. Each game window keeps its own sort order; Fetch all artwork from the File menu; a redesigned What's new; the question about a game not yet confirmed answers to the keyboard (Enter plays anyway, Esc goes back); a deep round of SemaOS fixes.

## 1.1.529

Dungeon Master runs again (1.1.528 showed a white screen). SemaOS shows its own icons and disk labels on every install: installs that began before SemaOS, and Linux installs made with the installer, showed stand-in shapes and blank floppies. The handwritten disk labels are in the public download. SCP flux images load, and READ TRACK reads a track as the drive does - Return to Genesis's flux dump passes its protection. Untested editions of profiled games boot from their own boot sector (Buggy Boy & Ikari Warriors shows its menu). The retro desktop is the default and the desktop icons sit in pairs that belong together; SemaOS's look settings are refreshed once, your library, saves, music and desktop folders kept. The Windows program and its update file are much smaller.

## 1.1.528

Start-up as TOS does it: the AUTO folder on every boot and AUTO programs where TOS loads them, the reset vector, the boot sector's stack, the floppy lines and sound chip as TOS leaves them, Setscreen's registers. 9-sector filesystems on 10-sector disks; the program named after the disk starts first; writes above RAM no longer stop a game. Kick Off 2, Alpha Waves, Sapiens, Crazy Boy, Rock Star and many menu disks now run. SemaOS: two-line desktop labels, fuller Help, quieter logs.

## 1.1.527

SemaOS is how SemaTor starts. No more freezes on Wayland when the window is covered. The Jukebox keeps playing your favourites in order. A SemaSynth crash fixed.

## 1.1.526

The public release is built on SDL3.

## 1.1.524

SemaOS's Video window: screen resolution and refresh rate, variable refresh, HDR and pointer speed.

## 1.1.521

An I/O address nothing answers is a bus error, as on a real ST: programs probing for hardware find what an ST has.

## 1.1.520

SemaTor moves to SDL3 3.4.18, carried with the app; sound through SDL3 streams.

## 1.1.519

A MIDI keyboard for SemaSynth, and Find.

## 1.1.518

Save as SNDH: SemaSynth songs as real ST tunes.

## 1.1.517

SemaSynth: A/B comparison, the song library, the screensaver.

## 1.1.516

SemaSynth makes what real ST tunes make.

## 1.1.515

Open a tune in SemaSynth without playing it first.

## 1.1.514

SemaSynth becomes a music studio.

## 1.1.513

Covers for files named by hand; favourites in the Jukebox.

## 1.1.512

Covers for every disk of a game, covers that stay put while resizing, launch sources in SemaOS.

## 1.1.511

Compatibility from a library-wide test run: disks that never started now do.

## 1.1.510

Bigger disks, a card size you choose, scroll bars that work, look-alike disks told apart.

## 1.1.509

Pictures no longer sit too high; your floppy on the handwritten labels.

## 1.1.508

Disks labelled by hand, like a copy from a mate; game cards drawn twice as fast.

## 1.1.507

SNDH tunes play live, with everything their timers do; SemaOS and the Jukebox much lighter.

## 1.1.506

The Jukebox's channel scopes, windows that stand off the desktop, typing that stays typing.

## 1.1.505

The 68000 runs on the ST's bus: counted delays, borders and raster effects land where they should.

## 1.1.504

Menu disks boot as on an ST, mouse clicks reach VDI programs, the Jukebox browses the SNDH archive.

## 1.1.503

SemaOS polished: the Jukebox rebuilt (search, filters, sort, trim, remove, shuffle/repeat, seek, the archive found by itself); every window checked and given a minimum size; compilation counts and disk numbers; David's new icons, folders, floppy cards and full-resolution logo; a new retro wallpaper. Fixed: Enter swallowed by SemaSynth.

## 1.1.502

The SNDH archive in the Jukebox (index once, add a game's tunes or all games); ICE depacking fixed and proven on 613 real files; the SNDH player plays 89% of real archive tunes (OS calls, timer interrupts); tunes inside files on disks.

## 1.1.501

SemaOS: the Jukebox plays SNDH on the 68000, unpacks LHA YM files, ICE depacking (unproven), records a game's music; a Disk Workshop (open, extract, import, delete, blank, save .st); a Program Lab (editor, 68000 assembler, put on disk and run).

## 1.1.500

SemaOS: visible, draggable scrollbars; search bars with a caret and hint on games and folder windows; Documents from the selected game's disk; Details disk line; Home/End/Page keys. SemaSynth: 32 patches, a 16-step sequencer with a piano roll, Record to WAV.

## 1.1.499

Boot sector first (TOS order; profiled games keep the program path; SEMATOR_BOOT_FIRST=0 for the old order); STOP is a wait, not an end; a stack in the TOS variable area is served by the ROM trap gate; an unhandled ILLEGAL stops with a report. Brat plays.

## 1.1.498

'Nam plays through to the campaign map: the AES counts double-clicks, the Line-A mouse position follows the AES one, headless pictures of medium/high resolution are 640x400. SemaOS: wrapped Help, richer game cards, View > Sort, window snapping.

## 1.1.497

The boot sequence: after the start program ends, the rest of the AUTO folder runs in order, then the desktop autostart (Air Strike USA, Chaos Strikes Back play through). Writes above RAM are swallowed as Hatari does; SEMATOR_STRICT_BUS=1 for the real ST's bus error.

## 1.1.496

Timer C now saves all registers around a game's timer handler, as TOS does (Dogfight and babytor's group B); default handlers for exception vectors 2-9 and the unused TRAPs; STX revision 1 and unformatted tracks accepted.

## 1.1.495

Frame generation for any size made good: scrolling scenes work (1.1.494 treated them as cuts), quality measured against the truth beats the 320x200 generator, analysis on a worker thread, medium/high resolution on the GPU with a GPU method.

## 1.1.494

Frame generation for a picture of any size: wide views, medium and high resolution get in-between pictures, the same size as the source, on the CPU or the GPU. Test build - wide views not yet run in a game.

## 1.1.493

SemaOS game windows show a search field.

## 1.1.492

Programs that call or chain to the OS's disk and critical-error hooks no longer jump to address 0.

## 1.1.491

Disks whose boot sector says 0 reserved sectors are no longer refused as an unrecognised format.

## 1.1.490

IPF disk images play (5th Gear); Angel Nieto Pole 500 gets past Space; 'Nam shows its picture; SemaOS has desktop folders, a right-click menu and icons on a grid, and windowed SemaOS's Settings button works.

## 1.1.489

SemaOS: drag the desktop icons anywhere; they stay where you put them.

## 1.1.488

SemaOS's desktop icons grouped, the Bin top right; Drives, Documents and Console off the desktop.

## 1.1.487

Programs calling the Line-A mouse and timer vectors no longer crash at $28 - 1000 Bornes runs.

## 1.1.486

A save state that will not load now says exactly why; keyboard and save-state tests up to date.

## 1.1.485

68000 bus/address error frames match the manual again; 33 silently broken tests run again.

## 1.1.484

OpenGL and Vulkan draw identical pixels through every effect; a Vulkan wrapper fault with other renderers' textures fixed.

## 1.1.483

The YM2149 no longer aliases: folded harmonics went from 16-27 dB down to 61-83 dB down.

## 1.1.482

The YM2149 envelope has its real 32 steps; release checks for the sound chip and the CRT settings.

## 1.1.481

Diagnostic runs end with the last 32 OS calls a program made and their answers.

## 1.1.480

SemaSynth is a YM2149 suite of sixteen ST-style patches; SemaOS no longer opens the Games window every time.

## 1.1.479

SemaOS: Explorer, Documents, Notes, Help and Console; Drives, Eject and Shutdown icons; drive sounds and icon size in Settings; two fixes.

## 1.1.478

SemaOS: a damaged or unusual disk in a drive window no longer crashes SemaTor.

## 1.1.477

Buggy Boy keeps its 16:9 and 21:9 views and its speeds with the game's own motion; the smooth-motion options are removed.

## 1.1.476

Buggy Boy: RUN-AHEAD MOTION removed - the picture jumped between run-ahead's guess and the real frames.

## 1.1.475

The F12 menu walk is a release check; tools/burst-check.py checks a burst the same way every time.

## 1.1.474

From the first library check: false unimplemented reports removed, the CPU's last jumps logged when it stops, log floods folded and capped.

## 1.1.473

Buggy Boy: the in-between playhead no longer goes back, and the HUD comes from the game's own frame; bursts name each in-between's source.

## 1.1.472

Buggy Boy: in-between pictures no longer jump back in time; its speed options are one choice; bursts save the game's own frame at each step.

## 1.1.471

The Tools crash is fixed; crashes leave a report in the log; enhancements are named in the log; Alt+F12 burst capture; Dragon Ninja boots.

## 1.1.470

SemaOS: David's icon set with soft shadows, the logo on the desktop with a retro shine; HFE and SCP disks; a disk report; CRT on the new frame types.

## 1.1.469

HFE and SCP disk images play; a disk report says why a disk would or would not start on a real ST; CRT on medium / high-res and border frames.

## 1.1.468

SemaOS: the retro launch scene as a live backdrop, GEM-style window chrome and buttons; the big-library check no longer lags the desktop.

## 1.1.467

SemaTor's workspace out of the ST's RAM (the top of memory is the program's, as on a real ST); left and right borders shown at full width.

## 1.1.466

Games that open the top or bottom border show their extra lines; the sync register is a real register now.

## 1.1.465

Medium (640x200) and high (640x400) resolution shown properly; checked pixel by pixel.

## 1.1.464

What a game writes to its disk is kept and loaded next time (the original image untouched); each game's files in their own folder.

## 1.1.463

The boot reaches the same instruction on every machine and run (the intro ran the machine by host time); proven identical under load, interrupt by interrupt.

## 1.1.462

CPU core reads plain memory inline, the MFP is asked less, Buggy Boy captures filtered by a bitmap; proven identical on the saved stretch.

## 1.1.461

Rewind stores only the memory that changed since the last snapshot: a third of the memory, less time, checked byte for byte.

## 1.1.460

Every game cheaper: the ST's chips serviced when due instead of after every instruction (93% fewer checks), proven identical on a 60-million-instruction stretch.

## 1.1.459

Faster for every game: adapter checks once per game, display colours once per line; Buggy Boy's rows from a table. Checked bit for bit.

## 1.1.458

Profiled and cut: rewind snapshots less than half the cost; Buggy Boy's renderer reads rows, not pixels (real tick 17.6 -> 9.6 ms here).

## 1.1.457

Run-ahead groundwork: whole-program audit of what a guess touches; interrupt statistics and the panel no longer count guessed ticks.

## 1.1.456

Run-ahead groundwork: the running machine's state in one place, a guess proven to leave nothing behind, and counters a guess could change restored.

## 1.1.455

AES: editable dialog fields (G_FTEXT / G_FBOXTEXT) were drawn blank - drawn now, and redrawn by objc_edit.

## 1.1.454

SemaOS: disk windows as on TOS; disk reads timed and sounded as a real ST drive would (motor, steps, sectors).

## 1.1.453

SemaOS: folders on disks can be opened; double-clicking a program starts it, from any folder.

## 1.1.452

GEM programs can start the next program when they end (shel_write), tested with a two-program disk.

## 1.1.451

AES: evnt_dclick, clipboard, shel_get/put, graf_rubberbox and objc_edit implemented and tested; SemaOS arrow keys without a click first.

## 1.1.450

Buggy Boy's in-between frames drawn on their own thread; SemaOS driven by keyboard or pad, and remembers its windows.

## 1.1.449

Buggy Boy: run-ahead re-predicts on a change of input, so steering reaches the picture about twice as fast.

## 1.1.448

Buggy Boy gates hold together; F12 tabs fit their content; SemaOS at the display's refresh rate; Details keeps the covers; run-ahead's gain said plainly.

## 1.1.447

Run-ahead's state and gain on the performance panel; sound no longer drops out during run-ahead guesses; SemaOS starts a .PRG on double-click.

## 1.1.446

SemaOS fast with big libraries (category windows no longer re-sort the library every frame); Xenon run-ahead no longer switches off in pauses and menus.

## 1.1.445

Buggy Boy wide view: the horizon no longer slips a pixel at the wing seams in smooth motion.

## 1.1.444

Buggy Boy smooth motion: objects reused within a pair of real frames; panel rates no longer garbage with run-ahead; run-ahead cost measured without the idle wait.

## 1.1.443

SemaOS polish: clicks no longer reach the hidden library (the top-right corner could quit SemaTor); the Bin works; menus reach every window and the selected game; maximise; Esc.

## 1.1.442

Buggy Boy smooth/remastered much cheaper and an object-cache height bug fixed; run-ahead snapshot several times cheaper; F12 Picture: CRT Simple and CRT Advanced; SemaOS pacing and cheaper shadows, clicks and frame times logged.

## 1.1.441

SemaSynth: play the YM2149 or the SemaTor synth from the SemaOS desktop, with the computer keyboard or on-screen keys.

## 1.1.440

SemaOS Jukebox and Pictures; Tiny pictures in the viewer; screenshots no longer overwrite earlier sessions' shots.

## 1.1.439

F11: Record / Replay tab and a Discord button on the main menu; the lower row fits its buttons when split.

## 1.1.438

SemaOS: drag games onto drives, type-to-search, Details and Continue windows, disk sets, accent themes and wallpaper, Spectrum 512 pictures.

## 1.1.437

SemaOS: Insert into Drive A / B with Eject (Drive B goes into the ST's second drive), a file viewer for text, Degas and NEOchrome pictures and hex.

## 1.1.436

SemaOS: fades into a game and back; covers fade in as they load.

## 1.1.435

SemaOS visual pass: glass menu bar and taskbar, vignetted desktop, rounded shadowed windows that open and close with animation, dark menus.

## 1.1.434

F12 reorganised into seven tabs (Display, Picture, Motion, Sound, Machine, Game, Tools); game-specific settings only under Game. Crop black borders is per game (Game > View), off by default.

## 1.1.433

Buggy Boy races at the ST's own speed by default (10 fps steady); FAST SPEED, ST SPEED EXACT and 60 HZ MACHINE options; SemaOS window drags paced by the display, titles fitted to their cards.

## 1.1.432

RUN-AHEAD for 50 fps games, switched on by measurement: kept while a guess fits in a quarter of a frame on your computer.

## 1.1.431

RUN-AHEAD motion setting for any game: frame generation gets the next picture early (Buggy Boy: 88 ms -> 8 ms behind the game); detects tick rate and buffering itself; leaves no trace.

## 1.1.430

Buggy Boy: remastered objects move and grow continuously until they pass the player; the tunnel is drawn again and walls sit between far and near objects - pixel-identical to the game on both test stretches.

## 1.1.429

Buggy Boy: REMASTERED OBJECTS (TEST) - sub-pixel object growth from close-up art, supersampled; run-ahead now smooths the game's alternate-tick object steps without lag.

## 1.1.428

Buggy Boy: RUN-AHEAD MOTION (TEST) - smooth motion without holding the picture behind the game (input lag as on a real ST); proven to leave no trace in the machine.

## 1.1.427

Buggy Boy: BB2 is now the adapter (wide view and smooth motion in one path, pixel-identical to the game at 4:3); smooth motion's rate estimate fixed; water drawn; LOW LATENCY MOTION option.

## 1.1.426

User data in a User folder beside SemaTor (existing data copied in once); recording status reworded and the file named in the log; no empty saves folders per library title; "Buggy Boy motion" statistics line; BB2, the rewritten Buggy Boy adapter, behind a private switch (pixel-identical to the game at 4:3; one path for wide view and smooth motion).

## 1.1.425

Buggy Boy smooth object scaling: sizes from the game's own per-type table (no shape guess), tall pictures no longer cut at capture, lamp posts follow the game's quarter-row sizes; in-between frames paced by a continuous playhead on host time (no hitch at every game frame); "motion clock" line in the session log.

## 1.1.424

SemaOS: one card per title, clicks and right-click menu, clipped covers, window animation; AES form_alert/form_do/file selector/pointer.

## 1.1.423

screenpt starts at zero (the flickering menu since 1.1.416; old states migrated); Buggy Boy in-between frames whole; SemaOS 2 part 1: AES windows and menus.

## 1.1.422

screenpt starts at zero (the flickering menu since 1.1.416; old states migrated); Buggy Boy in-between frames: HUD lines from the pass, gate rows whole.

## 1.1.421

SemaOS polish: resize from any edge, X close box, category windows with the Enhanced glow, compilation folders, right-click menu, the logo.

## 1.1.420

Native picture is the frame at the last VBL (no more half-drawn menus at high frame caps); Buggy Boy wings keep objects whole in the HUD lines.

## 1.1.419

SemaOS 1: Boot into SemaOS, a GEM-shaped desktop drawn by SemaTor - Games, Drives, Settings, windows and menus.

## 1.1.418

SemaTor's guest workspace moved from $e000-$ffff to the top of RAM; programs load where TOS does. Switchblade (Replicants) plays.

## 1.1.417

OS audit: deferred Setpalette, GEMDOS/XBIOS clocks in step, keypad key tables, CON:/AUX:/PRN: names and negative handles; honest sweep labels.

## 1.1.416

OS audit fixes: Getmpb/BPB memory collisions, root DTA, VBL stub to TOS's contract (vblsem, vbclock, screenpt to hardware).

## 1.1.415

Disk sets by trailing number; automatic insertion into drive B. War in Middle Earth plays with all three disks.

## 1.1.414

GEMDOS 8.3 names keep their extension; Line-A honours the program's screen variables; a stand-in Line-A font; Malloc(-1) capped at a 1 MB ST's. War in Middle Earth comes up.

## 1.1.413

F12 from a pad no longer opens and shuts on one Start press.

## 1.1.412

Buggy Boy wings: objects from the game's sprite calls (no more sky-to-road posts); Lombard WIDE WINDSCREEN 21:9 (TEST).

## 1.1.411

Desktop library add-on card (diagonal gold-green glow, ADDON plate); no frame generation on Wizball's wide picture.

## 1.1.410

Sharp sampling for the 3x picture (Lombard road, Wizball art) - the overall blur is gone.

## 1.1.409

Library: add-on games get ENHANCED on top, ADDON below and a diagonal gold-green glow; Wizball pack tiles' holes filled at load.

## 1.1.408

Lombard RAC Rally: HIGH RES ROAD (TEST) - the road redrawn at 3x from the game's own road spans, no art.

## 1.1.407

Wizball: SemaTor draws objects from the table as the game drew them (copied when its object routine returns) - no more split enemies at the join.

## 1.1.406

F11 Restart on the bottom bar; Wizball: ground in front of tile bases from row 15, edge strips draw only culled objects, tiles stay within the map.

## 1.1.405

Wizball intro: the overlaid face, ball and mask parts are the pack's redraws too.

## 1.1.404

TOS call sweep (132 checks; Getmpb and Ssbrk added); the whole core suite passes.

## 1.1.403

Wizball: no camera hold at a level's edge - the backdrop and fixed pieces stay put; a side view past the map shows backdrop only.

## 1.1.403

Wizball: no camera hold at a level's edge, solid cans/pipes in the side views; 68000 bus-error frame I/N bit fixed.

## 1.1.402

Wizball wide view rebuilt: the game's routines draw only floor and tiles; SemaTor draws every object from the object table.

## 1.1.401

Wizball: the intro's wizard frames are the pack's redraws; the intro no longer passes as a level (1.1.400 fault).

## 1.1.400

Wizball: no extra ball at a level's edge (the middle is the game's own frame moved); wide view and art through the warp's fades.

## 1.1.398

Wizball: landscape = floor and tile routines only; the Wizball and pickups are sprites (no copies in the wings, not under the ground band).

## 1.1.397

Sealed, signed add-on packs; Wizball: front ground band before the landscape, no enemy-culling strip beside the score panels.

## 1.1.396

Artwork add-ons are sealed, signed .semapack files (encrypted; SemaTor loads only packs signed with its key).

## 1.1.395

Glowing green ADDON tag for games with artwork add-ons; Wizball side-view drawings no longer fail (OS traps return at once in a drawing).

## 1.1.394

Artwork add-ons are Discord-only (F12 > Advanced > Get add-ons on Discord; "On / no pack"); Getbpb from a mounted image.

## 1.1.393

Dungeon Master artwork add-on in the private package; F12 audited across every game (EXPERIMENTAL badge, SWIV help).

## 1.1.392

F12 > This game holds every game option (motion options moved in; test-thisgame390); Wizball pack: level art only, banded pebble ground.

## 1.1.391

Wizball side views: no more failing drawings (shot list no longer blanked), fixed pieces and the Wizball kept out of the wings, the moon stays put at a level's edge.

## 1.1.390

Sound: a device left paused with nothing holding it is resumed (Lombard alt-tab).

## 1.1.389

Wizball: side views drawn as landscape plus objects (no more wiped cans/pipes); pack sprites keyed by graphics address; the Wizball's picture turned per frame.

## 1.1.388

Wizball art pack: no more dark cans and towers (tile pixels without a colour step keep their own colour); floor past the map's end replaced by the pack's ground.

## 1.1.387

Wizball: no holes round swapped sprites, left-side spawns at the wide edge, pause keeps the wide picture, tune volume as gain; tests brought up to date.

## 1.1.386

Wizball: no more last-level objects over the title and credits pages (the 3x art layer only on the adapter's own frames).

## 1.1.385

Wizball ADD-ON MUSIC on a second virtual YM2149; level-start wing fix; F12 hover and steady height.

## 1.1.384

Wizball art pack at 3x: the pack's tiles and sprites over its panoramas and sky.

## 1.1.384

F12 holds its height across a topic's parts; menu text size fixed; the Wizball pack ships in the private package's Add-ons folder.

## 1.1.383

Wizball art pack, stage A: panoramas, ground, twinkling sky, galaxy and exact colour restore behind the landscape.

## 1.1.382

Lombard's frame-rate modes really switch now (patches can keep their own variables: work = ...). Every profile checked for the same trap.

## 1.1.381

F12: each topic's parts in a list on the left (like the CRT studio), the chosen part on the right.

## 1.1.380

Lombard RAC Rally profile: SMOOTH MODE (50 fps), STEADY 25, ARCADE SPEED, half-speed clock. Zynaps STEADY SPEED.

## 1.1.379

Xenon layered sound: no louder music after fire presses (the music ghost only fills channels an effect owns). Zynaps: INFINITE LIVES.

## 1.1.378

Beam simulation in F12; F11-style save naming; toasts in the menus' type; SESSION header; HUD fits short windows.

## 1.1.377

HUD: frame-time graph against the display's own pacing, 1% low, recent counts, wrapped values; sound dropouts counted only while playing.

## 1.1.376

Wizball: the wide camera stops at a level's ends; the drifting hills no longer flicker.

## 1.1.375

Wizball: the laser shows again with the drifting backdrop and in redrawn frames.

## 1.1.374

F12 sub-pages in the new style with Back; buttons in columns; CRT studio header trimmed; Wizball wing shots fixed; backdrop capture.

## 1.1.373

F12 in five tabs; game motion beside frame generation; This game in sections; one-line help where it fits.

## 1.1.372

Wizball: no see-through holes in the wings, no junk past the map's ends, shots redrawn, shadows and layers in the wings.

## 1.1.372

F12 sized to its tab bar and topic, Picture in columns, Display grouped; Fire and Ice score bar centred again; Wizball wing holes, level-start garbage and missing shots fixed.

## 1.1.371

F12 sized to its content, tiles for settings and compact buttons for actions; F11 saves, rewind and disks compact.

## 1.1.370

Wizball looks restyled: pixel shadows, palette-step explosion light on surfaces only, dithered backdrop join.

## 1.1.369

Wizball EXPLOSION LIGHT (TEST): explosions (object types $18-$1f) light the landscape and backdrop.

## 1.1.368

Wizball layer map; SMOOTH OUTLINES and COLOUR FADE-IN (TEST); profiles hold 24 options.

## 1.1.367

Wizball SUB-PIXEL SCROLLING (TEST) with smooth motion; spawn edge moved into the adapter.

## 1.1.366

Wizball looks: BACKDROP PARALLAX, GROUND SHADOWS, FULL-WIDTH PANELS (all TEST).

## 1.1.365

Wizball: pickups stay until they leave the wider view; smooth motion draws the Wizball and Catellite with the game's own sprite routine (no grey square); wings at level ends.

## 1.1.364

Wizball SMOOTH MOTION; enemies arrive at the wider view's edge; 21:9 buffer overrun fixed (560 wide); wide/smooth frames only in play.

## 1.1.363

Wizball wider view: floor strips reach the edges, the backdrop continues instead of repeating.

## 1.1.362

Wizball: WIDER VIEW (TEST) 16:9 and 21:9 - the game's own draw list re-run with the camera moved. Zynaps needs its disk.

## 1.1.361

F12 check at all text sizes: ALL GAMES tags complete, no clipped names, two-line help, correct tab notes, mouse wheel and Home/End.

## 1.1.360

Performance HUD (Shift+F12) with 68000 work rate, ST blank rate, sound buffer, drive and patch state; open the log folder from F12; docs/DEBUG.md and a list of every debug switch.

## 1.1.359

Performance HUD (Shift+F12): FPS and frame times, the game's own speed, CPU boost and STEADY SPEED at work, motion, sound and disk, beside the picture. F12 Display order list fixed.

## 1.1.358

F12 deep check: help of its own on every tile, calmer values, resets ask twice, Effects / speech volume for every game.

## 1.1.357

Buggy Boy SMOOTH MOTION moves at an even speed: one more game frame of look-ahead evens out the game's 1-2-1 steps (frame-to-frame speed varies ~7% instead of 2x).

## 1.1.356

F12 laid out like F11: topic bar at the bottom, F11's tiles and help line; This game gets Reset to the shared settings and Use for all games; one Escape leaves the CRT studio.

## 1.1.355

F12 settings are tiles like F11's; F12 rises from the bottom with a slide; Enter picks a setting up and Left/Right change it.

## 1.1.354

F12 rebuilt like F11: tabs for Display, Picture, Smoothness, This game, Speed, Sound and Advanced; every setting in one place; ALL GAMES tags; the CRT studio unchanged.

## 1.1.353

Buggy Boy widescreen: walls near the end of Offroad drawn properly in the wings; no extra buggies beside yours when jumping.

## 1.1.352

Buggy Boy: SMOOTH MOTION lets the game draw every object again (no gate or board glitches); continuous object scaling moves to its own experimental option, off by default.

## 1.1.351

Buggy Boy SMOOTH MOTION: objects no longer hop at the game's rate; gates drawn in the game's order; no extra buggies when jumping in widescreen; lamp heads kept at the old edge.

## 1.1.350

Buggy Boy SMOOTH MOTION: roadside objects grow smoothly as they approach - SemaTor draws them itself, scaled between the game's own sizes.

## 1.1.349

Buggy Boy widescreen: posts, gates and roadside objects stay whole as they cross into the wide area.

## 1.1.348

F12 > Speed & loading: CPU boost and Steady speed get proper names and help; Disk loading is no longer labelled Native replacements.

## 1.1.347

Buggy Boy: the HUD no longer loses its black parts (map outline, flag numbers, gear knob) in widescreen with SMOOTH MOTION.

## 1.1.346

STEADY SPEED now covers Fire and Ice: busy scenes keep the game's own pace (late frames 59 to 2 in the same play-through).

## 1.1.345

STEADY SPEED (F12 > Speed & loading, on by default): busy scenes no longer slow the game - the CPU gets more time just for those frames. Buggy Boy's race runs at its designed 12.5 frames a second. Buggy Boy SMOOTH MOTION draws a picture for every screen refresh, up to 240 Hz.

## 1.1.344

Buggy Boy SMOOTH MOTION: every step of the roadside objects glides now, all twelve rows, including the step where the game moves its object grid on a row.

## 1.1.343

Buggy Boy SMOOTH MOTION: road stripes slide continuously and roadside objects glide towards you instead of stepping; the game's own frames are unchanged.

## 1.1.342

Buggy Boy SMOOTH MOTION (test): in-between frames drawn by the game's own code, at 4:3 or with the wider views; speed, timing and controls stay original.

## 1.1.341

Game profiles can make one option change several places at once, written together or not at all - ready for Lombard RAC Rally's smoother frame-rate modes. Wizball's cauldron cheat uses it.

## 1.1.340

CPU BOOST in F12 > Speed & loading (AUTO, OFF, 2X to 16X): more CPU per frame while the ST's clocks, sound and disk keep real time. Profiles can link several patches into one option and make options exclude each other. Wizball gets PAUSE+C FILLS CAULDRON.

## 1.1.339

Buggy Boy in 16:9 and 21:9 (test, F12 > Enhancements > WIDER VIEW): the road, horizon and roadside objects carry on beyond the old screen edge, drawn by the game's own code on a private copy of its memory, with the original speed, timing and controls.

## 1.1.338

WINDOW SIZE replaces WINDOW SCALE: 1.0x is 1200 x 800, in steps of 0.1x from 0.5x to 3.0x. SemaTor checks for updates every time it starts, and falls back to the releases page when GitHub's API is busy. New profiles for Wizball (seven cheats) and Buggy Boy (infinite time). Fire and Ice in 16:9 and 21:9 moves the score bar to the far left and draws the world beside it (test).

## 1.1.337

F11 > Controls has two tabs, Gamepad and Keyboard. The pad's own settings - dead zone, autofire, left stick, mouse speed and restore defaults - sit under the button bindings beside the controller picture. The bar's Shot button is now called Screenshot.

## 1.1.336

F11 is now an overlay along the bottom of the game instead of a separate page. It opens on Save / Load, with Rewind, Disks and Controls beside it on a bar, then Shot, Fast fwd and Pause, then Resume, Library and Quit. Arrow keys and the D-pad move to whatever is next in that direction, so every button can be reached from the keyboard or a pad; Left and Right change a setting, Enter or A presses, Escape or B closes, Tab or the shoulder buttons change section, and F12 or Start opens settings.

Save / Load shows every slot with its picture, which slot quick save and quick load use, and warns when a save will replace one. Keys 1 to 4 choose a slot. Rewind sets how far back rewind reaches and how far each step goes. Disks names each disk by its number, shows which is in drive A, and offers drive B, eject and Restart game. Controls has the live controller picture with its bindings, the keyboard keys, and the pad's own settings. Controls has moved out of F12 into F11.

Restart, Library and Quit ask in a small box in the middle of the screen, and going back puts you where you were.

Ejecting a disk, loading, rewinding or restarting no longer announces that a recording ended when nothing was recording.

## 1.1.331

Native motion now draws its in-between frames on your display's own rate instead of the Atari's 50 Hz field rate. On a 60 Hz display one frame in five used to be a repeat of the one before, and on a 120 Hz display nearly three in five; both are now around one in twenty. Original game timing and physics are unchanged - only which in-between positions get drawn.

## 1.1.330

Added MOTION FEEL under F12 > Screen & frame rate, for games using frame generation or native motion. SMOOTHEST keeps the present behaviour; BALANCED and RESPONSIVE show the newest picture sooner, which makes controls feel tighter.

Measured on Fire and Ice with the game's own frame timing, 60 to 240 Hz displays: the picture sits 50 ms behind the game's newest frame on SMOOTHEST, 45 ms on BALANCED and 38 ms on RESPONSIVE. When the game itself has a long frame, the delay used to spike to 120 ms; BALANCED holds that spike to 99 ms and RESPONSIVE to 78 ms. None of the three shows fewer in-between frames than before.

Interpolation cannot show the newest frame immediately - it has to hold it back while the in-between frames play - so some delay remains by design. The original game's own input timing is unchanged.

## 1.1.329

Fixed the CRT cabinet drawing hard pixel edges instead of the blended picture a tube gives. Filtering now follows the picture mode alone: the CRT cabinet and the screen filters both blend, frame generation never changes it, and the plain picture keeps the ST's own sharp pixels.

Fixed the Picture & CRT page hiding its list of sections (glass, focus, phosphor mask, tube, persistence, calibration, brightness, beam) on wider windows, which left four settings and no visible way to the rest. Every section is reachable from the list at any window size; the side rail remains a shortcut.

Both faults were introduced in 1.1.328. Each is now held in place by a test.

## 1.1.328

Install this release from the full platform ZIP once: it adds a new artwork file that older updaters will not accept.

Install note: this release adds the controller artwork, which updaters from 1.1.327 and earlier refuse. Install the full platform ZIP once; your settings, saves and games are preserved.

The F12 Controls page now shows a live picture of your controller. Buttons glow as you press them, the D-pad glows in the direction you push, the sticks lean the way you move them, and every control is labelled with what it does in the game you are playing. It fills the window instead of sitting in a corner.

F11 and F12 are grouped and quieter: sections are separated, only the row you are on is highlighted, and the Picture page no longer repeats the list of sections already shown beside it.

The Mega lo Mania command centre no longer offers INSIDE BEZEL, which covered the game's own screen. A saved setting that used it opens as the side panel.

Fixed the SemaTor badge on the CRT bezel drawing as diagonal streaks under OpenGL.

Fixed the DISK LOADING option being hidden unless a game profile was loaded.

The website's game guides use the new controller artwork, with each control seated on the picture by measurement, and are easier to read.

## 1.1.328

A live controller page: F12 > Controls > Controller layout draws your pad, lights up each control as you press it - including each D-pad direction and the sticks, which lean the way you push them - and labels every control with what it does in the game you are playing.

Optional fast disk loading, off by default: F12 > Speed & loading > DISK LOADING. It shortens only the drive's waiting, keeps the real data rate, leaves timing-sensitive commands alone and switches itself back off if a game starts re-reading. Measured: Speedball 2 spent 106.5 seconds waiting on the drive, now 0.4.

Switchblade II now loads: a disk whose last track image is a few bytes shorter than declared is no longer refused.

Fixed the SemaTor badge on the CRT bezel drawing as diagonal streaks under OpenGL.

Menus: clearer names throughout, one duplicate brightness entry removed, the Picture & CRT page reordered so the picture mode comes first and no longer repeating its own section list, and a live example on the scanlines, blur and glow page. The Mega lo Mania command centre no longer offers INSIDE BEZEL, which covered the game's own screen; saved settings open as the side panel.

Correction: a package built after 1.1.326 was released briefly carried the 1.1.326 version number as well. Everything it added is in this release; no 1.1.326 download is changed by it.

## 1.1.326

Frame generation in Turrican II, Return to Genesis, Zak McKracken and Time Bandit widescreen now keeps producing in-between frames when the game and display timing drift slightly apart; previously it could fall back to the game's own frame rate. Fire and Ice native motion uses the same improved pacing. Widescreen gameplay now receives the same CRT shader filtering as 4:3, instead of looking sharp in play and blended in the menu. Returning to the library from a game now opens the same tab and game you launched, without replaying the intro; the next start also opens there.

Correction: earlier frame-generation timing tests assumed exactly matched game and display clocks.

## 1.1.325

Fixed Fire and Ice native motion falling back to stepping at the original frame rate after a few seconds of smooth motion. The presentation clock now paces each source frame pair to the measured arrival of the next, so small timing differences between the game and the display no longer push it out of step. With native motion on, the session log records how much time was interpolated. Correction: the 1.1.324 clock validation did not cover timing drift or the game's irregular frame cadence.

## 1.1.324

Changed Fire and Ice native motion to a 50 Hz presentation clock instead of four fixed steps per source frame. Slower supported source frames receive additional samples, repeated display refreshes reuse the existing sample, and playback speed is respected. Original physics and input timing remain unchanged. Corrected the native-motion FPS label.

## 1.1.323

Fixed Fire and Ice widescreen bounds for shorter and narrower maps, including partial tile rows. Prevented stale motion frames across level loads and corrected late terrain updates appearing one frame early. Validated all 27 distinct map layouts across 4:3, 16:9 and 21:9 with edge and full-map rendering sweeps. Original gameplay and enemy activation rules remain.

## 1.1.322

Added experimental Fire and Ice 16:9/21:9 world rendering and native motion interpolation. Intermediate views redraw terrain and actors while preserving original simulation timing and the HUD. Unsupported scenes fall back to the original view. Existing optical-flow modes remain available.

## 1.1.321

Fixed Dungeon Master held-item replacement artwork when picking up and moving inventory objects. Fixed two startup blockers in Fire and Ice; the supplied ICS two-disk edition now reaches playable gameplay. Added its edition profile, jump-button default and stable uncropped display. Fixed Bubble Bobble gameplay corruption by honoring its verified loader placement and preventing fixed-buffer overlap. Added a separate Dungeon Master artwork add-on, including inventory and held items. Public downloads omit expanded artwork; existing installed artwork is preserved. Update errors distinguish downloading from verification failures.

## 1.1.320

Fixed Vulkan descriptor exhaustion during busy rendering and optical-flow frames. Improved protected-disk reading and library rescans; corrected Lombard Rally data-disk file lookup and Arkanoid II launcher selection. Added enhanced-edition checksums to the game guides. Dungeon Master now repeats the supplied dark stone background seamlessly, with softer torch lighting. The original package included expanded artwork; a smaller public package was subsequently provided.

## 1.1.319

Brighter Dungeon Master interface, corrected spell and party alignment, updated close-up mirror portraits, repaired items and HD cursors. Added warm torch lighting and party-formation dragging.

## 1.1.318

Restored complete desktop packages with Windows/Linux release and debug builds, debug launchers, tools, installers and an offline source/build kit.

## 1.1.317

Expanded Dungeon Master UI artwork, character portraits, inventory items and controls; repaired mouse-event delivery and interaction handling.

## 1.1.316

Fixed register preservation across guest VBL callbacks, helping games that rely on those callbacks. Expanded compatibility checks across varied disk editions.

## 1.1.315

Tightened public packaging and removed development metadata from public binaries.

## 1.1.314

Improved frame generation for small moving objects and after rewinding. Fixed graphics-copy and clipping issues.

## 1.1.313

Improved fine-detail preservation with optional graphics filters and their interaction with frame generation.

## 1.1.312

Corrected CPU bus accesses and floppy seek verification; added text queries and clipping fixes.

## 1.1.311

Added classic GEM resource loading, relocation, lookup and lifecycle handling, with malformed-file checks.

## 1.1.310

Expanded GEM bitmap conversion, graphics attributes, dialog layout and image drawing.

## 1.1.309

Expanded TOS and graphics services; improved drive access, MIDI, file handling and save-state validation.

## 1.1.308

Added independent drive B, optional procedural MIDI synthesis and per-game dither, gradient and edge controls.

## 1.1.307

Added live keyboard buffering, guest-timed key repeat and waiting console input; improved save-state handling.

## 1.1.306

Added loader execution modes, inherited environments and ST-RAM allocation support; improved console errors.

## 1.1.305

Corrected CPU error-handler information, protected-sector reads, disk swapping and sector-write handling.

## 1.1.304

Improved floppy timing and hardware/CPU compatibility; made unsupported services report failures consistently.

## 1.1.303

Improved library sorting/search, F11/F12 navigation, save naming and keyboard/controller focus.

## 1.1.302

Added clearer compatibility notices and prefilled game-report drafts; improved library empty states, disk-picker cancellation and screenshot saving.

## 1.1.301

Introduced the experimental Dungeon Master native party interface, packaged its artwork and fixed its Vulkan presentation. Corrected system calls, keyboard waits and stale palettes.

## Public baseline: 1.1.230

The historical public baseline for these notes. The entries above cover subsequent builds; version numbers do not imply that every intervening number was publicly released. No separate change records for 1.1.231–1.1.299 are present in this source history.
