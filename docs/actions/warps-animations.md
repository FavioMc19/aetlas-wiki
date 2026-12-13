# Cinematic Warps & Animations

Aetlas includes a full cinematic warp system: when a player teleports via `/aetlas warp` or a `WARP` waypoint action, a smooth third-person spectator camera frames their custom-animated 6-part NPC performing a Bedrock animation over a zero-pack ground VFX effect, then glides seamlessly straight into first-person view.

<div class="aetlas-grid">
  <img src="/images/warp-cinematic.png" alt="Assembly Warp Animation with Warp Pulse VFX" />
  <img src="/images/warp-mobs.png" alt="Arcane Rise Warp Animation with Arcane Circle VFX" />
</div>

---

## Managing Warps

```text
/aetlas setwarp <name> [animation] [vfx]
/aetlas warp <name> [player|animation] [animation|vfx] [vfx]
/aetlas delwarp <name>
/aetlas warps
```

- **Default example:** `/aetlas setwarp lobby` uses `warps.default-animation` and `warps.default-vfx` from `config.yml`.
- **Custom per-warp example:** `/aetlas setwarp boss arcane_rise arcane_circle`.
- **Instant teleport (no animation/VFX):** Use `none` for animation and/or VFX (either in `setwarp` or in **Waypoint Studio → Keys**).

---

## 14 Bundled Animations

All animations live in `plugins/Aetlas/animations/*.json` and auto-complete in commands and Studio dialogs:

| Animation | Style |
| :--- | :--- |
| `assembly` *(default)* | Legs drop from the sky, torso & head land, player glances to each missing arm as both arms rocket in from the sides and knock the body sideways |
| `shield_parry` | Raises an enchanted shield (`left_arm`) and blocks 3 incoming arrows flying and ricocheting off the shield with body impact recoil |
| `blade_flourish` | An enchanted diamond sword drops and plants into the ground; player lands, pulls it out, performs a double slash + 360° spin + wrist flourish, and sheaths it |
| `ender_juggle` | Attempts a flashy Ender Pearl toss, loses track of it, gets bonked on the head, awkwardly catches the bounce with the left hand, and plays it cool |
| `heroland` | High-altitude superhero three-point ground slam |
| `arcane_rise` | Magical levitation with glowing float before touching down |
| `backflip_vault` | Acrobatic mid-air backflip landing |
| `glitch_matrix` | Digital jitter teleport materialization |
| `headtwist` | Playful detached head spin and pop back onto shoulders |
| `marionette` | Puppet strings pull the player upright from limp limbs |
| `royal_bow` | Regal entrance with formal bow |
| `shadow_flash` | Rapid ninja-style shadow dash arrival |
| `sizeglitch` | Comedic shrink/expand proportion glitch before normalizing |
| `upside_down` | Drops in inverted and flips upright onto feet |

Use `none` to skip animations completely (`0.00s` instant teleport).

---

## Adding Custom Blockbench Animations

Aetlas automatically exports **`plugins/Aetlas/animations/player_example.bbmodel`** on first startup!

1. Open `player_example.bbmodel` in **Blockbench** (standard 6-part vanilla hierarchy: `head`, `body`, `leftArm`, `rightArm`, `leftLeg`, `rightLeg`).
2. Create your animation in Blockbench's Animate tab.
3. Export as **Bedrock Animation (`.animation.json`)** into `plugins/Aetlas/animations/<your_anim>.json`.
4. Run `/aetlas reload` — your animation immediately appears in `/aetlas setwarp`, `/aetlas warp`, and **Waypoint Studio → Keys → Anim**.

### Bone-Anchored `ItemDisplay` Props (`"items"`)

Any animation JSON can also attach `ItemDisplay` props to any player bone (`right_arm`, `left_arm`, `head`, `body`, `root`) or free `"world"` space — preserving relative position & rotation automatically with full keyframe animation:

```json
"items": {
  "sword": {
    "material": "DIAMOND_SWORD",
    "bone": "right_arm",
    "display": "FIXED",
    "anchor": [-6.0, 12.5, 5.4],
    "rotation": [90.0, 35.0, 90.0],
    "scale": [0.85, 0.85, 0.85],
    "glint": true,
    "anim_rotation": { "0.0": [0, 0, 0], "1.0": [0, 0, 360] },
    "anim_scale": { "0.0": [0, 0, 0], "0.2": [1, 1, 1], "3.0": [0, 0, 0] }
  }
}
```

Supports `custom_model_data`, `glint`, `glowing`, `billboard` (`FIXED` or `CENTER` for camera-facing items like pearls), and relative `position` / `anim_rotation` / `anim_scale` keyframes.

---

## High-FPS Rendering & Fast Spawn Caching

Aetlas optimizes warp NPC rendering automatically so even older PCs get smooth FPS and near-instant warp spawns:

- **MineSkin Sliced Head Models (`use-heads-model: true`):** When a player joins, Aetlas asynchronously fetches & caches their skin (`60m` TTL, bounded LRU cache) and slices it via MineSkin into lightweight `PLAYER_HEAD` limb items, pre-building all 11 `SkullMeta` items in the background before the player ever warps.
- **Zero-Delay Fallback:** If a player warps before MineSkin finishes slicing their skin, Aetlas automatically renders their exact skin using packet `TextDisplay` quads (controlled by `npc-optimize-mode: 2`) with zero interruption.
- **Parallel Chunk Preload + Skin Fetch:** On cross-world or long-distance warps, Aetlas preloads destination chunks in parallel with skin lookup so the NPC and ground VFX appear almost immediately.

```yaml
warps:
  default-animation: assembly
  default-vfx: warp_pulse
  camera-distance: 3.2
  camera-height: 1.85
  camera-side-offset: 0.75
  approach-ticks: 14
  max-animation-seconds: 6.0
  npc-optimize-mode: 2
  use-heads-model: true

mineskin:
  enabled: true
  api-key: ''           # Optional MineSkin API key for higher rate limits
  user-agent: Aetlas
```
