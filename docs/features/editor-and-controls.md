# In-Game Studio Editor & Controls

Aetlas includes a complete visual editor right inside the 3D map — no clunky chest GUIs and no manual coordinate editing in YAML.

![Aetlas Visual Studio Canvas Hub](/images/studio-canvas.png)

## Opening the Map (Player Triggers)

Players with `aetlas.use` / `aetlas.open` can open the default atlas through any enabled trigger in `config.yml`:

| Trigger | Config Key | Default |
| :--- | :--- | :--- |
| Press Advancements key (<kbd>L</kbd>) | `triggers.advancements-key` | Enabled |
| Press <kbd>Shift</kbd> + <kbd>F</kbd> | `triggers.shift-swap-hand` | Enabled |
| Press <kbd>F</kbd> | `triggers.swap-hand` | Disabled |
| Right-Click Aetlas Map Item (`/aetlas give`) | `triggers.item.enabled` | Enabled |
| Run `/aetlas` or `/aetlas open [canvas]` | Always available | Enabled |

## Player Mode Controls

| Input | Action |
| :--- | :--- |
| <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> | Pan smoothly across the map |
| <kbd>Ctrl</kbd> (hold) | Sprint pan speed multiplier |
| <kbd>Mouse Wheel</kbd> | Smooth zoom in / zoom out (icons, labels & tooltips stay height-locked at readable size) |
| <kbd>LMB</kbd> / <kbd>RMB</kbd> / <kbd>F</kbd> / <kbd>Q</kbd> / <kbd>Space</kbd> / <kbd>Ctrl</kbd> | Execute configured waypoint actions when hovering a waypoint |
| <kbd>Shift</kbd> | Close the map (when `atlas.close-on-shift: true`) |

## Editor Hotbar Tools

Run `/aetlas edit [canvas]` to enter Editor Mode. The bottom hotbar provides 8 direct tools:

| Slot | Tool | What It Does |
| :---: | :--- | :--- |
| **1** | **Move** | Click any element under your cursor — **waypoint**, **floating text**, or **island** (prioritized top-to-bottom by height) — to grab and move it live with <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>. While grabbing an island, scroll the wheel to rotate (`15°`, or `45°` with <kbd>Ctrl</kbd>). <kbd>LMB</kbd> drops, <kbd>RMB</kbd> cancels. |
| **2** | **Add** | Left-click to open the **Add Element** dialog: insert a rendered **3D Island**, create a **Waypoint** at your cursor, or create a **Floating Text** at your cursor. |
| **3** | **Scale** | Click any waypoint, floating text, or island to enter **Live Scale Mode**. Use <kbd>Mouse Wheel</kbd> to resize smoothly, <kbd>LMB</kbd> to confirm, <kbd>RMB</kbd> to cancel. |
| **4** | **Radius** | Click any waypoint to enter **Live Hover Radius Mode** (shows a live circular preview ring). <kbd>Mouse Wheel</kbd> adjusts radius, <kbd>LMB</kbd> confirms, <kbd>RMB</kbd> cancels. |
| **5** | **Edit** | Click any waypoint, floating text, or island to open its **Studio Dialog** immediately. |
| **6** | **Zoom** | Enter **Zoom Adjust Mode**: scroll wheel to fine-tune camera height, <kbd>LMB</kbd> keeps it, <kbd>RMB</kbd> reverts. |
| **7** | **Player View** | Switch seamlessly into Player View to test tooltips, hover effects, and waypoint actions. Press <kbd>F</kbd> at any time to jump straight back into Editor Mode! |
| **8** | **Exit** | Close the editor and return to your world location. |

::: tip Quick Menu Shortcut
At any time inside Editor Mode, press <kbd>F</kbd> to open the **Canvas Studio Hub** (manage canvas settings, sky color picker, camera bounds, zones list, waypoints list, floating texts, and Preview Locked mode).
:::

## Native Dialog Studio & Visual Color Picker

All configuration happens through custom-textured native Minecraft **Dialogs** featuring:
- Top navigation tabs (`Canvas`, `Islands`, `Waypoints`, `Settings`, plus per-element tabs) with instant live updates in the map behind the window.
- Interactive sliders, steppers, toggles, and a full **HSV Visual Color Picker** for sky backdrops, badge borders, hover border colors, and text backgrounds.
- **Side Cheat-Sheet Guides** next to text prompts showing every `{ui:...}` icon token and placeholder while you type.
