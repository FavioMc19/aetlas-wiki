# Waypoints, Tooltips, Acciones y Textos Flotantes

Los waypoints son los marcadores interactivos del mapa. Cada detalle visual, línea del tooltip y acción por tecla se configura individualmente desde el **Waypoint Studio Dialog**.

<div class="aetlas-grid">
  <img src="/images/studio-wp-icon.png" alt="Selector de Iconos de Waypoint" />
  <img src="/images/studio-wp-keys.png" alt="Configuración de Teclas y Acciones" />
</div>

## Waypoints Anclados vs. Libres

- Al crear un waypoint encima de una isla, Aetlas lo **ancla** automáticamente en coordenadas locales (`anchor.region`, `local-x`, `local-z`). Si mueves o rotas esa isla, el waypoint se mueve y rota junto con ella.
- Los waypoints colocados fuera de islas (o desanclados) conservan coordenadas fijas en el canvas (`x`, `z`).

## Tres Modos de Icono + Marco Cuadrado (Badge)

Cada waypoint tiene icono independiente para estado **Desbloqueado** y **Bloqueado** en tres modos:

1. **`TEXTURE`** — Elige entre **+30 iconos pixel-art 32×32 incluidos** (`spawn`, `castle`, `dungeon`, `shop`, `boss`, `portal`, `village`, `mine`, `arena`, `bank`, `quest`, `temple`, `tower`, `port`, `nether`, `end`, etc.) o agrega tus propios `.png` en `plugins/Aetlas/icons/` y ejecuta `/aetlas pack rebuild`.
2. **`ITEM`** — Cualquier `Material` de Minecraft con `CustomModelData` opcional.
3. **`TEXT`** — Símbolos Unicode, letras con color `#HEX` o sprites `{ui:...}` con color de fondo opcional.

### Marco Cuadrado Personalizable
Activa **Cuadro fondo (Badge)** para colocar un marco cuadrado oscuro detrás de cualquier icono, con **Color de Borde Normal** y **Color de Borde Hover** independientes (usando el selector de color — por ejemplo rojo para zonas PvP/bosses, dorado para el spawn o verde para tiendas).

## Acciones por Tecla

Un mismo waypoint puede ejecutar **hasta 6 acciones distintas** según la tecla que pulse el jugador al apuntarlo:

| Tecla | Token de Sprite |
| :--- | :--- |
| Clic Izquierdo (`LMB`) | `{ui:lmb}` |
| Clic Derecho (`RMB`) | `{ui:rmb}` |
| Cambiar de Mano (`F`) | `{ui:f}` |
| Soltar Ítem (`Q`) | `{ui:q}` |
| Saltar (`SPACE`) | `{ui:space}` |
| Sprint (`CTRL`) | `{ui:ctrl}` |

### Tipos de Acción Disponibles

| Acción | Comportamiento |
| :--- | :--- |
| `WARP` | Teletransporta a un [Warp de Aetlas](/es/cinematics/warps-and-animations) (con selector individual de animación y VFX) o a coordenadas directas (`world,x,y,z,yaw,pitch`) |
| `SERVER` | Envía al jugador a otro servidor de tu network **BungeeCord / Velocity** |
| `COMMAND` | Ejecuta uno o varios comandos como jugador o consola (soporta `%player%` y PlaceholderAPI) |
| `MARK` | Marca o desmarca el waypoint en el mapa — y si tienes [FancyWaypoints](/es/config/integrations#fancywaypoints), crea un waypoint temporal 3D real en el mundo |
| `MESSAGE` | Envía mensajes formateados al chat del jugador |
| `NONE` | Sin acción asignada a esa tecla |

## Tooltips Modulares y Sprites `{ui:...}`

Los tooltips pueden mostrarse **Solo al Apuntar (Hover)**, **Siempre Visibles** o **Solo Etiqueta**, y aceptan **diseño multilínea 100% libre** con colores hex (`&#RRGGBB`), **PlaceholderAPI** y sprites pixel-art integrados:

### Variables y Tokens de Sprite

| Token | Resultado |
| :--- | :--- |
| `%name%` / `%id%` | Nombre visible / ID interno del waypoint |
| `%marked%` | Estado actual de marca del waypoint |
| `{ui:lmb}` `{ui:rmb}` `{ui:scroll}` | Iconos de clic izquierdo, clic derecho y rueda |
| `{ui:wasd}` `{ui:shift}` `{ui:f}` `{ui:q}` `{ui:space}` `{ui:ctrl}` | Teclas pixel-art |
| `{ui:divider}` / `{ui:divider_sm}` | Separador horizontal ancho / compacto |
| `{ui:lock}` `{ui:pin}` `{ui:star}` | Candado, pin y estrella |
| `{ui:dot_green}` `{ui:dot_red}` `{ui:dot_gold}` `{ui:dot_blue}` | Puntos indicadores de estado |
| `{ui:home}` `{ui:portal}` `{ui:sword}` `{ui:shop}` `{ui:compass}` `{ui:skull}` `{ui:flag}` `{ui:crown}` `{ui:chest}` `{ui:shield}` | Iconos RPG de 10px en línea |

**Ejemplo de Tooltip Modular:**
```text
&#FFD24A&lBahía Cristal
&7Puerto seguro y mercado central
{ui:divider_sm}
{ui:lmb} &fViajar ahora
{ui:rmb} &eMarcar destino
```

## Textos Flotantes

¿Quieres títulos de regiones, nombres de continentes o notas en el mapa? Usa **Slot 2 (`Agregar`) → Texto Flotante** para colocar textos multilínea independientes con escala libre, color de fondo (o transparente), sombra y anclaje opcional a una isla.
