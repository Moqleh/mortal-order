# V3.5.0 — Continuous 2.5D motion
Designed by Mohammed Al-Oqleh. This is a presentation upgrade, not a new deterministic ruleset. It preserves all 20 original characters, ten arenas, local modes, audio, touch input, PWA installation and existing replays.

## Changes
- A subdivided textured mesh deforms the original sprite art in real time. WebGL uses indexed triangles and cached atlas textures; Canvas2D uses a lower-density affine triangular mesh when WebGL is unavailable. Adaptive backing resolution avoids rendering an unnecessarily large offscreen texture.
- Locomotion alternates stance and swing. Phase is distance-linked to reduce foot sliding; upper-body counter-shift, breathing, guard, jump tuck, landing compression and gradual recoil are localized instead of scaling an entire fighter.
- Strike anticipation, chamber, extension and retraction follow the authoritative active frames and each super beat. Punches, kicks, uppercuts and sweeps apply distinct localized motion. The sprite alpha silhouette determines the strike tip and the opponent's visual edge at that height. The effect aligns with game-confirmed contacts; it never changes hit detection or damage. Skin deformation is limited to keep the source artwork recognizable.
- Depth cues: proximity-dependent soft shadows, planted-foot contact, motion-driven dust, arena lighting/grade, directional camera kick, less obstructive attack effects. Fullscreen arena occupies more of the mobile display, with compact overlaid HUD and toolbar. Health damage has a delayed trail. Controls remain separate below the arena.
- Existing offline cache version, installation guide and app icon are retained with the new files. Only the shell is guaranteed to be cached after first load, not all assets.

## Validation
- Build/typecheck and **97 automated tests** passed. These include the prior deterministic combat, replay, audio, profile, installation and fullscreen cases, plus six visual-motion tests.
- Local Chromium: all 20 characters rendered in eight states on both WebGL and Canvas2D. Real local landscape gameplay tested walking, punch contact, three-hit super, health reduction, touch controls and fallback kick contact. No browser script errors in these checks.
- Actual frame rate is device-dependent; this development build was checked using an emulated browser, including a software-rendered GPU. No physical iOS/Android performance certification.
- This is animated 2D texture deformation, **not** a fully rigged 3D-character fighting game. Existing source keyframes can still change visibly; some contact visuals remain approximate because authoritative hit regions are simplified. Modern AAA-quality 2.5D requires original 3D models, rigging, motion capture or authored skeletal clips, materials, 3D arena geometry, and hardware QA. Those are not included in V3.5.0.
