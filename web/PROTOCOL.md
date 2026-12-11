# Dunxx HQ protocol

`web/index.html` is the whole control page: one file, no build step, about 41 KB gzipped. The ESP32 serves it gzipped from LittleFS at `/`, and the page talks to the firmware over one WebSocket at `/ws`. Every message is a JSON object.

When no cabinet answers within 2.5 seconds, or the page is opened as a file, with `?demo`, or from GitHub Pages, a simulated machine runs inside the page. The simulator speaks this same protocol, so it doubles as the reference for the firmware.

## Firmware to page

| `t` | Fields | When |
|---|---|---|
| `hello` | `fw`, `settings`, `scores`, `stats`, `lines`, `agents`, optional `sim` | Reply to the `hello` command |
| `state` | `mode` (`attract`, `game`, `over`, `test`), `score`, `time` (seconds left, float), `len`, `credits`, `freePlay`, `hi` (`{name, score}` or null), `today` (`{games, tickets, best}`) | 10 times a second |
| `hoop` | `pos` (0 left to 1 right), `dir` (1 or -1), `speed` (motor duty, 0–100) | 20 times a second |
| `io` | `in` (bits 0–7: coin 1, coin 2, start, ticket sense, basket, RE1, RE2, RE3), `out` (bits 0–3: start lamp, ticket motor, ticket counter, coin counter) | 10 times a second |
| `coin` | `slot` (1, 2, or 0 for a credit comped from a control page or an agent), `credits` | Coin accepted |
| `start` | `credits` | Game starts |
| `basket` | `score`, `pos` (hoop position at the make), `streak` (makes inside the on-fire window) | Every basket |
| `over` | `score`, `tickets` | Game ends |
| `tix` | `paid`, `left` | Each ticket dispensed |
| `legend` | `score`, `rank` (1–10), `timeout` (seconds before the firmware picks initials itself) | The score made the top 10 |
| `scores` | `scores` (top 10, `{name, score, date}`), optional `newName`, `newScore`, `newBest` | The board changed |
| `lines` | `lines` (`{best, last}`, each a list of `[seconds, score]`, or `null` before the first game) | After a game; feeds the Ghost Race chart |
| `stats` | `stats` (`{games, baskets, tickets, coins, hoopFt}`) | After a game and every few seconds |
| `settings` | `settings` | After any save, to every connected page; the page that saved treats it as its acknowledgement |
| `sys` | `up` (seconds), `rssi`, `heap`, `ip` | Every few seconds |
| `log` | `text`, `kind` | Anything worth a line in Play by Play; `kind` is `agent` for changes an agent made |
| `agents` | `agents` (`{level, auth, token}`, see below) | After any change to agent access, to every connected page |

## Page to firmware

| `cmd` | Fields | Does |
|---|---|---|
| `hello` | | Ask for the `hello` snapshot |
| `settings` | `settings` (the whole object below) | Save house rules and the hoop routine to flash, reply with `settings` |
| `credit` | | Add one game's worth of credits (`coinsPerGame`) |
| `initials` | `name` (3 characters, A–Z, 0–9, `!`, `?`) | Answer a `legend` prompt |
| `test` | `on` | Enter or leave test mode; the game stops while it is on |
| `jog` | `speed` (-100 to 100, 0 stops) | Test mode only: drive the hoop motor |
| `lamp` | `on` | Test mode only: start lamp |
| `pulse` | `ch` (`tixMotor`, `tixCounter`, `coinCounter`) | Test mode only: one ticket, or one counter click |
| `sound` | `track` (1–8) | Play a DFPlayer track |
| `light` | `preset` (name) | Send a WLED preset |
| `agents` | optional `level`, optional `auth` | Change agent access and save it; reply with `agents`. Unknown values are ignored |
| `agentsToken` | | Make a new agent token, which ends the old one; reply with `agents` |

The firmware must stop the motor on its own if a `jog` stream goes quiet, such as when a phone locks mid-jog. A 300 ms timeout is enough.

## Settings

| Key | Default | Meaning |
|---|---|---|
| `gameLen` | 30 | Seconds per game |
| `ptsPerBasket` | 2 | |
| `ptsPerTicket` | 4 | Tickets = score / this, rounded |
| `minTix`, `maxTix` | 2, 25 | Ticket floor and cap |
| `coinsPerGame` | 1 | |
| `freePlay` | false | |
| `volume` | 20 | DFPlayer volume, 0–30 |
| `streakWindow` | 4 | Seconds; 3 baskets inside it is "on fire" |
| `curve` | `[25,35,50,70,95]` | Hoop speed (% duty) at 0, ¼, ½, ¾ and the end of a game; Catmull-Rom between points (`curveAt` in the page) |
| `chaos` | 8 | Chance of a random direction flip, 0–100 |
| `edgePause` | 10 | Pause at each end, 0–100 (100 = 0.8 s) |
| `preset` | `Ramp It Up` | Label only |

## Agent access

| Key | Default | Meaning |
|---|---|---|
| `level` | `off` | `off`, `read`, `settings` or `full`: what agents can do over MCP |
| `auth` | `token` | `token` to require `Authorization: Bearer <token>`, or `open` |
| `token` | random | 32 hex characters, made on the cabinet |

The MCP endpoint itself is described in [MCP.md](MCP.md).

## Still to settle on real hardware

1. The encoder's real code. The page assumes 3-bit Gray code across 8 zones.
2. Fonts. The page loads Google Fonts and falls back to system fonts offline; the firmware build can embed subset WOFF2 files instead.
3. Wi-Fi. The cabinet joins the home network so phones can reach it, with its own access point as the fallback.
