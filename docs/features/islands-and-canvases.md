# 3D Islands & Multi-Zone Canvases

Aetlas separates **rendered 3D islands** (reusable terrain assets in `maps/`) from **canvases** (interactive multi-zone worlds in `atlases/`). This lets you render an island once and place, scale, rotate, or reuse it across as many canvases as you want.

![Floating 3D Islands in Aetlas](/images/hero-map.png)

## Rendering 3D Islands

Select two opposite corners and run `/aetlas island create`:

```text
/aetlas island pos1
/aetlas island pos2
/aetlas island create crystal_bay cam=aerial spp=24 depth=water
```

### Camera Modes

| Mode | Angles (Yaw / Pitch / FOV) | Best For |
| :--- | :--- | :--- |
| `aerial` *(default)* | `26° / 52° / 26°` | RPG world maps with dramatic 3D depth and visible cliffs |
| `iso` (`isometric`) | `35° / 42° / 0°` (ortho) | Clean isometric floating dioramas with parallel edges |
| `top` (`overhead`) | `0° / 68° / 26°` | Strategic top-down maps with slight vertical relief |
| `flat` (`ortho`) | `0° / 90° / 0°` (ortho) | Classic flat overhead map view |
| Custom | `yaw=.. pitch=.. fov=..` | Any custom camera angle you want |

### Depth Slicing Modes (`depth=`)

Prevent ugly "x-ray" underground caves or bedrock columns beneath your island:

- **`depth=fixed:<blocks>`** *(default `fixed:6`)* — keeps only the surface terrain plus `<blocks>` below the top surface, creating a clean floating slab.
- **`depth=water`** *(or `depth=water:<y>`)* — automatically detects the sea/water level and cuts everything below it, leaving a clean floating landmass without ocean clutter.
- **`depth=full`** — scans the full column height from top to bottom (up to 176 blocks tall).

### Automatic Variants

When enabled in `config.yml`, every rendered island automatically generates up to three tile variants:
1. **Normal** — full path-traced lighting, shadows, biome grass/leaf tints, and translucent water.
2. **Hover Outline** (`hover-outline: true`) — crisp glowing border that highlights the exact silhouette of the island (pixel-accurate alpha mask!) when hovered.
3. **Locked / Undiscovered** (`locked-variant: true`) — desaturated grayscale variant shown to players who lack the zone's permission or when `Force Lock (B/W)` is active.

### Saved Cuboid & Exact 3D Projection

Every island rendered with `/aetlas island create` saves:
- `world`, `minX/minY/minZ`, `maxX/maxY/maxZ` (cuboid bounds)
- `projection.*` (exact camera position, basis vectors, FOV, and padding)

This metadata powers [Live Player Head Markers](/features/player-markers), projecting any player's 3D world position onto the exact matching pixel of your angled floating island — even after you move, scale, or rotate the island on a canvas.

## Multi-Zone Canvases

Create a canvas with:

```text
/aetlas canvas create world_map crystal_bay
```

Inside the **Editor** (`/aetlas edit world_map`), you can place as many islands as you want on the same canvas:
- **Move, Scale, and Rotate** any island live (`0°–360°`, snapped in `15°` or `45°` increments with <kbd>Ctrl</kbd>).
- **Vertical Layer Offset (`Y`)**: stack overlapping islands cleanly.
- **Anchored Waypoints & Texts**: waypoints and floating texts placed over an island automatically anchor to it — moving or rotating the island moves all its anchored pins together.
- **Per-Zone Access & Settings** (via the Zone Studio **Access** tab):
  - **Force Lock (B/W)**: preview or lock an entire region in grayscale.
  - **Required Permission**: players without this permission see the zone locked.
  - **Click Waypoint**: optionally trigger a waypoint when clicking anywhere on the island.
  - **Players: ON / OFF**: independently toggle whether other players' heads appear on that island.
- **Sky Backdrop**: configure a solid custom sky backdrop color (via the built-in visual Color Picker!) so the vanilla sky and clouds never distract from your atlas.
