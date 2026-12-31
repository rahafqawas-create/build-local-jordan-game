# Game Specification — Draft v0.3

**Status:** Technology stack, server-side session authentication and currency-only gameplay persistence approved (Dec 31, 2026); remaining specification decisions and overall team review Pending. Not approved for gameplay implementation.

**Basis:** Jordan_Game_Master_Handoff.md and subsequent confirmed decisions on Arabic RTL, mobile landscape and desktop controls, plus the team-approved technology stack, technical requirements, server-side session authentication and clarified persistence scope (Dec 31, 2026). The customized repository template was not available for inspection; this standalone draft must be reconciled with its existing headings and required fields before replacing the repository file.

## 1. Project overview

- **Game name:** Pending (use existing temporary project identifier).
- **Competition / track:** Build Local / Build a Game.
- **Team:** Two builders, Hashemite University students; implementation teammate and design/assets teammate. Official registration details and competition requirements: Pending verification.
- **Audience:** Jordanian users interested in games, tourism and local culture.
- **Concept:** A mobile-first, first-person 3D multiplayer browser game recreating a compact, recognizable part of Downtown Amman (وسط البلد), starting near the Roman Theater. Players explore, meet other players, interact with authentic local businesses and complete replayable challenges.
- **Value:** Combine real places, permitted local voices, local business experiences and enjoyable gameplay rather than a passive tourism brochure.
- **Success:** A small, working, tested MVP with meaningful exploration and interaction. Proposed first-minute validation: a player who has entered the world can navigate and perform a meaningful interaction; exact measurable target Pending. No mandatory 60-second whole-game duration.
- **Delivery:** Public browser link for mobile and desktop/laptop; no installation, native app or PWA required.

## 2. Core gameplay and user flows

The shared world remains available after a mini-game. Players explore freely, earn virtual JD through approved challenges, spend JD at supported venues and continue exploring. No mandatory round restart or repeated Play menu.

| Flow | Expected behavior |
| --- | --- |
| New player | Register with email, username and password → select dressed avatar → enter world near Roman Theater. |
| Returning player | Log in → restore saved avatar and balance → enter world without repeating onboarding. |
| Exploration | Move and look around → approach and target an eligible object or NPC → interact → continue exploring. |
| Memory challenge | Start challenge → view/memorize list → search and collect products → finish under approved rules → receive correctness feedback and eligible reward → replay or continue exploring. |
| Hashem | Interact with employee → view authentic menu → select food/drinks → validate purchase → receive confirmation → sit or continue exploring. |
| Multiplayer | Independent players enter shared world → see each other and move freely → interact independently or sit together. |
| Settings | Adjust volume/mute → return to game or log out. |
| Café (conditional P1) | Sit at table → first seated host starts when required players are ready → play in separate 2D interface → receive result → return to café. |
| Passport (conditional P1) | Visit approved location and meet approved stamp conditions → receive stamp; detailed conditions and persistence Pending. |

## 3. Functional requirements and priorities

### P0 — Must Have

**FR-01 World and exploration**
- Compact recognizable Downtown Amman with simplified Roman Theater and safe spawn nearby. Exact spawn, streets, dimensions, boundaries and accessible venues Pending field research.
- Stylized low-poly buildings, authorized storefront/signage references, basic lighting and reusable props. Accessible venues have actual openings; decorative buildings need only exteriors. Open storefronts preferred where authentic; manual doors if included.
- Solid walls, furniture and boundaries block movement; sidewalks/stairs as appropriate. Players cannot leave the playable area. Decorative vehicles, if included, are non-drivable.

**FR-02 Movement and controls**
- First-person camera with horizontal and vertical look; walk, unlimited run without stamina, one grounded jump, gravity and landing. No double jump or crouch. Players do not block one another.
- Desktop: WASD movement, mouse camera, Space jump, Shift run, E interact.
- Mobile: landscape, left movement joystick, touch camera look, right-side jump/run/interact controls; simultaneous movement, look and supported actions.
- Reusable look-and-interact behavior for eligible targets within reach. Exact interaction distance and optional crosshair Pending.

**FR-03 Accounts and persistence**
- Register using email, username and password; unique identifiers, secure login and logout in Settings. No forced email verification for initial MVP.
- Persist private account/profile data, authentication sessions, selected avatar appearance (existing profile requirement) and virtual JD balance in Replit PostgreSQL. The balance is the only persistent gameplay progression value in the current P0 scope. No separate level, XP, achievement, mission-progress or item-inventory system is required. Restore account appearance and balance across sessions/devices. Guest identities are prototype-only, not a substitute for final accounts. Minimal technical records needed to enforce transaction integrity and prevent duplicate rewards are permitted; these are not player inventory or progression features.
- Temporary movement/orientation/animation state is distinct from persistent account data. localStorage may hold device preferences only, not authoritative account data, session tokens or money.

