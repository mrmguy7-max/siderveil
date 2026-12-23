# Siderveil

An original real-time node-conquest strategy game for the browser. The application has no backend or remote runtime dependencies and can be prepared for offline play.

## Play

- Explore 24 operations across four sectors: The Luminous Reach, The Fractured Prism, The Celestial Choir and The Sable Zenith. Learning, Standard and Expert change opponent decisions, not intrinsic site statistics.
- Select an owned site, then an adjacent target. Choose 25%, 50%, 75% or 100%, review the quoted amount and travel time, then Send. Dragging to a valid target dispatches directly unless disabled in Settings.
- Core sites root supply. Disconnection leaves a visible grace period and then reduces production to 70% under standard campaign rules. Restore a connected route to recover. The deterministic simulation advances in 20 ticks per second.
- The five site roles offer different tradeoffs: Core, Forge, Relay, Bastion and Vault. Later operations include alternating current windows; the order preview shows current and next timing. Fleets keep the travel time committed at departure.
- Doctrine Studio offers one active sidegrade at a time. Inspect an option, read its specific benefit and cost, and equip it if the selected operation and earned sector progression permit. Doctrines do not permanently stack.
- Actual victory earns one star. Each operation's briefing shows two independent optional objectives: preserve a stated share of the actual force raised, and a map-specific tactical achievement. Each fulfilled bonus earns one additional star. Losses/draws earn none. Best stars are stored for the exact map and difficulty; higher-tier clears may unlock lower-tier content but do not fabricate lower-tier medals.
- Skirmish offers unranked practice across the authored maps and rule/loadout options, separate from ranked progression. Pause, then Save & exit to resume. Settings and progression are stored locally; resetting progress is explicit.

- Echo Lab keeps one explicitly saved completed battle on this device. Inspect recorded decisions or checkpoints, then rehearse an alternate route with the original simulation and AI state. Alternatives are unranked and do not overwrite ordinary practice or campaign progress.

Local progress is shared between tabs on the same origin. Only one ordinary campaign or practice match can hold the write lock; another tab can review existing progress and retry after the active match saves or exits. If secure local storage or Web Locks is unavailable, play is explicitly session-only. Echo alternatives never write ordinary progress.

## Build and local verification

Node 24 is the intended local/CI build environment. Use npm ci for the exact development dependency lock; no third-party runtime package download is needed. Run:

- npm run lint
- npm test
- node tools/build.mjs
- node tools/release-check.mjs .
- node --test tests/release-mutations.mjs
- node tools/serve.mjs dist 7318

Open the local address shown by the server. The build emits static dist/, relative install manifest, a scoped service worker, and release-manifest.json pinning every release file by SHA-256. The worker verifies all deployment bytes before writing its own version cache, waits for old clients to close, and cleans only obsolete caches belonging to its own installation scope. The release checks verify exact file sets, provenance and cache integrity.

The native browser suite uses project-local Playwright with its matching Chromium or WebKit executable (install the requested engine through Playwright's supported installer). Run tests/release-browser.mjs, tests/release-victory.mjs, tests/release-progression-browser.mjs, tests/release-timed-vault-browser.mjs and tests/release-echo-browser.mjs with the engine name chromium or webkit. On a separately selected local Chrome installation, CHROME_PATH may point to the executable. The browser tests use synthetic gameplay only. Desktop engine/device emulation does not certify physical phones, installed Safari PWAs, or audible physical-device playback.

## Attribution

Phaser is included with its MIT license in vendor/PHASER-LICENSE.md. The game's art and audio are original; release provenance and SHA-256 receipts are recorded in the assets manifests. Source image/audio masters and internal development evidence are not part of the packaged game.
