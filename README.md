# MO / Mortal Order — Jordan Edition
V3.3.3 development preview — Designed by Mohammed Al-Oqleh.

**Play:** https://moqleh.github.io/mortal-order/

- All 20 original fighters are playable and selectable as either side, with their own full-body artwork and provisional movement speed, damage, attack timing and reach parameters.
- Original approved MO logo and app artwork, ten standalone 1672×941 Jordan arena backgrounds, bilingual game navigation, About / Legal / Privacy and designer credit linked to [Mohammed Al-Oqleh’s official website](https://moqleh.github.io/mohammed-al-oqleh-official/).
- Local play, CPU opponents, four-duel story route, five-duel arcade ladder, 19-opponent gauntlet, VORTEX boss battle, training, guard drill and local replay.
- Direct arena touch: upper-body tap/punch, lower-body tap or downward swipe/kick, upward swipe/jump, sideways swipe/dash, hold/block; dedicated PUNCH, KICK, SPECIAL, SUPER and block buttons, and keyboard controls.
- Original synthesized impacts, guard, footsteps, dash, jump and ambient audio, plus 34 bundled English neural announcer cues (Kokoro-82M; independent stock-voice blend, original arcade sound treatment) (all rounds, fight, KO, time up, draw, named fighter winners, victory and defeat). Announcer has a separate on/off setting. Test Sound in Profile; browser audio unlock requires a user gesture.
- All 20 fighters now have distinct punch and kick attack frames. Special is a step-in strike with fighter-colored effects; a super uses a real two-stage punch and kick finisher, costs 50% energy, and causes knockdown on the second hit. One super charge is available at the beginning of each round; strikes restore energy. Revised input buffering, body separation, and dedicated tactile feedback.
- Fixed 60Hz Q16.16 simulation, versioned replays; old S0.1 and S0.2 replays still verify. 58 automated tests passed (see current QA record). Each of 20 fighters entered a browser match and landed damage. Direct touch gestures verified in emulated mobile Chromium.
- Local profile, settings, match history, share link and concept store.

This is a development build, not a finished AAA or commercial game. All fighters have distinct artwork and punch/kick poses, with individual tuning. Their special/super choreography remains based on shared attack logic with individual presentation, not a full unique move set or skeletal animation. Online/private matchmaking, ranked, tournament/team, live spectating, cloud accounts and real purchases are not implemented. Story/arcade/gauntlet are local bout sequences, not completed cinematic campaigns. Physical handset audio and performance have not been independently validated.

GitHub Pages static build. Third-party notices in `third-party/`.

## Development
Node.js 24+: npm ci, npm test, npm run build, npm run preview. See docs/COMBAT-V333.md for the current combat audit, docs/ANNOUNCER-NEURAL-V332.md for the audio audit and docs/ANNOUNCER-HD-V331.md for the previous arena audit and earlier docs for prior checkpoints. Earlier documentation refers to previous checkpoints. The source and original generated masters are private; the published repository contains static build files.
