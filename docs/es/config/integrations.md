# Hooks, Networks y Preguntas Frecuentes

## Integraciones Opcionales

### FancyWaypoints

Cuando **FancyWaypoints** está instalado y `hooks.fancywaypoints.enabled: true` en `config.yml`, Aetlas se conecta automáticamente con su API de waypoints temporales:

- Al asignar la acción **`MARK`** a cualquier tecla de un waypoint (por ejemplo **Clic Derecho**), se crea un **marcador temporal 3D real en el mundo** guiando al jugador hasta ese destino.
- El marcador desaparece solo cuando el jugador llega a menos de `remove-distance` bloques (por defecto `15`), cuando lo desmarca en el mapa o cuando marca otro destino.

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

Con **PlaceholderAPI** instalado, cualquier placeholder (`%player_name%`, `%vault_eco_balance%`, `%bungee_survival%`, etc.) funciona automáticamente en:
- Nombres, descripciones y tooltips modulares de waypoints
- Textos flotantes del canvas
- Acciones `COMMAND` y `MESSAGE` de waypoints

### Networks BungeeCord y Velocity

Convierte tus islas flotantes 3D en un **Selector Visual de Modalidades / Servidores**:
1. Coloca un waypoint sobre una isla y entra a **Teclas / Acciones**.
2. Selecciona el tipo de acción **`SERVER`** y escribe el nombre del servidor en tu proxy (ej. `survival`, `skyblock`, `pvp`).
3. Combínalo con PlaceholderAPI (`%bungee_survival%`) dentro del tooltip modular para mostrar los jugadores conectados en tiempo real.

---

## Preguntas Frecuentes (FAQ)

### Las islas 3D o los botones se ven con cuadros negros y violetas
El cliente no cargó la última versión del resource pack de Aetlas:
- Ejecuta `/aetlas pack status` para verificar el proveedor y la URL activa.
- En modo `self`, asegúrate de tener abierto el puerto `pack.host.port` y que `pack.host.public-url` use tu IP o dominio público (no `127.0.0.1` para jugadores externos).
- Con ItemsAdder/Oraxen/Nexo/CraftEngine, ejecuta `/aetlas pack sync` y luego el comando de recarga del plugin (`/iazip`, `/oraxen reload pack`, `/nexo reload pack`, `/ce reload`).

### Al pulsar `L` no se abre el mapa
- Revisa que `triggers.advancements-key: true` esté activo en `config.yml`.
- Comprueba que el jugador tenga el permiso `aetlas.use` (por defecto `true`).
- Confirma que exista un canvas con el nombre configurado en `atlas.default` (`/aetlas canvas list`).

### No aparecen las cabezas de los jugadores sobre una isla
- Verifica que el jugador esté parado dentro del cuboid guardado de esa isla (`world`, `minX..maxX`, `minY..maxY`, `minZ..maxZ` — revísalo con `/aetlas island info <nombre>`).
- Para ver a **otros jugadores**, un admin debe activar **Jugadores: ON** en esa isla dentro de **Editor → Studio de Zona → pestaña Acceso** (`show-other-players: true`).
- Los jugadores con vanish (`!viewer.canSee(other)`) o en modo `SPECTATOR` se ocultan automáticamente.

### ¿Si muevo o quito una isla se pierden mis waypoints?
- **Mover, rotar o escalar** una isla en el editor mueve y rota automáticamente todos los waypoints y textos anclados a ella.
- **Quitar** una isla del canvas deja sus waypoints como libres (sin borrarlos) y tampoco elimina el archivo 3D renderizado en `maps/`.
