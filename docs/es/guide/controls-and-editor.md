# Controles y Editor en Vivo

Aetlas divide el mapa en **Modo Jugador** (lo que ven tus usuarios) y **Modo Editor** (edición visual en tiempo real dentro del mapa).

---

## Controles en Modo Jugador

| Entrada | Acción |
| :--- | :--- |
| **Mover el Mouse** o **`W A S D`** | Desplaza la cámara suavemente por el canvas (`Ctrl` para ir más rápido) |
| **Rueda del Mouse** | Zoom fluido hacia adentro y hacia afuera |
| **Click Izq en una Isla** *(Vista Global)* | Desliza y hace zoom entrando en **Vista de Isla** |
| **Zoom In sobre una Isla** *(Vista Global)* | Entra automáticamente en **Vista de Isla** al acercarte lo suficiente |
| **`Espacio`** o **Zoom Out** *(Vista de Isla)* | Regresa a **Vista Global** viendo todas las islas |
| **`LMB` / `RMB` / `F` / `Q` / `Espacio` / `Ctrl`** *(sobre Waypoint)* | Ejecuta la [Acción de Waypoint](/es/actions/waypoint-actions) configurada |
| **`Shift`** | Cierra el mapa y devuelve al jugador sin cortes |

### Vista Global vs. Vista de Isla

- **Vista Global:** Cámara alejada mostrando todas las islas del canvas. Solo se muestran waypoints y textos que tengan **`Visible en vista global: ON`**, manteniendo el mapa general limpio.
- **Vista de Isla:** Cámara ~3× más cerca sobre una isla concreta. Revela todos los waypoints y textos locales de esa isla y muestra `{ui:space} Vista global` en el HUD.

![Vista de Isla con Tooltip Modular](/images/island-view-tooltip.png)

Puedes elegir si el mapa abre en la isla actual del jugador o en Vista Global desde **Ajustes → Abrir en tu isla** ([Configurar el Canvas](/es/config/canvas)).

---

## Modo Editor en Vivo (`/aetlas edit [canvas]`)

Entra al Modo Editor con `/aetlas edit [canvas]`. Aparece una barra inferior de 8 herramientas y la tecla **`F`** abre el menú completo **Studio**.

![Modo Editor en Vivo](/images/editor-mode.png)

### Las 8 Herramientas de la Barra

Usa las teclas **`1`–`8`** (o la rueda cuando no estás dentro de un modo de ajuste) para cambiar de herramienta:

| Slot | Herramienta | Qué Hace |
| :---: | :--- | :--- |
| **`1`** | **Mover** | Click Izq sobre cualquier **waypoint**, **texto flotante** o **isla** para agarrarlo en vivo. Mueve con **WASD/Mouse**, rota islas con la **Rueda**, **`Click Izq`** fija, **`Click Der`** cancela. Al mover una isla, sus waypoints y textos anclados se mueven con ella. |
| **`2`** | **Agregar** | Click Izq en cualquier punto para abrir el **Menú Agregar** exactamente en tu cursor: **Agregar Isla**, **Agregar Waypoint** o **Agregar Texto**. |
| **`3`** | **Escala** | Click Izq en cualquier isla, waypoint o texto para entrar en **Modo Escala**. Rueda arriba/abajo para cambiar tamaño, **`Q`** resetea, **`Click Izq`** aplica, **`Click Der`** cancela. |
| **`4`** | **Radio** | Click Izq en un waypoint para ajustar su **Radio Hover** en vivo con la rueda (`Click Izq` aplica, `Click Der` cancela). |
| **`5`** | **Editar** | Click Izq en cualquier isla, waypoint o texto para abrir directamente su menú **Studio**. |
| **`6`** | **Zoom** | Click Izq para ajustar tu zoom libremente con la rueda (`Q` resetea, `Click Izq` guarda, `Click Der` vuelve al anterior). |
| **`7`** | **Vista Jugador** | Prueba el mapa exactamente como lo ve un jugador normal. Pulsa **`F`** en cualquier momento para volver al Modo Editor. |
| **`8`** | **Salir** | Click Izq para cerrar el mapa y volver al mundo. |

### Atajos Universales del Editor

- **`F`** — Abre el **Menú Principal del Canvas** desde cualquier herramienta (o regresa al editor desde **Vista Jugador**).
- **`Click Der`** *(sobre un elemento)* — Abre el editor Studio del elemento apuntado sin cambiar de herramienta.
- **Prioridad por Altura (Eje Y):** Si dos elementos se superponen (ej. un waypoint sobre una isla o un texto), Aetlas prioriza el elemento con mayor **Altura Y**.
