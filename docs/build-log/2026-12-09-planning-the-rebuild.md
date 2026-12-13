# Identifying the machine and planning the rebuild

> **December 12 update.** This post records the first plan. Use the [current wiring sheets](../hardware/connections.md) and [parts list](../hardware/bill-of-materials.md) at the bench. The basket signal must never see 12 V. Leave the unmarked dispenser and motor disconnected.

We picked up a used ICE Mini Dunxx with a failing main board. The ball gate was already gone, and the hoop motor grinds.

![The controller parts laid out on cosmic arcade carpet: ESP32-S3 board, optocoupler board, BTS7960 motor driver, DFPlayer MP3 module, power supply, chips, wires, a mini basketball, a multimeter, tokens and a strip of tickets.](../images/workbench.jpg)

*An illustration made with AI image tools, not a photo of our bench. Real photos come when the parts arrive.*

## What it is

The cabinet had no obvious date. The service manual (ICEDOC MD9001 Rev A) is dated August 2003 and calls the game ICE's newest, so the machine is from about 2003. One online listing said 1995, which doesn't fit. The manual gave us a starting point for tracing the connectors. See the [machine profile](../machines/ice-mini-dunxx.md).

## The original plan

Replace the HP2001X main board with an ESP32-S3 and keep everything else: coin door, start button and lamp, ticket dispenser, speaker, score display, basket sensor, hoop position sensor and the hoop itself.

- An optocoupler board reads switches and sensor signals after their voltage checks.
- Drivers switch the lamp and meters. The dispenser needs identification first.
- A BTS7960 drives the hoop motor. Unlike the old board's fixed 50% duty, the new one can change speed and direction mid-game.
- A 74HCT245 raises signals to 5 V for a compatible display.
- A DFPlayer Mini plays sounds through the original speaker.
- A Mean Well 12V supply replaces the supply that was built into the old board.

The full plan is in the [wiring guide](../hardware/wiring.md) and the [bill of materials](../hardware/bill-of-materials.md). The first estimate was a little under $300. It predates the second controller choice and extra supplies.

## The hoop motor

The original is a Multi Products 973 DC motor on a 9000-series gearbox. It grinds and has play in the output shaft, which points to worn gears rather than a bad motor. We found no reports of anyone upgrading this motor, so we designed a coupled replacement: a new 40 RPM gearmotor joined to the original clutch through a stub shaft and bearing. Details are in [Hoop motor](../hardware/hoop-motor.md).

## Next

1. Parts arrive.
2. Measure the hoop shaft, mounting holes and sensor voltages.
3. Bring up the controller one part at a time.
