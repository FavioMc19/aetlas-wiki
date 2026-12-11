# Motor VFX sin Resource Pack

Aetlas incluye un **motor de efectos geométricos 3D por paquetes** construido únicamente con `TextDisplay` transformados — **sin necesidad de resource pack** y **sin spam de partículas** (aunque también soporta partículas opcionales si quieres combinarlas).

<div class="aetlas-grid">
  <img src="/images/vfx-warp-pulse.png" alt="VFX Warp Pulse por defecto (rojo a verde)" />
  <img src="/images/vfx-arcane.png" alt="Círculo Arcano VFX sin resource pack" />
  <img src="/images/vfx-beam.png" alt="Rayo vertical Arcano VFX" />
  <img src="/images/vfx-portal.png" alt="Portal del Vacío VFX" />
</div>

## Presets Incluidos

Todos los efectos viven en `plugins/Aetlas/effects/*.yml` y puedes probarlos en cualquier momento con `/aetlas vfx play <nombre> [escala]`:

| Preset | Estilo | Uso Recomendado |
| :--- | :--- | :--- |
| `warp_pulse` *(por defecto)* | Núcleo rojo sin partículas que se expande a un anillo verde esmeralda pulsante (~50 `TextDisplay`, `2.6s`) | Efecto de suelo por defecto en warps |
| `arcane_circle` | Sello mágico dorado de múltiples anillos con runas, estrellas, halo 3D elevándose y pilar de luz (`7.0s`) | Aparición de bosses, warps épicos, lobbies |
| `spawn_sigil` | Emblema geométrico de estrella y doble anillo sobre el piso | Plataformas de teletransporte limpias |
| `void_portal` | Vórtice dimensional violeta oscuro giratorio | Mazmorras, End y zonas de vacío |

Usa `none` en un warp o waypoint para desactivar el efecto de suelo.

## Crear Efectos Propios (`plugins/Aetlas/effects/<nombre>.yml`)

Crea cualquier archivo `.yml` dentro de `plugins/Aetlas/effects/` y ejecuta `/aetlas reload`.

### Estructura Principal

```yaml
duration: 2.6        # Duración total en segundos
view-range: 48.0     # Radio de visibilidad en bloques
update-ticks: 2      # Frecuencia de paquetes (2 = 10 Hz + interpolación suave en cliente)

sounds:
  - time: 0.02
    sound: block.amethyst_block.chime
    volume: 0.65
    pitch: 1.25

layers:
  mi_anillo:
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
| `POLYGON` | Polígono regular de N lados con vértices nítidos | `radius`, `sides`, `thickness` |
| `STAR` | Estrella geométrica (`points` puntas conectadas cada `step`) | `points`, `step`, `radius`, `thickness` |
| `DOTS` | Anillo de puntos geométricos (usa `radius: 0.0` para núcleo central) | `count`, `radius`, `thickness` |
| `RUNES` | Círculo de runas Futhark o símbolos personalizados | `count`, `radius`, `glyphs`, `glyph-scale` |
| `BEAM` | Pilar de luz volumétrico vertical hacia el cielo | `thickness`, `height` |
| `PARTICLES` | Emisor opcional de partículas vanilla (`RING`, `HELIX`, `FOUNTAIN`, `BURST`) | `particle`, `shape`, `radius`, `height`, `count`, `speed` |

### Propiedades de Animación y Transformación

| Propiedad | Por Defecto | Descripción |
| :--- | :--- | :--- |
| `color` / `color-to` | `#FFF3B8` | Color base `#RRGGBB` y color destino opcional animado |
| `color-duration` / `color-easing` | `0.0` | Duración en segundos y curva de transición de color |
| `alpha` | `255` | Opacidad máxima (`0`–`255`; usa `45`–`80` para halos de brillo) |
| `start` / `end` | `0.0` / `5.0` | Ventana de tiempo activa de la capa (segundos) |
| `fade-in` / `fade-out` | `0.25` / `0.45` | Duración de aparición y desvanecimiento |
| `scale-from` / `scale-to` / `scale-duration` | `0.05` / `1.0` / `0.7` | Curva de crecimiento inicial |
| `shrink-to` / `shrink-duration` | `1.0` / `0.0` | Encogimiento opcional antes de `end` |
| `easing` | `EASE_OUT` | `LINEAR`, `EASE_OUT`, `EASE_IN`, `EASE_IN_OUT` o `BACK_OUT` |
| `spin` / `start-angle` | `0.0` | Rotación continua en grados/segundo y ángulo inicial |
| `y`, `lift-from`, `lift-to`, `lift-duration` | `0.04` / `0.0` | Altura inicial y elevación/descenso animado |
| `offset-x`, `offset-y`, `offset-z`, `tilt-x`, `tilt-z` | `0.0` | Desplazamiento espacial e inclinación 3D en grados |
| `ribbon-3d` / `double-sided` | `false` | Caras verticales / cara inferior para halos flotantes 3D |
| `pulse` / `pulse-speed` / `pulse-amount` | `false` / `3.0` / `0.06` | Latido / pulso continuo de escala |
