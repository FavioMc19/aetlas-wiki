# Cómo Comenzar

Crea tu primer mapa flotante 3D multi-isla en 5 minutos: desde seleccionar construcciones en tu mundo hasta abrir el mapa interactivo con waypoints y warps con cinemática.

## Requisitos e Instalación

- **Servidor:** Spigot o Paper **26.2 / 26.3** (Java 21+, protocolo de diálogos 1.21.6+).
- **Java:** Java 21+.
- **Plugins opcionales:** `WorldEdit`, `FastAsyncWorldEdit (FAWE)`, `PlaceholderAPI`, `FancyWaypoints`, `ItemsAdder`, `Oraxen`, `Nexo`, `CraftEngine`.

1. Coloca `Aetlas.jar` en `plugins/` y reinicia el servidor.
2. En `plugins/Aetlas/config.yml`, configura `language: es` (o `en`) y define `pack.host.public-url` si usas el servidor HTTP integrado (o deja `pack.provider: auto` si ya usas ItemsAdder, Oraxen, Nexo o CraftEngine).
3. Ejecuta `/aetlas reload`.

---

## Paso 1 — Renderiza tus Islas 3D

Las islas son renders 3D independientes de zonas reales de tu mundo. Puedes renderizar todas las que necesites (Lobby, Tiendas, Zona de Mobs, Dungeons) y colocarlas en uno o varios canvas.

1. Selecciona la zona de tu construcción con **WorldEdit / FAWE** (`//wand`, `//pos1`, `//pos2`) — **o** con los comandos integrados de Aetlas:
   ```text
   /aetlas island pos1
   /aetlas island pos2
   ```
   *(Asegúrate de cubrir desde el techo más alto hasta el bloque inferior deseado. Si usas WorldEdit o FAWE, Aetlas detecta tu selección automáticamente.)*
2. Renderiza la isla:
   ```text
   /aetlas island create lobby auto cam=top depth=full
   ```

Repite el proceso con cada zona que quieras en tu mapa:
```text
/aetlas island create tiendas auto cam=top depth=full
/aetlas island create mobs auto cam=top depth=full
```

::: tip Modos de profundidad (`depth=`)
- `depth=full` — renderiza toda la altura seleccionada (ideal para islas flotantes).
- `depth=water` — corta limpio al nivel del mar eliminando el agua inferior (ideal para islas rodeadas de océano).
- `depth=fixed:6` — captura solo los 6 bloques superiores de superficie (evita efecto rayos X con cuevas subterráneas).
:::

Al terminar, Aetlas guarda automáticamente las coordenadas reales de la isla (usadas para los **marcadores de jugadores en vivo**) y reconstruye el resource pack.

---

## Paso 2 — Crea un Canvas

Un **Canvas** es el mapa interactivo que abren los jugadores. Contiene una o varias islas renderizadas, waypoints, textos flotantes, cielo, nubes y límites de cámara.

Crea un canvas con tu primera isla:
```text
/aetlas canvas create main lobby
```

Esto crea `plugins/Aetlas/atlases/main.yml` y te abre directamente el **Modo Editor**.

*(También puedes crear un canvas vacío con `/aetlas canvas create main` e insertar las islas visualmente desde el editor.)*

---

## Paso 3 — Agrega Más Islas al Canvas

Dentro del **Modo Editor** (`/aetlas edit main`):

![Modo Editor en Vivo de Aetlas](/images/live-editor.png)

1. Selecciona el **Slot 2 (`Agregar`)** en la barra inferior y haz **Click Izquierdo** (o pulsa **`F`** → **Agregar Elemento**).
2. Pulsa **Agregar Isla** y elige `tiendas` de tu lista de islas renderizadas.
3. Con la opción **Agarrar con WASD al insertar** activa, mueve la isla en vivo con **WASD** (o el mouse), rótala con la **Rueda del Mouse** y haz **Click Izquierdo** para fijarla.
4. Repite el proceso para insertar `mobs`.
5. Usa el **Slot 3 (`Escala`)** y haz **Click Izquierdo** sobre cualquier isla para redimensionarla con la rueda (`Click Izq` aplicar, `Click Der` cancelar).
6. Pulsa **`F`** → **Ajustes** → **Auto Límites** para ajustar los bordes de la cámara a tus islas automáticamente.

---

## Paso 4 — Crea Warps y Coloca Waypoints

Antes de configurar waypoints de teletransporte, párate en el punto exacto donde quieres que aparezcan los jugadores y guarda los warps:
```text
/aetlas setwarp lobby
/aetlas setwarp tiendas heroland warp_pulse
/aetlas setwarp mobs arcane_rise arcane_circle
```

Ahora abre el editor (`/aetlas edit main`) y crea tu primer waypoint:

1. Apunta el cursor sobre cualquier isla (quedará **anclado automáticamente** a esa isla: si mueves, escalas o rotas la isla, el waypoint la sigue).
2. Selecciona el **Slot 2 (`Agregar`)** → **Click Izquierdo** → **Agregar Waypoint** (o ejecuta `/aetlas wp add wp_lobby`).
3. Escribe el nombre visible (ej. `&#7CA1FFBastión de Aethelcrest`). Se abrirá automáticamente el **Studio del Waypoint**:
   - **Pestaña Icono:** Elige una textura pixel-art de 32×32, un ítem de Minecraft o una letra.
   - **Pestaña Teclas:** Selecciona `LMB` → `Warp` → pulsa **Destino Warp** → elige `lobby`. Opcionalmente asigna `RMB` → `Marca` para permitir marcar la ruta.
   - **Pestaña General:** Activa **Visible en vista global** si quieres que se vea desde el mapa alejado, o déjalo desactivado para que aparezca solo al entrar a la isla.
4. Pulsa **Volver al Mapa** y, si quieres, añade títulos flotantes a cada isla usando **Slot 2 (`Agregar`) → Agregar Texto**.

---

## Paso 5 — Abre el Mapa como Jugador

Verifica tu canvas por defecto en `config.yml` (`atlas.default: main`). Los jugadores podrán abrir el mapa en cualquier momento:

- Pulsando **`L`** (tecla de Logros, activada por defecto).
- Pulsando **`Shift + F`** (configurable en `config.yml`).
- Ejecutando `/aetlas open` (o `/mapa` / `/atlas`).
- Haciendo click derecho con el ítem del mapa (`/aetlas give [jugador] [canvas]`).

![Vista Global de Aetlas](/images/atlas-global.png)

## Siguientes Pasos

- Revisa todos los controles y herramientas del editor en [Controles y Editor en Vivo](/es/guide/controls-and-editor).
- Consulta cada opción por separado en [Canvas](/es/config/canvas), [Islas](/es/config/islands), [Waypoints](/es/config/waypoints) y [Textos Flotantes](/es/config/texts).
- Aprende todas las acciones disponibles en [Acciones de Waypoints](/es/actions/waypoint-actions).
