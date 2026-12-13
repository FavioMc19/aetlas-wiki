# Motor VFX sin Resource Pack

Aetlas genera círculos geométricos, estrellas, runas y rayos al cielo usando únicamente entidades `TextDisplay` transformadas por paquetes — **sin texturas de resource pack** y **sin spam de partículas** (también permite capas opcionales de partículas vanilla si las deseas).

<div class="aetlas-grid">
  <img src="/images/vfx-warp-pulse.png" alt="VFX Warp Pulse por Defecto" />
  <img src="/images/vfx-arcane.png" alt="VFX Círculo Arcano sin Pack" />
  <img src="/images/vfx-beam.png" alt="VFX Rayo al Cielo" />
  <img src="/images/vfx-portal.png" alt="VFX Portal Dimensional" />
</div>

---

## Presets Incluidos

Todos los efectos se guardan en `plugins/Aetlas/effects/*.yml`. Pruébalos en vivo con `/aetlas vfx play <efecto> [escala]`:

| Preset | Estilo | Uso Recomendado |
| :--- | :--- | :--- |
| `warp_pulse` *(default)* | Punto rojo sin partículas que crece a un anillo esmeralda pulsante (~50 `TextDisplay`, `2.6s`) | Efecto por defecto de warps |
| `arcane_circle` | Sello arcano dorado con múltiples anillos, runas, estrella, halo 3D y rayo al cielo (`7.0s`) | Jefes y warps épicos |
| `spawn_sigil` | Emblema geométrico de estrella y doble anillo en el piso | Spawns y lobbies limpios |
| `void_portal` | Vórtice dimensional violeta oscuro giratorio | Dungeons y zonas del End/Vacío |

Usa `none` en cualquier warp o waypoint para desactivar el efecto del suelo.

---

## Crear Efectos Propios (`plugins/Aetlas/effects/<nombre>.yml`)

Crea un archivo `.yml` en `plugins/Aetlas/effects/` y ejecuta `/aetlas reload`.

```yaml
duration: 2.6        # Duración total en segundos
view-range: 48.0     # Distancia de visibilidad en bloques
update-ticks: 2      # Intervalo de actualización (2 = 10 Hz suave con interpolación)

sounds:
  - time: 0.02
    sound: block.amethyst_block.chime
    volume: 0.65
    pitch: 1.25

layers:
  main_ring:
    type: RING
    radius: 1.25
    thickness: 0.09
    segments: 28
    color: "#FF1E2D"
    color-to: "#3BFF7A"
    color-duration: 1.2
    color-easing: EASE_IN_OUT
    y: 0.045
    start: 0.0
    end: 2.5
    fade-in: 0.1
    fade-out: 0.5
    scale-from: 0.08
    scale-to: 1.0
    scale-duration: 1.2
    easing: EASE_OUT
    spin: 22.0
    pulse: true
    pulse-speed: 5.0
    pulse-amount: 0.035
```

### Tipos de Capa Soportados (`type`)

| Tipo | Geometría | Propiedades Clave |
| :--- | :--- | :--- |
| `RING` | Anillo circular segmentado | `radius`, `thickness`, `segments`, `ribbon-3d` |
| `DOUBLE_RING` | Par de anillos concéntricos exterior + interior | `radius`, `inner-radius`, `thickness`, `segments` |
| `POLYGON` | Polígono nítido de N lados | `radius`, `sides`, `thickness` |
| `STAR` | Estrella poligonal (`points` puntas, conectando cada `step`) | `points`, `step`, `radius`, `thickness` |
| `DOTS` | Anillo de puntos geométricos (`radius: 0.0` = núcleo central) | `count`, `radius`, `thickness` |
| `RUNES` | Círculo de runas flotantes o glifos propios | `count`, `radius`, `glyphs`, `glyph-scale` |
| `BEAM` | Rayo vertical volumétrico hacia el cielo | `thickness`, `height` |
| `PARTICLES` | Emisor opcional de partículas vanilla (`RING`, `HELIX`, `FOUNTAIN`, `BURST`) | `particle`, `shape`, `radius`, `height`, `count`, `speed` |

### Propiedades de Animación y Transformación

| Propiedad | Default | Descripción |
| :--- | :---: | :--- |
| `color` / `color-to` | `#FFF3B8` | Color base `#RRGGBB` y color destino animado |
| `color-duration` / `color-easing` | `0.0` | Segundos y curva de transición de color |
| `alpha` | `255` | Opacidad (`0`–`255`; usa `45`–`80` para halos suaves) |
| `start` / `end` | `0.0` / `5.0` | Ventana activa en segundos |
| `fade-in` / `fade-out` | `0.25` / `0.45` | Duración de aparición y desvanecimiento |
| `scale-from` / `scale-to` / `scale-duration` | `0.05` / `1.0` / `0.7` | Curva de crecimiento |
| `shrink-to` / `shrink-duration` | `1.0` / `0.0` | Encogimiento opcional antes de `end` |
| `easing` | `EASE_OUT` | `LINEAR`, `EASE_OUT`, `EASE_IN`, `EASE_IN_OUT`, `BACK_OUT` |
| `spin` / `start-angle` | `0.0` | Velocidad de giro (grados/seg) y ángulo inicial |
| `y`, `lift-from`, `lift-to`, `lift-duration` | `0.04` / `0.0` | Altura inicial y elevación animada |
| `offset-x`, `offset-y`, `offset-z`, `tilt-x`, `tilt-z` | `0.0` | Desplazamiento e inclinación 3D en grados |
| `ribbon-3d` / `double-sided` | `false` | Paredes verticales / caras inferiores para halos 3D elevados |
| `pulse` / `pulse-speed` / `pulse-amount` | `false` / `3.0` / `0.06` | Oscilación rítmica de escala |
