# Instalación y Requisitos

Aetlas es un plugin independiente para Spigot/Paper con renderizado por paquetes NMS nativos, generador 3D con path-tracing integrado y servidor de resource pack automático.

## Requisitos

| Requisito | Versión Soportada |
| :--- | :--- |
| **Software de Servidor** | Paper, Spigot, Purpur (o forks compatibles) |
| **Versión de Minecraft** | `26.2`, `26.2.1`, `26.3`, `26.3.1` (módulos NMS nativos) |
| **Versión de Java** | Java 21 o superior |
| **Dependencias Obligatorias** | **Ninguna** — funciona 100% independiente |
| **Hooks Opcionales** | ItemsAdder, Oraxen, Nexo, CraftEngine, FancyWaypoints, PlaceholderAPI |

::: tip Sin necesidad de plugins externos de resource pack
De fábrica, Aetlas construye y sirve su propio resource pack mediante un servidor HTTP interno (`pack.host`). Si ya usas **ItemsAdder**, **Oraxen**, **Nexo** o **CraftEngine**, Aetlas lo detecta automáticamente (`pack.provider: auto`) e inyecta sus assets en tu pack sin tocar ningún archivo vanilla.
:::

## Instalación Paso a Paso

1. Coloca `Aetlas.jar` dentro de la carpeta `plugins/` de tu servidor.
2. Inicia o reinicia el servidor. Aetlas generará `plugins/Aetlas/` con configuraciones por defecto, más de 30 iconos pixel-art, 11 animaciones de warp, 4 efectos VFX y el modelo `player_example.bbmodel`.
3. Abre `plugins/Aetlas/config.yml` y revisa dos ajustes clave:
   - `language`: elige `es` (Español) o `en` (Inglés).
   - `pack.host.public-url` (solo si usas el host HTTP propio en un VPS/hosting externo): coloca tu IP o dominio público con el puerto TCP abierto (por defecto `8165`), ej. `http://play.tuservidor.com:8165/aetlas-pack.zip`.
4. Ejecuta `/aetlas reload` o reinicia el servidor.
5. Comprueba el estado del pack con `/aetlas pack status`.

## Estructura de Carpetas

Al iniciar, `plugins/Aetlas/` queda organizado así:

```text
plugins/Aetlas/
├── config.yml               # Configuración general, render 3D, packs, warps y hooks
├── messages_es.yml          # Textos y menús Studio en español
├── messages_en.yml          # Textos y menús Studio en inglés
├── warps.yml                # Warps guardados (coordenadas, animación y VFX)
├── aetlas-pack.zip          # Resource pack generado (modo self-hosted)
├── atlases/                 # Definición de cada canvas multi-zona (<canvas>.yml)
├── maps/                    # Metadatos de islas 3D, cuboids y proyecciones de cámara
├── tiles/                   # Tiles PNG recortados de cada isla
├── icons/                   # +30 iconos pixel-art 32x32 (+ puedes sumar tus propios PNG)
├── animations/              # 11 animaciones Bedrock .json + player_example.bbmodel
├── effects/                 # Presets VFX sin pack en YAML (warp_pulse, arcane_circle, ...)
└── models/                  # player.geo.json y player_slim.geo.json
```

## Extracción de Texturas en el Primer Render

Al renderizar tu primera isla 3D, Aetlas extrae automáticamente las texturas de bloques vanilla (`textures.use-client-jar: true`, `textures.allow-download: true`) para que el path-tracer renderice bloques auténticos, tintes de bioma, agua translúcida e iluminación real. Esto ocurre una sola vez y queda en caché local.
