# Configuración e Idiomas

Aetlas utiliza archivos YAML auto-actualizables (`config.yml`, `messages_es.yml`, `messages_en.yml`). Si una actualización agrega claves nuevas, se completan automáticamente sin borrar tu configuración previa.

## Cambiar de Idioma

Cambia `language` al principio de `plugins/Aetlas/config.yml`:

```yaml
language: es   # 'es' (Español) o 'en' (Inglés)
```

Luego ejecuta `/aetlas reload`. Tanto los mensajes del chat como todas las etiquetas, pestañas, botones y tooltips de los **menús Studio Dialog** cambian de idioma al instante. Puedes editar libremente `messages_es.yml` o `messages_en.yml`.

## Referencia Comentada de `config.yml`

### General y Generador de Islas 3D (`generator`)

```yaml
language: es
item-material: paper
custom-model-data-start: 917000

generator:
  chunks-per-tick: 6          # Chunks escaneados por tick (bájalo si buscas mínimo impacto en TPS)
  max-region-blocks: 4096     # Límite máximo por eje al renderizar una isla
  pixels-per-block: auto      # 'auto' o entero fijo (ej. 6, 8, 10)
  max-tile-size: 512          # Resolución máxima por tile PNG recortado
  min-tile-size: 64
  max-total-pixels: 16777216  # Presupuesto máximo total de píxeles por isla
  camera-mode: aerial         # aerial | iso | top | flat | custom
  camera-yaw: 26
  camera-pitch: 52
  camera-fov: 26
  samples-per-pixel: 24       # Calidad de path-tracing (16=rápido, 24=equilibrado, 32+=ultra)
  denoise: true
  exposure: 0.88
  depth-mode: fixed           # fixed | water | full
  depth-fixed: 6              # Bloques conservados debajo de la superficie en modo 'fixed'
  sun-azimuth: 315
  sun-elevation: 36
  shadow-strength: 0.92
  ambient-occlusion: 0.45
  saturation: 1.14
  contrast: 1.04
  edge-outline: false
  hover-outline: true         # Genera variante con borde luminoso exacto en hover
  hover-outline-color: '#FFD24A'
  hover-outline-outer: '#FF9E1B'
  hover-outline-width: 4
  locked-variant: true        # Genera variante bloqueada en blanco y negro
```

### Visor del Atlas y HUD (`atlas`)

```yaml
atlas:
  default: main               # Canvas por defecto al usar /aetlas o triggers
  sky-height-above-max: 1.0
  always-day: true            # Fuerza día local mientras miras el mapa
  day-time: 6000
  map-y-offset: 2.0
  view-range: 12.0
  zoom-step: 1.8
  close-on-shift: true
  night-vision: true
  default-bounds:
    min-x: -20.0
    max-x: 20.0
    min-z: -20.0
    max-z: 20.0
  backdrop:
    enabled: true             # Fondo de cielo sólido que oculta nubes y terreno vanilla
    color: '#5CA9E6'
    depth: 0.45
    size: 320.0
  cursor:
    use-sprite: true
    symbol: '&#FFD24A•'
    scale: 0.78
  tooltip:
    scale: 1.15
    offset-x: 1.35
    offset-z: 0.0
    background: '#E016181F'
    line-width: 190
    framed: true
  hud:
    enabled: true
    show-controls: true       # Recuadro inferior derecho de controles
    show-bottom-pill: true    # Hotbar del editor / barra de ajuste
    framed: true
```

### Triggers, Warps y MineSkin

```yaml
triggers:
  advancements-key: true      # Abrir mapa pulsando L (Logros)
  swap-hand: false            # Abrir mapa pulsando F
  shift-swap-hand: true       # Abrir mapa pulsando Shift + F
  item:
    enabled: true
    material: FILLED_MAP
    custom-model-data: 0
    name: '&#7CA1FF&lAetlas &7(Click Derecho)'
    lore:
      - '&7Abre el mapa interactivo del mundo'
      - '&7para explorar zonas y viajar.'

warps:
  default-animation: assembly
  default-vfx: warp_pulse
  camera-distance: 3.2
  camera-height: 1.85
  camera-side-offset: 0.75
  approach-ticks: 14          # Ticks de acercamiento suave a primera persona
  max-animation-seconds: 6.0
  npc-optimize-mode: 2
  use-heads-model: true       # Usa el modelo ligero de cabezas MineSkin cuando está en caché

mineskin:
  enabled: true
  api-key: ''                 # Clave gratuita opcional de mineskin.org
  user-agent: 'Aetlas'
```
