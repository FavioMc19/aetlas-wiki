# Waypoints, Tooltips, Actions & Floating Texts

Waypoints are the interactive pins on your atlas. Every single visual detail, hover tooltip line, and keybind action can be customized per waypoint inside the **Waypoint Studio Dialog**.

<div class="aetlas-grid">
  <img src="/images/studio-wp-icon.png" alt="Waypoint Icon Picker Dialog" />
  <img src="/images/studio-wp-keys.png" alt="Waypoint Key Actions Dialog" />
</div>

## Anchored vs. Free Waypoints

- When you place a waypoint on top of an island, Aetlas **anchors** it to that zone using local coordinates (`anchor.region`, `local-x`, `local-z`). Moving or rotating that island automatically moves and rotates the waypoint with it!
- Waypoints placed outside islands (or unanchored) stay at fixed canvas coordinates (`x`, `z`).

## Three Icon Modes + Square Badges

Every waypoint supports separate icons for **Unlocked** and **Locked** states in three modes:

1. **`TEXTURE`** — Pick from **30+ bundled 32×32 pixel-art icons** (`spawn`, `castle`, `dungeon`, `shop`, `boss`, `portal`, `village`, `mine`, `arena`, `bank`, `quest`, `temple`, `tower`, `port`, `nether`, `end`, etc.) or drop your own `.png` files into `plugins/Aetlas/icons/` and run `/aetlas pack rebuild`!
2. **`ITEM`** — Any Minecraft `Material` with optional `CustomModelData`.
3. **`TEXT`** — Custom unicode, hex-colored symbols, or `{ui:...}` glyphs with optional background color.

### Configurable Square Badge Frame
Enable **Icon Badge** to place a crisp dark pixel-art frame behind any icon (texture, item, or letter) with independently customizable **Normal Border Color** and **Hover Border Color** (using the visual Color Picker — e.g., red border for PvP/boss zones, gold for spawn, emerald for shops).

## Per-Key Actions

A single waypoint can execute **different actions for up to 6 different inputs**:

| Input Key | Sprite Token |
| :--- | :--- |
| Left Click (`LMB`) | `{ui:lmb}` |
| Right Click (`RMB`) | `{ui:rmb}` |
| Swap Hand (`F`) | `{ui:f}` |
| Drop (`Q`) | `{ui:q}` |
| Jump (`SPACE`) | `{ui:space}` |
| Sprint (`CTRL`) | `{ui:ctrl}` |

### Available Action Types

| Action | Behavior |
| :--- | :--- |
| `WARP` | Teleports to a named [Aetlas Warp](/cinematics/warps-and-animations) (with selectable animation & VFX override!) or direct coordinates (`world,x,y,z,yaw,pitch`) |
| `SERVER` | Transfers the player to another **BungeeCord / Velocity** backend server |
| `COMMAND` | Executes one or more player or console commands (supports `%player%` and PlaceholderAPI) |
| `MARK` | Marks/unmarks the waypoint on the map — and if [FancyWaypoints](/config/integrations#fancywaypoints) is installed, spawns a live 3D temporary waypoint in the world! |
| `MESSAGE` | Sends formatted chat messages to the player |
| `NONE` | No action bound to this key |

## Modular Tooltips & `{ui:...}` Sprites

Tooltips can be set to **Hover Only**, **Always Visible**, or **Label Only**, and support **fully custom multiline layouts** with hex colors (`&#RRGGBB`), **PlaceholderAPI**, and built-in pixel-art sprite tokens:

### Built-in Variables & Sprite Tokens

| Token | Output |
| :--- | :--- |
| `%name%` / `%id%` | Waypoint display name / internal ID |
| `%marked%` | Current marked state indicator |
| `{ui:lmb}` `{ui:rmb}` `{ui:scroll}` | Left click, right click, and mouse wheel icons |
| `{ui:wasd}` `{ui:shift}` `{ui:f}` `{ui:q}` `{ui:space}` `{ui:ctrl}` | Crisp pixel-art keycap icons |
| `{ui:divider}` / `{ui:divider_sm}` | Wide / compact horizontal separator line |
| `{ui:lock}` `{ui:pin}` `{ui:star}` | Lock, pin, and star badges |
| `{ui:dot_green}` `{ui:dot_red}` `{ui:dot_gold}` `{ui:dot_blue}` | Status indicator dots |
| `{ui:home}` `{ui:portal}` `{ui:sword}` `{ui:shop}` `{ui:compass}` `{ui:skull}` `{ui:flag}` `{ui:crown}` `{ui:chest}` `{ui:shield}` | Inline 10px RPG glyph icons |

**Example Modular Tooltip:**
```text
&#FFD24A&lCrystal Bay
&7Peaceful port & market hub
{ui:divider_sm}
{ui:lmb} &fFast Travel
{ui:rmb} &eTrack Waypoint
```

## Floating Texts

Need region titles, continent banners, lore notes, or legend labels anywhere on the canvas? Use **Slot 2 (`Add`) → Floating Text** to place standalone multiline texts with custom scale, optional background color/transparency, drop shadow, and optional island anchoring.