**FR-04 Real-time multiplayer**
- Shared world; show other players' usernames, positions, orientations, movement and relevant animations. Usernames initially visible.
- Basic join, leave and reconnect handling using Socket.IO; authenticate production connections and validate multiplayer actions and game results on the server; independent NPC conversations and challenge sessions. Players can pass through each other.
- Practical player limit and detailed disconnect/reconnect rules Pending; verify with at least two independent clients.

**FR-05 Avatars and animation**
- Fully dressed stylized male/female avatar options, saved appearance, idle/walk/run/jump and sitting where needed. Smooth animation transitions. No requirement to render own full body or animated first-person hands.
- Agreed wardrobe direction: one unisex hoodie (3 colors), one wide-leg/non-skinny jeans design (3), one sneakers design (3), one hijab design (3), one red/white shemagh with agal (1). Five designs, thirteen appearance variants. Headwear optional; required clothing cannot be removed without replacement.
- Basic hairstyle/skin/hair customization where feasible; expanded customization P1. Exact colors, defaults, rig compatibility and asset feasibility Pending. Fully dressed presets may be used for prototype; permanent reductions require team approval.

**FR-06 NPC interactions**
- Stationary restaurant and shop employees with predefined choices and permitted prerecorded Jordanian Arabic replies; reuse suitable characters and simple animations.
- Independent simultaneous player-specific conversations and audio; no generative chatbot or moving pedestrian simulation. Subtitle/text presentation Pending.

**FR-07 Memory challenge**
- First required complete mini-game: memorize recognizable products, search 3D shelves/venues, look at and collect eligible objects using interaction control, automatically add to temporary basket, finish, receive correctness feedback and eligible virtual JD reward, replay.
- Independent transient challenge state per player; no physical carrying or permanent inventory. Collected products and the basket exist only for the challenge, are cleared for a new round and are not saved to PostgreSQL as player-owned items or restored across login sessions. Detailed live reconnect behavior remains Pending. Validate challenge completion/results and rewards server-side; reject forged results and prevent duplicate claims for a single completion.
- Baseline in Handoff: single supermarket. Later design proposal: Souq Memory Challenge with three fixed shops, six target products varying between rounds and limited collection time. Final venue and adoption of proposal **Pending team confirmation**; do not implement venue-specific assumptions.
- Pending: products, distribution/list size, memorization and collection durations, scoring, completion, wrong/missing items, replay and reward rules.

**FR-08 Hashem Restaurant experience**
- Recognizable authorized exterior/interior, actual menu and real JD prices represented in virtual currency.
- Employee dialogue and prerecorded responses; choose food/drinks, validate affordability and price, pay virtual JD, receive confirmation, sit at table. Other players can sit together and interact independently.
- Dish model only where needed; menu photos sufficient for menu. Exact menu, prices, permission and post-purchase presentation Pending. No cooking or order-rush game.

**FR-09 Economy**
- Virtual Jordanian dinar (JD), initial balance, rewards from approved mini-games, purchases at approved venues. Authoritative monetary values in integer fils.
- Persist balances in integer fils; validate purchases and rewards server-side, reject insufficient funds and duplicate reward claims. No persistent ownership of collected products or purchased food/drinks; retain only the balance and any minimal technical transaction-integrity records required for correctness. No real money, trading or loans.
- Starting balance, reward amounts, scoring conditions, repeat rewards and purchase effects Pending.

**FR-10 Interface and audio**
- Arabic interface and RTL text/menus, natural Jordanian dialect. Do not mirror camera, movement or fixed HUD controls. HUD includes balance, Settings and gameplay controls; no health/stamina bar. Visual identity and detailed layout Pending.
- Permitted prerecorded NPC replies, shopkeeper calls, Downtown/market/restaurant ambience, walk/run footsteps and collection/UI/payment/reward feedback. Use Babylon.js Audio or the Web Audio API for spatial audio, environmental sounds, NPC voices, footsteps and interaction feedback; positional sources where practical; mute/volume settings. No background music or real-time AI voice generation.
- Audio scripts, triggers, asset permissions and subtitle behavior Pending.

### P1 — Should Have (after stable P0)

1. Café multiplayer card game: real café setting, seating, first seated host, start when enough participants ready, separate 2D interface, synchronized valid turns/results/rewards and return to café. Exact rules (Hand is a candidate), 2 or 4 players, disconnect and start conditions Pending.
2. Quick Chat using predefined Jordanian phrases; exact phrases Pending.
3. Additional vegetable/fruit shops with simple purchase feedback, no permanent inventory.
4. Tourism passport with approved visit stamps and conditions; exact rules Pending.
5. Expanded avatar customization and improved fixed daytime lighting/visual polish where feasible.

