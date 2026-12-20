# V3.6.1 — Agal Strike
Designed by Mohammed Al-Oqleh.

AWS gains a second, exclusive power without replacing Desert Thunder. Touch AGAL appears directly between POWER and SUPER for AWS only. Keyboard: F for P1 or 6 for P2. No prerequisite use of POWER. The cooldown is independent, and CPU-controlled AWS may use both abilities. Both human players may use AWS simultaneously.

- Original black braided double-cord agal, animated close-range swing with restrained gold arc and a distinct synthesized sound.
- 14-tick startup, 18-tick recovery, 350-tick cooldown (~5.8 seconds at 60 simulated ticks/s), 2.0 m nominal melee reach and 1,320 base damage (13.2% HP before modifiers). Guard, range, startup interruption and anti-spam rules apply.
- Selection details and HUD disclose the ability and readiness; no secondary button for other fighters.
- S0.6 deterministic replay state includes secondary cooldown and active power; S0.5 playback retains original rules and state hashes. Earlier replay versions are supported.

## Validation
136 automated tests passed (11 test files), including 8 dedicated Agal tests. Browser smoke tests confirmed 11 controls fit a landscape mobile viewport and a small rotated phone viewport; actual touch damage and independent Thunder hit; actual replay export; non-AWS F has no effect; player-two AWS activates with 6. No browser script errors in these tests.

This is provisional balance and procedural 2.5D artwork on the existing approved character sprites, not rigged 3D animation. Physical handset performance and audio have not been measured. No new online services or paid assets.
