# Waypoint Actions

Every waypoint can trigger up to **6 completely independent actions** — one per key — configured visually inside **Waypoint Studio → Keys**.

![Waypoint Studio Keys and Actions Tab](/images/studio-wp-keys.png)

---

## How the Keys Screen Works

The **Keys** tab is split into two clear steps:

1. **1. KEY & ACTION** (top card):
   - **Key row:** Choose which key you are editing (`LMB`, `RMB`, `F`, `Q`, `Space`, `Ctrl`). The counter badge (`2/6`) shows how many keys are currently active.
   - **Action row:** Choose the action type for that key (`Warp`, `Mark`, `Cmd`, `Msg`, `Srv`, or `Off`).
2. **2. CONFIG** (bottom card):
   - Shows the exact configuration controls for the selected key & action type (Warp target + Animation + VFX, Commands list, Proxy server, Chat message, Tooltip label, Close-on-press toggle, Linked Island).

---

## All 6 Supported Keys

| Key Pill | Input | Inline Tooltip Sprite | Common Usage |
| :---: | :--- | :---: | :--- |
| **`LMB`** | Left Click | `{ui:lmb}` | Primary action (e.g. **Warp** or **Server** transfer) |
| **`RMB`** | Right Click | `{ui:rmb}` | Secondary action (e.g. **Mark** route / FancyWaypoints pin) |
| **`F`** | Swap Hand (`F`) | `{ui:f}` | Extra action (e.g. open shop/info **Command**) |
| **`Q`** | Drop Key (`Q`) | `{ui:q}` | Extra action (e.g. **Message** or inspect lore) |
| **`Space`** | Jump (`Space`) | `{ui:space}` | Optional override when hovering a waypoint *(when idle in Island View, Space returns to Global View)* |
| **`Ctrl`** | Sprint (`Ctrl`) | `{ui:ctrl}` | Extra utility action |

---

## All 6 Action Types

### 1. `WARP` — Cinematic or Instant Teleport

Teleports the player to a saved Aetlas warp (`/aetlas setwarp`) or raw `x y z [world]` coordinates.

- **Warp Target:** Opens the visual **Warp Picker** listing all warps created with `/aetlas setwarp`, or click **Here** to use your world origin location, or **Manual** to type a warp name or `x y z [world]`.
- **Anim button:** Uses the warp's default animation, picks any of the **11 bundled / custom Blockbench animations**, or selects **`No animation`** (`0.00s`) for an instant teleport.
- **VFX button:** Uses the warp's default ground VFX, picks any preset from `plugins/Aetlas/effects/`, or selects **`No VFX`**.
- **Tip Label:** Custom text shown next to the key sprite in Auto tooltips (e.g. `&fTravel to Boss`).

### 2. `MARK` — Personal Waypoint Pin (+ Optional FancyWaypoints)

Toggles a personal marker on the waypoint for that player (usable in tooltips via `%marked%`).

- **Optional FancyWaypoints Integration:** If **FancyWaypoints** is installed and `hooks.fancywaypoints.enabled: true` in `config.yml`, pressing a `MARK` key automatically creates a real 3D in-world FancyWaypoints beam/marker pointing to the waypoint's warp destination — and automatically removes it when the player walks within `remove-distance` blocks (or unmarks it on the map).
- **Chat Message:** Optional custom message sent when toggling the mark.
- **Close: ON / OFF:** Defaults to `OFF` so players can mark a route and keep exploring the map.

### 3. `COMMAND` — Run Console & Player Commands

Executes one or more commands (one per line) when the key is pressed.

- Prefix each line with **`[console]`** to execute as server console, or **`[player]`** to execute as the player.
- Supports **`%player%`** and **PlaceholderAPI** placeholders.

```text
[console] lp user %player% permission set quest.dragon.seen true
[player] warp dungeon_gate
```

### 4. `MESSAGE` — Send Formatted Chat Info

Sends a formatted chat message to the player (`&#RRGGBB`, `&` codes, `%player%`, PlaceholderAPI) — ideal for lore hints, boss timers, or quest requirements without teleporting.

### 5. `SERVER` — BungeeCord / Velocity Server Transfer

Sends the player directly to another proxy server using the standard `BungeeCord` plugin messaging channel (`Connect`).

- Enter the exact proxy server name (e.g. `skyblock`, `survival`, `dungeons-1`).

### 6. `NONE` (`Off`) — Disabled

Disables this key on the waypoint and hides it from automatic tooltips.

---

## Shared Action Options

| Option | Description |
| :--- | :--- |
| **Tip Label** | Overrides the automatic label next to the keycap icon in Auto Tooltips (e.g. `{ui:lmb} &fTravel to Lobby`). Leave empty for auto. |
| **Close: ON / OFF** | Decides whether pressing this key automatically closes the map (`WARP` and `SERVER` default to `ON`; `MARK` and `MESSAGE` default to `OFF`). |
| **Island: Off / `<id>`** | Links this waypoint as the default click-action for an entire island if desired. |

---

## Complete Multi-Key YAML Example (`atlases/main.yml`)

```yaml
key-actions:
  LMB:
    type: WARP
    label: '&fTravel to Boss'
    close-map: true
    warp-name: mobs
    warp-animation: arcane_rise
    warp-vfx: arcane_circle
  RMB:
    type: MARK
    label: '&aTrack route'
    close-map: false
  F:
    type: COMMAND
    label: '&eView Boss Drops'
    close-map: true
    commands:
    - '[player] bossdrops leviathan'
  Q:
    type: MESSAGE
    label: '&7Boss Lore'
    close-map: false
    message: '&#FF4D4DValkyr spawns every 2 hours at the Obsidian Pit.'
```
