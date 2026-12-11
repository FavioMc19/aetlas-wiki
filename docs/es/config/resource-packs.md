# Proveedores de Resource Pack

Aetlas carga sus tiles 3D, menús Studio Dialog, sprites de teclas e iconos pixel-art usando **definiciones `item_model` 100% independientes** dentro de su propio namespace (`assets/aetlas/...`). **Nunca modifica `assets/minecraft/`**, garantizando cero colisiones con otros plugins o packs de texturas.

## Proveedores Soportados (`pack.provider`)

Configura `pack.provider` en `plugins/Aetlas/config.yml`:

| Valor | Modo | Comportamiento |
| :--- | :--- | :--- |
| `auto` *(por defecto)* | Detección automática | Usa automáticamente **ItemsAdder**, **Oraxen**, **Nexo** o **CraftEngine** si está instalado; si no, usa el servidor HTTP interno de Aetlas |
| `self` | Servidor HTTP interno | Sirve `plugins/Aetlas/aetlas-pack.zip` directo desde Aetlas (`pack.host`) |
| `itemsadder` | Integración ItemsAdder | Inyecta los assets directo en el pack de ItemsAdder (o exporta a `contents/aetlas/resourcepack`) |
| `oraxen` | Integración Oraxen | Copia los assets a `plugins/Oraxen/pack/assets/<ns>/` y opcionalmente lanza `/oraxen reload pack` |
| `nexo` | Integración Nexo | Copia los assets a `plugins/Nexo/pack/assets/<ns>/` y opcionalmente lanza `/nexo reload pack` |
| `craftengine` | Integración CraftEngine | Copia los assets al directorio de pack de CraftEngine y opcionalmente lanza `/ce reload` |
| `external` | Hosting manual / CDN | Genera `aetlas-pack.zip` (y lo copia a `pack.copy-to`) para que lo subas o fusiones por tu cuenta |

Revisa qué proveedor está activo en cualquier momento con `/aetlas pack status`.

---

## Modo 1: Servidor HTTP Propio (`self`)

Sin plugins adicionales. Aetlas levanta un servidor HTTP liviano integrado:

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
    public-url: 'http://play.tuservidor.com:8165/aetlas-pack.zip'
```

::: warning Servidores en VPS o Paneles de Hosting (Pterodactyl)
1. Abre un puerto TCP adicional en tu panel de hosting (ej. `8165` o el puerto que te asigne tu proveedor) y colócalo en `pack.host.port`.
2. Pon tu IP o dominio público con ese puerto en `pack.host.public-url` (ej. `http://123.45.67.89:8165/aetlas-pack.zip`).
3. Deja `pack.host.address: ''` para escuchar en `0.0.0.0`.
:::

---

## Modo 2: ItemsAdder, Oraxen, Nexo y CraftEngine

Cuando `pack.provider` está en `auto` (o fijado en `itemsadder`, `oraxen`, `nexo` o `craftengine`), Aetlas desactiva su propio envío de pack y delega la entrega completa a tu plugin de packs:

```yaml
pack:
  provider: auto
  integrations:
    auto-reload-pack: true    # Reconstruye automáticamente el pack al cambiar islas/iconos
    apply-on-rebuild: true    # Reenvía el pack a los jugadores conectados tras reconstruir
  itemsadder:
    auto-iazip: true          # Ejecuta /iazip automáticamente cuando Aetlas actualiza assets
    export-to-contents: false # True = exporta archivos en ItemsAdder/contents/<ns>/resourcepack en vez del hook API
    apply-on-rebuild: true
```

### Cómo Sincroniza Cada Integración
- **ItemsAdder:** Inyección directa mediante API (`ItemsAdderPackCompressedEvent`) por defecto — sin duplicar archivos sueltos — u exportación opcional a carpeta (`export-to-contents: true`). Puedes forzar sincronización con `/aetlas pack sync`.
- **Oraxen / Nexo / CraftEngine:** Extrae la carpeta limpia `assets/aetlas/...` directo dentro del directorio de packs del plugin y ejecuta su comando de recarga automáticamente si `auto-reload-pack: true`.

---

## Agregar Tus Propios Iconos de Waypoint

1. Coloca cualquier archivo `.png` transparente de `16×16` o `32×32` en `plugins/Aetlas/icons/` (por ejemplo `dragon.png`).
2. Ejecuta `/aetlas pack rebuild`.
3. Abre **Waypoint Studio → Icono → Textura**: tu icono `dragon` aparecerá listo para seleccionar.
