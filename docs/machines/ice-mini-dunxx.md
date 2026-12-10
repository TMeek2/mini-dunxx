# ICE Mini Dunxx

A kids' redemption basketball game by Innovative Concepts in Entertainment (ICE), Clarence, New York. The cabinet is purple with green, orange, pink and yellow accents. The hoop slides side to side on a geared motor, and players score as many baskets as they can before time runs out, then collect tickets.

## Identify it

| | |
|---|---|
| Maker | Innovative Concepts in Entertainment (ICE) |
| Game part number | MD1000X |
| Year | About 2003. The service manual, Rev A, is dated 7 August 2003 and calls the game ICE's "newest member" of the line. Some resale listings say 1995; that's wrong. |
| Service manual | ICEDOC MD9001 Rev A |
| Related games | Full Court Frenzy shares the hoop position encoder board and motor family |

## Photos

Photos of the cabinet, the old board and each connector are coming in the [build log](../build-log/). If you have a Mini Dunxx, photos of yours are welcome; open an issue or a pull request.

## Where to get the manual and parts

The manual and datasheets aren't copied into this repo. Get them from their publishers:

| What | Where |
|---|---|
| Service manual (PDF) | [Betson Parts](https://www.betsonparts.com/service-manual/innovative-concepts-mini-dunxx-service-manual.html) or [ICE parts store](https://parts.icegame.com/products/service-manual-mini-dunxx-md9001) |
| ICE parts and service | [parts.icegame.com](https://parts.icegame.com/), phone (716) 759-0360 |
| Original hoop motor (BB2009) | [ICE](https://parts.icegame.com/products/motor-3270-rotary-bb2009), [Betson](https://www.betsonparts.com/amusement-redemption/motor-mini-dunxx.html) |
| Hoop gearmotor maker | [Multi Products 9000 DC series](https://www.multiproducts.com/custom-motor/model-9000-dc/), [9000 gearbox spec sheet](https://www.multiproducts.com/wp-content/uploads/2021/05/9000-Series-Gearbox-Spec-Sheet.pdf), [DC gearmotor data sheet](https://www.multiproducts.com/wp-content/uploads/2021/05/DC-Gearmotors-Product-Data-Sheet_v2.pdf) |
| Game history | [Arcade Museum (KLOV)](https://www.arcade-museum.com/Arcade/mini-dunxx) |

## Main parts

| Part | ICE number | Notes |
|---|---|---|
| Main board | HP2001X | The part this project replaces |
| Display board | HP2000X | Kept. Driven over a 3-wire serial link (data, clock, enable) at 5V logic |
| Hoop position encoder board | BB2014X | Kept. Three outputs (RE1 to RE3) read a reflective decal |
| Encoder decal | HP7010 | Replace if scratched or peeling |
| Hoop clutch | BB1034 | Kept. Slips when someone grabs the hoop |
| Hoop motor | BB2009, "MOTOR (3270) ROTARY" | A Multi Products 973 DC motor on a 9000-series parallel-shaft gearbox. Often worn by now; see [Hoop motor](../hardware/hoop-motor.md) |
| Basket sensor board | | IR emitter (555 driven) and GP1U52X receivers, with a 74LS05 open-collector output. 3-pin connector: ground, signal, 12V |
| Fuses | | Three, all slow-blow (MDQ type). Don't swap in fast-blow fuses |

The original board ran the hoop motor at a fixed 50% duty cycle. The new controller can vary speed and direction during a game.

Some machines had a ball gate that released balls when a game started. Many have lost it. This project leaves it out; the P3 gate pins stay unconnected.

## Connectors on the old main board

From the main board schematic on page 19 of the manual. The scan is blurry, so pins marked **verify** need a continuity check before you rely on them. Where each pin goes on the new controller is in the [wiring guide](../hardware/wiring.md).

### P2: coin door (15 pins)

| Pin | Signal |
|---|---|
| 1 | Ticket counter − |
| 2 | Coin counter − |
| 3 | Start lamp |
| 4, 5 | +12V |
| 6 | Ground |
| 7 | Speaker + |
| 8 | Key (no wire) |
| 9 | Ticket sense |
| 10 | Speaker − |
| 11 | Ticket motor |
| 12 | Start button |
| 13 | Ground |
| 14 | Coin 2 |
| 15 | Coin 1 |

### P3: basket and hoop (12 pins)

| Pin | Signal |
|---|---|
| 1, 2 | Hoop motor + |
| 3, 4 | Hoop motor − |
| 5 | Basket sense |
| 6, 9 | "MARK" ± (**verify**; probably the ball gate) |
| 7 | +12V (basket and position sensors) |
| 8 | Position RE1 |
| 10 | Ground |
| 11 | Position RE2 |
| 12 | Position RE3 |

### P4: display (6 pins)

| Pin | Signal |
|---|---|
| 1 | Data |
| 2 | Enable |
| 3 | "BALL BUTTONS" (**verify**) |
| 4 | Clock |
| 5 | +12V |
| 6 | Ground |

## Open questions

Help answering these is welcome. Open an issue or a pull request.

1. The code the position encoder outputs on RE1 to RE3. The control page assumes 3-bit Gray code across 8 zones until someone probes a real board.
2. What P4 pin 3, "BALL BUTTONS", connects to.
3. The display board's protocol: the chips on HP2000X and the bit order it expects.
4. Whether RE1 to RE3 swing 0–12V or 0–5V. The basket sensor board has its own 7805, so the encoder board may too.
