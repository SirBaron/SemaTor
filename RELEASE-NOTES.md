## 1.1.624 — Faster SNES rendering

- SNES widescreen at Original resolution now renders on the original pixel grid and reuses unchanged scenes. Star Fox projects each polygon once per view, reducing GPU work at higher resolutions and anti-aliasing settings.
- Smooth Motion reuses sprite lists across scanlines. The SNES picture unit also skips secondary-screen work when it cannot affect the picture. In desktop replays, the enhancement worker used 18% less time in Star Fox and 28% less in Super Mario World.
