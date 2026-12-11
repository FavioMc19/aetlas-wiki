# Cinematic Warps & Blockbench Animations

Aetlas transforms ordinary teleports into seamless third-person arrival cinematics: the player's camera locks onto a smooth vantage point (with wall ray-trace protection), an animated replica of the player performs a Bedrock animation over a ground VFX effect, and the camera glides straight into the player's eyes for an instant, artifact-free handoff.

<div class="aetlas-grid">
  <img src="/images/warp-anim.png" alt="Cinematic Warp Arrival with Ground VFX" />
  <img src="/images/anim-backflip.png" alt="Custom Backflip Vault Warp Animation" />
</div>

## Creating & Using Warps

Stand at the arrival point facing your desired yaw direction:

```text
/aetlas setwarp <name> [animation] [vfx]
```

Examples:
```text
/aetlas setwarp spawn assembly warp_pulse
/aetlas setwarp dungeon shadow_flash void_portal
/aetlas setwarp quick_tp none none
```

Trigger a warp via command or bind it to any waypoint's `WARP` action (you can also override the animation and VFX per waypoint in the Waypoint Studio Dialog!):

```text
/aetlas warp spawn
/aetlas warp spawn Steve backflip_vault arcane_circle
```

::: tip Seamless Pitch & Multiplayer Handoff
- Even if you looked slightly down when running `/aetlas setwarp`, Aetlas automatically matches the player's final head pitch to the NPC's end-frame rest pose (`0.0°` straight horizon) so there is zero head-snap when control returns.
- Entity tracker state is resynced atomically before revealing the player to nearby viewers, eliminating client-side "flying from camera position" interpolation glitches in multiplayer.
:::

## 11 Bundled Animations

Every `.json` file inside `plugins/Aetlas/animations/` is loaded automatically and available in TAB completion and Dialog menus:

| Animation | Style |
| :--- | :--- |
| `assembly` *(default)* | Legs drop in, torso & head land, arms slam in from each side with impact recoil |
| `heroland` | Classic superhero three-point ground landing with bounce and dust-off |
| `backflip_vault` | Acrobatic mid-air backflip arrival into a crisp landing stance |
| `shadow_flash` | Rapid ninja shadow-step dash materialize |
| `arcane_rise` | Levitating arcane summon rising gently from the ground |
| `glitch_matrix` | Digital glitch stutter-assembly arrival |
| `sizeglitch` | Comedic inflate/deflate cartoon size-pop arrival |
| `marionette` | Puppet strings drop the player into pose before snapping free |
| `royal_bow` | Flourished noble arrival with a formal bow |
| `headtwist` | Playful 360° head-spin check before settling |
| `upside_down` | Drops in inverted and flips upright onto both feet |

Pass `none` (or `instant`) to teleport instantly without a cinematic.

## High-FPS Skin Rendering (MineSkin Heads Model)

Rendering a full animated player using hundreds of individual pixel `TextDisplay` entities can strain low-end client GPUs. Aetlas solves this automatically:

- When `warps.use-heads-model: true` and `mineskin.enabled: true` are active, Aetlas pre-slices each joining player's skin asynchronously in the background via MineSkin into a **6-part vanilla-style Player Head model** (`head`, `body`, `left_arm`, `right_arm`, `left_leg`, `right_leg`).
- Once cached, cinematic warps use only **a tiny handful of `ItemDisplay` head pieces** (ultra-smooth FPS on any PC!).
- If a player's head slices aren't cached yet (e.g., 2 seconds after first join) or `mineskin.enabled` is `false`, Aetlas automatically falls back to its optimized `TextDisplay` renderer using the player's live skin.

::: info MineSkin API Key
Public MineSkin requests are rate-limited. For medium/large servers, grab a free API key at [mineskin.org](https://mineskin.org) and paste it into `mineskin.api-key` in `config.yml`.
:::

## Creating Your Own Animations in Blockbench

You can add unlimited custom warp animations without writing Java:

1. Open `plugins/Aetlas/animations/player_example.bbmodel` directly in **[Blockbench](https://www.blockbench.net/)** (bundled automatically on first startup with a ready-to-animate 6-bone Steve rig!).
2. Animate the 6 bones (`head`, `body`, `left_arm`, `right_arm`, `left_leg`, `right_leg`) — position, rotation, and scale keyframes are all supported.
3. Export your animation as **Bedrock Animation (`.animation.json` / `.json`)**.
4. Drop the file into `plugins/Aetlas/animations/<your_anim>.json`.
5. Run `/aetlas reload`. Your new animation immediately appears in `/aetlas setwarp`, `/aetlas warp`, and the Waypoint Studio Dialog!
