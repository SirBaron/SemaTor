## 1.1.626 — Faster SNES Smooth Motion

- The shared SNES Vulkan renderer does less work per pixel when drawing enhanced layers and Super FX polygons. Adreno GPUs use a faster path at Original resolution when anti-aliasing and optional material effects are off.
- On the AYN Thor, Star Fox rose from 24.16 to 120.00 Vulkan presents per second after warm-up in the same Armada flight at 256×224. Emulation ran at 60 Hz in both tests. The measurement counts frames accepted for presentation.
