# Canvas Configuration

Each canvas is stored in `plugins/Aetlas/atlases/<id>.yml` and edited live in-game by pressing **`F`** inside **Editor Mode** (`/aetlas edit <id>`).

---

## 1. Canvas Overview Hub

Press **`F`** in Editor Mode to open the Canvas Hub. The top bar switches cleanly between **Overview**, **Islands**, **Points**, **Texts**, and **Settings**.

![Canvas Studio Overview Hub](/images/studio-hub.png)

| Option | Description |
| :--- | :--- |
| **Locked Preview** | Simulates how the map looks for players who do not have permission for locked islands/waypoints (switches them to grayscale B&W). |
| **Editor Mode** | Toggle between **Editor Mode** and **Player View** (shows live counts of placed Islands, Points, and Texts). |
| **Add Element** | Opens the Add Menu to insert an **Island**, **Waypoint**, or **Floating Text** at your current cursor position. |
| **Floating Texts** | Shortcut to the floating texts list for this canvas. |
| **Sky Settings** | Opens the Sky & Environment tab directly. |
| **Close Map** | Closes the map and returns you to the world. |

---

## 2. Sky & Environment (`Settings`)

![Canvas Sky and Environment Settings](/images/studio-settings.png)

| Option | YAML Key | Description |
| :--- | :--- | :--- |
| **Sky Backdrop** | `backdrop.enabled` | Replaces the vanilla sky/void beneath the floating islands with a clean solid color backdrop. |
| **Night Vision** | `night-vision` | Automatically applies client-side night vision inside the map so islands always stay bright and legible. |
| **Floating Clouds** | `clouds.enabled` | Renders a flat two-tone animated cloud layer drifting smoothly over the floating islands. |
| **Open on your island** | `camera.focus-current-island-on-open` | **ON:** Opens zoomed straight onto the island where the player is currently standing (if inside one). **OFF:** Always opens in **Global View** showing all islands at once. |
| **Sky Color (Swatches + HSV Picker)** | `backdrop.color` | Pick a preset swatch or click **Picker** to open the interactive HSV color picker + custom `#RRGGBB` input. Updates live immediately. |
| **Camera** | — | Switches to the Camera & Movement settings subpage. |
| **Auto Bounds** | `bounds.*` | Automatically recalculates `min-x`, `max-x`, `min-z`, and `max-z` to tightly frame all placed islands (+4m margin). |

---

## 3. Camera & Movement (`Settings → Camera`)

![Canvas Camera and Movement Settings](/images/studio-camera.png)

| Option | YAML Key | Range / Default | Description |
| :--- | :--- | :---: | :--- |
| **Base Height** | `camera.default-height` | `min..max` (`14.0`–`24.5m`) | Starting camera altitude in Global View. Higher = wider overview of all islands. |
| **WASD Speed** | `movement.pan-speed` | `0.1x`–`2.0x` (`0.38`) | Camera panning speed when moving with `W A S D`. |
| **Sprint Multiplier (Ctrl)** | `movement.sprint-multiplier` | `1.0x`–`4.0x` (`1.8x`) | Speed multiplier while holding `Ctrl` during panning. |
| **Auto Bounds** | `bounds.*` | — | Auto-fits camera bounds to wrap all islands currently on this canvas. |
| **Expand +5** | `bounds.*` | `+5m` per side | Expands `min-x`, `max-x`, `min-z`, `max-z` by 5 blocks in every direction. |

*(In `atlases/<id>.yml`, you can also fine-tune `camera.min-height`, `camera.max-height`, `clouds.count`, `clouds.speed`, `clouds.scale`, `backdrop.depth`, and `sky-time`.)*

---

## 4. Global Map Settings (`plugins/Aetlas/config.yml`)

These settings apply across all canvases:

```yaml
language: en                 # 'en' (English) or 'es' (Spanish)

atlas:
  default: main              # Canvas opened by /aetlas, L, or Shift+F
  always-day: true           # Locks sky time inside the map
  day-time: 6000
  zoom-step: 1.8             # Meters moved per scroll notch
  close-on-shift: true       # Press Shift to exit the map
  mouse-pan-sensitivity: 0.12 # Mouse panning speed (set 0.0 to use WASD only)
  cursor:
    use-sprite: true
    scale: 0.78
  tooltip:
    scale: 1.15
    background: '#E016181F'
    line-width: 190
    framed: true
  hud:
    enabled: true
    show-controls: true
    show-bottom-pill: true
    framed: true

triggers:
  advancements-key: true     # Open map with 'L'
  swap-hand: false           # Open map with 'F'
  shift-swap-hand: true      # Open map with 'Shift + F'
  item:
    enabled: true
    material: FILLED_MAP
    custom-model-data: 0
    name: '&#7CA1FF&lAetlas &7(Right Click)'
```
