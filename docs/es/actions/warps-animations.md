# Warps con Cinemática y Animaciones

Aetlas incluye un sistema completo de warps cinemáticos: al teletransportarse con `/aetlas warp` o mediante un waypoint `WARP`, una cámara suave en tercera persona muestra un NPC animado de 6 partes con la skin real del jugador realizando una animación Bedrock sobre un efecto VFX en el suelo, y luego se funde suavemente hacia primera persona.

<div class="aetlas-grid">
  <img src="/images/warp-cinematic.png" alt="Animación Assembly con VFX Warp Pulse" />
  <img src="/images/warp-mobs.png" alt="Animación Arcane Rise con VFX Arcane Circle" />
</div>

---

## Gestionar Warps

```text
/aetlas setwarp <nombre> [animacion] [vfx]
/aetlas warp <nombre> [jugador|animacion] [animacion|vfx] [vfx]
/aetlas delwarp <nombre>
/aetlas warps
```

- **Ejemplo rápido:** `/aetlas setwarp lobby` usa `warps.default-animation` y `warps.default-vfx` de `config.yml`.
- **Personalizado por warp:** `/aetlas setwarp boss arcane_rise arcane_circle`.
- **Teletransporte instantáneo:** Usa `none` en animación y/o VFX (en `setwarp` o desde **Studio del Waypoint → Teclas**).

---

## Las 14 Animaciones Incluidas

Todas se guardan en `plugins/Aetlas/animations/*.json` y se autocompletan en comandos y diálogos Studio:

| Animación | Estilo |
| :--- | :--- |
| `assembly` *(default)* | Caen las piernas y el torso con cabeza, mira hacia los costados buscando sus brazos mientras llegan volando e impactan inclinándolo antes de entrar en cámara |
| `shield_parry` | Levanta un escudo encantado en el brazo izquierdo y bloquea 3 flechas que llegan volando y rebotan con retroceso de impacto en cuerpo y brazo |
| `blade_flourish` | Una espada de diamante cae clavada en el suelo; el jugador aterriza, la arranca, ejecuta doble tajo + giro 360° + floritura de muñeca y la enfunda |
| `ender_juggle` | Intenta un truco lanzando una Ender Pearl, la pierde de vista, le golpea la cabeza, la atrapa en el rebote casi cayéndose y disimula mirando a los lados |
| `heroland` | Aterrizaje de superhéroe desde las alturas |
| `arcane_rise` | Levitación arcana flotando antes de posarse en el suelo |
| `backflip_vault` | Salto mortal acrobático en el aire |
| `glitch_matrix` | Materialización digital con efecto glitch |
| `headtwist` | Giro divertido de cabeza desacoplada volviendo a los hombros |
| `marionette` | Hilos de marioneta levantan al jugador pieza por pieza |
| `royal_bow` | Entrada elegante con reverencia real |
| `shadow_flash` | Aparición veloz tipo sombra ninja |
| `sizeglitch` | Fallo cómico de escala encogiendo y estirando antes de estabilizarse |
| `upside_down` | Cae boca abajo y gira en el aire para caer de pie |

Usa `none` para desactivar la animación (`0.00s` instantáneo).

---

## Añadir Animaciones Propias de Blockbench

Al iniciar por primera vez, Aetlas genera **`plugins/Aetlas/animations/player_example.bbmodel`** listo para animar:

1. Abre `player_example.bbmodel` en **Blockbench** (modelo clásico de 6 partes: `head`, `body`, `leftArm`, `rightArm`, `leftLeg`, `rightLeg`).
2. Crea tu animación en la pestaña **Animate**.
3. Expórtala como **Bedrock Animation (`.animation.json`)** dentro de `plugins/Aetlas/animations/<tu_anim>.json`.
4. Ejecuta `/aetlas reload` — aparecerá al instante en `/aetlas setwarp`, `/aetlas warp` y **Studio del Waypoint → Teclas → Anim**.

### Props `ItemDisplay` Anclados a Huesos (`"items"`)

Cualquier JSON de animación puede anclar `ItemDisplay` a cualquier hueso del jugador (`right_arm`, `left_arm`, `head`, `body`, `root`) o en espacio libre `"world"`, manteniendo posición y rotación relativa al hueso con keyframes propios:

```json
"items": {
  "sword": {
    "material": "DIAMOND_SWORD",
    "bone": "right_arm",
    "display": "FIXED",
    "anchor": [-6.0, 12.5, 5.4],
    "rotation": [90.0, 35.0, 90.0],
    "scale": [0.85, 0.85, 0.85],
    "glint": true,
    "anim_rotation": { "0.0": [0, 0, 0], "1.0": [0, 0, 360] },
    "anim_scale": { "0.0": [0, 0, 0], "0.2": [1, 1, 1], "3.0": [0, 0, 0] }
  }
}
```

Soporta `custom_model_data`, `glint`, `glowing`, `billboard` (`FIXED` o `CENTER` para ítems que miran al frente sin ponerse de canto) y keyframes relativos de `position`, `anim_rotation` y `anim_scale`.

---

## Rendimiento Alto y Caché de Aparición Rápida

Aetlas optimiza la aparición y los FPS automáticamente sin fugas de memoria:

- **Modelo de Cabezas con MineSkin (`use-heads-model: true`):** Al entrar un jugador, Aetlas descarga y cachea su skin en segundo plano (`60m` TTL, caché acotada) y la divide vía MineSkin en cabezas ultraligeras por extremidad, preconstruyendo los 11 ítems `SkullMeta` antes de que el jugador use un warp.
- **Fallback Instantáneo:** Si el jugador usa un warp antes de terminar el procesado en MineSkin, Aetlas renderiza su skin exacta usando `TextDisplay` por paquetes (`npc-optimize-mode: 2`) sin ningún corte.
- **Precarga Paralela de Chunks y Skin:** En warps entre mundos o largas distancias, precarga los chunks destino en paralelo con la skin para que el NPC y el VFX aparezcan casi al instante.

```yaml
warps:
  default-animation: assembly
  default-vfx: warp_pulse
  camera-distance: 3.2
  camera-height: 1.85
  camera-side-offset: 0.75
  approach-ticks: 14
  max-animation-seconds: 6.0
  npc-optimize-mode: 2
  use-heads-model: true

mineskin:
  enabled: true
  api-key: ''           # API key opcional de MineSkin para mayor límite
  user-agent: Aetlas
```
