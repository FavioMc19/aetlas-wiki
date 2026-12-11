# Editor Studio y Controles

Aetlas cuenta con un editor visual completo integrado dentro del propio mapa 3D — sin inventarios incómodos ni edición manual de coordenadas en YAML.

![Canvas Hub del Editor Studio de Aetlas](/images/studio-canvas.png)

## Cómo Abren el Mapa los Jugadores

Los jugadores con `aetlas.use` / `aetlas.open` pueden abrir el mapa por defecto mediante cualquiera de los triggers habilitados en `config.yml`:

| Trigger | Clave en `config.yml` | Por Defecto |
| :--- | :--- | :--- |
| Tecla de Logros (<kbd>L</kbd>) | `triggers.advancements-key` | Activo |
| <kbd>Shift</kbd> + <kbd>F</kbd> | `triggers.shift-swap-hand` | Activo |
| Tecla <kbd>F</kbd> | `triggers.swap-hand` | Desactivado |
| Clic derecho con el ítem Aetlas (`/aetlas give`) | `triggers.item.enabled` | Activo |
| Comando `/aetlas` o `/aetlas open [canvas]` | Siempre disponible | Activo |

## Controles en Vista de Jugador

| Entrada | Acción |
| :--- | :--- |
| <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> | Desplazarse suavemente por el mapa |
| <kbd>Ctrl</kbd> (mantener) | Multiplicador de velocidad (sprint) |
| <kbd>Rueda del ratón</kbd> | Zoom suave (iconos, textos y tooltips mantienen tamaño legible constante) |
| <kbd>LMB</kbd> / <kbd>RMB</kbd> / <kbd>F</kbd> / <kbd>Q</kbd> / <kbd>Espacio</kbd> / <kbd>Ctrl</kbd> | Ejecuta las acciones configuradas al apuntar a un waypoint |
| <kbd>Shift</kbd> | Cierra el mapa (si `atlas.close-on-shift: true`) |

## Herramientas de la Hotbar del Editor

Ejecuta `/aetlas edit [canvas]` para entrar al Modo Editor. La barra inferior ofrece 8 herramientas directas:

| Slot | Herramienta | Qué Hace |
| :---: | :--- | :--- |
| **1** | **Mover** | Haz clic sobre cualquier elemento bajo el cursor — **waypoint**, **texto flotante** o **isla** (con prioridad de arriba hacia abajo por altura) — para agarrarlo y moverlo con <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>. Si agarras una isla, gira con la rueda (`15°`, o `45°` con <kbd>Ctrl</kbd>). <kbd>LMB</kbd> suelta, <kbd>RMB</kbd> cancela. |
| **2** | **Agregar** | Clic izquierdo para abrir el menú **Agregar Elemento**: insertar una **Isla 3D**, crear un **Waypoint** o crear un **Texto Flotante** justo donde apunta el cursor. |
| **3** | **Escala** | Haz clic en cualquier waypoint, texto o isla para entrar en **Modo Escala**. Usa la <kbd>Rueda</kbd> para agrandar o achicar, <kbd>LMB</kbd> fija y <kbd>RMB</kbd> cancela. |
| **4** | **Radio** | Haz clic en un waypoint para entrar en **Modo Radio de Hover** (muestra un anillo circular en vivo). <kbd>Rueda</kbd> ajusta el radio, <kbd>LMB</kbd> fija y <kbd>RMB</kbd> cancela. |
| **5** | **Editar** | Haz clic sobre cualquier waypoint, texto o isla para abrir al instante su **menú Dialog Studio**. |
| **6** | **Zoom** | Entra en **Modo Zoom**: usa la rueda para fijar tu altura de cámara, <kbd>LMB</kbd> confirma y <kbd>RMB</kbd> revierte al zoom anterior. |
| **7** | **Vista Jugador** | Cambia instantáneamente a vista de jugador para probar tooltips, hover y acciones. Pulsa <kbd>F</kbd> en cualquier momento para regresar al editor sin ejecutar comandos. |
| **8** | **Salir** | Cierra el editor y te devuelve a tu posición original en el mundo. |

::: tip Acceso Rápido al Menú Studio
En cualquier momento dentro del Modo Editor, pulsa <kbd>F</kbd> para abrir el **Canvas Studio Hub** (ajustes del cielo y selector de color, límites de cámara, lista de islas, waypoints, textos flotantes y Vista previa bloqueada).
:::

## Menús Dialog Nativos y Selector de Color HSV

Toda la configuración se maneja con **Dialogs** nativos de Minecraft texturizados a medida:
- Pestañas superiores (`Canvas`, `Islas`, `Waypoints`, `Ajustes` y pestañas internas por elemento) con vista en vivo detrás del menú.
- Sliders, botones paso a paso, toggles y un **Color Picker visual HSV** para elegir el color del cielo, bordes de badges, colores hover y fondos de texto.
- **Guías laterales de referencia** al lado de los campos de texto mostrando los iconos `{ui:...}` y placeholders disponibles mientras escribes.
