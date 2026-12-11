# Installation & Requirements

Aetlas is a standalone Spigot/Paper plugin with native NMS packet rendering, built-in path-traced island generation, and automatic resource pack hosting.

## Requirements

| Requirement | Supported Version |
| :--- | :--- |
| **Server Software** | Paper, Spigot, Purpur (or compatible forks) |
| **Minecraft Version** | `26.2`, `26.2.1`, `26.3`, `26.3.1` (native NMS modules) |
| **Java Version** | Java 21 or newer |
| **Required Dependencies** | **None** — works completely standalone |
| **Optional Hooks** | ItemsAdder, Oraxen, Nexo, CraftEngine, FancyWaypoints, PlaceholderAPI |

::: tip No Resource Pack Plugin Required
Out of the box, Aetlas generates and serves its own resource pack over a built-in HTTP server (`pack.host`). If you already use **ItemsAdder**, **Oraxen**, **Nexo**, or **CraftEngine**, Aetlas automatically detects it (`pack.provider: auto`) and merges its assets into your existing pack with zero vanilla collisions.
:::

## Step-by-Step Installation

1. Drop `Aetlas.jar` into your server's `plugins/` folder.
2. Start or restart your server. Aetlas creates `plugins/Aetlas/` with default configs, 30+ pixel-art waypoint icons, 11 Bedrock warp animations, 4 VFX presets, and `player_example.bbmodel`.
3. Open `plugins/Aetlas/config.yml` and adjust two basics if needed:
   - `language`: set to `en` (English) or `es` (Spanish).
   - `pack.host.public-url` (only when using the built-in pack host on a remote VPS/host): set your public IP/domain and open the configured TCP port (default `8165`), e.g. `http://play.myserver.com:8165/aetlas-pack.zip`.
4. Run `/aetlas reload` or restart the server.
5. Check pack status with `/aetlas pack status`.

## Directory Layout

Once initialized, `plugins/Aetlas/` is organized cleanly:

```text
plugins/Aetlas/
├── config.yml               # Core plugin, renderer, pack, warp, and hook settings
├── messages_en.yml          # English messages & Studio UI text
├── messages_es.yml          # Spanish messages & Studio UI text
├── warps.yml                # Named warps (coordinates, animation, VFX)
├── aetlas-pack.zip          # Generated resource pack (when using self-hosted mode)
├── atlases/                 # Multi-zone canvas definitions (<canvas>.yml)
├── maps/                    # Rendered 3D island metadata, cuboids & camera projections
├── tiles/                   # Sliced PNG tiles per rendered island
├── icons/                   # 30+ default 32x32 pixel-art icons (+ drop your own PNGs!)
├── animations/              # 11 default .json animations + player_example.bbmodel
├── effects/                 # Zero-pack VFX YAML presets (warp_pulse, arcane_circle, ...)
└── models/                  # player.geo.json & player_slim.geo.json
```

## Texture Extraction on First Render

When you render your very first 3D island, Aetlas automatically extracts vanilla block textures (`textures.use-client-jar: true`, `textures.allow-download: true`) so the path-tracer renders authentic Minecraft blocks, foliage biome tints, water transparency, and lighting. This happens once and is cached locally.