### P2 — Extra Time

- Fictional cable car experience (not represented as an existing real installation), Roman Theater photography, proximity-based username display, café ordering, additional venues/mini-games, optional T-shirt and additional clothing, email verification/password recovery.
- No third mini-game until the first two are secure. Optional features require capacity and approval; do not compromise P0.

### Out of scope

Other tourism regions/cities; drivable vehicles or traffic simulation; moving pedestrian NPCs; advanced physics carrying/cooking; dynamic weather/day-night; persistent product inventory or separate P0 gameplay progression (levels, XP, achievements, mission history); purchasable clothing or image-to-clothing uploads; unrestricted global text chat, voice chat, friend systems or complex matchmaking; global leaderboards, WhatsApp score sharing, background music, real-money payments, generative gameplay AI; superseded impostor, horror, mission-race and parkour concepts.

## 4. Non-functional requirements

- **Compatibility and usability:** Mobile-first landscape browser experience and desktop keyboard/mouse; readable Arabic RTL, simultaneous touch input, minimal onboarding and clear feedback.
- **Performance:** Prioritize smooth mobile and desktop gameplay. Lightweight low-poly assets, textures, simple collisions and lighting; reuse meshes/materials/animations, load assets efficiently and bound network update frequency. Verify actual device loading, FPS, responsiveness and stable rendering on representative devices. Numeric FPS, latency, loading and concurrency targets Pending prototype measurements.
- **Security:** Safe password hashing, protected sessions/routes, input validation, authorization and ownership checks, parameterized database queries where applicable, server-only secrets, server-authoritative balances, purchases, rewards and multiplayer game results. Never expose credentials or weaken checks to ship.
- **Privacy:** Minimal personal data; use fake development data, keep contact details and unconsented recordings out of public repository and logs.
- **Maintainability:** Separate configurable content (products, menus, prices, dialogue, locations, assets, game settings) from gameplay logic; reuse existing systems and avoid redundant code and unnecessary dependencies. Changes to configurable values still require verification.
- **Reliability:** Handle join/leave/reconnect and failed operations without corrupting the saved balance or granting duplicate rewards. Detailed behavior Pending.
- **Authenticity and licensing:** Use original or authorized assets, business references and recordings; verify licenses, attribution, distribution rights and actual model/rig compatibility. No copying protected game UI/content.

## 5. Acceptance criteria (future tests; none executed)

| ID | Observable acceptance criterion |
| --- | --- |
| AC-01 | A new player registers, chooses a dressed avatar and enters the world near a recognizable Roman Theater; a returning player restores saved appearance and balance. |
| AC-02 | Desktop WASD, mouse, Space, Shift and E work as specified; mobile landscape supports simultaneous movement and look plus supported actions. |
| AC-03 | Player walks, runs without stamina, jumps once and lands; cannot pass through solid walls or leave map; can enter accessible venues and pass through other players. |
| AC-04 | Two independent clients see each other's usernames, position, orientation and animations; join/leave/reconnect behave according to approved rules. |
| AC-05 | Avatar remains dressed; required animation transitions and sitting work on compatible assets; saved appearance restores. |
| AC-06 | Two players interact with the same NPC independently; correct choices and replies play without interfering with the other player's dialogue. |
| AC-07 | Memory challenge supports correct, incorrect and incomplete outcomes under approved rules; collection, feedback, replay and eligible reward work; one completion cannot be claimed twice; a new round starts with an empty basket and signing in again does not restore collected products. |
| AC-08 | Hashem menu shows approved items/prices; valid purchase updates balance, invalid or unaffordable purchase is rejected; confirmation and seating work for independent players. |
| AC-09 | Saved balance and avatar restore on another device; unauthorized access, forged game results, balance/price tampering and duplicate rewards are rejected; expired or logged-out sessions cannot access protected routes or multiplayer. |
| AC-10 | Arabic RTL menus and HUD are readable without reversing movement or camera; audio triggers correctly, spatial sources respond to listener position where applicable, and mute/volume settings work; no background music. |
| AC-11 | Representative mobile and desktop devices complete core flows without blocking errors or crashes; measurable performance targets to be agreed and tested. |
| AC-12 | If included, café participants can start, complete server-validated synchronized turns/results, handle departure under approved rules and return to café; rewards cannot duplicate. Other included optional features receive explicit criteria before implementation. |

## 6. Technical constraints (confirmed only)

