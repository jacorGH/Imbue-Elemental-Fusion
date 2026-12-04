# Imbue: Elemental Fusion

A dependency-free, mobile-first elemental puzzle duel. Deploy the contents of this ZIP to the root of a GitHub Pages repository. No package manager or build step is required.

## Current gameplay

- **Fusion Rush (default):** Swap neighboring gems horizontally or vertically by swiping from a tile, or tapping two adjacent tiles. Form a straight horizontal or vertical line of 3+ matching colors to clear the whole edge-connected group, build cascades, and send chaos stones to the rival. Elemental cores can appear and trigger burst, row, column or prism clears when matched. Matches are checked before gravity after a swap. New rows rise from below; use RAISE to bring in the next row sooner. A blocked ceiling for 3.5 seconds ends the duel.
- **Cascade:** Move, rotate and drop falling pairs, linking 4+ matching gems. Remains playable.
- **Gravity Shift:** Temporarily hidden from the mode selector while Fusion Rush is being developed. Its implementation and assets remain in the source.

Victory is by stack-out only. Scores are records, not victory conditions. Choose one of four heroes and charge their special abilities with clears. Counter incoming curses with your own matches. Chaos stones cannot be swapped and disappear next to a match.

## Controls

Fusion Rush: swipe up, down, left or right to swap, or tap two orthogonally adjacent tiles. One swipe performs one swap. A straight horizontal or vertical line of 3+ triggers the entire edge-connected same-color group. Corners, diagonals and squares alone do not count. Use Power and Raise at the bottom. Keyboard: arrows move the cursor, V changes pair orientation, X swaps, Space raises, C casts, Esc pauses.

Cascade: swipe sideways to move, tap to rotate, swipe down to drop; on-screen buttons also work. Keyboard: arrows move, X rotates, Space drops, C casts, Esc pauses.

## Elemental polish

Fusion Rush clears trigger red lava flows with embers, blue tidal floods with foam and droplets, green vines and leaves, yellow lightning and wind, and purple arcane vortexes. These animations are cosmetic, with limited opacity and duration so the board remains legible. The existing adaptive original music, incoming curse warnings, attack counters and cascade sound effects remain. Reduced-motion preferences suppress the new effects. Vibration is optional and depends on browser support.

The cabinet-style interface uses metallic panel borders, rune trim, illuminated selection states, and compact controls. The game prevents normal double-tap zoom and text selection during play; browser accessibility overrides may still apply.

## Deployment

1. Extract the ZIP directly into your repository root (index.html should be at the root).
2. In GitHub, open Settings → Pages, select Deploy from a branch, select your main branch and / (root), then save.
3. Visit the published URL. A service worker provides offline caching after the initial successful load on HTTPS. Its cache identifier is updated in this release.

The supplied artwork, icons, and optional GLB models are retained; confirm publication rights for the artwork. The live game uses a Canvas renderer, not the GLB models.

## Files

- index.html, style.css — game interface
- game.js — core duel, rendering and input
- modes.js — Fusion Rush and retained Orbital logic
- music.js — original procedural music
- effects.js, polish.js, elemental.js — clear effects, incoming attacks, feedback
- assets/ — portraits, icon, hero art and editable model placeholders
- manifest.webmanifest, sw.js, .nojekyll — GitHub Pages/PWA support

## Private fusion duels (Fusion Rush)

Open **Fusion Duel** from the main menu. Host: Create Room, share the 10-character code, then Start Duel when both players have pressed Ready Up. Guest: enter the room code and Join, then Ready Up. Both choose their hero before starting. Fusion Rush is the initial online mode; Cascade remains a solo mode and Gravity Shift stays hidden. Both players get the same seeded starting field and initial next row. Subsequent row selection adapts to each player's field. Each client controls its own board and sends validated snapshots and cumulative attack totals over an ordered PeerJS WebRTC data channel. Duplicate or stale snapshots do not repeat attacks. Matches are casual and trust each client, not server-authoritative or cheat-proof. There is no account, chat, matchmaking, ranking or persistent room storage.

