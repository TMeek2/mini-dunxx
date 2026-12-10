# Bill of materials

Everything needed to replace the main board, with Amazon examples. Prices are what these listings cost in December 2026; listings change, so treat links as examples and buy equivalent parts anywhere. Several items come in packs, which leaves spares for a second machine.

## Controller and power

| Part | Qty | Why | Example | About |
|---|---|---|---|---|
| ESP32-S3-DevKitC-1 (N8R8), 44-pin | 1, plus a spare | Runs the game, serves the control page over Wi-Fi | [5-pack, B0D93FLZLH](https://www.amazon.com/dp/B0D93FLZLH) | $36 for 5 |
| Screw-terminal breakout for the 44-pin ESP32-S3 | 1 | Lets wires screw in without soldering to the ESP32 | [Freenove, B0CD2512JV](https://www.amazon.com/dp/B0CD2512JV) | $13 |
| Mean Well LRS-150-12 (12V, 12.5A) | 1 | Replaces the power supply that was on the old board | [B00M8TBJLK](https://www.amazon.com/dp/B00M8TBJLK) | $27 |
| 12V-to-5V buck converter, 3A | 1 | Powers the ESP32, sound board and level shifter | [B0BPRV1K6Q](https://www.amazon.com/dp/B0BPRV1K6Q) | $6 |

## Talking to the machine

| Part | Qty | Why | Example | About |
|---|---|---|---|---|
| 8-channel optocoupler board, 12V in, 3.3V out | 1 | Reads coins, start button, basket and position sensors, ticket sense | [B0GGBTTF49](https://www.amazon.com/dp/B0GGBTTF49) | $14 |
| ULN2803A (DIP-18) | 1 | Switches the start lamp, ticket motor and meters | [10-pack, B07W5WRG56](https://www.amazon.com/dp/B07W5WRG56) | $7 |
| SN74HCT245N (DIP-20) | 1 | Raises display signals from 3.3V to 5V; a second one can drive LED strips | [10-pack, B0HP66DHJ5](https://www.amazon.com/dp/B0HP66DHJ5) | $7 |
| BTS7960 H-bridge module | 1 | Drives the hoop motor both ways at any speed | [B00WSN98DC](https://www.amazon.com/dp/B00WSN98DC) | $11 |

A Cytron MD10C is a good alternative motor driver. It uses one PWM pin and one direction pin instead of two PWM pins, so the firmware's motor output changes.

## Sound

| Part | Qty | Why | Example | About |
|---|---|---|---|---|
| DFPlayer Mini (DFRobot) | 1 | Plays MP3s through the original speaker, about 3W | [B089D5NLW1](https://www.amazon.com/dp/B089D5NLW1) | $10 |
| microSD card, 32GB or smaller, FAT32 | 1 | Holds the sound files | Any brand | $5–20 |

For more volume or more speakers, feed the DFPlayer's line output into a small class-D amplifier board.

## Building and wiring supplies

| Part | Qty | Why | Example | About |
|---|---|---|---|---|
| Perfboard | 1 pack | Mounts the chips and modules | [B0G4QTPVZ8](https://www.amazon.com/dp/B0G4QTPVZ8) | $12 |
| DIP sockets, 18 and 20 pin | 1 kit | Chips plug in and swap easily | [B0DJNCKSTY](https://www.amazon.com/dp/B0DJNCKSTY) | $7 |
| Resistor kit (includes 1kΩ) | 1 | DFPlayer serial line | [B0F4P352BB](https://www.amazon.com/dp/B0F4P352BB) | $6 |
| 22 AWG stranded hookup wire | 1 kit | Signal wiring | [B089CQHRDT](https://www.amazon.com/dp/B089CQHRDT) | $13 |
| 18 AWG silicone wire, red and black | 1 | 12V and motor runs | [B07HGTKQ89](https://www.amazon.com/dp/B07HGTKQ89) | $14 |
| Inline blade fuse holders and fuses | 1 set | 10A fuse on the 12V output | [B0F6T8X81M](https://www.amazon.com/dp/B0F6T8X81M) | $9 |
| 12-position barrier strip with jumper bar | 1–2 | Shared +12V and ground rows | [B0BN55WVDB](https://www.amazon.com/dp/B0BN55WVDB) | $13 |
| 5.08mm PCB screw terminals | 1 pack | Wire landings on the perfboard | [B0F228R2Q5](https://www.amazon.com/dp/B0F228R2Q5) | $12 |
| Ferrule crimp kit | 1 | Clean ends on stranded wire in screw terminals | [B0DRJ9CDNG](https://www.amazon.com/dp/B0DRJ9CDNG) | $16 |
| Heat shrink kit | 1 | Insulating joints | [B01MFA3OFA](https://www.amazon.com/dp/B01MFA3OFA) | $8 |
| Lever wire connectors (WAGO 221) | 1 pack | Splices without solder | [B0CJ5QF4Z2](https://www.amazon.com/dp/B0CJ5QF4Z2) | $13 |
| Dupont jumper wires | 1 pack | Bench testing | [B01EV70C78](https://www.amazon.com/dp/B01EV70C78) | $6 |
| Wire number labels | 1 pack | Labeling the cut harness | [B0DKG24CDJ](https://www.amazon.com/dp/B0DKG24CDJ) | $8 |

## Optional

| Part | Why | Example | About |
|---|---|---|---|
| Replacement hoop motor and coupling parts | If the original grinds or slips; see [Hoop motor](hoop-motor.md) | | $55–120 |
| 5" mini basketballs | If balls are missing | [12-pack, B0B6HLNYJ7](https://www.amazon.com/dp/B0B6HLNYJ7) | $14 |
| Digital multimeter | Checking fuses, voltages and continuity | Any | $15–30 |
| 12V addressable LED strip (WS2815) and a second ESP32 running WLED | Light shows | | varies |

## Rough total

| Group | About |
|---|---|
| Controller and power | $80 |
| Machine interface | $40 |
| Sound | $15–30 |
| Supplies | $135 (most are kits with plenty left over) |
| **Required** | **about $275–290** |
| Hoop motor swap, if needed | $55–120 |

Cheaper sources exist outside Amazon: an ESP32-S3 board is about $15 from DigiKey or Mouser, and the Mean Well about $20 from Jameco.
