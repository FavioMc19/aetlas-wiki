# Islas 3D y Canvas Multi-Zona

Aetlas separa las **islas 3D renderizadas** (terrenos reutilizables en `maps/`) de los **canvas** (mapas interactivos multi-zona en `atlases/`). Así puedes renderizar una isla una sola vez y colocarla, escalarla, rotarla o reutilizarla en todos los canvas que quieras.

![Islas Flotantes 3D en Aetlas](/images/hero-map.png)

## Renderizado de Islas 3D

Marca dos esquinas opuestas y ejecuta `/aetlas island create`:

```text
/aetlas island pos1
/aetlas island pos2
/aetlas island create bahia_cristal cam=aerial spp=24 depth=water
```

### Modos de Cámara

| Modo | Ángulos (Yaw / Pitch / FOV) | Ideal Para |
| :--- | :--- | :--- |
| `aerial` *(por defecto)* | `26° / 52° / 26°` | Mapas RPG con volumen 3D marcado y relieve natural |
| `iso` (`isometric`) | `35° / 42° / 0°` (orto) | Dioramas isométricos flotantes con bordes paralelos |
| `top` (`overhead`) | `0° / 68° / 26°` | Mapas tácticos desde arriba con ligero relieve |
| `flat` (`ortho`) | `0° / 90° / 0°` (orto) | Vista cenital plana clásica |
| Personalizado | `yaw=.. pitch=.. fov=..` | Cualquier ángulo libre que necesites |

### Modos de Corte de Profundidad (`depth=`)

Evita que el render haga "x-ray" mostrando cuevas subterráneas o columnas de piedra debajo de la superficie:

- **`depth=fixed:<bloques>`** *(por defecto `fixed:6`)* — conserva únicamente la superficie más `<bloques>` de grosor debajo, dejando una isla flotante limpia.
- **`depth=water`** *(o `depth=water:<y>`)* — detecta el nivel del agua automáticamente y recorta todo lo que está por debajo, dejando la isla sin el fondo marino ni el bloque de agua sobrante.
- **`depth=full`** — escanea toda la columna de arriba a abajo (hasta 176 bloques de altura).

### Variantes Automáticas

Cuando están activas en `config.yml`, cada isla genera hasta tres variantes de tiles:
1. **Normal** — iluminación completa con path-tracing, sombras, tintes de bioma y agua translúcida.
2. **Borde Hover** (`hover-outline: true`) — contorno luminoso exacto sobre la silueta de la isla (usando máscara de transparencia píxel a píxel) cuando el cursor pasa por encima.
3. **Bloqueada / No Descubierta** (`locked-variant: true`) — variante en blanco y negro mostrada a jugadores sin el permiso de esa zona o cuando está activo `Bloqueo forzado (B/N)`.

### Cuboid y Proyección 3D Guardados

Cada isla creada con `/aetlas island create` almacena automáticamente:
- `world`, `minX/minY/minZ`, `maxX/maxY/maxZ` (cuboid del mundo)
- `projection.*` (posición exacta de cámara, vectores base, FOV y padding)

Estos datos permiten que los [Marcadores de Jugadores en Vivo](/es/features/player-markers) proyecten las coordenadas 3D reales de cada jugador sobre el píxel exacto de tu isla inclinada, incluso si después mueves, escalas o rotas la isla dentro del canvas.

## Canvas Multi-Zona

Crea un canvas con:

```text
/aetlas canvas create mapa_mundo bahia_cristal
```

Dentro del **Editor** (`/aetlas edit mapa_mundo`), puedes añadir tantas islas como quieras en el mismo canvas:
- **Mover, Escalar y Rotar** cualquier isla en vivo (`0°–360°`, girando de a `15°` o `45°` con <kbd>Ctrl</kbd>).
- **Altura Y (capa vertical)**: superpone islas en distintas alturas sin parpadeos.
- **Waypoints y Textos Anclados**: todo waypoint o texto creado encima de una isla queda anclado a ella; al mover o rotar la isla, todo se desplaza junto con ella.
- **Acceso y Opciones por Zona** (desde **Studio de Zona → pestaña Acceso**):
  - **Bloqueo forzado (B/N)**: fuerza el aspecto bloqueado en escala de grises.
  - **Permiso requerido**: restringe la zona a jugadores con ese permiso.
  - **Waypoint al click**: dispara un waypoint automáticamente al hacer clic sobre la isla.
  - **Jugadores: ON / OFF**: activa o desactiva de forma individual si se muestran cabezas de otros jugadores en esa isla.
- **Fondo del Cielo**: asigna un color sólido personalizado (con el Selector de Color visual integrado) para ocultar el cielo y las nubes vanilla.