The PeerJS client is loaded only when creating/joining a room. GitHub Pages source deployments use the pinned PeerJS 1.5.5 CDN fallback if the local vendor file is not present; native builds bundle the npm copy locally. Default PeerJS Cloud provides signaling. This does not guarantee a connection on every network: restrictive NAT/firewalls may need a production TURN service. No TURN credentials are embedded. Gameplay snapshots are sent up to four times per second (immediate packets for important events) directly through the data channel, not through the signaling server. The signaling service's availability and actual free-service limits are external to the game.

Connection recovery uses jittered delays of 3, 6, 12, 24 and 48 seconds, one attempt at a time, bounded connection timeouts, and manual Retry after the cap. The host listens rather than repeatedly dialing; the guest reconnects to the same room. A healthy connection lasting 30 seconds resets the retry budget. Offline/background retry attempts are suspended. Loss of the data channel pauses the local match; a silent connection is detected after 8 seconds. Both boards resume after state exchange and synchronized pause flags. Refreshing/closing the app or a fatal signaling error may require starting a new room; matches are held in memory. Either player can leave or pause. Use private codes with people you know; this is not a competitive anti-cheat protocol.

## Native packaging and GitHub Actions

The static root remains compatible with GitHub Pages branch deployment. The included `package.json`, `capacitor.config.json`, `scripts/build.mjs` and `.github/workflows/native-build.yml` prepare a separate `www/` web bundle for native packaging using Capacitor 8. The workflow is manually triggered from GitHub Actions → Native build checks → Run workflow. It installs dependencies, builds the web bundle, creates native projects if absent, and attempts to upload an Android debug APK, unsigned release AAB and unsigned iOS simulator .app. This is a build-check workflow, not automatic store submission. The package versions use a pinned PeerJS release and a compatible Capacitor 8 range; commit a generated npm lockfile after the first successful dependency install for reproducible builds.

Local steps: `npm install`, `npm run build`, `npx cap add android`, `npx cap add ios` (macOS), `npx cap sync`. Native projects may then be committed for signing, icon/splash customization, platform permissions and store metadata. Change the provisional app ID `com.imbue.elementalfusion` to your own unique identifier before publishing. Supplied web icon artwork is retained; native icon catalogs and launch screens still need to be generated from it. Android release signing, iOS device signing/archive/export, store accounts, privacy disclosures, release SDK compliance and store submission are not configured. For iOS, build a signed device archive rather than submitting the simulator build. The native webview WebRTC behavior and production TURN needs must be tested on physical devices. No signing secrets should be committed to the repository.

## Latest verification

JavaScript syntax checks and an inline Chromium test at 390×844 passed with a simulated PeerJS host/data channel: room creation, same-seed starting board, stable initial board, outgoing and deduplicated incoming curses, remote pause/resume, disconnect/reconnect state exchange, victory on remote stack-out, and returning to solo mode. The live signaling server, real WebRTC transport, guest device, npm install, native workflows, physical phone and store submissions have not been verified in this environment; network package downloads and normal browser navigation were blocked. The CDN fallback is required for source deployment unless the vendor dependency is bundled. The game remains playable offline in solo mode.

## Share links and install to the home screen

Host: open Fusion Duel, create a room, wait for the room to be ready, and tap **Invite**. Use the device share sheet to send the message/link by text, WhatsApp, etc. Unsupported share sheets fall back to copying the whole message. Keep the room open and return to the game after sharing. Guests open the HTTPS link (`?room=...`) for that specific room; valid invitations automatically connect on supported platforms, or show a Join Friend button in iOS browsers so guests can choose to use the installed app instead. The host still starts the battle. Expired rooms are subject to the existing bounded retries, not an infinite loop. The Share Game button sends the base URL without a room. Copy Code remains available. Full invite URLs can also be pasted into Fusion Duel.

The install button uses the browser installation prompt when available and otherwise displays platform instructions. In Safari on iPhone, use Share → Add to Home Screen → Open as Web App (if shown) → Add. On Android use Chrome's Install app or Add to Home screen. This launches a standalone PWA with the existing home-screen artwork and no normal browser address bar. Installation is user-controlled. Compatible browsers can deliver new invite URLs to an existing app window; iOS does not reliably route ordinary HTTPS message links into an installed PWA. On iPhone, use Copy Code from the invitation, open the installed icon, and paste it into Fusion Duel, or simply tap Join Friend in Safari. No reliance on shared browser/PWA storage. Internet remains necessary for multiplayer.

