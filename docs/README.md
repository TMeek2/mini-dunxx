# Docs

Start with [a bare board on USB](build-guide.md#81-load-the-test-sketch). Keep the cabinet unplugged. While you wait for the Lite and [five bench supplies](hardware/bill-of-materials.md#additional-parts-for-the-bench), you can trace the harness and assemble [board A](hardware/perfboards.md#board-a). Leave the 44-pin spare out of the FNK0091.

| Doc | What it covers |
|---|---|
| [Safety](safety.md) | Mains power, the moving hoop, the network |
| [Build guide](build-guide.md) | Start on USB. Test modules, trace the harness and bring up the cabinet in stages. |
| [Connections](hardware/connections.md) | Print the fuse, screw, GPIO, IC and harness tables. |
| [Perfboards](hardware/perfboards.md) | Count holes and follow the seven solder plans. |
| [Bench sketch](hardware/bench-test.md) | Run the serial tests without game firmware. |
| [Sources and corrections](hardware/bench-sources.md) | Check part variants and find changes to the earlier plan. |
| [Wiring guide](hardware/wiring.md) | Find the right sheet for a job. |
| [Wiring map](hardware/wiring-map.html) | Trace old plug numbers ([live](https://tmeek2.github.io/mini-dunxx/docs/hardware/wiring-map.html)) |
| [Bill of materials](hardware/bill-of-materials.md) | Parts on hand, ordered supplies, arrival checks and later installation needs |
| [Hoop motor](hardware/hoop-motor.md) | Worn gearmotors: rebuild, replace, or couple a new one |
| [Build log](build-log/) | Progress posts |

## Machines

| Machine | Status |
|---|---|
| [ICE Mini Dunxx](machines/ice-mini-dunxx.md) | Proposed wiring. Harness measurements pending. |

Have another machine? See [Adding a machine](machines/adding-a-machine.md).

## Software

| Doc | What it covers |
|---|---|
| [Control page](../web/README.md) | Running and testing Dunxx HQ |
| [Protocol](../web/PROTOCOL.md) | Messages between the control page and the firmware |
| [Firmware](../firmware/README.md) | The plan for the ESP32-S3 firmware |
