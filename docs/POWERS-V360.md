# V3.6.0 — Character Powers
Designed by Mohammed Al-Oqleh. Each of the twenty original fighters now has a fifth independent attack/ability input alongside Punch, Kick, Special and Super. Press **POWER** on touch, **E** for Player 1 or **5** for Player 2. The cooldown is shown on the control/HUD; CPU opponents use their powers too. These do not spend the separate Super meter. Powers are reset between rounds and can be interrupted during casting.

| Fighter | Power | Real gameplay |
|---|---|---|
| Ryder | Storm Lance | Marked-position lightning; move away or guard |
| Sewar | Crystal Aegis | Absorbs up to 1,800 HP units for 240 ticks |
| AWS | Desert Thunder | Traveling low lightning wave; knockdown |
| Mei | Jade Tornado | Traveling cyclone; airborne launch |
| Volk | Iron Maul | Summoned hammer; close knockdown |
| Blake | Falcon Sword | Conjured sword; extended slash |
| Nyra | Shadow Step | Repositions behind an in-range foe when space permits |
| Kazen | Frozen Spear | Traveling ice spear; prolonged stun |
| Freya | Inferno Orb | Fireball; knockback |
| Magnus | Titan Quake | Traveling ground rupture; jump counter |
| Ivy | Scarlet Lash | Energy whip; pulls foe |
| Jax | Solar Cannon | Telegraph then straight beam |
| Atlas | Gravity Well | Marked gravity area; pulls foe |
| Rui | Gale Disc | Fast traveling blade |
| Hana | Sky Dragon | Marked vertical attack; launch/anti-air |
| Kobi | Golden Armor | Armored fist strike plus 900 HP-unit shield |
| Tara | Lotus Renewal | Restores up to 1,000 missing HP units |
| Somchai | Tiger Flame | Short flame burst; knockback |
| Temur | Eagle Descent | Marked spectral-eagle dive; knockdown |
| Vortex | Void Rift | Marked portal collapse; knockdown |

HP = 10,000. Cooldowns range from 330–600 simulation ticks (5.5–10 seconds of active simulation). Distinct power data governs damage, range, geometry, speed, hit height, casting, recovery and effect lifetime. Existing guard, hitstop, knockdown, combo scaling and movement are integrated. Defensive powers intentionally do not deal direct damage. Projectiles use swept collision; targeted zones lock a position during the telegraph. Power state participates in the deterministic S0.5 simulation/replay hash. The S0.4 and earlier verifier remains supported, including the actual previous release replay.

Effects are original procedural Canvas artwork, not new fully rigged weapons or 3D characters. Six new original elemental audio cue families accompany the rendered effects. Actual device performance is not certified. Balance is provisional and can be tuned after real fights.

Validation: 128 unit tests, including 31 power tests and real previous replay hash verification. Chromium checks: all 20 simulated powers render with GPU mesh and Canvas2D fallback; mobile touch fireball, desktop P1 lightning/P2 fireball, small-phone landscape sword, visible cooldown, 10 touch actions within viewport and exported S0.5 replay. Existing fullscreen and install behavior retained.
