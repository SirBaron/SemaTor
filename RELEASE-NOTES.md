# SemaTor 1.1.629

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
