# Warps con Cinemática y Animaciones Blockbench

Aetlas convierte cualquier teleport en una cinemática en tercera persona: la cámara se coloca suavemente frente al destino (con ray-trace para no atravesar paredes), un NPC con la skin del jugador reproduce una animación Bedrock sobre un efecto VFX en el suelo y la cámara se acerca hasta meterse en los ojos del jugador devolviéndole el control sin cortes bruscos.

<div class="aetlas-grid">
  <img src="/images/warp-anim.png" alt="Cinemática de Warp con VFX en el suelo" />
  <img src="/images/anim-backflip.png" alt="Animación Backflip Vault en Warp" />
</div>

## Crear y Usar Warps

Párate en el punto de llegada mirando en la dirección (yaw) deseada:

```text
/aetlas setwarp <nombre> [animación] [vfx]
```

Ejemplos:
```text
/aetlas setwarp spawn assembly warp_pulse
/aetlas setwarp mazmorra shadow_flash void_portal
/aetlas setwarp tp_rapido none none
```

Ejecuta un warp por comando o asígnalo a la acción `WARP` de cualquier waypoint (también puedes sobrescribir la animación y el VFX en cada waypoint desde el Waypoint Studio Dialog):

```text
/aetlas warp spawn
/aetlas warp spawn Steve backflip_vault arcane_circle
```

::: tip Transición Sin Cortes (Pitch y Multijugador)
- Aunque mires hacia abajo al ejecutar `/aetlas setwarp`, Aetlas iguala automáticamente el pitch final del jugador a la pose final de la cabeza del NPC (`0.0°` mirando recto al horizonte) para que no haya salto visual al terminar la cinemática.
- El tracker de entidad del servidor se resincroniza antes de volver a mostrar al jugador a otros usuarios cercanos, eliminando por completo la interpolación fantasma desde la cámara en multijugador.
:::

## 11 Animaciones Incluidas

Todos los archivos `.json` en `plugins/Aetlas/animations/` se cargan automáticamente y se autocompletan en comandos y menús:

| Animación | Estilo |
| :--- | :--- |
| `assembly` *(por defecto)* | Caen las piernas, luego torso y cabeza, y los brazos se acoplan desde los costados con retroceso de impacto |
| `heroland` | Aterrizaje clásico de superhéroe en tres puntos con rebote |
| `backflip_vault` | Mortal acrobático en el aire con caída limpia |
| `shadow_flash` | Aparición veloz tipo ninja en destello |
| `arcane_rise` | Invocación arcana levitando suavemente desde el suelo |
| `glitch_matrix` | Ensamblaje digital con efecto glitch |
| `sizeglitch` | Efecto caricaturesco cómico de inflado y desinflado |
| `marionette` | Cae suspendido como marioneta antes de soltarse |
| `royal_bow` | Llegada elegante con reverencia formal |
| `headtwist` | Giro divertido de 360° de cabeza antes de estabilizarse |
| `upside_down` | Cae boca abajo y da la vuelta para quedar de pie |

Usa `none` (o `instant`) si quieres un teleport inmediato sin cinemática.

## Renderizado de Altos FPS (Modelo de Cabezas con MineSkin)

Renderizar un jugador animado usando cientos de `TextDisplay` por píxel puede exigir demasiado a PCs viejas. Aetlas resuelve esto automáticamente:

- Con `warps.use-heads-model: true` y `mineskin.enabled: true`, cuando un jugador entra al servidor Aetlas genera en segundo plano las texturas de su skin mediante MineSkin para un **modelo vanilla de 6 partes a base de cabezas** (`head`, `body`, `left_arm`, `right_arm`, `left_leg`, `right_leg`).
- Una vez en caché, las cinemáticas usan solo **un puñado mínimo de `ItemDisplay`** con rendimiento excelente en cualquier PC.
- Si la skin aún no terminó de generarse o `mineskin.enabled` está en `false`, Aetlas usa automáticamente como respaldo el modelo optimizado de `TextDisplay` con la skin real del jugador.

::: info API Key de MineSkin
Las peticiones públicas de MineSkin tienen límite de velocidad. En servidores medianos o grandes, obtén una clave gratuita en [mineskin.org](https://mineskin.org) y colócala en `mineskin.api-key` dentro de `config.yml`.
:::

## Crea tus Propias Animaciones en Blockbench

Puedes agregar todas las animaciones personalizadas que quieras sin programar:

1. Abre `plugins/Aetlas/animations/player_example.bbmodel` directamente en **[Blockbench](https://www.blockbench.net/)** (incluido automáticamente con el modelo de 6 huesos y skin Steve lista para animar).
2. Anima los 6 huesos (`head`, `body`, `left_arm`, `right_arm`, `left_leg`, `right_leg`) usando keyframes de posición, rotación y escala.
3. Exporta como **Animación Bedrock (`.animation.json` / `.json`)**.
4. Coloca el archivo en `plugins/Aetlas/animations/<tu_anim>.json`.
5. Ejecuta `/aetlas reload`. Tu animación aparecerá al instante en `/aetlas setwarp`, `/aetlas warp` y en el Waypoint Studio Dialog.
