# Configuration & Languages

Aetlas uses self-updating YAML configs (`config.yml`, `messages_en.yml`, `messages_es.yml`). Any missing keys added in future updates are automatically filled in without overwriting your existing edits.

## Switching Languages

Set `language` at the top of `plugins/Aetlas/config.yml`:

```yaml
language: en   # 'en' (English) or 'es' (Spanish)
```

Then run `/aetlas reload`. Both chat messages AND every single label, tab, button, and tooltip inside the native **Studio Dialogs** switch languages instantly. You can freely edit `messages_en.yml` or `messages_es.yml` to customize every string.

## Annotated `config.yml` Reference

### General & 3D Island Renderer (`generator`)

```yaml
language: en
item-material: paper
custom-model-data-start: 917000

generator:
  chunks-per-tick: 6          # Chunks scanned per tick (lower if server TPS is tight)
  max-region-blocks: 4096     # Safety limit per axis when rendering an island
  pixels-per-block: auto      # 'auto' or fixed integer (e.g. 6, 8, 10)
  max-tile-size: 512          # Max texture resolution per sliced tile PNG
  min-tile-size: 64
  max-total-pixels: 16777216  # Total pixel budget across all tiles of one island
  camera-mode: aerial         # aerial | iso | top | flat | custom
  camera-yaw: 26
  camera-pitch: 52
  camera-fov: 26
  samples-per-pixel: 24       # Path-tracing quality (16=fast, 24=balanced, 32+=ultra)
  denoise: true
  exposure: 0.88
  depth-mode: fixed           # fixed | water | full
  depth-fixed: 6              # Blocks kept below surface in 'fixed' mode
  sun-azimuth: 315
  sun-elevation: 36
  shadow-strength: 0.92
  ambient-occlusion: 0.45
  saturation: 1.14
  contrast: 1.04
  edge-outline: false
  hover-outline: true         # Generates glowing silhouette outline variant
  hover-outline-color: '#FFD24A'
  hover-outline-outer: '#FF9E1B'
  hover-outline-width: 4
  locked-variant: true        # Generates grayscale B&W locked variant
```

### Atlas Viewer & HUD (`atlas`)

```yaml
atlas:
  default: main               # Default canvas opened by /aetlas or triggers
  sky-height-above-max: 1.0
  always-day: true            # Client-side daytime while viewing the map
  day-time: 6000
  map-y-offset: 2.0
  view-range: 12.0
  zoom-step: 1.8
  close-on-shift: true
  night-vision: true
  default-bounds:
    min-x: -20.0
    max-x: 20.0
    min-z: -20.0
    max-z: 20.0
  backdrop:
    enabled: true             # Solid sky backdrop blocking vanilla clouds/terrain
    color: '#5CA9E6'
    depth: 0.45
    size: 320.0
  cursor:
    use-sprite: true
    symbol: '&#FFD24A•'
    scale: 0.78
  tooltip:
    scale: 1.15
    offset-x: 1.35
    offset-z: 0.0
    background: '#E016181F'
    line-width: 190
    framed: true
  hud:
    enabled: true
    show-controls: true       # Bottom-right key hints box
    show-bottom-pill: true    # Editor hotbar / adjust prompt pill
    framed: true
```

### Triggers, Warps & MineSkin

```yaml
triggers:
  advancements-key: true      # Open map by pressing L (Advancements)
  swap-hand: false            # Open map by pressing F
  shift-swap-hand: true       # Open map by pressing Shift + F
  item:
    enabled: true
    material: FILLED_MAP
    custom-model-data: 0
    name: '&#7CA1FF&lAetlas &7(Right Click)'
    lore:
      - '&7Open the interactive 3D world map'

warps:
  default-animation: assembly
  default-vfx: warp_pulse
  camera-distance: 3.2
  camera-height: 1.85
  camera-side-offset: 0.75
  approach-ticks: 14          # Smooth first-person camera glide duration (ticks)
  max-animation-seconds: 6.0
  npc-optimize-mode: 2
  use-heads-model: true       # Use low-entity MineSkin head rig when cached

mineskin:
  enabled: true
  api-key: ''                 # Optional free API key from mineskin.org
  user-agent: 'Aetlas'
```
