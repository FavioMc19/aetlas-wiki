# Configurar un Waypoint

Abre el **Studio del Waypoint** haciendo click en **Puntos → `<waypoint>`**, usando **Slot 5 (`Editar`) → Click Izq**, haciendo **Click Der** sobre el waypoint en Modo Editor, o ejecutando `/aetlas wp edit <id>` dentro del mapa.

Todos los cambios se guardan y se ven en tiempo real sobre el mapa flotante.

![Vista de Isla apuntando a un Waypoint](/images/island-view-tooltip.png)

---

## 1. Pestaña General

![Pestaña General de Waypoint en Studio](/images/studio-wp-general.png)

| Opción | Descripción |
| :--- | :--- |
| **Nombre visible** | Título mostrado en tooltips y etiquetas. Soporta colores `&`, hex `&#RRGGBB` e iconos `{ui:...}`. |
| **Descripción** | Líneas mostradas automáticamente debajo del nombre (soporta colores y PlaceholderAPI). |
| **Visible en vista global** | **ON:** Visible tanto en Vista Global como dentro de la isla. **OFF:** Oculto en Vista Global y visible solo al acercarte/entrar a esa isla. |
| **Modo visual** | Barra rápida para elegir cómo se muestra el waypoint: |
| **Escala y Radio** | Abre la subpágina de **Escala icono** (`0.1x`–`5.0x`), **Radio hover** (`0.25m`–`10.0m`), **Altura Y** (`-2.0m`..`+4.0m`) y **Mover con WASD**. |
| **Duplicar** | Crea una copia exacta de este waypoint (estilo, icono, tooltip y acciones) en tu cursor actual. |
| **Eliminar** | Borra permanentemente el waypoint (con pantalla de confirmación). |

### Los 6 Modos Visuales

| Botón | Valor YAML | Comportamiento |
| :--- | :--- | :--- |
| **Tip** *(default)* | `TOOLTIP` | Icono limpio; el tooltip modular completo se despliega al apuntar |
| **Hover** | `HOVER` | Icono visible; etiqueta/tooltip aparece solo en hover |
| **Icono** | `ICON_ONLY` | Muestra únicamente el icono, sin tooltip ni etiqueta |
| **Fijo** | `LABEL_ONLY` | Nombre estático siempre visible debajo del icono |
| **Full** | `ALWAYS` | Icono + etiqueta + tooltip siempre desplegados |
| **Texto** | `TEXT_ONLY` | Muestra únicamente texto sin icono ni marco |

---

## 2. Pestaña Icono

![Pestaña Icono de Waypoint en Studio](/images/studio-wp-icon.png)

Alterna entre los 3 tipos de icono con los botones superiores (**Item**, **Textura**, **Letra**):

- **Item:** Elige entre 21 ítems de Minecraft, pulsa **De mi mano** para copiar el ítem + `CustomModelData` que sostienes, o pulsa **Material/CMD** (`PAPER 1001`, `NETHER_STAR`, etc.).
- **Textura:** Elige entre **32 iconos pixel-art de 32×32 incluidos** (`castle`, `shop`, `skull`, `boss`, `sword`, `portal`, `chest`, `crown`, `dungeon`, `mine`, `farm`, `port`, `quest`, `temple`, `tower`, `village`, etc.) o coloca tus propios `.png` transparentes en `plugins/Aetlas/icons/`, pulsa **Reconstruir Pack** y selecciónalos al instante.
- **Letra:** Cualquier letra, símbolo Unicode (`★`, `⚔`, `⚑`) o sprite `{ui:...}`, con color de fondo opcional.
- **Ocultar / Mostrar:** Activa o desactiva la visibilidad del icono.

---

## 3. Pestaña Estilo

![Pestaña Estilo de Waypoint en Studio](/images/studio-wp-style.png)

La pestaña **Estilo** se divide en 3 subpáginas desde los botones inferiores:

### Badge y Hover *(vista principal)*
- **Cuadro fondo (Badge):** Activa el recuadro oscuro con borde detrás del icono (Item, Textura o Letra) para que destaque siempre sobre el terreno.
- **Zoom al apuntar:** Escala del icono al pasar el cursor (`0.5x`–`3.0x`, ej. `1.35x`).
- **Borde en Hover:** Color del marco al estar hovered — usa los colores rápidos o abre el **Picker HSV** (ideal para rojo en zonas peligrosas, dorado en spawn, verde en tiendas).
- **Borde Reposo:** Color del marco cuando el cursor no está encima (`#4A5268` por defecto).

### Tarjeta y Tip (`Tarjeta y Tip`)
- **Mostrar Tooltip:** Activa o desactiva la tarjeta emergente al apuntar.
- **Etiqueta fija visible:** Muestra siempre el nombre debajo del icono.
- **Ancho máximo del Tooltip:** Ancho de salto de línea (`auto` o `60px`–`500px`).
- **Fondo Tip:** Color `#AARRGGBB` personalizado para el fondo de la tarjeta de este waypoint.

### Bloqueo y Permiso (`Bloqueo B/N`)
- **Permiso:** Nodo de permiso requerido para usar este waypoint (vacío = público).
- **Nombre bloqueado y Desc. B/N:** Nombre y descripción alternativos que ven los jugadores sin el permiso.
- **Icono B/N:** Icono separado (Item/Textura/Letra) que aparece mientras esté bloqueado (candado por defecto).
- **Vista previa bloqueada (B/N):** Simula el estado bloqueado al instante sin salir del editor.

---

## 4. Pestaña Tooltip (Tooltip Modular)

![Pestaña Tooltip Modular en Studio](/images/studio-wp-tooltip.png)

En modo `AUTO`, Aetlas arma el tooltip automáticamente usando el **Nombre**, **Descripción**, separador y las **Acciones de Tecla** activas. Pulsa **Cargar base** o **Editar texto** para personalizar cada renglón en modo `CUSTOM`.

### Placeholders y Sprites Disponibles

| Código / Variable | Resultado |
| :--- | :--- |
| `{ui:lmb}` `{ui:rmb}` `{ui:f}` `{ui:q}` `{ui:space}` `{ui:ctrl}` | Sprites pixel-art de teclas y ratón |
| `{ui:divider_sm}` / `{ui:divider}` | Separador horizontal limpio |
| `{ui:skull}` `{ui:crown}` `{ui:shop}` `{ui:sword}` `{ui:home}` `{ui:portal}` `{ui:compass}` `{ui:flag}` `{ui:chest}` `{ui:shield}` `{ui:star}` `{ui:pin}` `{ui:lock}` | Iconos pixel-art en línea |
| `%name%` / `%id%` | Nombre visible / ID del waypoint |
| `%marked%` | Indicador si el jugador lo tiene marcado |
| `&#RRGGBB` / `&a`–`&f` | Colores RGB hexadecimales y códigos clásicos |
| `%placeholderapi_...%` | Cualquier placeholder en vivo de PlaceholderAPI |

- **Aviso en HUD:** Línea opcional que aparece en el recuadro derecho de **Controles** únicamente cuando el jugador apunta a este waypoint (ej. `{ui:lmb} &cEntrar al Jefe`). Déjalo vacío para ocultarlo.
- **Modo auto:** Limpia las líneas personalizadas y vuelve al formato automático.

---

## 5. Pestaña Teclas (Acciones)

Consulta la sección dedicada de [Acciones de Waypoints](/es/actions/waypoint-actions) para ver las 6 teclas y los 6 tipos de acción (`WARP`, `MARK`, `COMMAND`, `MESSAGE`, `SERVER`, `NONE`).
