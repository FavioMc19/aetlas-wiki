# Marcadores de Jugadores en Vivo

Cuando un jugador abre un canvas de Aetlas estando dentro del cuboid de alguna isla renderizada, Aetlas dibuja automáticamente **su cabeza en vivo** exactamente sobre el bloque donde está parado.

![Cabezas de Jugadores en Vivo sobre Isla 3D](/images/player-markers.png)

## Proyección 3D→2D Exacta

Como las islas se renderizan con cámara aérea o isométrica inclinada, un simple cálculo 2D por X/Z se desfasaría en colinas, montañas e islas rotadas.

Por eso cada isla creada con `/aetlas island create` guarda:
- Su cuboid real en el mundo (`world`, `minX/minY/minZ`, `maxX/maxY/maxZ`).
- Los vectores exactos del `CameraRig` (`cam`, `forward`, `right`, `up`, `span`, `fov`, `pad`) usados durante el render.

Al dibujar las cabezas:
1. Aetlas valida si la ubicación real del jugador (`originLocation` si también tiene el mapa abierto, o su `Location` en vivo si está caminando) cae dentro del cuboid de la isla.
2. Ejecuta la **proyección inversa exacta de cámara** `(wx, wy, wz) → (u, v)` sobre la grilla de tiles.
3. Aplica el desplazamiento, escala y rotación de esa zona en el canvas — si un admin rota o arrastra la isla, las cabezas se mueven y rotan junto con ella sobre el bloque exacto.

::: info Compatibilidad con Islas Anteriores
Las islas renderizadas antes de guardar proyección 3D hacen fallback automático por X/Z lineal sin errores. Para actualizar una isla vieja a proyección 3D exacta al píxel, solo vuelve a renderizarla una vez con `/aetlas island create <nombre>`.
:::

## Jugador Propio vs. Otros Jugadores

| Marcador | Color del Borde | Al Pasar el Cursor (Hover) | Reglas de Visibilidad |
| :--- | :--- | :--- | :--- |
| **Tú mismo** | Dorado (`#FFD24A`) | Sin tooltip (mantiene la vista limpia y no estorba al apuntar a otros jugadores o waypoints) | Siempre visible mientras tu posición real esté dentro de una isla del canvas |
| **Otros jugadores** | Cian (`#5CE1E6`) | Etiqueta compacta solo con su nombre centrada arriba de la cabeza | Visible **únicamente** en islas donde el admin activó **Jugadores: ON** (`show-other-players: true`) |

### Privacidad, Vanish y Superposición Limpia
- **Toggle individual por isla (`show-other-players`, por defecto `false`):** Configúralo isla por isla en **Editor → Studio de Zona → pestaña Acceso → `Jugadores: OFF / ON`**. Ideal para mostrar jugadores en un Lobby o Ciudad y mantenerlos ocultos en islas PvP o Survival.
- **Respeta Vanish y Espectadores:** Cualquier jugador oculto para el observador (`!player.canSee(other)`, plugins de vanish o cinemáticas activas) o en modo `SPECTATOR` se omite automáticamente.
- **Actualización en vivo:** Las cabezas de otros jugadores se deslizan suavemente cada 5 ticks conforme caminan por la isla.
- **Sin bugs de transparencia ni z-fighting:** Cada jugador ocupa su propia capa vertical Y con fondo 100% opaco (tu cabeza siempre queda por encima), logrando 0 píxeles filtrados incluso cuando dos jugadores se paran pegados.
- **Prioridad para Waypoints:** Si un jugador está parado justo encima de un waypoint, el waypoint siempre conserva prioridad de hover para poder hacer clic sin obstáculos.
