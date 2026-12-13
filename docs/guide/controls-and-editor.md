# Controls & Live Editor

Aetlas splits the map experience into **Player Mode** (what your players see) and **Editor Mode** (live visual building inside the map).

---

## Player Mode Controls

| Input | Action |
| :--- | :--- |
| **Mouse movement** or **`W A S D`** | Smoothly pan the camera across the canvas (`Ctrl` to sprint-pan) |
| **Scroll Wheel** | Zoom in and out smoothly |
| **Left-Click on Island** *(Global View)* | Smoothly glide and zoom into **Island View** |
| **Scroll In over Island** *(Global View)* | Automatically enters **Island View** once zoomed close enough |
| **`Space`** or **Scroll Out** *(Island View)* | Returns to **Global View** showing all islands |
| **`LMB` / `RMB` / `F` / `Q` / `Space` / `Ctrl`** *(on Waypoint)* | Executes the bound [Waypoint Action](/actions/waypoint-actions) |
| **`Shift`** | Closes the map and restores the player seamlessly |

### Global View vs. Island View

- **Global View:** Zoomed out to frame every island on the canvas. Only waypoints and floating texts with **`Visible in global view: ON`** are rendered here — keeping the overview clean.
- **Island View:** Zoomed ~3× closer onto a single island. Reveals every local waypoint and floating text on that island, plus shows `{ui:space} Global view` in the controls HUD.

![Island View with Modular Tooltip](/images/island-view-tooltip.png)

You can choose whether players open directly on their current island or in Global View via **Settings → Open on your island** ([Canvas Configuration](/config/canvas)).

---

## Live Editor Mode (`/aetlas edit [canvas]`)

Switch into Editor Mode anytime with `/aetlas edit [canvas]`. An 8-slot toolbar appears at the bottom of the screen, and pressing **`F`** opens the full **Studio Dialog Menu**.

![Live In-Game Editor Mode](/images/editor-mode.png)

### The 8-Slot Editor Toolbar

Use number keys **`1`–`8`** (or scroll wheel when not inside a live adjust mode) to switch tools:

| Slot | Tool | How It Works |
| :---: | :--- | :--- |
| **`1`** | **Move** | Left-Click any **waypoint**, **floating text**, or **island** under the cursor to grab it live. Move with **WASD/Mouse**, rotate islands with **Scroll Wheel**, **`LMB`** to place, **`RMB`** to cancel. Moving an island automatically moves all anchored waypoints and texts with it. |
| **`2`** | **Add** | Left-Click anywhere to open the **Add Menu** at your exact cursor position: **Add Island**, **Add Waypoint**, or **Add Text**. |
| **`3`** | **Scale** | Left-Click any island, waypoint, or text to enter live **Scale Mode**. Scroll Up/Down to resize, **`Q`** to reset, **`LMB`** to apply, **`RMB`** to cancel. |
| **`4`** | **Radius** | Left-Click any waypoint to enter live **Hover Radius Mode**. Scroll Up/Down to resize its hover detection zone, **`LMB`** to apply, **`RMB`** to cancel. |
| **`5`** | **Edit** | Left-Click any island, waypoint, or floating text to jump straight into its **Studio Dialog**. |
| **`6`** | **Zoom** | Left-Click to enter **Zoom Mode**, scroll to adjust camera height, **`Q`** to reset, **`LMB`** to keep, **`RMB`** to restore previous zoom. |
| **`7`** | **Player View** | Instantly test the map exactly as a normal player sees it (no editor overlays). Press **`F`** anytime to return to Editor Mode. |
| **`8`** | **Exit** | Left-Click to close the map and return to the world. |

### Universal Editor Shortcuts

- **`F`** — Opens the **Canvas Studio Hub** from anywhere in Editor Mode (or switches back from **Player View**).
- **`RMB`** *(on any element)* — Quick-opens the Studio Dialog for whatever element you are pointing at (when not in a grab/scale mode).
- **Layer Height Priority:** When elements overlap (for example, a waypoint sitting on top of an island or a floating text), Aetlas selects the element with the highest **Y Height** first.
