# MO / Mortal Order — Jordan Edition
V3.3.2 development preview — Designed by Mohammed Al-Oqleh.

**Play:** https://moqleh.github.io/mortal-order/

- All 20 original fighters are playable and selectable as either side, with their own full-body artwork and provisional movement speed, damage, attack timing and reach parameters.
- Original approved MO logo and app artwork, ten standalone 1672×941 Jordan arena backgrounds, bilingual game navigation, About / Legal / Privacy and designer credit linked to [Mohammed Al-Oqleh’s official website](https://moqleh.github.io/mohammed-al-oqleh-official/).
- Local play, CPU opponents, four-duel story route, five-duel arcade ladder, 19-opponent gauntlet, VORTEX boss battle, training, guard drill and local replay.
- Direct arena touch: tap/light, downward swipe/heavy, upward swipe/jump, sideways swipe/dash, hold/block; dedicated touch buttons and keyboard controls.
- Original synthesized impacts, guard, footsteps, dash, jump and ambient audio, plus 34 bundled English neural announcer cues (Kokoro-82M; independent stock-voice blend, original arcade sound treatment) (all rounds, fight, KO, time up, draw, named fighter winners, victory and defeat). Announcer has a separate on/off setting. Test Sound in Profile; browser audio unlock requires a user gesture.
- Improved attack feedback: close-range step-in strikes, deterministic contact events, animation anticipation/recoil frames for AWS and SEWAR, sprite-based motion and physical impact feedback.
- Fixed 60Hz Q16.16 simulation, versioned replays; old S0.1 local replay verification supported. 49 automated tests passed (see current QA record). Each of 20 fighters entered a browser match and landed damage. Direct touch gestures verified in emulated mobile Chromium.
- Local profile, settings, match history, share link and concept store.

This is a development build, not a finished AAA or commercial game. All fighters have distinct artwork and provisional tuning, but do not yet have full skeletal animations or complete unique move sets. Online/private matchmaking, ranked, tournament/team, live spectating, cloud accounts and real purchases are not implemented. Story/arcade/gauntlet are local bout sequences, not completed cinematic campaigns. Physical handset audio and performance have not been independently validated.

GitHub Pages static build. Third-party notices in `third-party/`.

## Development
Node.js 24+: npm ci, npm test, npm run build, npm run preview. See docs/ANNOUNCER-NEURAL-V332.md for the current audio audit and docs/ANNOUNCER-HD-V331.md for the previous arena audit and earlier docs for prior checkpoints. Earlier documentation refers to previous checkpoints. The source and original generated masters are private; the published repository contains static build files.
