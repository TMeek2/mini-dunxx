# Wiring guide

> **Work in progress.** This guide comes from the service manual and hasn't been tested on a running machine yet, and the firmware isn't written. Check every pin with a meter before you cut anything, and follow the [build log](../build-log/) for results.

How the replacement controller is built, and where each wire from the old harness goes. Read [Safety](../safety.md) first. There's also an [interactive version of this map](https://tmeek2.github.io/mini-dunxx/docs/hardware/wiring-map.html) ([source](wiring-map.html)).

## The controller in one picture

```
 mains ─► Mean Well 12V ─► fuse ─► +12V / GND barrier strips ─► 12V→5V converter
                                         │                            │
   old harness wires ──────────────────── ┤                            ▼
                                         │                         ESP32-S3
   switches and sensors ─► 8-ch optocoupler (12V in, 3.3V out) ─────►  inputs
   lamps, ticket motor, meters ◄─ ULN2803 (low-side switches) ◄──────  outputs
   hoop motor ◄─ BTS7960 H-bridge ◄─────────────────────────────────── 2 × PWM
   score display ◄─ 74HCT245 (3.3V → 5V) ◄───────────────────────────── data, clock, enable
   speaker ◄─ DFPlayer Mini (MP3 from microSD) ◄─────────────────────── serial
```

Five building blocks cover nearly every redemption game:

| Block | Handles | Why this part |
|---|---|---|
| Optocoupler board | Coin switches, start button, sensors | Old signals pull a 12V line to ground. The opto board isolates them from the 3.3V ESP32 |
| ULN2803 | Lamps, ticket motor, coin and ticket meters | Eight low-side switches with built-in flyback diodes |
| BTS7960 | DC hoop motor | 43A H-bridge, two PWM pins, direction and speed |
| 74HCT245 | Serial display | Raises 3.3V logic to the 5V the old display board expects |
| DFPlayer Mini | Speaker | Plays MP3s from a microSD card, drives a speaker directly |

Parts and links are in the [bill of materials](bill-of-materials.md).

## Before you cut

1. Photograph each connector on the old board, both sides.
2. Label every wire with its connector and pin, for example `P2-15`.
3. Cut close to the plug. Keep the plugs and the old board.
4. Check each wire with a meter: one probe on the connector pin, the other on the part it should reach (coin switch, lamp, motor).
5. Look for connectors the schematic doesn't show well, such as power in, a rotating light or extra lamps, and document them.

The cut wires go into screw terminals and barrier strips. Crimp ferrules on stranded wire before screwing it down.

## Mini Dunxx: old pins to new terminals

Pin signals come from the [machine profile](../machines/ice-mini-dunxx.md). Pins marked **verify** need a continuity check first.

### P2: coin door (15 pins)

| Pin | Signal | Goes to |
|---|---|---|
| 1 | Ticket counter − | ULN2803 output 3 (pin 16) |
| 2 | Coin counter − | ULN2803 output 4 (pin 15) |
| 3 | Start lamp | ULN2803 output 1 (pin 18) |
| 4, 5 | +12V | +12V barrier strip |
| 6, 13 | Ground | Ground barrier strip |
| 7 | Speaker + | DFPlayer SPK1 |
| 8 | Key (no wire) | — |
| 9 | Ticket sense | Optocoupler input 4 |
| 10 | Speaker − | DFPlayer SPK2 |
| 11 | Ticket motor | ULN2803 output 2 (pin 17) |
| 12 | Start button | Optocoupler input 3 |
| 14 | Coin 2 | Optocoupler input 2 |
| 15 | Coin 1 | Optocoupler input 1 |

### P3: basket and hoop (12 pins)

| Pin | Signal | Goes to |
|---|---|---|
| 1, 2 | Hoop motor + | BTS7960 M+ (both wires together) |
| 3, 4 | Hoop motor − | BTS7960 M− (both wires together) |
| 5 | Basket sense | Optocoupler input 5 |
| 6, 9 | **verify**: probably the ball gate | Leave unconnected, tape the ends |
| 7 | +12V for the sensors | +12V barrier strip |
| 8 | Position RE1 | Optocoupler input 6 |
| 10 | Ground | Ground barrier strip |
| 11 | Position RE2 | Optocoupler input 7 |
| 12 | Position RE3 | Optocoupler input 8 |

### P4: display (6 pins)

| Pin | Signal | Goes to |
|---|---|---|
| 1 | Data | 74HCT245 B1 (pin 18) |
| 2 | Enable | 74HCT245 B3 (pin 16) |
| 3 | **verify**: "BALL BUTTONS" | Leave unconnected until you know what it is |
| 4 | Clock | 74HCT245 B2 (pin 17) |
| 5 | +12V | +12V barrier strip |
| 6 | Ground | Ground barrier strip |

## Power

| From | To |
|---|---|
| Original power cord, through the cabinet switch: hot, neutral, ground | Mean Well L, N and ground screw. **Set the Mean Well's input switch to match your mains (115V or 230V) first** |
| Mean Well V+ | 10A inline fuse, then the +12V barrier strip |
| Mean Well V− | Ground barrier strip |
| +12V and ground strips | 12V-to-5V converter input, BTS7960 B+ and B−, ULN2803 COM (pin 10) and GND (pin 9), optocoupler input COM (+12V) |
| 5V converter output | ESP32 5V pin, DFPlayer VCC, 74HCT245 VCC (pin 20) and DIR (pin 1), BTS7960 VCC, R_EN and L_EN |
| Ground strip | Every module's ground. **Everything shares one ground** |