- **Approved stack:** Babylon.js for 3D rendering, scene management and character animations; HTML, CSS and JavaScript frontend; Node.js backend runtime; Express.js backend framework; Socket.IO real-time synchronization; Replit PostgreSQL for persistent accounts, sessions, avatar appearance and integer-fils balance; no permanent item inventory or separate gameplay progression in P0; GLB/glTF assets (GLB preferred); Babylon.js built-in collisions and gravity for basic movement; GitHub version control.
- **Audio:** Babylon.js Audio or Web Audio API; select the simpler suitable option at the approved audio task. No background music.
- **Authentication:** Secure registration, login and session management are required. Approved approach: same-origin Express server-side sessions backed by PostgreSQL, using an opaque session ID in an HttpOnly, Secure (HTTPS), SameSite cookie; rotate the session on login, expire and invalidate it server-side on logout, apply CSRF protection and login rate limits, and validate the same session on Socket.IO connections and protected actions. Hash passwords with Argon2id where supported, or scrypt if Argon2id is unavailable; use unique salts and reviewed cost settings. Prefer maintained session middleware and a compatible PostgreSQL store (e.g. express-session with a PostgreSQL adapter), subject to dependency approval. Never store session tokens in localStorage.
- **Server authority:** Validate balances, rewards, purchases and multiplayer game results on the server. Derive outcomes and prices from trusted server-side state/rules, not client claims; preserve integer fils, ownership checks and duplicate prevention. Keep transient motion out of per-frame database writes.
- No separate physics engine, React, Next.js, unnecessary dependencies, unapproved frameworks, external gameplay APIs/AI keys, paid libraries or integrations without explicit approval. Do not install or implement any technology before its development task is approved.
- Detailed architecture, database schema, exact authentication libraries, hashing parameters, session lifetime and dependencies, audio API selection, hosting configuration, implementation tasks and scheduling remain subject to development planning and approval. Keep implementation simple, modular and credit-efficient.
- Authentication design references: [OWASP Session Management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html), [OWASP Password Storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html), [OWASP CSRF Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html).

## 7. User validation and delivery

- Validate actual playable core on representative phone and desktop and at least two independent clients; collect anonymous real player feedback after a meaningful playable version is available.
- Pre-launch concept surveys are research, not gameplay validation. Use concrete tasks such as completing the memory challenge; record actual success, issues and replay feedback in the existing Starter Kit validation workflow.
- Test participants, device/browser coverage, official validation targets, deadlines and submission rules Pending confirmation with team lead. Intended deliverables are a working public link and two-minute gameplay video, subject to official confirmation.
- Preserve security, testing, checkpoint/rollback, user validation and automatic task tracking in docs/plan.md. No implementation or deployment authorization is implied by this draft.

## 8. Pending decisions and information

| Area | Pending |
| --- | --- |
| Branding | Name, palette, typography and visual identity. |
| World | Field visit status, map scale/boundaries, streets, entrances, exact spawn, final venues and permissions. |
| Memory challenge | Confirm supermarket vs multi-store Souq proposal; products, counts/distribution, timers, scoring, wrong/missing items, finish and replay rules. |
| Economy | Initial JD, reward amounts/conditions, repeat rewards, purchase effects. |
| Hashem | Actual menu, prices, permission, seating and post-purchase presentation details. |
| Avatars | Defaults, colors, actual asset licenses, rig/wardrobe fit and animation compatibility. |
| UI | HUD layout, targeting indicator, detailed settings/onboarding presentation, subtitle behavior. |
| Audio | Scripts, recordings, licenses/permissions, triggers and asset selection. |
| Multiplayer | Practical capacity, detailed reconnect/disconnect and session presentation. |
| P1/P2 | Café location/rules/player count/start/leave conditions, quick chat phrases, passport stamp rules and any future passport persistence (not part of P0), optional feature inclusion. |
| Validation | Representative devices, measurable performance and first-minute targets, tester recruitment and official competition rules. |
| Authentication | Server-side session approach approved; confirm compatible libraries, hashing parameters, session lifetime and required dependency approval before implementation. |
| Planning | Detailed architecture, database schema, audio API selection, implementation tasks, scheduling and deployment feasibility (stack already approved). |

## 9. Review and approval

Draft only. Reconcile this document with the actual customized docs/spec.md template, AGENTS.md, replit.md, docs/prompts.md and relevant specification skills before adopting it in the repository. Resolve critical Pending decisions before implementing dependent features, including remaining authentication implementation details and game-specific rules. The approved stack does not authorize implementation. Obtain team approval before finalizing the specification or proceeding to the approved development plan. No gameplay implementation or tests have been performed as part of this draft.
