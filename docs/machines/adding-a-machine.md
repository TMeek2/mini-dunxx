# Adding a machine

The controller in this repo isn't specific to the Mini Dunxx. Most redemption and kiddie arcade games from the 1990s and 2000s are built from the same parts: switches, sensors, lamps, a DC motor, a ticket dispenser, a serial score display and a speaker. If yours has a dead board, you can probably run it with the same five modules.

## 1. Find the manual

Search the maker's parts site, Betson Parts, and the Arcade Museum (KLOV) for the service manual. You need the main board's connector pinout and, ideally, the schematic. Link to it in your profile rather than copying the PDF into this repo.

## 2. List every connector pin

Photograph the old board's connectors. For each pin, write down the signal name from the schematic and where the wire goes in the cabinet. Check each one with a meter.

## 3. Sort pins into blocks

| If the wire goes to | It's a | Connect it to |
|---|---|---|
| A coin switch, button, ticket notch sensor, IR or reflective sensor | Input pulled to ground | Optocoupler input |
| A lamp, solenoid, counter or ticket motor fed from +12V | Low-side load | ULN2803 output |
| A motor that runs both ways | Reversing DC motor | BTS7960 |
| A score or timer display board with data and clock lines | Serial display | 74HCT245, then the ESP32 |
| A speaker | Audio | DFPlayer Mini |
| +12V, +5V or ground | Power | Barrier strips |

Anything that doesn't fit, such as a 24V motor, AC lamps or a display with its own protocol, is worth an issue before you wire it.

## 4. Write the profile

Copy [the template](_template.md) to `docs/machines/<maker>-<model>.md` and fill it in: identification, where the manual lives, the main parts, every connector pin, and your open questions. Add a row to the machines table in [docs/README.md](../README.md).

## 5. Open a pull request

Photos help a lot: the cabinet, the board, each connector, and the label on the motor. Post progress in the [build log](../build-log/) if you're doing a full rebuild.
