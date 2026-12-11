# 5-Minute Quickstart

Follow these 5 steps to render your first 3D floating island, build a canvas, place an animated warp waypoint, and open the map as a player.

## Step 1 — Render a 3D Island

Walk to two opposite corners of the build or region you want to turn into a floating 3D island:

```text
/aetlas island pos1
/aetlas island pos2
/aetlas island create spawn_island depth=fixed:6
```

- Aetlas scans the chunks asynchronously, renders the 3D island with shadows and ambient occlusion, slices it into tiles, saves the full cuboid + 3D camera projection in `maps/spawn_island.yml`, and updates your resource pack automatically.
- Want a clean shoreline cut without underground caves or ocean floor? Use `depth=water` instead of `depth=fixed:6`.

::: tip Preview Tip
You can inspect the rendered island bounds and projection status anytime with `/aetlas island info spawn_island`.
:::

## Step 2 — Create a Canvas

Islands are reusable 3D building blocks. A **Canvas** is the interactive map where you place one or more islands, waypoints, and floating texts:

```text
/aetlas canvas create main spawn_island
```

This creates the `main` canvas with `spawn_island` centered on it and opens the **Visual Editor** immediately.

## Step 3 — Create a Cinematic Warp (Optional)

Close the map (<kbd>Shift</kbd> or `/aetlas close`), stand where you want players to arrive, face the direction you want them to look, and run:

```text
/aetlas setwarp spawn assembly warp_pulse
```

- `assembly`: the default 6-part arrival animation (you can swap to any of the 11 animations or `none`).
- `warp_pulse`: the default red-to-green zero-pack ground ring VFX (or any preset in `effects/`, or `none`).

## Step 4 — Place a Waypoint Inside the Map

Re-enter the editor with `/aetlas edit main`:

1. Pan around with <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> until your cursor rests where you want the pin.
2. Select **Slot 2 (`Add`)** and left-click — or simply run `/aetlas wp add` — and pick **Waypoint**.
3. The **Waypoint Studio Dialog** opens automatically:
   - Set the **Name** and **Icon** (pick from 30+ pixel-art textures, a Minecraft item, or custom text).
   - Open the **Keys / Actions** tab, select **LMB**, set action to **WARP**, and choose `spawn`.
   - Click **Return to Map**.

![Aetlas Studio Hub](/images/studio-canvas.png)

## Step 5 — Test as a Player

- Select **Slot 7 (`Player View`)** in the editor hotbar (press <kbd>F</kbd> anytime to return to editor), OR close the editor and press your **Advancements key (<kbd>L</kbd>)**, **<kbd>Shift</kbd> + <kbd>F</kbd>**, or run `/aetlas open main`.
- Move over your waypoint, see the live tooltip and golden brackets, and **Left-Click** to launch the cinematic warp!
- If you stand inside `spawn_island` before opening the map, your **player head marker** automatically appears on the exact block where you are standing!
