# Configurar Textos Flotantes

Los **Textos Flotantes** te permiten colocar **títulos de islas**, **nombres de zonas** o **notas informativas** en cualquier parte del canvas, completamente independientes de los waypoints.

Crea uno con **Slot 2 (`Agregar`) → Agregar Texto** o **Textos → Agregar Texto**, y edita cualquiera con **Slot 5 (`Editar`) → Click Izq**, **`Click Der`** o **Textos → `<id>`**.

---

## 1. Pestaña General

![Pestaña General de Texto Flotante en Studio](/images/studio-text.png)

| Opción | Clave YAML | Descripción |
| :--- | :--- | :--- |
| **Contenido** | `text` | Texto multilínea. Soporta colores `&#RRGGBB`, códigos `&`, iconos `{ui:...}` (ej. `{ui:crown}`, `{ui:shop}`, `{ui:skull}`) y **PlaceholderAPI**. |
| **Escala** | `scale` (`0.2x`–`8.0x`) | Tamaño del texto en el mapa. También se ajusta en vivo con **Slot 3 (`Escala`)** + Rueda del Mouse. |
| **Altura Y (prioridad de capa)** | `y-offset` (`-2.0m`..`+4.0m`) | Prioridad vertical. Un valor más alto dibuja el texto por encima y tiene prioridad al seleccionarlo con Mover/Editar. |
| **Visible en vista global** | `visible-in-global` | **ON:** Visible en Vista Global (ideal para títulos principales de islas) y en Vista de Isla. **OFF:** Solo visible al entrar a la isla (ideal para nombres de edificios o subzonas). |
| **Mover con WASD** | `x`, `z` | Agarra y posiciona el texto en tiempo real (`Click Izq` fija, `Click Der` cancela). |
| **Eliminar** | — | Borra permanentemente este texto flotante del canvas. |

### Anclaje Automático a Islas

Igual que los waypoints, si colocas un Texto Flotante sobre una isla queda anclado automáticamente (insignia `ISLA`) en sus coordenadas locales (`anchor.region`, `local-x`, `local-z`). Al mover, escalar o rotar la isla, el título la acompaña.

---

## 2. Pestaña Estilo

| Opción | Clave YAML | Descripción |
| :--- | :--- | :--- |
| **Sombra en letras** | `shadowed` | Activa la sombra de texto para mantener buena lectura sobre islas claras de nieve o arena. |
| **Ancho máximo** | `line-width` (`60px`–`500px`) | Define a cuántos píxeles salta automáticamente a la siguiente línea. |
| **Fondo del Texto** | `background` | Elige el color del recuadro con las muestras rápidas o el **Picker HSV** (incluye control de opacidad). |
| **Fondo Oscuro** | `#A8111520` | Restaura la caja oscura translúcida por defecto. |
| **Sin Fondo** | `transparent` | Quita por completo el recuadro y deja solo las letras flotantes. |

## Ejemplo en YAML (`atlases/main.yml`)

```yaml
texts:
  title_lobby:
    text: '{ui:crown} &#7CA1FF&lAethelcrest'
    x: -11.5
    z: 7.5
    y-offset: 0.25
    anchor:
      region: lobby
      local-x: 0.0
      local-z: 0.312
    scale: 1.35
    background: '#B0121622'
    shadowed: true
    line-width: 220
    visible-in-global: true
```
