# Commands & Permissions

Root command: `/aetlas` — aliases: **`/atlas`**, **`/mapa`**.

All commands include full **live Tab Completion** for subcommands, rendered island names, canvas IDs, waypoint IDs, saved warps, animation names, VFX presets, flags, and online players (filtered by the sender's permissions).

---

## Commands

### Map & Navigation

| Command | Description | Permission |
| :--- | :--- | :--- |
| `/aetlas` | Toggle the default canvas map | `aetlas.open` |
| `/aetlas open [canvas] [player]` | Open a canvas in Player Mode | `aetlas.open` *(other player: `aetlas.admin`)* |
| `/aetlas close [player]` | Close the active map session | `aetlas.open` *(other player: `aetlas.admin`)* |
| `/aetlas give [player] [canvas]` | Give the custom interactive map item | `aetlas.give` |

### Islands (3D Regions)

| Command | Description | Permission |
| :--- | :--- | :--- |
| `/aetlas island pos1` | Set selection corner 1 at your block position *(optional if using WorldEdit/FAWE)* | `aetlas.generate` |
| `/aetlas island pos2` | Set selection corner 2 at your block position *(optional if using WorldEdit/FAWE)* | `aetlas.generate` |
| `/aetlas island create <name> [grid] [flags...]` | Render a 3D island using your **WorldEdit/FAWE** or Aetlas `pos1`/`pos2` selection (`auto`/`2x2`, `cam=top\|aerial\|iso`, `depth=full\|water\|fixed:6`, `spp=24`, `ppb=8`, `yaw=`, `pitch=`, `world=`, `x1=`..`z2=`) | `aetlas.generate` |
| `/aetlas island list` | List all rendered 3D islands | `aetlas.admin` |
| `/aetlas island info <name>` | Inspect grid size, world, cuboid bounds, and camera settings | `aetlas.admin` |
| `/aetlas island delete <name>` | Permanently delete a rendered 3D island | `aetlas.admin` |

### Canvases, Live Editor & Waypoints

| Command | Description | Permission |
| :--- | :--- | :--- |
| `/aetlas canvas create <id> [initialIsland]` | Create a new canvas (empty or pre-loaded with an island) and open Editor Mode | `aetlas.edit` |
| `/aetlas canvas list` | List all canvases with island and waypoint counts | `aetlas.edit` |
| `/aetlas canvas delete <id>` | Delete a canvas file | `aetlas.edit` |
| `/aetlas edit [canvas]` | Open a canvas in Live Editor Mode (run again inside the map to open Studio Hub) | `aetlas.edit` |
| `/aetlas wp add [id]` | *(Inside map)* Create a waypoint at your cursor and open its Studio dialog | `aetlas.edit` |
| `/aetlas wp edit [id]` | *(Inside map)* Edit the hovered/named waypoint, or open the waypoints list | `aetlas.edit` |

### Warps & VFX

| Command | Description | Permission |
| :--- | :--- | :--- |
| `/aetlas setwarp <name> [anim] [vfx]` | Save a warp at your exact position and facing direction | `aetlas.setwarp` or `aetlas.edit` |
| `/aetlas warp <name> [player\|anim] [anim\|vfx] [vfx]` | Teleport with cinematic animation and ground VFX | `aetlas.warp` |
| `/aetlas delwarp <name>` | Delete a saved warp | `aetlas.setwarp` or `aetlas.edit` |
| `/aetlas warps` | List all saved warps with coordinates, animation, and VFX | `aetlas.warp` |
| `/aetlas vfx play <effect> [scale]` | Preview a zero-pack VFX effect at your feet (`0.2`–`4.0`) | `aetlas.setwarp` or `aetlas.edit` |
| `/aetlas vfx stop` | Stop all active VFX instances | `aetlas.setwarp` or `aetlas.edit` |
| `/aetlas vfx list` | List all effects loaded from `plugins/Aetlas/effects/` | `aetlas.setwarp` or `aetlas.edit` |

### Resource Pack & Reload

| Command | Description | Permission |
| :--- | :--- | :--- |
| `/aetlas pack status` | Show the active pack provider, URL/integration, and sync state | `aetlas.admin` |
| `/aetlas pack rebuild` | Rebuild pack tiles, Studio sprites, and custom PNG icons | `aetlas.admin` |
| `/aetlas pack sync` | Force-sync assets to ItemsAdder / Oraxen / Nexo / CraftEngine | `aetlas.admin` |
| `/aetlas pack send [player]` | Push the built-in pack to one player or everyone online | `aetlas.admin` |
| `/aetlas reload` | Hot-reload `config.yml`, language files, canvases, animations, and VFX | `aetlas.reload` |

---

## Permissions

| Permission | Default | Grants |
| :--- | :---: | :--- |
| `aetlas.admin` | `op` | Full access to every command, subcommand, and bypass |
| `aetlas.use` | `true` | Open the map using triggers (`L`, `Shift+F`, or map item) |
| `aetlas.open` | `true` | Use `/aetlas`, `/aetlas open`, and `/aetlas close` |
| `aetlas.warp` | `true` | Use `/aetlas warp` and `/aetlas warps` |
| `aetlas.edit` | `op` | Create/delete canvases, use Editor Mode, Studio dialogs, waypoints, and warps |
| `aetlas.generate` | `op` | Select `pos1`/`pos2` and render 3D islands |
| `aetlas.setwarp` | `op` | Create/delete warps and preview VFX effects |
| `aetlas.give` | `op` | Give the interactive Aetlas map item |
| `aetlas.reload` | `op` | Run `/aetlas reload` |
| *(custom)* | — | Any custom node assigned to an **Island** or **Waypoint** locks that element (rendered in B&W) for players without it |