## ESP32-S3 pin map

For an ESP32-S3-DevKitC-1. Avoid GPIO 0, 3, 45 and 46 (strapping pins), 19 and 20 (USB), and 35 to 37 (used by the PSRAM on N8R8 modules). GPIO 38 drives the RGB LED on newer DevKitC boards, so display data uses GPIO 21.

| GPIO | Connects to | Signal |
|---|---|---|
| 4 | Optocoupler output 1 | Coin 1 |
| 5 | Optocoupler output 2 | Coin 2 |
| 6 | Optocoupler output 3 | Start button |
| 7 | Optocoupler output 4 | Ticket sense |
| 15 | Optocoupler output 5 | Basket sense |
| 16 | Optocoupler output 6 | Position RE1 |
| 17 | Optocoupler output 7 | Position RE2 |
| 18 | Optocoupler output 8 | Position RE3 |
| 8 | ULN2803 input 1 (pin 1) | Start lamp |
| 9 | ULN2803 input 2 (pin 2) | Ticket motor |
| 10 | ULN2803 input 3 (pin 3) | Ticket counter |
| 11 | ULN2803 input 4 (pin 4) | Coin counter |
| 12 | BTS7960 RPWM | Hoop motor, one direction |
| 13 | BTS7960 LPWM | Hoop motor, other direction |
| 21 | 74HCT245 A1 (pin 2) | Display data |
| 39 | 74HCT245 A2 (pin 3) | Display clock |
| 40 | 74HCT245 A3 (pin 4) | Display enable |
| 41 | 1kΩ resistor, then DFPlayer RX | Sound commands |
| 3V3 | Optocoupler output-side VCC | |

## Module notes

**Optocoupler board (8 channel, 12V to 3.3V).** The old signals are switches or sensors that pull the wire to ground. Wire the input side as common anode: input COM to +12V, each input terminal to its old wire. Power the output side from the ESP32's 3.3V. Boards like the DST-1R8P-N have a jumper or label for the common anode (NPN) setting.

**ULN2803 (DIP-18).** Pins 1 to 8 are inputs, 9 is ground, 10 is COM (to +12V; it clamps coil kickback), and 11 to 18 are outputs. Output 1 is pin 18, output 2 is pin 17, and so on. Each output pulls its load to ground; the load's other side already gets +12V through the harness. Driven from a 3.3V pin, each channel switches up to about 300mA reliably. Measure the start lamp and ticket motor current; for more, put two channels in parallel or use a logic-level MOSFET.

**74HCT245 (DIP-20).** Pin 1 (DIR) to 5V so signals flow A to B. Pin 19 (OE) to ground. Pin 10 to ground, pin 20 to 5V. A1 to A3 (pins 2 to 4) come in from the ESP32; B1 to B3 (pins 18, 17, 16) go out to the display. Tie unused A inputs (pins 5 to 9) to ground.

**BTS7960.** M+ and M− to the hoop motor. B+ and B− to 12V and ground. Logic side: VCC to 5V, GND to ground, R_EN and L_EN to 5V, RPWM and LPWM to the two PWM pins. R_IS and L_IS can stay unconnected; wiring them to an ADC pin later would let the firmware see motor current and detect jams.

**DFPlayer Mini.** VCC to 5V, GND to ground, RX through a 1kΩ resistor from the ESP32, SPK1 and SPK2 to the speaker. Neither speaker wire goes to ground. The card must be 32GB or smaller, formatted FAT32. Put the sounds in a folder named `mp3` as `0001.mp3`, `0002.mp3` and so on; the soundboard track numbers in the control page match. If you hear hiss, add a 100µF capacitor across VCC and GND.

## Check before power-up

1. **Position sensor outputs.** With 12V on P3 pin 7, measure RE1, RE2 and RE3 against ground while turning the hoop by hand. 0V to 12V, or 0V to floating, works with the common-anode optocoupler wiring above. If they swing 0V to 5V, stop: the optocoupler's input resistors are sized for 12V and its COM is shared by all eight channels, so don't just move COM to 5V. Those three need a 5V input stage, such as a 5V optocoupler board, a voltage divider, or a level shifter. Open an issue with your readings.
2. **Start lamp.** Confirm one side of the lamp gets +12V from the harness. If not, give it a +12V feed.
3. **First power-up.** Load test code only (the firmware's bring-up steps; see [firmware/README.md](../../firmware/README.md)). Bring up one part at a time: power rails, inputs, start lamp, sound, display, ticket dispenser, then the hoop motor at low speed.

## Adapting this to another machine

Sort every wire on your machine's connectors into one of the blocks above: a switch or sensor goes to the optocoupler, a lamp, coil or small motor goes to the ULN2803, a reversing DC motor goes to the BTS7960, a serial display goes to the 74HCT245, and a speaker goes to the DFPlayer. Then write it up as a machine profile. See [Adding a machine](../machines/adding-a-machine.md).
