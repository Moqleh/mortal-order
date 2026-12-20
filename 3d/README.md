# MO / Mortal Order · Jordan Edition — V4.0 3D Preview

Designed by Mohammed Al-Oqleh.

V4.0 is an experimental 3D presentation of the established side-view fighting rules. The V3.6.1 classic release remains separately available at the repository root.

- All 20 fighters are procedural articulated volumetric meshes with individual physique, costumes, hair, material palettes and facial textures derived from the approved portraits. Limb positioning uses analytic two-bone joint animation, not a skinned, motion-captured or scanned AAA asset pipeline.
- All 10 Jordan stages have textured 3D foreground geometry and purpose-built landmark geometry. The default cinematic rendering combines a 3D foreground with the original panorama; select **Profile → Graphics Quality → 3D · Full modeled arena** to display the reconstructed landmark geometry. Neither mode is an exact architectural scan.
- 21 existing individual abilities (including AWS's exclusive Agal Strike) are represented by volumetric effects. Combat collision, powers, player controls, announcements, CPU, and existing local modes and replay rules are unchanged.
- Auto, High, Performance and Classic graphics options, original PWA install and mobile landscape controls. Automatic compatible presentation fallback when WebGL is not supported.
- The deterministic simulation stays 3.6.1-s0.6; old replays remain compatible. Only the presentation version changes.

## Validation

136 existing automated tests passed. Browser tests performed rendering for all 20 playable fighters and all 10 arenas in cinematic and full modeled settings, desktop AWS real hit, and mobile landscape with 11 controls in Performance mode, AWS Agal hit for 13.2% HP and valid replay export. The mobile test used software-rendered Chromium and showed approx. 18 displayed FPS during the sampled match. Actual mobile device performance and audio are unverified. This preview uses original stylized approximations rather than professional rigged photoreal assets; further model topology, textures, motion and GPU optimization are necessary.

No paid generation services or online gameplay services were used. The original user-supplied art, logo, designer attribution, privacy policies and audio are retained. 
