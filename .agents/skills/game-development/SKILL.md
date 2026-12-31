---
name: game-development
description: Implement or test approved first-person Babylon.js gameplay, touch input, assets, audio, multiplayer and saved progress for Downtown Amman.
---

# Game development

Read the approved spec and plan. Follow one-task for a single requested change. Resolve conflicts before building. Use the approved Node.js/Express, Socket.IO and Replit PostgreSQL stack. Confirm actual availability, hosting compatibility and costs before depending on them; do not assume deployment type or install unapproved packages. No new dependency without approval.

## Build the smallest playable area first
- Use HTML, CSS, JavaScript and Babylon.js. Graybox with simple shapes, basic lighting and a safe Roman Theater plaza start before detailed art. Keep a recognizable theater in the finished scene.
- Share movement logic across keyboard/mouse and touch. Use first-person yaw and pitch, left joystick and simultaneous right look/actions. Allow unlimited running and one grounded jump with gravity. Block solid objects and map edges, leave doors passable and players nonblocking.
- Keep ordinary menu design and form states. The gameplay overlay needs simultaneous actions. Show relevant loading, error and recovery states for the scene without forcing four states on each control. Keep controls physically fixed in RTL.
- Cast a short line from the camera to find an in-reach target. Reuse interaction logic for automatic basket collection, seating and stationary NPCs. Keep dialogue, recordings and challenge state independent per player.

## Assets and performance
- Track source, creator, license, attribution, public-use permission and placeholder status in an asset manifest. Keep contact details private. Separate content data from logic and reuse meshes, instances, materials and small textures.
- Test one fully dressed GLB/glTF character first. Verify scale, skeleton, clothing fit on both bodies and smooth idle/walk/run/jump transitions, plus sitting where needed. Seek approval before dropping wardrobe options.
- Start audio after a user gesture. Test localized recorded voices, positional ambience where useful, footsteps, feedback, mute and volume. Provide visible cues.
- Measure load time and frame rate on real phones and laptops before adding detail. Record devices and stalls, then agree on targets.

## Shared world
- Follow backend and postgres guidance. Synchronize public username, position, orientation and animation at a bounded rate. Keep private account data off the public stream. Temporary identities are for prototypes only.
- Persist private accounts, PostgreSQL-backed sessions, approved avatar appearance and integer-fils JD balance; retain only minimal technical integrity records as required. Balance is the only persistent P0 gameplay progression. Challenge baskets and collected/purchased items are not persistent inventory. Device preferences may use localStorage, never authoritative accounts, sessions or currency. Validate game results, purchases and virtual JD rewards on the server.
- Test relevant CHECKS.md scenarios including two independent clients, simultaneous actions, leave/reconnect, failed purchases and duplicate claims. Report actual results and pending device tests.
