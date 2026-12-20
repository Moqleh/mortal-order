# V3.4.0 — Combat Evolution
**Development build / Jordan Edition.** Designed by Mohammed Al-Oqleh.

## Player-visible mechanics
- Twenty fighter-specific bilingual special, super and knockout-finisher names. Each special maps to a technique, adjusted startup, reach and forward step. Supers have two or three individually timed contacts and technique sequences; each requires 50% meter. Guard and spacing remain authoritative, including during supers.
- Confirmed attack cancels allow a punch → kick → special → super chain, with input buffering, reduced intermediate pushback and damage scaling. Combo counters reflect actual consecutive contacts, not cosmetic button presses. An uppercut-ending super launches a surviving opponent before knockdown. CPU behavior considers character technique and confirmed hits.
- Themed effects, ground-anchored fall reactions, winner flourishes, and a named finisher on a lethal super. The display does not invent additional hits or damage. Four differentiated impact variants and a finishing sound supplement the existing offline announcer.
- Mouse/keyboard, dedicated touch buttons, arena taps and swipe gestures. Tap height follows the actual rendered fighter scale.
- New deterministic S0.4 ruleset, retaining S0.1, S0.2 and S0.3 replay verification.

## Verification
- 84 automated tests: all 20 supers, stage counts, guard, spacing, lethal super triggers, combo chain, audio samples, replay integrity, deterministic simulation and existing features.
- Chromium desktop and emulated 390px mobile: three-hit Ryder super, independent punch/kick artwork, touch kick, special, verified export, Vortex finisher/victory playback, finisher sound scheduling.
- Authentic V3.3.3 input log generated in the prior published browser build, imported into V3.4.0 and verified against the original final-state hash.
- Production TypeScript/Vite build verified.

## Limitations
This remains a sprite-based 2.5D development build. Named signatures use individualized move data, choreography, transforms and themed effects based on existing artwork. Twenty individually hand-animated skeletal finishers and full motion capture have not been produced. Balance is provisional and handset audio/performance have not been independently measured. Online play, cloud accounts and purchases are not connected. No paid service is used by these changes.
