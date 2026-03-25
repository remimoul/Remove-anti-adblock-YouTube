![Remove blocker](https://i9.ytimg.com/vi_webp/DufgQ5I_emU/mqdefault.webp?v=6532ec84&sqp=CIi706kG&rs=AOn4CLC-lKKkLBr2m4Sk8sQO7N0YomCFUQ "Remove blocker")

# YouTube Anti-Adblock Killer (Optimized)

YouTube released updates that automatically open warning pop-ups or block the player if you are using an adblocker.
This script instantly detects and removes these anti-adblock components and resumes your video automatically.

### Key Improvements (v1.1.0)

- **Instant Detection**: Uses `MutationObserver` to react immediately when YouTube tries to show an alert, replacing the old 1-second interval.
- **Auto-Language Support**: No manual code editing required. It natively supports English, French, German, and more.
- **Modern Selectors**: Optimized for YouTube's latest "Enforcement Message" models.
- **Smart Ad-Skip**: Automatically clicks skip buttons for ads that might still slip through.
- **Auto-Resume**: Forcefully resumes video playback after clearing blockers.

## Why this exists

We value our time and believe that the current YouTube Premium model doesn't sufficiently compensate creators for their work. We want to support our favorite creators in a fair way, without being forced into intrusive tracking and advertising ecosystems.

## Installation

1. You need a userscript manager installed in your browser. This script is optimized for [Tampermonkey](https://www.tampermonkey.net/).
2. Create a new script in Tampermonkey and paste the content of `tampermonkey.js`.
3. Save and refresh your YouTube tabs.
