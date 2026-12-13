# Resource Packs y Hooks

Aetlas empaqueta todos los tiles de islas 3D, gráficos del Studio, sprites de teclas e iconos pixel-art bajo su propio namespace aislado (`assets/aetlas/...`) usando definiciones modernas `item_model` — **nunca modifica `assets/minecraft/`**, evitando conflictos con otros plugins o packs.

---

## 1. Proveedores de Resource Pack (`pack.provider`)

Configura `pack.provider` en `plugins/Aetlas/config.yml` y verifica el estado en cualquier momento con `/aetlas pack status`:

| Valor | Comportamiento |
| :--- | :--- |
| `auto` *(default)* | Detecta automáticamente **ItemsAdder**, **Oraxen**, **Nexo** o **CraftEngine**; si no hay ninguno, usa el servidor HTTP integrado de Aetlas. |
| `self` | Sirve `plugins/Aetlas/aetlas-pack.zip` directamente desde el servidor HTTP propio de Aetlas. |
| `itemsadder` | Inyecta los assets de Aetlas directamente en el pack de ItemsAdder vía API (o exporta a `contents/<ns>/resourcepack`). |
| `oraxen` | Copia los assets en `plugins/Oraxen/pack/assets/<ns>/` y ejecuta opcionalmente `/oraxen reload pack`. |
| `nexo` | Copia los assets en `plugins/Nexo/pack/assets/<ns>/` y ejecuta opcionalmente `/nexo reload pack`. |
| `craftengine` | Copia los assets en el directorio de CraftEngine y ejecuta opcionalmente `/ce reload`. |
| `external` | Genera `aetlas-pack.zip` (y copia a `pack.copy-to`) para hospedarlo tú manualmente o en un CDN. |

### Servidor HTTP Integrado (`self`)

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
    public-url: 'http://play.miservidor.com:8165/aetlas-pack.zip'
```

::: tip Hosting en Pterodactyl / VPS
Abre un puerto TCP adicional en tu panel, coloca ese puerto en `pack.host.port`, pon tu IP pública o dominio + puerto en `pack.host.public-url` y deja `pack.host.address: ''`.
:::

### ItemsAdder, Oraxen, Nexo y CraftEngine

```yaml
pack:
  provider: auto
  integrations:
    auto-reload-pack: true     # Reempaqueta automáticamente al cambiar islas/iconos
    apply-on-rebuild: true     # Reenvía el pack a los jugadores conectados
  itemsadder:
    auto-iazip: true           # Ejecuta /iazip automáticamente al reconstruir
    export-to-contents: false  # true = exportar carpeta en vez de usar API hook
    apply-on-rebuild: true
```

Usa `/aetlas pack sync` en cualquier momento para forzar la sincronización con tu plugin de resource pack.

### Añadir Iconos PNG Propios para Waypoints

1. Coloca cualquier `.png` transparente de `16×16` o `32×32` en `plugins/Aetlas/icons/` (ej. `dragon.png`).
2. Ejecuta `/aetlas pack rebuild`.
3. Selecciona `dragon` desde **Studio del Waypoint → Icono → Textura**.

---

## 2. Hooks Opcionales

### WorldEdit y FastAsyncWorldEdit (FAWE) *(Selección de Islas)*

Se activa automáticamente al detectarse — marca cualquier región con el hacha o comandos de WorldEdit/FAWE (`//wand`, `//pos1`, `//pos2`) y ejecuta `/aetlas island create <nombre>` directamente sin necesidad de usar `/aetlas island pos1` / `pos2`. Aetlas prioriza automáticamente la selección que hayas actualizado más recientemente.

### FancyWaypoints *(Seguimiento de Ruta)*

Si tienes **FancyWaypoints** instalado, cualquier tecla de waypoint con acción **`MARK`** crea automáticamente un marcador 3D real en el mundo apuntando al destino del waypoint y lo borra cuando el jugador se acerca a menos de `remove-distance` bloques:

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

Se activa automáticamente al detectarlo — funciona en **Nombres de Waypoints**, **Descripciones**, **Tooltips Modulares**, **Textos Flotantes**, acciones **`COMMAND`** y **`MESSAGE`**.

### Networks BungeeCord y Velocity

Aetlas registra automáticamente el canal estándar `BungeeCord`, permitiendo usar la acción **`SERVER`** en waypoints para transferir jugadores entre servidores sin plugins extra.

---

## 3. Solución Rápida de Problemas

- **Tiles faltantes o sprites rotos (`☐`):** Revisa `/aetlas pack status`. Si usas `self`, comprueba que `pack.host.public-url` descargue el `.zip` desde tu navegador por ese puerto TCP. Si usas ItemsAdder/Oraxen/Nexo/CraftEngine, ejecuta `/aetlas pack sync`.
- **La tecla `L` abre los Logros vanilla:** Comprueba que `triggers.advancements-key: true` en `config.yml` y que el jugador tenga `aetlas.use`.
- **No aparece la cabeza del jugador en una isla:** El jugador debe estar dentro del mundo y cuboid guardado al crear la isla (`/aetlas island info <nombre>`), y la isla debe tener `Jugadores: ON` para ver a otros usuarios.
