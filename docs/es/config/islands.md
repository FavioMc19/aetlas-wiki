# Configurar una Isla

En Aetlas, cada **Isla** pasa por dos pasos:
1. **Renderizado** del terreno 3D de tu mundo (`/aetlas island create`).
2. **Colocación y Configuración** dentro de uno o varios canvas desde el **Studio de Isla** (pestaña **Islas** o **Slot 5 `Editar`** → Click Izq sobre la isla).

---

## 1. Opciones al Renderizar (`/aetlas island create`)

```text
/aetlas island create <nombre> [auto|2x2|3x3] [cam=top|aerial|iso] [depth=full|water|fixed:6] [spp=24] [ppb=8]
```

| Flag | Valores | Función |
| :--- | :--- | :--- |
| `auto` / `<C>x<R>` | `auto`, `1x1`..`4x4` | Grilla de tiles. `auto` calcula automáticamente la resolución óptima. |
| `cam=` | `top`, `aerial`, `iso` | Proyección de cámara. `top` da la vista superior ligeramente inclinada con profundidad (por defecto); `iso` es isométrica a 45°; `aerial` es vista aérea más inclinada. |
| `depth=` | `full`, `water`, `water:<Y>`, `fixed:<N>` | **Corte de profundidad:** `full` renderiza toda la altura seleccionada; `water` corta limpio a la altura del agua quitando el océano debajo; `fixed:6` toma solo los 6 bloques superiores de superficie (evita ver cuevas/rayos X). |
| `spp=` | `8`–`64` *(default `24`)* | Muestras por píxel del path-tracing (más alto = sombras y AO más suaves). |
| `ppb=` | `auto`, `4`–`12` | Píxeles por bloque. |
| `yaw=` / `pitch=` / `fov=` | grados | Sobreescritura manual del ángulo de cámara. |
| `world=` y `x1=`..`z2=` | coordenadas | Permite renderizar desde consola o coordenadas exactas sin usar `pos1`/`pos2`. |

Los valores por defecto del motor de render (sol, sombras, AO, color/grosor del borde hover, variante bloqueada B/N) se configuran bajo `generator:` en `plugins/Aetlas/config.yml`.

---

## 2. Studio de Isla — Pestaña General

Abre **Islas → `<isla>`** (o haz click en la isla con el **Slot 5 `Editar`** / **`Click Der`**):

![Pestaña General de Isla en Studio](/images/studio-island.png)

| Opción | Clave YAML | Descripción |
| :--- | :--- | :--- |
| **Tamaño** | `size` (`2m`–`120m`) | Escala total de la isla en el canvas. Los waypoints y textos anclados se reescalan y reposicionan con ella. |
| **Rotación** | `rotation` (`0°`–`360°`) | Ángulo horizontal en pasos de 15° desde el slider (o giro fluido con la rueda al moverla). |
| **Altura Y (capa)** | `layer-offset` (`-5.0m`..`+5.0m`) | Prioridad vertical si dos islas se superponen. La más alta se dibuja arriba y se selecciona primero. |
| **Mover con WASD** | `offset-x`, `offset-z` | Agarra la isla en vivo sobre el mapa para arrastrarla con WASD/ratón y rotarla con la rueda (`Click Izq` fija, `Click Der` cancela). |
| **Outline: ON / OFF** | `hover-outline` | Activa o desactiva el contorno dorado exacto al borde de la isla cuando el cursor pasa por encima. |

---

## 3. Studio de Isla — Pestaña Acceso

![Pestaña Acceso de Isla en Studio](/images/studio-island-access.png)

| Opción | Clave YAML | Descripción |
| :--- | :--- | :--- |
| **Bloqueo forzado (B/N)** | `force-locked` | Fuerza el aspecto bloqueado en blanco y negro sin importar permisos (ideal para zonas "Próximamente"). |
| **Permiso requerido** | `permission` | Permiso necesario para ver la isla desbloqueada (ej. `server.zona.nether`). Vacío = pública. Quien no lo tenga verá la variante en B/N. |
| **Waypoint al click** | `click-waypoint` | Waypoint opcional que se dispara al hacer click en cualquier parte de la isla (déjalo en `(ninguno)` para mantener el zoom normal de **Entrar a isla**). |
| **Jugadores: ON / OFF** | `show-other-players` | Activa o desactiva si se muestran las cabezas de **otros jugadores conectados** que estén dentro de esta isla. La cabeza del propio jugador siempre se muestra si está en esa zona. |
| **Quitar del Canvas** | — | Quita esta isla del canvas actual (dejando libres los waypoints/textos anclados). **No** borra el archivo 3D renderizado de la isla. |

---

## 4. Anclaje Automático y Marcadores de Jugadores en Vivo

- **Anclaje automático:** Todo waypoint o texto flotante colocado sobre una isla guarda sus coordenadas locales normalizadas (`anchor.region`, `local-x`, `local-z`). Si mueves, escalas o rotas la isla, todos sus waypoints y textos permanecen exactamente sobre el mismo edificio o punto.
- **Marcadores de jugadores en vivo:** Como `/aetlas island create` guarda el mundo y cuboid real de la isla (`minX..maxX`, `minY..maxY`, `minZ..maxZ`), Aetlas proyecta en tiempo real la posición de cada jugador sobre la isla en el mapa — incluso si la isla fue escalada o rotada. Al pasar el cursor sobre otro jugador aparece un nametag compacto con su nombre.
