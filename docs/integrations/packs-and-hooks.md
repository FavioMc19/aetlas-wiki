# Resource Packs & Hooks

Aetlas packages all 3D island tiles, Studio Dialog graphics, keycap sprites, and pixel-art waypoint icons under its own isolated namespace (`assets/aetlas/...`) using modern standalone `item_model` definitions — **never modifying `assets/minecraft/`** and causing zero conflicts with existing packs.

---

## 1. Resource Pack Providers (`pack.provider`)

Configure `pack.provider` in `plugins/Aetlas/config.yml` and check the active setup anytime with `/aetlas pack status`:

| Value | Behavior |
| :--- | :--- |
| `auto` *(default)* | Automatically detects **ItemsAdder**, **Oraxen**, **Nexo**, or **CraftEngine**; falls back to Aetlas's built-in HTTP pack host if none are installed. |
| `self` | Serves `plugins/Aetlas/aetlas-pack.zip` directly from Aetlas's embedded HTTP server. |
| `itemsadder` | Injects Aetlas assets directly into ItemsAdder's pack via hook API (or exports raw files to `contents/<ns>/resourcepack`). |
| `oraxen` | Copies namespace assets to `plugins/Oraxen/pack/assets/<ns>/` and optionally triggers `/oraxen reload pack`. |
| `nexo` | Copies namespace assets to `plugins/Nexo/pack/assets/<ns>/` and optionally triggers `/nexo reload pack`. |
| `craftengine` | Copies namespace assets into CraftEngine's pack directory and optionally triggers `/ce reload`. |
| `external` | Builds `aetlas-pack.zip` (and copies to `pack.copy-to`) for manual/CDN hosting. |

### Built-In HTTP Host (`self`)

```yaml
pack:
  provider: self
  namespace: aetlas
  send-on-join: true
  required: false
  host:
    enabled: true
    port: 8165
    address: ''
    public-url: 'http://play.myserver.com:8165/aetlas-pack.zip'
```

::: tip Hosting on Pterodactyl / VPS
Open one extra TCP port in your hosting panel, set `pack.host.port` to that port, put your public IP/domain + port in `pack.host.public-url`, and leave `pack.host.address: ''`.
:::

### ItemsAdder, Oraxen, Nexo & CraftEngine

```yaml
pack:
  provider: auto
  integrations:
    auto-reload-pack: true     # Auto-repack when islands/icons change
    apply-on-rebuild: true     # Push updated pack to online players
  itemsadder:
    auto-iazip: true           # Auto-run /iazip on rebuild
    export-to-contents: false  # true = export raw folder instead of hook API
    apply-on-rebuild: true
```

Use `/aetlas pack sync` anytime to force a fresh sync into your external pack plugin.

### Adding Custom PNG Waypoint Icons

1. Drop any transparent `16×16` or `32×32` `.png` into `plugins/Aetlas/icons/` (e.g. `dragon.png`).
2. Run `/aetlas pack rebuild`.
3. Select `dragon` inside **Waypoint Studio → Icon → Texture**.

---

## 2. Optional Plugin Hooks

### WorldEdit & FastAsyncWorldEdit (FAWE) *(Island Selection)*

Automatically detected when installed — mark any cuboid region using your WorldEdit/FAWE wand (`//wand`, `//pos1`, `//pos2`) and run `/aetlas island create <name>` directly without needing `/aetlas island pos1` / `pos2`. Aetlas automatically prioritizes whichever selection (WorldEdit/FAWE or `/aetlas island pos1`/`pos2`) you updated most recently.

### FancyWaypoints *(Route Tracking)*

When **FancyWaypoints** is installed, any waypoint key bound to **`MARK`** automatically spawns a live in-world FancyWaypoints 3D marker pointing to that waypoint's destination and clears it once the player arrives within `remove-distance` blocks:

```yaml
hooks:
  fancywaypoints:
    enabled: true
    remove-distance: 15
    icon: '⚑'
    icon-color: '&#FFD24A'
    bg-color: '#141824'
```

### PlaceholderAPI

Automatically active when installed — works inside **Waypoint Names**, **Descriptions**, **Modular Tooltips**, **Floating Texts**, **`COMMAND`**, and **`MESSAGE`** actions.

### BungeeCord & Velocity Networks

Aetlas registers the standard `BungeeCord` messaging channel automatically, so **`SERVER`** waypoint actions transfer players across sub-servers with zero extra plugins.

---

## 3. Quick Troubleshooting

- **Missing tiles or broken sprites (`☐`):** Check `/aetlas pack status`. If using `self`, verify `pack.host.public-url` is reachable from your browser on that TCP port. If using ItemsAdder/Oraxen/Nexo/CraftEngine, run `/aetlas pack sync`.
- **Pressing `L` opens vanilla Advancements:** Ensure `triggers.advancements-key: true` in `config.yml` and the player has `aetlas.use`.
- **Player head not showing on an island:** The player must stand inside the world & cuboid recorded when `/aetlas island create` ran (`/aetlas island info <name>`), and `Players: ON` must be enabled for other players on that island.
