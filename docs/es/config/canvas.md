# Configurar el Canvas

Cada canvas se guarda en `plugins/Aetlas/atlases/<id>.yml` y se edita en vivo dentro del juego pulsando **`F`** en **Modo Editor** (`/aetlas edit <id>`).

---

## 1. Menú Principal del Canvas (Resumen)

Pulsa **`F`** en el Modo Editor para abrir el Hub del Canvas. La barra superior cambia entre **Resumen**, **Islas**, **Puntos**, **Textos** y **Ajustes**.

![Menú Principal del Canvas en Studio](/images/studio-hub.png)

| Opción | Descripción |
| :--- | :--- |
| **Vista previa bloqueada** | Simula cómo ven el mapa los jugadores sin permiso (muestra las islas y waypoints bloqueados en blanco y negro). |
| **Modo Editor** | Alterna entre **Modo Editor** y **Vista Jugador** (muestra el conteo actual de Islas, Puntos y Textos). |
| **Agregar Elemento** | Abre el menú para insertar una **Isla**, **Waypoint** o **Texto Flotante** exactamente en tu cursor. |
| **Textos Flotantes** | Acceso directo a la lista de textos flotantes de este canvas. |
| **Ajustes del Cielo** | Abre directamente la pestaña de Cielo y Ambiente. |
| **Cerrar Mapa** | Sale del mapa y te devuelve al mundo. |

---

## 2. Cielo y Ambiente (`Ajustes`)

![Ajustes de Cielo y Ambiente del Canvas](/images/studio-settings.png)

| Opción | Clave YAML | Descripción |
| :--- | :--- | :--- |
| **Fondo del cielo** | `backdrop.enabled` | Reemplaza el cielo/vacío vanilla detrás de las islas por un color sólido limpio. |
| **Visión nocturna** | `night-vision` | Ilumina todas las islas automáticamente mientras el jugador tiene el mapa abierto. |
| **Nubes flotantes** | `clouds.enabled` | Muestra una capa animada de nubes planas con sombra desplazándose suavemente sobre las islas. |
| **Abrir en tu isla** | `camera.focus-current-island-on-open` | **ON:** Abre directamente con zoom sobre la isla en la que está parado el jugador. **OFF:** Abre siempre en **Vista Global** viendo todas las islas del canvas. |
| **Color del Cielo (Muestras + Picker HSV)** | `backdrop.color` | Elige un color rápido o pulsa **Picker** para abrir el selector HSV interactivo y código `#RRGGBB`. Se actualiza en tiempo real. |
| **Cámara** | — | Entra a la subpágina de Cámara y Movimiento. |
| **Auto Límites** | `bounds.*` | Recalcula `min-x`, `max-x`, `min-z` y `max-z` para encuadrar automáticamente todas las islas colocadas (+4m de margen). |

---

## 3. Cámara y Movimiento (`Ajustes → Cámara`)

![Ajustes de Cámara y Movimiento del Canvas](/images/studio-camera.png)

| Opción | Clave YAML | Rango / Default | Descripción |
| :--- | :--- | :---: | :--- |
| **Altura base** | `camera.default-height` | `min..max` (`14.0`–`24.5m`) | Altitud inicial de la cámara en Vista Global. Mayor valor = vista más alejada. |
| **Vel. WASD** | `movement.pan-speed` | `0.1x`–`2.0x` (`0.38`) | Velocidad de desplazamiento de cámara al usar `W A S D`. |
| **Multiplicador Sprint (Ctrl)** | `movement.sprint-multiplier` | `1.0x`–`4.0x` (`1.8x`) | Multiplicador de velocidad al mantener `Ctrl` mientras te mueves. |
| **Auto Límites** | `bounds.*` | — | Ajusta los límites de cámara alrededor de todas tus islas actuales. |
| **Expandir +5** | `bounds.*` | `+5m` por lado | Amplía los 4 límites del canvas 5 bloques hacia afuera. |

*(En `atlases/<id>.yml` también puedes ajustar manualmente `camera.min-height`, `camera.max-height`, `clouds.count`, `clouds.speed`, `clouds.scale`, `backdrop.depth` y `sky-time`.)*

---

## 4. Ajustes Globales (`plugins/Aetlas/config.yml`)

Estos parámetros aplican a todos los canvas del servidor:

```yaml
language: es                  # 'es' (Español) o 'en' (Inglés)

atlas:
  default: main               # Canvas que abre con /aetlas, L o Shift+F
  always-day: true            # Bloquea la hora del día dentro del mapa
  day-time: 6000
  zoom-step: 1.8              # Metros que sube/baja por paso de rueda
  close-on-shift: true        # Permite cerrar el mapa con Shift
  mouse-pan-sensitivity: 0.12 # Sensibilidad al mover con el ratón (0.0 = solo WASD)
  cursor:
    use-sprite: true
    scale: 0.78
  tooltip:
    scale: 1.15
    background: '#E016181F'
    line-width: 190
    framed: true
  hud:
    enabled: true
    show-controls: true
    show-bottom-pill: true
    framed: true

triggers:
  advancements-key: true      # Abrir mapa con tecla 'L'
  swap-hand: false            # Abrir mapa con tecla 'F'
  shift-swap-hand: true       # Abrir mapa con 'Shift + F'
  item:
    enabled: true
    material: FILLED_MAP
    custom-model-data: 0
    name: '&#7CA1FF&lAetlas &7(Click Derecho)'
```