Native builds include Capacitor App and Share plugins and receive verified-domain deep-link events when the native OS is configured to deliver them. Set the GitHub Actions repository variable `IMBUE_PUBLIC_URL` (or the legacy `GEMFALL_PUBLIC_URL`) to the actual HTTPS site URL (including the repository path) if using a custom domain or different hosting; otherwise the build uses the standard GitHub Pages URL derived from GITHUB_REPOSITORY. Local builds can set that environment variable or edit public-config.js. The native app does not share localhost. To make a text-message link launch a future installed App Store / Play Store app, configure iOS Associated Domains and `/.well-known/apple-app-site-association`, plus Android verified App Links and `/.well-known/assetlinks.json` using your real Apple team ID, final bundle ID and Android signing fingerprints. These files belong at the domain root, not a project subpath; a custom domain is often simplest. Follow https://capacitorjs.com/docs/guides/deep-links . These associations are not configured by this ZIP; no credentials or fingerprints are invented.

Invitation update verification: JavaScript syntax checks and isolated mocked-API tests covered room URL generation, path preservation, share payloads, duplicate invite suppression, iOS browser choice, standalone handling and native public URL selection. Browser navigation was blocked by the test environment; actual share sheets, installed PWA launch routing and live PeerJS remain unverified.

## Player journey and arcade polish

Imbue: Elemental Fusion is the new working release title. New local progression includes XP, levels, titles, six achievements, unlockable arena palettes and gem styles, win streaks, and nickname-based friend records. Profile data stays on the current device. The daily challenge uses a UTC date-derived starting seed; it is a solo duel with a local best, not a synchronized leaderboard. Training walks through a swap, hero power and manual row raise, then allows free practice without AI attacks, automatic rising or recorded losses. Best-of-three and best-of-five series count individual stack-out rounds; draws are replayed. The host chooses online series length. The new ready-up lobby, fixed emotes, nickname display, connection round-trip latency, and same-room rematches use the existing direct data channel. Ping messages run every five seconds while connected, not against PeerJS Cloud; the existing bounded signaling backoff remains. Multiplayer protocol version 4 requires both friends to update. Character reactions use the supplied static portraits with motion and glow; realm palettes, cinematic ability overlays, victory art, elemental surges, and rune activation beams are lightweight Canvas/CSS effects, not new 3D character assets. Core combinations now trigger named hybrid clears; see Fusion Break below. Larger clears retain their existing scaling. Result sharing uses a PNG card where the browser supports file sharing, and text through native Share or browser fallbacks. No new server or account is needed.

## Fusion Break

When cores of at least two distinct colors clear in a single resolution (including existing core-triggered clears), the first two colors in fixed fire/water/nature/lightning/arcane order produce a hybrid. One hybrid per resolution adds up to six occupied tiles in its pattern. Any additional cores can trigger their normal powers; no second hybrid is generated in the same resolution. Extra colored tiles contribute to the usual score, charge and curse attack calculation, not a separate damage multiplier. The AI evaluates these same rules. Both players must update to the new protocol and create a fresh room. Older room codes are not compatible.

- Fire + Lightning: Plasma Storm (cross)
- Water + Nature: Overgrowth (roots)
- Fire + Water: Steam Burst (nearby tiles)
- Lightning + Arcane: Astral Tempest (high stacks)
- Fire + Nature: Wildfire (rows)
- Water + Arcane: Abyssal Vortex (columns)
- Fire + Arcane: Solar Rift; Water + Lightning: Thunder Tide; Nature + Lightning: Verdant Volt; Nature + Arcane: Spirit Bloom.

