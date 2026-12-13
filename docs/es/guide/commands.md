# Comandos y Permisos

Comando principal: `/aetlas` — alias: **`/atlas`**, **`/mapa`**.

Todos los comandos tienen **autocompletado en vivo** para subcomandos, islas renderizadas, nombres de canvas, waypoints, warps, animaciones, VFX, flags y jugadores conectados (filtrado según los permisos de quien lo ejecuta).

---

## Comandos

### Mapa y Navegación

| Comando | Descripción | Permiso |
| :--- | :--- | :--- |
| `/aetlas` | Abre o cierra el canvas por defecto | `aetlas.open` |
| `/aetlas open [canvas] [jugador]` | Abre un canvas en Modo Jugador | `aetlas.open` *(otro jugador: `aetlas.admin`)* |
| `/aetlas close [jugador]` | Cierra la sesión activa del mapa | `aetlas.open` *(otro jugador: `aetlas.admin`)* |
| `/aetlas give [jugador] [canvas]` | Entrega el ítem interactivo del mapa | `aetlas.give` |

### Islas (Zonas 3D)

| Comando | Descripción | Permiso |
| :--- | :--- | :--- |
| `/aetlas island pos1` | Marca la esquina 1 de la selección en tu posición *(opcional si usas WorldEdit/FAWE)* | `aetlas.generate` |
| `/aetlas island pos2` | Marca la esquina 2 de la selección en tu posición *(opcional si usas WorldEdit/FAWE)* | `aetlas.generate` |
| `/aetlas island create <nombre> [grilla] [flags...]` | Renderiza una isla 3D usando tu selección de **WorldEdit/FAWE** o de Aetlas (`auto`/`2x2`, `cam=top\|aerial\|iso`, `depth=full\|water\|fixed:6`, `spp=24`, `ppb=8`, `yaw=`, `pitch=`, `world=`, `x1=`..`z2=`) | `aetlas.generate` |
| `/aetlas island list` | Lista todas las islas 3D renderizadas | `aetlas.admin` |
| `/aetlas island info <nombre>` | Muestra grilla, mundo, coordenadas cuboid y parámetros de cámara | `aetlas.admin` |
| `/aetlas island delete <nombre>` | Elimina permanentemente una isla 3D renderizada | `aetlas.admin` |

### Canvas, Editor y Waypoints

| Comando | Descripción | Permiso |
| :--- | :--- | :--- |
| `/aetlas canvas create <id> [islaInicial]` | Crea un canvas nuevo (vacío o con una isla inicial) y abre el Modo Editor | `aetlas.edit` |
| `/aetlas canvas list` | Lista todos los canvas con cantidad de islas y waypoints | `aetlas.edit` |
| `/aetlas canvas delete <id>` | Elimina un canvas | `aetlas.edit` |
| `/aetlas edit [canvas]` | Abre el Modo Editor en vivo (usarlo de nuevo dentro del mapa abre el Studio) | `aetlas.edit` |
| `/aetlas wp add [id]` | *(Dentro del mapa)* Crea un waypoint en tu cursor y abre su menú de edición | `aetlas.edit` |
| `/aetlas wp edit [id]` | *(Dentro del mapa)* Edita el waypoint apuntado o por ID, o abre la lista | `aetlas.edit` |

### Warps y VFX

| Comando | Descripción | Permiso |
| :--- | :--- | :--- |
| `/aetlas setwarp <nombre> [anim] [vfx]` | Guarda un warp en tu posición y dirección exacta | `aetlas.setwarp` o `aetlas.edit` |
| `/aetlas warp <nombre> [jugador\|anim] [anim\|vfx] [vfx]` | Teletransporta con animación cinemática y efecto VFX en el suelo | `aetlas.warp` |
| `/aetlas delwarp <nombre>` | Elimina un warp guardado | `aetlas.setwarp` o `aetlas.edit` |
| `/aetlas warps` | Lista todos los warps con coordenadas, animación y VFX | `aetlas.warp` |
| `/aetlas vfx play <efecto> [escala]` | Reproduce un efecto VFX sin pack en tus pies (`0.2`–`4.0`) | `aetlas.setwarp` o `aetlas.edit` |
| `/aetlas vfx stop` | Detiene todos los efectos VFX activos | `aetlas.setwarp` o `aetlas.edit` |
| `/aetlas vfx list` | Lista los efectos cargados desde `plugins/Aetlas/effects/` | `aetlas.setwarp` o `aetlas.edit` |

### Resource Pack y Recarga

| Comando | Descripción | Permiso |
| :--- | :--- | :--- |
| `/aetlas pack status` | Muestra el proveedor activo, URL/integración y estado de sincronización | `aetlas.admin` |
| `/aetlas pack rebuild` | Reconstruye tiles, sprites del Studio e iconos PNG personalizados | `aetlas.admin` |
| `/aetlas pack sync` | Sincroniza los assets hacia ItemsAdder / Oraxen / Nexo / CraftEngine | `aetlas.admin` |
| `/aetlas pack send [jugador]` | Envía el pack integrado a un jugador o a todos los conectados | `aetlas.admin` |
| `/aetlas reload` | Recarga en caliente `config.yml`, idiomas, canvas, animaciones y VFX | `aetlas.reload` |

---

## Permisos

| Permiso | Por Defecto | Acceso |
| :--- | :---: | :--- |
| `aetlas.admin` | `op` | Control total de todos los comandos y subcomandos |
| `aetlas.use` | `true` | Abrir el mapa por atajos (`L`, `Shift+F` o ítem de mapa) |
| `aetlas.open` | `true` | Usar `/aetlas`, `/aetlas open` y `/aetlas close` |
| `aetlas.warp` | `true` | Usar `/aetlas warp` y `/aetlas warps` |
| `aetlas.edit` | `op` | Crear/borrar canvas, Modo Editor, diálogos Studio, waypoints y warps |
| `aetlas.generate` | `op` | Marcar `pos1`/`pos2` y renderizar islas 3D |
| `aetlas.setwarp` | `op` | Crear/borrar warps y probar efectos VFX |
| `aetlas.give` | `op` | Entregar el ítem interactivo del mapa |
| `aetlas.reload` | `op` | Ejecutar `/aetlas reload` |
| *(personalizado)* | — | Cualquier nodo asignado a una **Isla** o **Waypoint** bloquea ese elemento (mostrándolo en B/N) para jugadores sin permiso |
