# Comandos y Permisos

Comando principal: `/aetlas` (aliases: `/atlas`, `/mapa`).  
Ejecutar `/aetlas` sin argumentos abre o cierra el mapa por defecto para jugadores con `aetlas.open`. Todos los subcomandos tienen autocompletado filtrado por permisos (nombres de canvas, islas, warps, animaciones, efectos VFX y flags de render).

## Generales y Visualización

| Comando | Descripción | Permiso |
| :--- | :--- | :--- |
| `/aetlas` | Abre o cierra el mapa por defecto | `aetlas.open` |
| `/aetlas open [canvas] [jugador]` | Abre un canvas en modo jugador (otro jugador requiere admin) | `aetlas.open` |
| `/aetlas close [jugador]` | Cierra la sesión activa del mapa | `aetlas.open` |
| `/aetlas edit [canvas]` | Abre el editor visual; si ya estás editando, abre el menú Studio | `aetlas.edit` |
| `/aetlas give [jugador] [canvas]` | Entrega el ítem de mapa interactivo de Aetlas | `aetlas.give` |
| `/aetlas reload` | Recarga configuración, mensajes, mapas, canvas, warps, animaciones y VFX | `aetlas.reload` |

## Islas (`/aetlas island`)

Aliases: `isla`, `islands`.

| Comando | Descripción | Permiso |
| :--- | :--- | :--- |
| `/aetlas island pos1` | Marca la esquina 1 de selección en tu bloque X/Y/Z actual | `aetlas.generate` |
| `/aetlas island pos2` | Marca la esquina 2 de selección en tu bloque X/Y/Z actual | `aetlas.generate` |
| `/aetlas island create <nombre> [opciones...]` | Renderiza la zona en 3D y guarda el cuboid + proyección exacta | `aetlas.generate` |
| `/aetlas island list` | Lista todas las islas 3D renderizadas con mundo y cantidad de tiles | `aetlas.admin` |
| `/aetlas island info <isla>` | Muestra mundo, límites cuboid, resolución, grilla y proyección 3D | `aetlas.admin` |
| `/aetlas island delete <isla>` | Elimina una isla renderizada, borra sus tiles y reconstruye el pack | `aetlas.admin` |

### Opciones de `/aetlas island create`

Puedes combinar cualquier opción en cualquier orden después de `<nombre>`:

| Opción | Ejemplo | Descripción |
| :--- | :--- | :--- |
| `auto` o `<cols>x<rows>` | `2x2`, `3x3`, `auto` | Grilla de tiles (`auto` calcula el tamaño óptimo) |
| `cam=<modo>` | `cam=aerial`, `cam=iso`, `cam=top` | Preset de cámara (`aerial`, `iso`, `top`, `flat`) |
| `yaw=`, `pitch=`, `fov=` | `yaw=35 pitch=48 fov=24` | Ángulos personalizados de cámara |
| `spp=<1..128>` | `spp=24` | Muestras de path-tracing por píxel (más = iluminación más suave) |
| `ppb=<n>` | `ppb=8` | Píxeles por bloque |
| `depth=<modo>` | `depth=fixed:6`, `depth=water`, `depth=water:63`, `depth=full` | Profundidad de corte vertical |
| `world=`, `x1=`, `y1=`, `z1=`, `x2=`, `y2=`, `z2=` | `world=world x1=-50 z1=-50 x2=50 z2=50` | Coordenadas explícitas para usar desde consola |

## Canvas (`/aetlas canvas`)

Alias: `atlas`.

| Comando | Descripción | Permiso |
| :--- | :--- | :--- |
| `/aetlas canvas create <nombre> [islaInicial]` | Crea un canvas multi-zona (opcionalmente con una isla inicial) y abre el editor | `aetlas.edit` |
| `/aetlas canvas list` | Lista todos los canvas con cantidad de zonas y waypoints | `aetlas.edit` |
| `/aetlas canvas delete <nombre>` | Elimina un canvas (no borra las islas 3D renderizadas) | `aetlas.edit` |

## Waypoints (`/aetlas wp`)

Alias: `waypoint`. Se ejecuta estando dentro del mapa.

| Comando | Descripción | Permiso |
| :--- | :--- | :--- |
| `/aetlas wp` | Abre el menú con la lista de waypoints del canvas | `aetlas.edit` |
| `/aetlas wp add [id]` | Crea un waypoint en tu cursor y abre su menú de edición | `aetlas.edit` |
| `/aetlas wp edit [id]` | Abre el menú de edición del waypoint apuntado o indicado | `aetlas.edit` |

## Warps Cinemáticos y VFX

| Comando | Descripción | Permiso |
| :--- | :--- | :--- |
| `/aetlas setwarp <nombre> [animación] [vfx]` | Guarda un warp en tu ubicación con animación y efecto de suelo | `aetlas.setwarp` / `aetlas.edit` |
| `/aetlas warp <nombre> [jugador\|anim] [anim\|vfx] [vfx]` | Teletransporta con cinemática y VFX (permite probar otra anim/VFX al vuelo) | `aetlas.warp` |
| `/aetlas delwarp <nombre>` | Elimina un warp guardado (alias: `removewarp`) | `aetlas.setwarp` / `aetlas.edit` |
| `/aetlas warps` | Lista todos los warps guardados con coordenadas, animación y VFX | `aetlas.warp` |
| `/aetlas vfx play <efecto> [escala]` | Previsualiza un efecto VFX en tu posición (`escala`: `0.2`–`4.0`) | `aetlas.setwarp` / `aetlas.edit` |
| `/aetlas vfx list` | Lista los efectos VFX cargados con duración y cantidad de `TextDisplay` | `aetlas.setwarp` / `aetlas.edit` |
| `/aetlas vfx stop` | Detiene todos los efectos VFX activos | `aetlas.setwarp` / `aetlas.edit` |

## Resource Pack (`/aetlas pack`)

| Comando | Descripción | Permiso |
| :--- | :--- | :--- |
| `/aetlas pack status` | Muestra el proveedor activo, URL HTTP / estado de integración y peso | `aetlas.admin` |
| `/aetlas pack rebuild` | Reconstruye los assets de Aetlas y sincroniza con el plugin de packs activo | `aetlas.admin` |
| `/aetlas pack sync` | Fuerza la exportación/sincronización con ItemsAdder / Oraxen / Nexo / CraftEngine | `aetlas.admin` |
| `/aetlas pack send [jugador]` | Reenvía el resource pack a ti o a otro jugador conectado | `aetlas.admin` |

## Tabla de Permisos

| Permiso | Por Defecto | Otorga |
| :--- | :--- | :--- |
| `aetlas.admin` | `op` | Acceso total a todos los comandos y funciones |
| `aetlas.use` | `true` | Abrir el mapa mediante triggers (<kbd>L</kbd>, <kbd>Shift</kbd>+<kbd>F</kbd>, ítem) |
| `aetlas.open` | `true` | Usar `/aetlas`, `/aetlas open` y `/aetlas close` |
| `aetlas.warp` | `true` | Usar `/aetlas warp` y `/aetlas warps` |
| `aetlas.generate` | `op` | Usar `/aetlas island pos1`, `pos2` y `create` |
| `aetlas.edit` | `op` | Crear y editar canvas, zonas, waypoints, textos y warps |
| `aetlas.setwarp` | `op` | Crear/borrar warps y probar efectos VFX |
| `aetlas.give` | `op` | Entregar el ítem de Aetlas con `/aetlas give` |
| `aetlas.reload` | `op` | Recargar la configuración con `/aetlas reload` |
