# Adding a machine

Many redemption games share the same kinds of switches, sensors, lamps and motors. Use the [Mini Dunxx parts list](../hardware/bill-of-materials.md) as a reference. Read [Safety](../safety.md) first. Every machine needs its own supply, load and fuse checks.

## 1. Find the manual

Search the maker's parts site, Betson Parts, and the Arcade Museum (KLOV) for the service manual. You need the main board's connector pinout and, ideally, the schematic. Link to it in your profile rather than copying the PDF into this repo.

## 2. List every connector pin

Unplug every power source. Photograph the old board's connectors. For each pin, write down the signal name from the schematic and where the wire goes in the cabinet. Check each one with a meter.

## 3. Sort pins into blocks

| If the wire goes to | Verify first | Possible path after checks |
|---|---|---|
| Coin switch or button | Isolated dry contact and current rating | Verified optocoupler pair, then A to the ESP32 |
| Ticket detector or optical sensor | Supply, polarity, output type and current | [Sensor checks](../build-guide.md#35-measure-basket-and-position-signals), then D if needed, optocoupler and A |
| Lamp or meter | Low-side drive, peak and continuous current, thermal limits | ESP32 through C1 to C2 with COM on the protected load supply |
| Ticket dispenser | Model and command type | [Identify the interface](../build-guide.md#34-identify-the-ticket-dispenser). Leave unknown leads isolated. |
| Reversing motor | Voltage, stall current, stops, clutch and protection | Buffer B to the BTS7960 logic. Keep motor power off during tests. |
| Score or timer display | Logic family, direction and protocol | ESP32 through B (SN74HCT245N) to compatible 5 V inputs |
| Speaker | Impedance, rating and isolation | DFPlayer Mini SPK1 and SPK2, neither grounded |
| Power | Each rail, return path and protection | Separate fused branches and verified DC returns |

Anything that doesn't fit, such as a 24V motor, AC lamps or a display with its own protocol, is worth an issue before you wire it.

## 4. Write the profile

Copy [the template](_template.md) to `docs/machines/<maker>-<model>.md` and fill it in: identification, where the manual lives, the main parts, every connector pin, and your open questions. Add a row to the machines table in [docs/README.md](../README.md).

## 5. Open a pull request

Photos help a lot: the cabinet, the board, each connector, and the label on the motor. Post progress in the [build log](../build-log/) if you're doing a full rebuild.
