# Hooks, Networks & FAQ

## Optional Plugin Integrations

### FancyWaypoints

When **FancyWaypoints** is installed and `hooks.fancywaypoints.enabled: true` in `config.yml`, Aetlas links directly into its temporal waypoint API:

- Binding a waypoint key (such as **RMB**) to the **`MARK`** action toggles a live **3D in-world FancyWaypoints marker** pointing the player toward that waypoint's real destination!
- The marker automatically disappears when the player arrives within `remove-distance` blocks (default `15`), unmarks it on the map, or marks a different waypoint.

```yaml
hooks:
  fancywaypoints:
    enabled: true
    remove-distance: 15
    icon: '⚑'
    icon-color: '&#FFD24A'
    bg-color: '#141824'
```

### PlaceholderAPI

When **PlaceholderAPI** is installed, placeholders (e.g. `%player_name%`, `%vault_eco_balance%`, `%bungee_survival%`) work automatically inside:
- Waypoint names, descriptions, and modular tooltips
- Floating canvas texts
- Waypoint `COMMAND` and `MESSAGE` actions

### BungeeCord & Velocity Networks

Turn any 3D floating island into a visual **Network Server Selector**:
1. Add a waypoint on an island and open **Keys / Actions**.
2. Set the action type to **`SERVER`** and enter your proxy server name (e.g. `survival`, `skyblock`, `pvp`).
3. Pair with PlaceholderAPI (`%bungee_survival%` online count) inside the modular tooltip to show live player counts right on your 3D floating map!

---

## Frequently Asked Questions

### My 3D islands or UI buttons show black-and-magenta checkerboards
The client did not load the latest Aetlas resource pack:
- Run `/aetlas pack status` to verify your provider and URL.
- If using `self`, make sure `pack.host.port` is open in your firewall/panel and `pack.host.public-url` uses your public IP/domain (not `127.0.0.1` for remote players).
- If using ItemsAdder/Oraxen/Nexo/CraftEngine, run `/aetlas pack sync` followed by your pack plugin's reload command (`/iazip`, `/oraxen reload pack`, `/nexo reload pack`, `/ce reload`).

### Pressing `L` doesn't open the map
- Ensure `triggers.advancements-key: true` in `config.yml`.
- Ensure the player has the `aetlas.use` permission (default `true`).
- Confirm a valid canvas exists and matches `atlas.default` in `config.yml` (check `/aetlas canvas list`).

### Player head markers don't appear on an island
- Make sure the player is physically standing inside the island's saved cuboid (`world`, `minX..maxX`, `minY..maxY`, `minZ..maxZ` — check with `/aetlas island info <name>`).
- For **other players** to appear, an admin must enable **Players: ON** on that specific island inside **Editor → Zone Studio → Access tab** (`show-other-players: true`).
- Players who are vanished (`!viewer.canSee(other)`) or in `SPECTATOR` mode are intentionally hidden.

### Can I move or delete an island without breaking my waypoints?
- **Moving/rotating/scaling** an island in the editor automatically moves and rotates all anchored waypoints and floating texts along with it.
- **Removing** a zone from a canvas leaves previously anchored waypoints intact as free waypoints (and does not delete the rendered 3D island file in `maps/`).
