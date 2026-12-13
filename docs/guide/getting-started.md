# How to Get Started

Build your first multi-island 3D floating map in 5 minutes — from selecting builds in your world to opening an interactive map with waypoints and cinematic warps.

## Requirements & Install

- **Server:** Spigot or Paper **26.2 / 26.3** (Java 21+, 1.21.6+ dialog protocol).
- **Java:** Java 21+.
- **Optional plugins:** `WorldEdit`, `FastAsyncWorldEdit (FAWE)`, `PlaceholderAPI`, `FancyWaypoints`, `ItemsAdder`, `Oraxen`, `Nexo`, `CraftEngine`.

1. Drop `Aetlas.jar` into `plugins/` and restart the server.
2. In `plugins/Aetlas/config.yml`, set `language: en` (or `es`) and configure `pack.host.public-url` if using the built-in pack host (or leave `pack.provider: auto` if you already use ItemsAdder, Oraxen, Nexo, or CraftEngine).
3. Run `/aetlas reload`.

---

## Step 1 — Render Your 3D Islands

Islands are standalone 3D renders of real regions in your world. You can render as many islands as you want (Lobby, Shops, Boss Arena, Spawn, Dungeons) and reuse them across any canvas.

1. Select the region of your build using **WorldEdit / FAWE** (`//wand`, `//pos1`, `//pos2`) — **or** Aetlas's built-in commands:
   ```text
   /aetlas island pos1
   /aetlas island pos2
   ```
   *(Make sure the cuboid covers the highest roof and the lowest block you want to render. If you use WorldEdit or FAWE, Aetlas automatically reads your active selection.)*
2. Render the island:
   ```text
   /aetlas island create lobby auto cam=top depth=full
   ```

Repeat for each zone you want on your map:
```text
/aetlas island create shops auto cam=top depth=full
/aetlas island create mobs auto cam=top depth=full
```

::: tip Depth slicing for non-floating terrain
- `depth=full` — renders the entire Y selection (best for floating islands).
- `depth=water` — slices cleanly at sea level and removes water below it (best for ocean islands).
- `depth=fixed:6` — keeps only the top 6 blocks of surface terrain (prevents underground caves from showing through).
:::

When rendering finishes, Aetlas automatically saves the island's real-world coordinates (used for **live player head markers**) and rebuilds the resource pack.

---

## Step 2 — Create a Canvas

A **Canvas** is the interactive map players open. It holds one or more rendered islands, waypoints, floating texts, sky/clouds, and camera settings.

Create a canvas starting with your first island:
```text
/aetlas canvas create main lobby
```

This creates `plugins/Aetlas/atlases/main.yml` and immediately opens it in **Editor Mode**.

*(You can also create an empty canvas with `/aetlas canvas create main` and add islands visually inside the editor.)*

---

## Step 3 — Add More Islands to the Canvas

Inside **Editor Mode** (`/aetlas edit main`):

![Aetlas Live Editor Mode](/images/live-editor.png)

1. Select **Slot 2 (`Add`)** on the hotbar and **Left-Click** (or press **`F`** → **Add Element**).
2. Click **Add Island** and choose `shops` from your rendered islands.
3. Because **Grab with WASD after placing** is enabled by default, move the island live with **WASD** (or mouse), rotate with the **Scroll Wheel**, and **Left-Click** to place it.
4. Repeat to place `mobs`.
5. Use **Slot 3 (`Scale`)** and **Left-Click** any island to resize it live with the scroll wheel (`LMB` apply, `RMB` cancel).
6. Press **`F`** → **Settings** → **Auto Bounds** so the camera bounds automatically fit all placed islands.

---

## Step 4 — Create Warps & Place Waypoints

Before adding travel waypoints, stand where players should arrive in the world and save a warp:
```text
/aetlas setwarp lobby
/aetlas setwarp shops heroland warp_pulse
/aetlas setwarp mobs arcane_rise arcane_circle
```

Now open the editor (`/aetlas edit main`) and add your first waypoint:

1. Point your cursor anywhere over an island (it will **automatically anchor** to that island, so moving/scaling/rotating the island moves the waypoint with it).
2. Select **Slot 2 (`Add`)** → **Left-Click** → **Add Waypoint** (or run `/aetlas wp add wp_lobby`).
3. Enter the display name (e.g. `&#7CA1FFAethelcrest Bastion`). The **Waypoint Studio** opens automatically:
   - **Icon tab:** Pick a 32×32 pixel-art texture, Minecraft item, or letter.
   - **Keys tab:** Select `LMB` → `Warp` → click **Warp Target** → pick `lobby`. Optionally bind `RMB` → `Mark` so players can pin the destination.
   - **General tab:** Toggle **Visible in global view** ON if you want players to see this waypoint from the zoomed-out world map, or OFF to reveal it only after zooming into that island.
4. Close the dialog (**Back to Map**) and optionally add floating island titles via **Slot 2 (`Add`) → Add Text**.

---

## Step 5 — Open the Map as a Player

Set your default map in `config.yml` (`atlas.default: main`), then players can open it anytime via:

- Pressing **`L`** (Advancements key, enabled by default).
- Pressing **`Shift + F`** (configurable in `config.yml`).
- Running `/aetlas open` (or `/mapa` / `/atlas`).
- Right-clicking the custom map item given via `/aetlas give [player] [canvas]`.

![Aetlas Global View](/images/atlas-global.png)

## Next Steps

- Learn every keybind and live editing tool in [Controls & Live Editor](/guide/controls-and-editor).
- Explore every option in [Canvas](/config/canvas), [Island](/config/islands), [Waypoint](/config/waypoints), and [Floating Text](/config/texts) configuration.
- Bind multi-key actions in [Waypoint Actions](/actions/waypoint-actions).
