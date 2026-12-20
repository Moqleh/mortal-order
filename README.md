# MO / Mortal Order — Jordan Edition
V3.4.2 Mobile Install development preview — Designed by Mohammed Al-Oqleh.

**Play:** https://moqleh.github.io/mortal-order/

- All 20 original fighters are playable and selectable as either side, with their own full-body artwork and provisional movement speed, damage, attack timing and reach parameters.
- Original approved MO logo and app artwork, ten standalone 1672×941 Jordan arena backgrounds, bilingual game navigation, About / Legal / Privacy and designer credit linked to [Mohammed Al-Oqleh’s official website](https://moqleh.github.io/mohammed-al-oqleh-official/).
- Local play, CPU opponents, four-duel story route, five-duel arcade ladder, 19-opponent gauntlet, VORTEX boss battle, training, guard drill and local replay.
- Direct arena touch: upper-body tap/punch, lower-body tap or downward swipe/kick, upward swipe/jump, sideways swipe/dash, hold/block; dedicated PUNCH, KICK, SPECIAL, SUPER and block buttons, and keyboard controls.
- Original synthesized impacts, guard, footsteps, dash, jump and ambient audio, plus 34 bundled English neural announcer cues (Kokoro-82M; independent stock-voice blend, original arcade sound treatment) (all rounds, fight, KO, time up, draw, named fighter winners, victory and defeat). Announcer has a separate on/off setting. Test Sound in Profile; browser audio unlock requires a user gesture.
- 20 bilingual signature move sets: fighter-specific special technique, reach and startup, 2–3 stage super choreography, distinct attack cadence, eight themed elemental effects and a named KO finisher. Supers cost 50% energy. Contact-confirmed punch → kick → special → super chaining, combo counters, improved close-range movement and impact weighting; character-aware CPU decisions.
- Themed KO finishers and victory sequences use existing full-body sprites and transforms, not newly rigged skeletal animations. Four new differentiated impact sounds plus a finishing impact, and improved tactile/mobile arena targeting.
- Fixed 60Hz Q16.16 simulation. New S0.4 replays verify; previous S0.1/S0.2/S0.3 rules remain available for playback. Automated combat tests cover every fighter's special/super, guard, whiff and genuine low-health KO.
- Landscape fullscreen for combat: native fullscreen and orientation-lock request where supported, rotated in-page fallback where unavailable, safe-area layout and inverse touch-coordinate mapping. Browser chrome may remain on devices without a native fullscreen API.
- Mobile installation: immediately visible gold install button, browser-native installation where available, iPhone/Android home-screen instructions and standalone-mode detection. No store download is required. The initial app shell is cached; first use requires an internet connection for game assets.
- Local profile, settings, match history, share link and concept store.

This is a development build, not a finished AAA or commercial game. All fighters have distinct artwork and punch/kick poses, with individual tuning. Signature moves use individualized phase timing, techniques, FX and movement on a shared deterministic combat engine. Full bespoke frame-by-frame motion and skeletal animation are not implemented. Online/private matchmaking, ranked, tournament/team, live spectating, cloud accounts and real purchases are not implemented. Story/arcade/gauntlet are local bout sequences, not completed cinematic campaigns. Physical handset audio and performance have not been independently validated.

GitHub Pages static build. Third-party notices in `third-party/`.

## Development
Node.js 24+: npm ci, npm test, npm run build, npm run preview. See docs/INSTALL-V342.md for mobile installation validation, docs/FULLSCREEN-V341.md for fullscreen validation and docs/COMBAT-V340.md for the current combat audit, docs/COMBAT-V333.md for the previous combat audit, docs/ANNOUNCER-NEURAL-V332.md for the audio audit and docs/ANNOUNCER-HD-V331.md for the previous arena audit and earlier docs for prior checkpoints. Earlier documentation refers to previous checkpoints. The source and original generated masters are private; the published repository contains static build files.
