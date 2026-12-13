<p align="center"><img src="assets/brand/hero.jpg" width="100%" alt="Mini Dunxx: old body, new brain. The score panel of a lavender kids' basketball arcade cabinet, with a red LED score display, an hourglass timer, 90s cut-paper shapes and a tray of worn mini basketballs."></p>

<h1 align="center">Mini Dunxx</h1>

<p align="center">Bring a 2000s kids' basketball arcade machine back to life with an ESP32-S3.<br>Keep the cabinet, hoop, display, coin door and ticket dispenser. Replace the dead main board. Write your own games.</p>

<p align="center"><a href="https://tmeek2.github.io/mini-dunxx/web/">Try the control page</a> · <a href="https://tmeek2.github.io/mini-dunxx/docs/hardware/wiring-map.html">Wiring map</a> · <a href="docs/build-guide.md">Bench guide</a> · <a href="docs/build-log/">Build log</a></p>

## What this is

The [ICE Mini Dunxx](docs/machines/ice-mini-dunxx.md) is a kids' redemption basketball game from about 2003. Its purple cabinet has a sliding hoop, a score display and a ticket dispenser. When its main board dies, replacement boards are hard to find. This project swaps the board for an ESP32-S3 and reuses the cabinet hardware that passes inspection. The ball gate is gone.

You get:

- **A [bench guide](docs/build-guide.md)** with a USB test sketch, printable [wiring tables](docs/hardware/connections.md) and [perfboard layouts](docs/hardware/perfboards.md).
- **A [parts list](docs/hardware/bill-of-materials.md)** for the Freenove Lite build, including what can wait until installation.
- **A [motor plan](docs/hardware/hoop-motor.md)** for checking the original gearmotor before you buy a replacement.
- **Dunxx HQ**, a control page designed to run on your Wi-Fi once the game firmware is ready. It has a live scoreboard, a hoop radar, a curve editor for the hoop's speed, a top-10 board with arcade initials, a test bench and a full-screen scoreboard for a TV. It runs a demo machine when no cabinet is connected, so you can [try it now](https://tmeek2.github.io/mini-dunxx/web/).
- **Agent access over MCP**, off by default: an assistant on your network can read the machine, change settings or use the test bench, at the level you pick ([web/MCP.md](web/MCP.md)).
- **A [firmware plan](firmware/README.md)**. The game firmware is still unwritten. The bench sketch tests individual circuits.

![The control page in demo mode: scoreboard, hoop radar and play-by-play](docs/images/control-page.jpg)

## Status

| Piece | State |
|---|---|
| Wiring plan | Ready for bench checks. Verify the harness before cutting. |
| On hand | Original modules, LRS-150-12, wire and FNK0091 breakout. Use a bare 44-pin spare for the [USB test](docs/build-guide.md#81-load-the-test-sketch). |
| Ordered separately | Freenove FNK0099 Lite two-pack and [five bench supplies](docs/hardware/bill-of-materials.md#additional-parts-for-the-bench). Check them off on arrival. |
| Control page and protocol | Done ([web/](web/)) |
| Firmware | [Serial tests](docs/hardware/bench-test.md) are available. [Game firmware](firmware/) is still planned. |
| Hoop motor swap | Pending. No replacement motor ordered. |

Progress is posted in the [build log](docs/build-log/).

## Got a different machine?

Many redemption games share switches, lamps, motors and displays. Check each circuit before choosing a driver. Look at [Adding a machine](docs/machines/adding-a-machine.md) to map yours, then send a pull request so the next person doesn't start from scratch.

## Start here

1. Read [Safety](docs/safety.md). The cabinet runs on mains power.
2. Identify your machine and find its service manual ([Mini Dunxx](docs/machines/ice-mini-dunxx.md)).
3. Check what you already have against the [bill of materials](docs/hardware/bill-of-materials.md).
4. Start the [build guide](docs/build-guide.md) with a USB cable. Leave the cabinet unplugged and the motor disconnected.
5. Open [web/index.html](web/index.html) in a browser to see the control page.

## Repository layout

| Path | What's there |
|---|---|
| [docs/](docs/) | Safety, hardware guides, machine profiles, build log |
| [web/](web/) | The control page (one HTML file), its protocol, and tests |
| [firmware/](firmware/) | ESP32-S3 firmware (planned) |
| [assets/](assets/) | Logo, banner, flyer and the art brief ([brand README](assets/brand/README.md)) |
| [AGENTS.md](AGENTS.md) | How AI coding agents should work in this repo |

## Contributing

<img align="right" src="assets/brand/token.png" width="128" alt="A worn brass arcade token stamped MINI DUNXX, GOOD FOR ONE PLAY, with a basketball dropping into a hoop.">

Machine profiles, firmware, photos and corrections are all welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). This repo ships with the [pstack](https://github.com/cursor/plugins/tree/main/pstack) and [tstack](https://github.com/t3dotgg/tstack) agent skills, so Claude Code and Codex follow the same review-and-prove workflow the maintainers use.

<br clear="right">

## License

Code (the control page, firmware, scripts and tests) is under the [MIT License](LICENSE). Docs, diagrams, photos and artwork are under [CC BY 4.0](LICENSE-docs). The artwork in `assets/brand/` and the workbench illustration in `docs/images/` were made with AI image tools and edited by hand; the [brand README](assets/brand/README.md) has the brief and the tools used. The vendored tstack skills in `.claude/skills/` keep their own [MIT license](.claude/skills/LICENSE-tstack).

This is a fan project. It isn't affiliated with or endorsed by Innovative Concepts in Entertainment (ICE), Betson, or Multi Products. "Mini Dunxx" and other product names belong to their owners and are used here only to say which machine the project fits. Service manuals and datasheets aren't copied here; the docs link to where their owners publish them.
