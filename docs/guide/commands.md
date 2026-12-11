# Commands & Permissions

Main command: `/aetlas` (aliases: `/atlas`, `/mapa`).  
Running `/aetlas` with no arguments toggles the default map for players with `aetlas.open`. Every subcommand supports permission-filtered TAB completion (including canvas names, island names, warps, animations, VFX effects, and render flags).

## General & Map Viewing

| Command | Description | Permission |
| :--- | :--- | :--- |
| `/aetlas` | Toggle the default atlas map | `aetlas.open` |
| `/aetlas open [canvas] [player]` | Open a canvas in player mode (other player requires admin) | `aetlas.open` |
| `/aetlas close [player]` | Close the active map session | `aetlas.open` |
| `/aetlas edit [canvas]` | Open a canvas in editor mode; if already editing, opens Canvas Hub | `aetlas.edit` |
| `/aetlas give [player] [canvas]` | Give the clickable Aetlas map item | `aetlas.give` |
| `/aetlas reload` | Reload config, messages, maps, canvases, warps, animations, and VFX | `aetlas.reload` |

## Islands (`/aetlas island`)

Aliases: `isla`, `islands`.

| Command | Description | Permission |
| :--- | :--- | :--- |
| `/aetlas island pos1` | Set selection corner 1 at your current X/Y/Z block | `aetlas.generate` |
| `/aetlas island pos2` | Set selection corner 2 at your current X/Y/Z block | `aetlas.generate` |
| `/aetlas island create <name> [options...]` | Render the selected cuboid into a 3D island and save its projection | `aetlas.generate` |
| `/aetlas island list` | List all rendered 3D islands with world and tile counts | `aetlas.admin` |
| `/aetlas island info <island>` | Inspect world, cuboid bounds, resolution, grid, and 3D projection | `aetlas.admin` |
| `/aetlas island delete <island>` | Delete a rendered island, remove its tiles, and rebuild the pack | `aetlas.admin` |

### `island create` Optional Flags

All flags can be combined in any order after `<name>`:

| Flag | Example | Description |
| :--- | :--- | :--- |
| `auto` or `<cols>x<rows>` | `2x2`, `3x3`, `auto` | Tile grid layout (auto picks optimal resolution) |
| `cam=<mode>` | `cam=aerial`, `cam=iso`, `cam=top` | Camera preset (`aerial`, `iso`, `top`, `flat`) |
| `yaw=`, `pitch=`, `fov=` | `yaw=35 pitch=48 fov=24` | Custom camera angles (overrides preset) |
| `spp=<1..128>` | `spp=24` | Path-tracing samples per pixel (higher = smoother lighting) |
| `ppb=<n>` | `ppb=8` | Pixels per block |
| `depth=<mode>` | `depth=fixed:6`, `depth=water`, `depth=water:63`, `depth=full` | Vertical slice depth below surface |
| `world=`, `x1=`, `y1=`, `z1=`, `x2=`, `y2=`, `z2=` | `world=world x1=-50 z1=-50 x2=50 z2=50` | Console-friendly explicit coordinates |

## Canvases (`/aetlas canvas`)

Alias: `atlas`.

| Command | Description | Permission |
| :--- | :--- | :--- |
| `/aetlas canvas create <name> [initialIsland]` | Create a new multi-zone canvas (optionally pre-populated with an island) and open the editor | `aetlas.edit` |
| `/aetlas canvas list` | List all canvases with zone and waypoint counts | `aetlas.edit` |
| `/aetlas canvas delete <name>` | Delete a canvas file (does not delete rendered islands) | `aetlas.edit` |

## Waypoints (`/aetlas wp`)

Alias: `waypoint`. Must be executed while inside an open map session.

| Command | Description | Permission |
| :--- | :--- | :--- |
| `/aetlas wp` | Open the Waypoints list dialog | `aetlas.edit` |
| `/aetlas wp add [id]` | Place a default waypoint at your cursor and open its Studio dialog | `aetlas.edit` |
| `/aetlas wp edit [id]` | Open the Studio dialog for the hovered/active or named waypoint | `aetlas.edit` |

## Cinematic Warps & VFX

| Command | Description | Permission |
| :--- | :--- | :--- |
| `/aetlas setwarp <name> [animation] [vfx]` | Save a warp at your current location with animation and ground VFX | `aetlas.setwarp` / `aetlas.edit` |
| `/aetlas warp <name> [player\|anim] [anim\|vfx] [vfx]` | Warp with cinematic animation & VFX (override anim/VFX for testing) | `aetlas.warp` |
| `/aetlas delwarp <name>` | Delete a saved warp (alias: `removewarp`) | `aetlas.setwarp` / `aetlas.edit` |
| `/aetlas warps` | List all saved warps with coordinates, animation, and VFX | `aetlas.warp` |
| `/aetlas vfx play <effect> [scale]` | Preview a zero-pack VFX effect at your feet (`scale`: `0.2`–`4.0`) | `aetlas.setwarp` / `aetlas.edit` |
| `/aetlas vfx list` | List loaded VFX presets with duration and TextDisplay count | `aetlas.setwarp` / `aetlas.edit` |
| `/aetlas vfx stop` | Stop all currently active VFX effects | `aetlas.setwarp` / `aetlas.edit` |

## Resource Pack (`/aetlas pack`)

| Command | Description | Permission |
| :--- | :--- | :--- |
| `/aetlas pack status` | Show active provider, HTTP host URL / integration status, and pack size | `aetlas.admin` |
| `/aetlas pack rebuild` | Rebuild Aetlas pack assets and sync with active pack plugin if present | `aetlas.admin` |
| `/aetlas pack sync` | Force-sync Aetlas assets into ItemsAdder / Oraxen / Nexo / CraftEngine | `aetlas.admin` |
| `/aetlas pack send [player]` | Re-send the resource pack to yourself or another online player | `aetlas.admin` |

## Permissions Reference

| Permission | Default | Grants |
| :--- | :--- | :--- |
| `aetlas.admin` | `op` | Full access to every command and feature |
| `aetlas.use` | `true` | Open maps using triggers (<kbd>L</kbd> key, <kbd>Shift</kbd>+<kbd>F</kbd>, map item) |
| `aetlas.open` | `true` | Use `/aetlas`, `/aetlas open`, and `/aetlas close` |
| `aetlas.warp` | `true` | Use `/aetlas warp` and `/aetlas warps` |
| `aetlas.generate` | `op` | Use `/aetlas island pos1`, `pos2`, and `create` |
| `aetlas.edit` | `op` | Create/edit canvases, zones, waypoints, texts, and warps |
| `aetlas.setwarp` | `op` | Create/delete warps and preview VFX effects |
| `aetlas.give` | `op` | Give the Aetlas map item via `/aetlas give` |
| `aetlas.reload` | `op` | Reload plugin configuration via `/aetlas reload` |
