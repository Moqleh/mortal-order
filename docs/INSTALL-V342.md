# V3.4.2 — Mobile installation
The playable web build displays a gold down-arrow installation control under the MO header on mobile before navigation. The current browser language setting is reflected in the control and the installation guide. Standalone mode and active combat suppress the control.

- Supported browsers: the control calls the browser-managed install prompt when `beforeinstallprompt` is available, with acceptance/dismissal handling.
- iPhone/iPad: Safari Share → Add to Home Screen → Add. Installation requires a user action; websites cannot force it.
- Android fallback: Chrome or a supported browser → browser menu → Install app / Add to Home Screen.
- Embedded game: open the standalone game URL in a separate tab before installation.
- Manifest uses a stable relative ID, standalone display and 192/512-pixel app icons. The service worker caches the shell, including current hashed JavaScript and CSS. Arena/audio assets can require an internet connection on first access; complete offline availability is not guaranteed.

## Validation
Chromium emulation confirmed zero installability errors, successful service worker registration, shell caching, immediate Android CTA, bilingual fallback, synthetic native-prompt callbacks for acceptance/dismissal, standalone suppression, iOS instructions at 320px, no horizontal overflow, suppression during combat, and the embedded-game direct link. The OS-controlled install dialog and real iOS/Android devices were not physically tested. Previous fullscreen and gameplay features are retained.
