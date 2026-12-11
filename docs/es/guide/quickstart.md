# Guía Rápida (5 Minutos)

Sigue estos 5 pasos para renderizar tu primera isla flotante 3D, armar un canvas, colocar un waypoint con cinemática de warp y probar el mapa como jugador.

## Paso 1 — Renderiza una Isla 3D

Párate en dos esquinas opuestas de la zona o construcción que quieras convertir en isla flotante:

```text
/aetlas island pos1
/aetlas island pos2
/aetlas island create isla_spawn depth=fixed:6
```

- Aetlas escanea los chunks de forma asíncrona, renderiza la isla en 3D con sombras y oclusión ambiental, la divide en tiles, guarda el cuboid completo + la proyección de cámara en `maps/isla_spawn.yml` y actualiza el resource pack automáticamente.
- ¿Quieres cortar limpio a la altura del agua sin mostrar cuevas ni fondo marino? Usa `depth=water` en vez de `depth=fixed:6`.

::: tip Consejo
Puedes revisar los límites exactos y la proyección 3D guardada de cualquier isla con `/aetlas island info isla_spawn`.
:::

## Paso 2 — Crea un Canvas

Las islas son terrenos 3D reutilizables. Un **Canvas** es el mapa interactivo donde colocas una o varias islas, waypoints y textos flotantes:

```text
/aetlas canvas create main isla_spawn
```

Esto crea el canvas `main` con `isla_spawn` colocada en el centro y te abre directamente el **Editor Visual**.

## Paso 3 — Crea un Warp con Cinemática (Opcional)

Cierra el mapa (<kbd>Shift</kbd> o `/aetlas close`), párate en el punto donde llegarán los jugadores mirando hacia la dirección deseada y ejecuta:

```text
/aetlas setwarp spawn assembly warp_pulse
```

- `assembly`: animación por defecto de 6 partes ensamblándose (puedes elegir cualquiera de las 11 animaciones o `none`).
- `warp_pulse`: efecto de suelo por defecto sin resource pack que crece de rojo a verde (o cualquier efecto en `effects/`, o `none`).

## Paso 4 — Coloca un Waypoint Dentro del Mapa

Vuelve a abrir el editor con `/aetlas edit main`:

1. Muévete con <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> hasta situar el cursor donde quieras el marcador.
2. Elige el **Slot 2 (`Agregar`)** y haz clic izquierdo — o ejecuta `/aetlas wp add` — y selecciona **Waypoint**.
3. Se abre automáticamente el **Waypoint Studio Dialog**:
   - Configura el **Nombre** y el **Icono** (elige entre +30 texturas pixel-art, un ítem de Minecraft o texto/símbolo).
   - Entra a la pestaña **Teclas / Acciones**, elige **LMB**, selecciona acción **WARP** y asigna `spawn`.
   - Pulsa **Volver al Mapa**.

![Canvas Hub de Aetlas Studio](/images/studio-canvas.png)

## Paso 5 — Pruébalo en Vista de Jugador

- Selecciona el **Slot 7 (`Vista Jugador`)** en la hotbar del editor (puedes pulsar <kbd>F</kbd> cuando quieras para volver a editar), o cierra el editor y pulsa la tecla de **Logros (<kbd>L</kbd>)**, **<kbd>Shift</kbd> + <kbd>F</kbd>** o `/aetlas open main`.
- Apunta sobre tu waypoint para ver el tooltip y las esquinas doradas, y haz **Clic Izquierdo** para disparar el warp cinemático.
- Si estabas parado dentro de `isla_spawn` al abrir el mapa, verás **tu propia cabeza** marcada exactamente sobre el bloque donde estás.
