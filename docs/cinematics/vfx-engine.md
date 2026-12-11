# Zero-Resource-Pack VFX Engine

Aetlas features a packet-based **3D geometric VFX engine** built purely out of transformed `TextDisplay` quads — **zero resource pack textures required** and **zero particle spam** (optional vanilla particles are also supported if you want them).

<div class="aetlas-grid">
  <img src="/images/vfx-warp-pulse.png" alt="Default Warp Pulse VFX (Red to Green)" />
  <img src="/images/vfx-arcane.png" alt="Arcane Circle Zero-Pack VFX" />
  <img src="/images/vfx-beam.png" alt="Arcane Climax Sky Beam VFX" />
  <img src="/images/vfx-portal.png" alt="Void Portal Zero-Pack VFX" />
</div>

## Bundled Presets

All presets live in `plugins/Aetlas/effects/*.yml` and can be previewed anytime with `/aetlas vfx play <name> [scale]`:

| Preset | Style | Ideal Use |
| :--- | :--- | :--- |
| `warp_pulse` *(default)* | Clean particle-free red core expanding into a pulsing emerald ring (~50 `TextDisplay`, `2.6s`) | Default warp ground effect |
| `arcane_circle` | Multi-ring golden summoning sigil with runes, star geometry, rising 3D halo, and sky beam (`7.0s`) | Boss spawns, legendary warps, lobby showcases |
| `spawn_sigil` | Crisp geometric star & double-ring floor emblem | Clean fantasy teleport pads |
| `void_portal` | Swirling dark-violet dimensional vortex | Dungeons, End / Void realms |

Use `none` on any warp or waypoint to disable ground VFX.

## Creating Custom Effects (`plugins/Aetlas/effects/<name>.yml`)

Drop a new `.yml` file in `plugins/Aetlas/effects/` and run `/aetlas reload`.

### Top-Level Keys

```yaml
duration: 2.6        # Total effect duration in seconds
view-range: 48.0     # Visibility radius in blocks
update-ticks: 2      # Packet update interval (2 = smooth 10 Hz + client interpolation)

sounds:
  - time: 0.02
    sound: block.amethyst_block.chime
    volume: 0.65
    pitch: 1.25

layers:
  my_ring:
    type: RING
    radius: 1.25
    thickness: 0.09
    segments: 28
    color: "#FF1E2D"
    color-to: "#3BFF7A"
    color-duration: 1.2
    color-easing: EASE_IN_OUT
    y: 0.045
    start: 0.0
    end: 2.5
    fade-in: 0.1
    fade-out: 0.5
    scale-from: 0.08
    scale-to: 1.0
    scale-duration: 1.2
    easing: EASE_OUT
    spin: 22.0
    pulse: true
    pulse-speed: 5.0
    pulse-amount: 0.035
```

### Supported Layer Types (`type`)

| Type | Geometry | Key Properties |
| :--- | :--- | :--- |
| `RING` | Circular segmented ring | `radius`, `thickness`, `segments`, `ribbon-3d` |
| `DOUBLE_RING` | Concentric outer + inner ring pair | `radius`, `inner-radius`, `thickness`, `segments` |
| `POLYGON` | Sharp-cornered N-sided polygon | `radius`, `sides`, `thickness` |
| `STAR` | Star polygon (`points` vertices, connecting every `step`) | `points`, `step`, `radius`, `thickness` |
| `DOTS` | Ring of glowing geometric dots/beads (set `radius: 0.0` for center core!) | `count`, `radius`, `thickness` |
| `RUNES` | Circular ring of floating Elder Futhark or custom glyphs | `count`, `radius`, `glyphs`, `glyph-scale` |
| `BEAM` | Vertical volumetric light beam rising into the sky | `thickness`, `height` |
| `PARTICLES` | Optional vanilla particle emitter (`RING`, `HELIX`, `FOUNTAIN`, `BURST`) | `particle`, `shape`, `radius`, `height`, `count`, `speed` |

### Layer Animation & Transform Properties

| Property | Default | Description |
| :--- | :--- | :--- |
| `color` / `color-to` | `#FFF3B8` | Base `#RRGGBB` color and optional animated target color |
| `color-duration` / `color-easing` | `0.0` | Seconds & easing curve for color transition |
| `alpha` | `255` | Maximum opacity (`0`–`255`; use `45`–`80` for soft glow halos) |
| `start` / `end` | `0.0` / `5.0` | Layer active window in seconds |
| `fade-in` / `fade-out` | `0.25` / `0.45` | Smooth opacity fade durations |
| `scale-from` / `scale-to` / `scale-duration` | `0.05` / `1.0` / `0.7` | Growth animation curve |
| `shrink-to` / `shrink-duration` | `1.0` / `0.0` | Optional shrink-out before `end` |
| `easing` | `EASE_OUT` | `LINEAR`, `EASE_OUT`, `EASE_IN`, `EASE_IN_OUT`, or `BACK_OUT` |
| `spin` / `start-angle` | `0.0` | Continuous rotation in degrees/second & initial angle |
| `y`, `lift-from`, `lift-to`, `lift-duration` | `0.04` / `0.0` | Vertical elevation and animated rising/falling |
| `offset-x`, `offset-y`, `offset-z`, `tilt-x`, `tilt-z` | `0.0` | Spatial offset and 3D plane tilt in degrees |
| `ribbon-3d` / `double-sided` | `false` | Adds vertical walls / underside faces for elevated 3D halos |
| `pulse` / `pulse-speed` / `pulse-amount` | `false` / `3.0` / `0.06` | Breathing scale oscillation |