Open Fusion Codex from the menu for the patterns. Nova, Shockwave, Strike and Prism cores retain their earlier burst/row/column/color clear behavior. Fusion Rush and Cascade are available; Gravity Shift remains hidden. The app now includes a refreshed original five-element emblem icon set, and the Add to Home Screen button is shown in browsers and hidden in standalone/native mode or after a confirmed install in the current browser session; the prior character and hero artwork is retained. Local browser storage keys are unchanged to preserve progress on the same origin. Keep your existing GitHub Pages repository URL if you want to preserve that progress and installed PWA scope. The provisional native ID changed to `com.imbue.elementalfusion`; before store submission confirm your unique bundle ID and configure native icons, signing, domain associations and store listings. Existing native builds under the old ID are separate installs. Name clearance is not guaranteed.

## Current verification

Current build: syntax checks passed for all JavaScript and the native bundle script. An inline 390 × 844 mobile Chromium test verified the title, all ten hybrid match plans, the six-extra-tile cap, the ten-entry Fusion Codex, and Plasma Storm resolution, banner and canvas effects with no JavaScript errors. External images were not loaded in the inline test. Live PeerJS, actual GitHub Pages, installed PWA, physical iOS/Android and native signing/builds were not reverified. Prior-build test results above are historical.


### Layout note
This build adds extra top safe-area spacing for iPhone browser/PWA play so the header and battle UI sit lower and avoid the notch/status-bar area more reliably.


## Match and difficulty update
Fusion Rush now requires an unbroken straight line of at least three same-color tiles before a connected group detonates. Cores count as their base color, and existing core blast/fusion chain reactions are retained. Natural line matches from falling tiles or a raised row still count. Cascade retains its four-connected rule. Relaxed solo AI acts every 3.6 seconds (previously 2.6), sometimes makes a non-optimal legal move (25% chance), waits at least 6.5 seconds after detecting a charged power, and generates 70% of its usual curse attack count, rounded down with a minimum of one. Balanced and Fierce decision cadence and attack strength are unchanged. Both online players must update to the new rules. The install button is hidden when running installed or following an accepted browser installation; Safari cannot reliably detect an installed PWA from an unrelated browser tab.

Verification for this update: JavaScript syntax checks, isolated game-logic checks (including corners, squares, straight lines, connected branches, prism/core chains, hybrid activation, Cascade, tutorial and 250 seeded starting boards/first raises), Relaxed attack/power timing checks and mocked installation visibility checks passed. Physical iPhone, full browser gameplay balance and live multiplayer were not tested in this update.

## Sky Fusion and meteor attacks
Sky Fusion is a new solo/AI mode on the 6 × 10 swap field. Tap a field column to aim a horizontal pair (the far-right column uses the last two columns), then press DROP PAIR or let the countdown expire. Cyan arrows and dashed colored landing markers show the target. After the pair lands, swap adjacent pieces in all four directions. Straight lines of three ignite the entire connected same-color group, with the existing cores, fusions, and cascades. No bottom rows rise in this mode. A blocked ceiling for 3.5 seconds of actionable play ends the duel. The drop interval starts at 4.6 seconds and accelerates; Relaxed rivals receive slightly slower drops and retain the previous difficulty adjustments. Existing online play remains Fusion Rush only.

Incoming chaos-stone waves now batch up to 6, 8, or 12 stones when the queue is large enough (Gravity Shift is unchanged and remains hidden). Heavy Impact, Meteor Storm, and Chaos Cataclysm warnings show the remaining count, with a banner and low impact tone when a large wave starts. Larger impacts add a short board shake and optional vibration on supported devices. Counters, shields and existing attack-generation rates are preserved. No speech audio is included. Reduced-motion preferences suppress the added shake.

Verification: all scripts syntax-checked; inline mobile Chromium (390 × 844) verified Sky Fusion mode selection, landing, horizontal swap, corner rejection, connected-line clearing, 12-stone drop and warning, and switching back to Fusion Rush and Cascade. Normal localhost navigation was blocked by the test environment, so external assets, deployed PWA, live PeerJS and physical phone behavior were not reverified. New-mode balance requires playtesting.


### AAA polish pass
This build adds reactive living arenas, hero-themed procedural music, announcer-style hype callouts, destructible chaos stone shard effects, upgraded heavy-drop warnings, and expanded end-of-match highlights.
