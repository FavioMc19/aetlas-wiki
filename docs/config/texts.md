# Floating Text Configuration

Floating Texts let you place **island titles**, **region labels**, or **custom notes** anywhere on a canvas — completely independent from waypoints.

Create one via **Slot 2 (`Add`) → Add Text** or **Texts → Add Text**, and edit any existing text via **Slot 5 (`Edit`) → Left-Click**, **`RMB`**, or **Texts → `<id>`**.

---

## 1. General Tab

![Floating Text Studio General Tab](/images/studio-text.png)

| Option | YAML Key | Description |
| :--- | :--- | :--- |
| **Content** | `text` | Multiline text content. Supports `&#RRGGBB` hex colors, `&` codes, `{ui:...}` inline icons (e.g. `{ui:crown}`, `{ui:shop}`, `{ui:skull}`), and **PlaceholderAPI**. |
| **Scale** | `scale` (`0.2x`–`8.0x`) | Text size on the map. Can also be resized live with **Slot 3 (`Scale`)** + Scroll Wheel. |
| **Y Height (layer priority)** | `y-offset` (`-2.0m`..`+4.0m`) | Vertical layer priority. Higher values render above islands/waypoints and are picked first by the Move/Edit tools. |
| **Visible in global view** | `visible-in-global` | **ON:** Visible in both Global View (great for main island names) and Island View. **OFF:** Hidden in Global View and revealed only when entering that island (great for district/sub-zone labels). |
| **Move with WASD** | `x`, `z` | Grab and drag the text live over the map (`LMB` place, `RMB` cancel). |
| **Delete** | — | Permanently removes this floating text from the canvas. |

### Auto-Anchoring to Islands

Just like waypoints, placing a Floating Text over an island automatically anchors it (`ISLAND` badge) to that island's local coordinates (`anchor.region`, `local-x`, `local-z`). Moving, scaling, or rotating the island moves the title along with it.

---

## 2. Style Tab

| Option | YAML Key | Description |
| :--- | :--- | :--- |
| **Text Shadow** | `shadowed` | Toggles Minecraft's drop shadow behind letters to keep text readable over bright snow/sand islands. |
| **Max Width** | `line-width` (`60px`–`500px`) | Controls where long lines wrap automatically. |
| **Text Background** | `background` | Pick a translucent background box color via quick swatches or the full **HSV Color Picker** (including opacity slider). |
| **Dark Backdrop** | `#A8111520` | Restores the default dark translucent pill backdrop. |
| **No Background** | `transparent` | Removes the box completely, leaving clean floating letters over the map. |

## Example YAML (`atlases/main.yml`)

```yaml
texts:
  title_lobby:
    text: '{ui:crown} &#7CA1FF&lAethelcrest'
    x: -11.5
    z: 7.5
    y-offset: 0.25
    anchor:
      region: lobby
      local-x: 0.0
      local-z: 0.312
    scale: 1.35
    background: '#B0121622'
    shadowed: true
    line-width: 220
    visible-in-global: true
```
