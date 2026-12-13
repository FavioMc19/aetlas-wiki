# Acciones de Waypoints

Cada waypoint puede ejecutar hasta **6 acciones completamente independientes** — una por cada tecla — configuradas visualmente en **Studio del Waypoint → Teclas**.

![Pestaña Teclas y Acciones del Waypoint en Studio](/images/studio-wp-keys.png)

---

## Cómo Funciona la Pestaña Teclas

La pantalla **Teclas** se divide en dos pasos muy claros:

1. **1. TECLA Y ACCIÓN** (tarjeta superior):
   - **Fila Tecla:** Selecciona qué tecla estás configurando (`LMB`, `RMB`, `F`, `Q`, `Space`, `Ctrl`). El contador (`2/6`) indica cuántas teclas tienen una acción activa.
   - **Fila Acción:** Selecciona el tipo de acción para esa tecla (`Warp`, `Marca`, `Cmd`, `Msg`, `Srv` u `Off`).
2. **2. CONFIGURACIÓN** (tarjeta inferior):
   - Muestra exactamente las opciones de la tecla y acción elegida (Destino Warp + Animación + VFX, Comandos, Servidor Proxy, Mensaje, Etiqueta del tooltip, Cerrar al pulsar, Isla vinculada).

---

## Las 6 Teclas Soportadas

| Botón | Entrada | Sprite en Tooltip | Uso Habitual |
| :---: | :--- | :---: | :--- |
| **`LMB`** | Click Izquierdo | `{ui:lmb}` | Acción principal (ej. **Warp** o cambio de **Servidor**) |
| **`RMB`** | Click Derecho | `{ui:rmb}` | Acción secundaria (ej. **Marcar** ruta con FancyWaypoints) |
| **`F`** | Cambiar Mano (`F`) | `{ui:f}` | Acción extra (ej. abrir tienda o menú vía **Comando**) |
| **`Q`** | Soltar Ítem (`Q`) | `{ui:q}` | Acción extra (ej. enviar **Mensaje** de lore o pista) |
| **`Space`** | Espacio (`Space`) | `{ui:space}` | Acción opcional sobre un waypoint *(sin apuntar a un waypoint en Vista de Isla, Espacio vuelve a Vista Global)* |
| **`Ctrl`** | Sprint (`Ctrl`) | `{ui:ctrl}` | Acción utilitaria adicional |

---

## Los 6 Tipos de Acción

### 1. `WARP` — Teletransporte Cinemático o Instantáneo

Teletransporta al jugador a un warp guardado (`/aetlas setwarp`) o a coordenadas manuales `x y z [mundo]`.

- **Destino Warp:** Abre el **Selector Visual de Warps** con todos los warps creados con `/aetlas setwarp`, o pulsa **Aquí mismo** para usar tu ubicación de origen, o **Manual** para escribir un nombre de warp o `x y z [mundo]`.
- **Botón Anim:** Usa la animación por defecto del warp, elige cualquiera de las **11 animaciones incluidas / personalizadas de Blockbench**, o selecciona **`Sin animación`** (`0.00s`) para teletransporte instantáneo.
- **Botón VFX:** Usa el efecto por defecto del warp, elige cualquier preset de `plugins/Aetlas/effects/` o selecciona **`Sin VFX`**.
- **Etiqueta Tip:** Texto personalizado que acompaña al icono de tecla en tooltips automáticos (ej. `&fViajar al Jefe`).

### 2. `MARK` — Marcar Ruta (+ Integración Opcional con FancyWaypoints)

Activa o desactiva una marca personal en el waypoint para ese jugador (usable en tooltips con `%marked%`).

- **Integración opcional con FancyWaypoints:** Si tienes **FancyWaypoints** instalado y `hooks.fancywaypoints.enabled: true` en `config.yml`, al pulsar una tecla `MARK` se crea automáticamente un waypoint 3D real en el mundo apuntando al destino del warp, y se elimina solo cuando el jugador llega a menos de `remove-distance` bloques (o al desmarcarlo en el mapa).
- **Mensaje chat:** Mensaje opcional enviado al activar/desactivar la marca.
- **Cerrar: ON / OFF:** Por defecto `OFF` para que el jugador marque la ruta y siga explorando el mapa.

### 3. `COMMAND` — Ejecutar Comandos de Consola o Jugador

Ejecuta uno o varios comandos (uno por línea) al pulsar la tecla.

- Usa el prefijo **`[console]`** para ejecutar desde consola, o **`[player]`** para ejecutarlo como el jugador.
- Soporta **`%player%`** y placeholders de **PlaceholderAPI**.

```text
[console] lp user %player% permission set quest.dragon.seen true
[player] warp dungeon_gate
```

### 4. `MESSAGE` — Enviar Mensaje en Chat

Envía un mensaje formateado al jugador (`&#RRGGBB`, códigos `&`, `%player%`, PlaceholderAPI) — ideal para lore, horarios de jefes o requisitos sin teletransportarlo.

### 5. `SERVER` — Conectar a Otro Servidor (BungeeCord / Velocity)

Transfiere al jugador directamente a otro servidor de tu network usando el canal estándar `BungeeCord` (`Connect`).

- Escribe el nombre exacto del servidor destino (ej. `skyblock`, `survival`, `dungeons-1`).

### 6. `NONE` (`Off`) — Desactivada

Desactiva esta tecla en el waypoint y la oculta del tooltip automático.

---

## Opciones Compartidas

| Opción | Descripción |
| :--- | :--- |
| **Etiqueta Tip** | Sobreescribe el texto automático junto al icono de tecla en tooltips (`{ui:lmb} &fViajar al Lobby`). Vacío = automático. |
| **Cerrar: ON / OFF** | Define si pulsar la tecla cierra automáticamente el mapa (`WARP` y `SERVER` vienen en `ON`; `MARK` y `MESSAGE` en `OFF`). |
| **Isla: Off / `<id>`** | Permite vincular este waypoint como acción por defecto al hacer click en toda una isla. |

---

## Ejemplo Completo Multi-Tecla (`atlases/main.yml`)

```yaml
key-actions:
  LMB:
    type: WARP
    label: '&fViajar al Jefe'
    close-map: true
    warp-name: mobs
    warp-animation: arcane_rise
    warp-vfx: arcane_circle
  RMB:
    type: MARK
    label: '&aMarcar ruta'
    close-map: false
  F:
    type: COMMAND
    label: '&eVer Drops del Jefe'
    close-map: true
    commands:
    - '[player] bossdrops leviathan'
  Q:
    type: MESSAGE
    label: '&7Historia del Jefe'
    close-map: false
    message: '&#FF4D4DValkyr aparece cada 2 horas en la Fosa de Obsidiana.'
```
