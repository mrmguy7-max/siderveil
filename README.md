# Siderveil

An original real-time node-conquest strategy game for the browser. The application has no backend or remote runtime dependencies and can be prepared for offline play.

## Play the spatial campaign

The main Home opens the new Normal campaign: 24 operations in four sections, with three multi-front operations and 28 fronts along a complete chosen route. The earlier Learning and Original challenge save families remain separate; other new difficulties are not yet available.

- Select a friendly site, then tap an unowned or enemy destination, or freely drag to a destination; drag to reinforce an owned site. If drag is disabled, use the dedicated Reinforce control. Fleets can stage in open space, move again, and regroup. Sweep and multiselect support coordinated transfers. Use Zoom, pan and Fit to navigate the battle.
- Transfers depart in staggered groups, competing with paid site development and abilities for actual reserve units. Supply affects production and objectives rather than banning direct movement. Rivals react to visible battlefield positions and moving forces.
- Earn one Insight on a first distinct operation clear. Best stars are retained on replays; earning all three stars on all six operations of a section grants one additional Insight once. A real linked operation awards progress only after all required fronts are completed.
- Choose a Doctrine branch with actual earned Insight: Weave, Bloom or Aegis. Later unlocks add stronger tactical effects with explicit paid casting costs. Appearance rewards depend on verified local mastery only and do not change combat parameters.
- Practice includes independent chapter rehearsals, a skill Sandbox, front tests, appearance preview, and six Afterimage rehearsal contracts. These do not award campaign progression. Learn is optional.
- Save slots and durable receipts stay on this browser's origin. Existing legacy and earlier campaign records are not silently converted. Installation and Settings are shared; Reset legacy progress does not reset spatial campaign slots.

## Legacy Archive: original campaign

Open Practice → Legacy Archive to access the original, different movement rules and all historical modes. Return to spatial home from the Archive menu. The following rules apply to the legacy game only.

- Explore 24 operations across four sectors: The Luminous Reach, The Fractured Prism, The Celestial Choir and The Sable Zenith. Learning, Standard and Expert change opponent decisions, not intrinsic site statistics.
- Select an owned site, then an adjacent target. Choose 25%, 50%, 75% or 100%, review the quoted amount and travel time, then Send. Dragging to a valid target dispatches directly unless disabled in Settings.
- Core sites root supply. Disconnection leaves a visible grace period and then reduces production to 70% under standard campaign rules. Restore a connected route to recover. The deterministic simulation advances in 20 ticks per second.
- The five site roles offer different tradeoffs: Core, Forge, Relay, Bastion and Vault. Later operations include alternating current windows; the order preview shows current and next timing. Fleets keep the travel time committed at departure.
- Doctrine Studio offers one active sidegrade at a time. Inspect an option, read its specific benefit and cost, and equip it if the selected operation and earned sector progression permit. Doctrines do not permanently stack.
- Actual victory earns one star. Each operation's briefing shows two independent optional objectives: preserve a stated share of the actual force raised, and a map-specific tactical achievement. Each fulfilled bonus earns one additional star. Losses/draws earn none. Best stars are stored for the exact map and difficulty; higher-tier clears may unlock lower-tier content but do not fabricate lower-tier medals.
- Skirmish offers unranked practice across the authored maps and rule/loadout options, separate from ranked progression. Pause, then Save & exit to resume. Settings and progression are stored locally; resetting progress is explicit.

- Echo Archive keeps up to three explicitly saved completed ordinary battles on this device. Choose a numbered recording to inspect decisions or checkpoints in Echo Lab, then rehearse an alternate route with the original simulation and AI state. When the archive is full, choose and confirm which recording to replace, or explicitly delete a recording; no recording is silently evicted. Alternatives are unranked and do not overwrite ordinary practice or campaign progress.

## Beyond the Veil

After clearing the original 24 operations on a chosen difficulty or higher, ranked Expeditions open. Practice is available immediately.

- 24 multi-front Expeditions span four new constellations and 59 authored battlefields. Operations use supplied Circuit scoring, paid Vault commitments, and Hold or conquest objectives. Each front begins with its own authored forces; no automatic unit carryover.
- 48 finite Trials have precise, operation-specific signatures. A regular victory does not necessarily earn a Trial certificate. Clear the corresponding ranked Expedition at the chosen difficulty or higher to unlock a Trial. Practice remains open and never creates ranked awards.
- Completing a constellation on Learning, Standard, or Expert enables 1, 3, or 5 local Custom Chain recipe slots respectively. Choose two or three actual fronts, configure eligible doctrines and opponents, and practice unranked without changing campaign records.
- Conclave War opens after completing all six Sovereign Convergence Expeditions on the chosen difficulty or higher. Decisions in the opening battle produce different real later fronts.
- Siege Theatre includes four regional scenarios. Clear all six operations in the corresponding constellation to unlock ranked play. Supply both relief outposts to open shared reserve crossings. A first-relief root victory earns mastery; a legitimate ordinary clear need not earn mastery.
- Ascendant Mastery opens after a genuine Conclave route clear on the chosen difficulty or higher. Two authored theatres combine a supplied Circuit stage and a paid two-Vault objective. Compatible paired doctrines split their effects and tradeoffs 50/50, rather than stacking full strength.
- Large expansion saves can use the bounded, lossless local replay encoding. The game continues to read existing plain expansion saves; original campaign, practice, and Echo records remain separate. A future rollback must retain this decoder to resume newly packed expansion saves. Older builds without it may be unable to open those saves; keep the bytes and return to a compatible build rather than clearing progress.
- Each mode has distinct verified local saves and ranked results. Higher-tier clears unlock access without inventing lower-tier rewards; actual Practice never writes ranked records.

Legacy local progress is shared between tabs on the same origin. Only one ordinary campaign or practice match can hold the write lock; another tab can review existing progress and retry after the active match saves or exits. If secure local storage or Web Locks is unavailable, play is explicitly session-only. Echo alternatives never write ordinary progress.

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
