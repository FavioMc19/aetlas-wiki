# Island Configuration

In Aetlas, an **Island** has two stages:
1. **Rendering** the 3D terrain from your world (`/aetlas island create`).
2. **Placing & Configuring** that island inside one or more canvases via the **Island Studio** (`Islands` tab or **Slot 5 `Edit`** → Left-Click the island).

---

## 1. Rendering Options (`/aetlas island create`)

```text
/aetlas island create <name> [auto|2x2|3x3] [cam=top|aerial|iso] [depth=full|water|fixed:6] [spp=24] [ppb=8]
```

| Flag | Values | Purpose |
| :--- | :--- | :--- |
| `auto` / `<C>x<R>` | `auto`, `1x1`..`4x4` | Tile grid resolution. `auto` chooses the optimal grid automatically. |
| `cam=` | `top`, `aerial`, `iso` | Camera projection. `top` gives the slightly tilted depth-rich RPG look (default); `iso` gives classic 45° isometric; `aerial` gives steeper 3D angle. |
| `depth=` | `full`, `water`, `water:<Y>`, `fixed:<N>` | **Depth slicing:** `full` captures the whole selection; `water` slices cleanly at water level removing ocean below; `fixed:6` captures only the top 6 surface blocks (no underground x-ray). |
| `spp=` | `8`–`64` *(default `24`)* | Path-tracing samples per pixel (higher = smoother shadows & AO). |
| `ppb=` | `auto`, `4`–`12` | Pixels per block. |
| `yaw=` / `pitch=` / `fov=` | degrees | Optional manual camera angle override. |
| `world=` & `x1=`..`z2=` | coordinates | Render from console or explicit coordinates without `pos1`/`pos2`. |

Global render defaults (sun angle, shadows, AO, hover outline color/width, grayscale locked variant) live under `generator:` in `plugins/Aetlas/config.yml`.

---

## 2. Island Studio — General Tab

Open **Islands → `<island>`** (or click an island with **Slot 5 `Edit`** / **`RMB`**):

![Island Studio General Tab](/images/studio-island.png)

| Option | YAML Key | Description |
| :--- | :--- | :--- |
| **Size** | `size` (`2m`–`120m`) | Scale of the island on the canvas. Anchored waypoints and floating texts scale and reposition automatically with it. |
| **Rotation** | `rotation` (`0°`–`360°`) | Horizontal rotation angle in 15° slider steps (or smooth live rotation with the scroll wheel while moving). |
| **Y Layer** | `layer-offset` (`-5.0m`..`+5.0m`) | Vertical stack priority when two islands overlap visually. Higher Y renders on top and is selected first. |
| **Move with WASD** | `offset-x`, `offset-z` | Immediately grabs the island on the live canvas so you can drag it with WASD/mouse and rotate it with the scroll wheel (`LMB` place, `RMB` cancel). |
| **Outline: ON / OFF** | `hover-outline` | Toggles the golden pixel-accurate border highlight when a player's cursor is directly over the island's terrain. |

---

## 3. Island Studio — Access Tab

![Island Studio Access Tab](/images/studio-island-access.png)

| Option | YAML Key | Description |
| :--- | :--- | :--- |
| **Force Lock (B/W)** | `force-locked` | Forces the island to render using its grayscale locked variant regardless of permissions (useful for "Coming Soon" zones). |
| **Required Permission** | `permission` | Custom permission node required to see this island unlocked (e.g. `server.zone.nether`). Leave empty for public access. Players without it see the B&W locked render. |
| **Click Waypoint** | `click-waypoint` | Optional waypoint triggered automatically if a player clicks anywhere on this island (leave `(none)` to use default **Click to Enter Island View** behavior). |
| **Players: ON / OFF** | `show-other-players` | Controls whether **other online players** standing inside this island's real-world cuboid appear as live player-head markers. The viewer's own head is always shown when they are on the island. |
| **Remove from Canvas** | — | Removes this island placement from the current canvas (unanchoring its waypoints/texts). Does **not** delete the rendered 3D island file. |

---

## 4. Auto-Anchoring & Live Player Markers

- **Auto-Anchoring:** Any waypoint or floating text placed on top of an island stores normalized local coordinates (`anchor.region`, `local-x`, `local-z`). Whenever you move, scale, or rotate the island, every anchored waypoint and text stays locked to the exact building or landmark you placed it on.
- **Live Player Markers:** Because `/aetlas island create` records the island's exact world name and 3D cuboid (`minX..maxX`, `minY..maxY`, `minZ..maxZ`), Aetlas projects each player's live coordinates directly onto the island's 2D surface — even when the island is scaled or rotated on the canvas. Hovering another player's head shows a compact nametag.
