# Live Player Head Markers

When a player opens an Aetlas canvas while standing inside any rendered island's cuboid, Aetlas automatically renders their **live player head** directly over the exact block they are standing on!

![Live Player Head Markers on 3D Island](/images/player-markers.png)

## How Exact 3D-to-2D Projection Works

Because Aetlas renders floating islands at angled aerial or isometric perspectives, naive 2D X/Z coordinates would drift off-target on hills, cliffs, and rotated islands.

Instead, every island created with `/aetlas island create` stores:
- Its exact world cuboid (`world`, `minX/minY/minZ`, `maxX/maxY/maxZ`).
- The exact `CameraRig` vectors (`cam`, `forward`, `right`, `up`, `span`, `fov`, `pad`) used during path-tracing.

When displaying player heads:
1. Aetlas checks if the player's real world location (`originLocation` if they are currently viewing a map, or their live `Location` if walking around) lies inside the island's cuboid.
2. It runs the **exact inverse camera projection** `(wx, wy, wz) → (u, v)` onto the tile grid.
3. It applies the zone's canvas offset, scale, and rotation — so even if an admin rotates or drags an island on the canvas, every player head stays locked to the exact block!

::: info Legacy Islands Compatibility
Islands rendered before projection metadata was introduced automatically fall back to linear `X/Z` mapping without errors. To upgrade an older island to pixel-accurate 3D projection, simply re-render it once with `/aetlas island create <name>`.
:::

## Self vs. Other Players

| Marker Type | Border Color | Hover Behavior | Visibility Rules |
| :--- | :--- | :--- | :--- |
| **Yourself** | Gold (`#FFD24A`) | No tooltip (keeps view clean and never blocks hovering nearby players or waypoints) | Always visible whenever your real position is inside a placed island |
| **Other Players** | Cyan (`#5CE1E6`) | Compact single-line nametag centered right above their head | Visible **only** on islands where the admin enabled **Players: ON** (`show-other-players: true`) |

### Privacy, Vanish & Stacking Safeguards
- **Per-Island Admin Toggle (`show-other-players`, default `false`):** Configure independently per zone inside **Editor → Zone Studio → Access tab → `Players: OFF / ON`**. Great for showing players in a peaceful Hub/City island while keeping PvP or Wilderness islands hidden!
- **Vanish & Spectator Safe:** Other players hidden via `player.canSee(other)` (vanish plugins, staff invisibility, or active warp cinematics) or in `SPECTATOR` mode are automatically skipped.
- **Live Movement:** Other players' markers smoothly glide across the map every 5 ticks as they walk around the island.
- **Zero Overlap Bleed:** Every player marker occupies its own vertical Y layer with an opaque dark backplate (your own head always renders on top), preventing transparency bleed or z-fighting when multiple players stand on the same block.
- **Waypoint Priority:** Waypoints always take hover priority over player heads so you can still click a waypoint even if someone is standing directly on top of it.
