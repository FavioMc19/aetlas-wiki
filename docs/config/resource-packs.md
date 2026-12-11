# Resource Pack Providers

Aetlas renders custom 3D island tiles, Studio Dialog graphics, keycap sprites, and pixel-art waypoint icons using **100% standalone `item_model` definitions** under its own namespace (`assets/aetlas/...`). It **never modifies `assets/minecraft/`**, guaranteeing zero conflicts with other plugins or custom texture packs.

## Supported Providers (`pack.provider`)

Configure `pack.provider` in `plugins/Aetlas/config.yml`:

| Value | Mode | Behavior |
| :--- | :--- | :--- |
| `auto` *(default)* | Automatic detection | Automatically uses **ItemsAdder**, **Oraxen**, **Nexo**, or **CraftEngine** if installed; otherwise falls back to Aetlas's built-in HTTP pack host |
| `self` | Built-in HTTP server | Serves `plugins/Aetlas/aetlas-pack.zip` directly from Aetlas (`pack.host`) |
| `itemsadder` | ItemsAdder integration | Injects Aetlas assets straight into ItemsAdder's pack (or exports to `contents/aetlas/resourcepack`) |
| `oraxen` | Oraxen integration | Copies namespace assets into `plugins/Oraxen/pack/assets/<ns>/` and optionally runs `/oraxen reload pack` |
| `nexo` | Nexo integration | Copies namespace assets into `plugins/Nexo/pack/assets/<ns>/` and optionally runs `/nexo reload pack` |
| `craftengine` | CraftEngine integration | Copies namespace assets into CraftEngine's pack directory and optionally runs `/ce reload` |
| `external` | Manual / CDN hosting | Generates `aetlas-pack.zip` (and copies to `pack.copy-to`) for you to host manually or merge yourself |

Verify which provider is active anytime with `/aetlas pack status`.

---

## Mode 1: Built-In HTTP Pack Host (`self`)

Zero extra plugins needed! Aetlas launches a lightweight embedded HTTP server:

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

::: warning Hosting on a VPS / Game Panel (Pterodactyl)
1. Open an extra TCP allocation/port in your hosting panel (e.g. `8165` or whichever port your host assigns) and put that number in `pack.host.port`.
2. Set `pack.host.public-url` to your server's public IP or domain + port (e.g. `http://123.45.67.89:8165/aetlas-pack.zip`).
3. Leave `pack.host.address: ''` so the server binds on `0.0.0.0`.
:::

---

## Mode 2: ItemsAdder, Oraxen, Nexo & CraftEngine

When `pack.provider` is `auto` (or explicitly set to `itemsadder`, `oraxen`, `nexo`, or `craftengine`), Aetlas disables its own pack push and hands delivery over to your pack plugin:

```yaml
pack:
  provider: auto
  integrations:
    auto-reload-pack: true    # Automatically trigger pack rebuild when islands/icons change
    apply-on-rebuild: true    # Re-send pack to online players after rebuild
  itemsadder:
    auto-iazip: true          # Automatically run /iazip when Aetlas assets update
    export-to-contents: false # True = export raw files to ItemsAdder/contents/<ns>/resourcepack instead of hook API
    apply-on-rebuild: true
```

### How Each Integration Syncs
- **ItemsAdder:** Uses direct hook injection (`ItemsAdderPackCompressedEvent`) by default — zero duplicate file clutter — or optional folder export (`export-to-contents: true`). Run `/aetlas pack sync` anytime to force a sync.
- **Oraxen / Nexo / CraftEngine:** Extracts Aetlas's clean `assets/aetlas/...` files straight into the plugin's pack folder and triggers its reload command automatically when `auto-reload-pack: true`.

---

## Adding Your Own Custom Waypoint Icons

1. Drop any `16×16` or `32×32` transparent `.png` file into `plugins/Aetlas/icons/` (for example `dragon.png`).
2. Run `/aetlas pack rebuild`.
3. Open **Waypoint Studio → Icon → Texture** — your `dragon` icon is immediately selectable!
