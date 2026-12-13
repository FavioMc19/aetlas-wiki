# Waypoint Configuration

Open any waypoint in the **Waypoint Studio** by clicking **Points → `<waypoint>`**, using **Slot 5 (`Edit`) → Left-Click**, right-clicking a waypoint in Editor Mode, or running `/aetlas wp edit <id>` inside the map.

Every change saves immediately and previews live on the floating map.

![Island View Hovering a Waypoint](/images/island-view-tooltip.png)

---

## 1. General Tab

![Waypoint Studio General Tab](/images/studio-wp-general.png)

| Option | Description |
| :--- | :--- |
| **Display Name** | Title shown in tooltips and labels. Supports legacy `&` colors, `&#RRGGBB` hex colors, and `{ui:...}` icons. |
| **Description** | Multiline description shown automatically below the name (supports colors & PlaceholderAPI). |
| **Visible in global view** | **ON:** Visible both in Global View and after entering an island. **OFF:** Hidden in Global View and revealed only when zooming into that island. |
| **Display Mode** | Quick pill selector for how the waypoint renders: |
| **Scale & Area** | Opens subpage for **Icon Scale** (`0.1x`–`5.0x`), **Hover Radius** (`0.25m`–`10.0m`), **Y Height** (`-2.0m`..`+4.0m` layer priority), and **Move with WASD**. |
| **Duplicate** | Creates an exact clone of this waypoint (style, icon, tooltip, actions) at your current cursor. |
| **Delete** | Permanently removes the waypoint (with confirmation). |

### The 6 Display Modes

| Mode Pill | Enum Value | Behavior |
| :--- | :--- | :--- |
| **Tip** *(default)* | `TOOLTIP` | Clean icon badge; full modular tooltip unfolds on hover |
| **Hover** | `HOVER` | Icon visible; label/tooltip unfolds only when hovered |
| **Icon** | `ICON_ONLY` | Displays only the icon badge with no tooltip or label |
| **Label** | `LABEL_ONLY` | Static name label always visible beneath the icon |
| **Full** | `ALWAYS` | Icon + label + expanded tooltip always visible |
| **Text** | `TEXT_ONLY` | Displays only text with no icon badge |

---

## 2. Icon Tab

![Waypoint Studio Icon Tab](/images/studio-wp-icon.png)

Switch between three icon types using the top pill bar (**Item**, **Texture**, **Letter**):

- **Item:** Pick from 21 curated Minecraft items, click **From Hand** to copy your held item + its `CustomModelData`, or click **Material/CMD** (`PAPER 1001`, `NETHER_STAR`, etc.).
- **Texture:** Choose from **32 bundled 32×32 pixel-art icons** (`castle`, `shop`, `skull`, `boss`, `sword`, `portal`, `chest`, `crown`, `dungeon`, `mine`, `farm`, `port`, `quest`, `temple`, `tower`, `village`, etc.) or drop any transparent `.png` into `plugins/Aetlas/icons/`, click **Rebuild Pack**, and select it right here.
- **Letter:** Use any colored text, Unicode symbol (`★`, `⚔`, `⚑`), or `{ui:...}` sprite, with an optional custom background color.
- **Hide / Show:** Toggle whether the icon itself is displayed.

---

## 3. Style Tab

![Waypoint Studio Style Tab](/images/studio-wp-style.png)

The **Style** tab has three subpages accessible via the bottom buttons:

### Badge & Hover *(default subpage)*
- **Square Backdrop (Badge):** Toggles the dark framed square behind any icon (Item, Texture, or Letter) so icons pop cleanly over terrain.
- **Hover Zoom:** Multiplier applied to the icon when hovered (`0.5x`–`3.0x`, e.g. `1.35x`).
- **Hover Border:** Color of the badge border while hovered — pick a swatch or open the full **HSV Color Picker** (great for red danger zones, gold spawns, emerald shops).
- **Idle Border:** Color of the badge border when not hovered (`#4A5268` default).

### Card & Tip (`Card & Tip` button)
- **Show Tooltip:** Toggle hover tooltip card visibility.
- **Fixed Label Visible:** Toggle static name underneath the icon.
- **Max Tooltip Width:** Wrapping width (`auto` or `60px`–`500px`).
- **Tip Bg:** Custom translucent `#AARRGGBB` background color for this waypoint's tooltip card.

### Lock & Permission (`Lock B/W` button)
- **Permission:** Custom permission node required to interact with this waypoint (empty = everyone).
- **Locked Name & Locked Desc:** Alternative name and description shown to players missing the permission.
- **Locked Icon:** Separate Item/Texture/Letter icon shown when locked (defaults to a lock icon).
- **Locked Preview (B/W):** Toggle instant grayscale preview without leaving the editor.

---

## 4. Tooltip Tab (Modular Tooltip)

![Waypoint Studio Tooltip Tab](/images/studio-wp-tooltip.png)

By default (`AUTO`), Aetlas builds a clean tooltip from the waypoint's **Display Name**, **Description**, divider, and all bound **Key Actions**. Click **Load Preset** or **Edit Text** to customize every single line in `CUSTOM` mode!

### Available Placeholders & Inline Sprites

| Token / Variable | Renders As |
| :--- | :--- |
| `{ui:lmb}` `{ui:rmb}` `{ui:f}` `{ui:q}` `{ui:space}` `{ui:ctrl}` | Pixel-art keycap & mouse sprites |
| `{ui:divider_sm}` / `{ui:divider}` | Clean horizontal separator line |
| `{ui:skull}` `{ui:crown}` `{ui:shop}` `{ui:sword}` `{ui:home}` `{ui:portal}` `{ui:compass}` `{ui:flag}` `{ui:chest}` `{ui:shield}` `{ui:star}` `{ui:pin}` `{ui:lock}` | Inline pixel-art icons |
| `%name%` / `%id%` | Waypoint display name / ID |
| `%marked%` | Active marker status indicator |
| `&#RRGGBB` / `&a`–`&f` | Full RGB hex & legacy color formatting |
| `%placeholderapi_...%` | Any live PlaceholderAPI placeholder |

- **HUD Hint:** Optional custom line displayed inside the right-hand **Controls HUD** whenever a player hovers this waypoint (e.g. `{ui:lmb} &cEnter Boss Arena`). Leave empty to hide.
- **Auto Mode:** Clears custom lines and returns to automatic tooltip generation.

---

## 5. Keys Tab (Actions)

See the dedicated [Waypoint Actions](/actions/waypoint-actions) guide for all 6 keys and all 6 action types (`WARP`, `MARK`, `COMMAND`, `MESSAGE`, `SERVER`, `NONE`).
