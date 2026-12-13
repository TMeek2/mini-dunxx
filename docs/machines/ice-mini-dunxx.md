# ICE Mini Dunxx

A kids' redemption basketball game by Innovative Concepts in Entertainment (ICE), Clarence, New York. The cabinet is purple with green, orange, pink and yellow accents. The hoop slides side to side on a geared motor, and players score as many baskets as they can before time runs out, then collect tickets.

For the rebuild, start with the [parts on hand and later orders](../hardware/bill-of-materials.md). The cabinet controller is a 40-pin Freenove FNK0099 Lite in the FNK0091. You can [test a bare 44-pin spare on USB](../build-guide.md#81-load-the-test-sketch) while you wait. Keep the cabinet unplugged.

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
| ICE parts and service | [parts.icegame.com](https://parts.icegame.com/) |
| Original hoop motor (BB2009) | [ICE](https://parts.icegame.com/products/motor-3270-rotary-bb2009), [Betson](https://www.betsonparts.com/amusement-redemption/motor-mini-dunxx.html) |
| Hoop gearmotor maker | [Multi Products 9000 DC series](https://www.multiproducts.com/custom-motor/model-9000-dc/), [9000 gearbox spec sheet](https://www.multiproducts.com/wp-content/uploads/2021/05/9000-Series-Gearbox-Spec-Sheet.pdf), [DC gearmotor data sheet](https://www.multiproducts.com/wp-content/uploads/2021/05/DC-Gearmotors-Product-Data-Sheet_v2.pdf) |
| Game history | [Arcade Museum (KLOV)](https://www.arcade-museum.com/Arcade/mini-dunxx) |

## Main parts

| Part | ICE number | Notes |
|---|---|---|
| Main board | HP2001X | Removed with its AC fuse and both DC fuses. Follow [5.1](../build-guide.md#51-have-the-ac-section-installed-and-checked) before wall power. |
| Display board | HP2000X | Keep P4 unplugged until you verify its supply, logic levels and protocol. Test B's data, clock and enable outputs unloaded. |
| Hoop position encoder board | BB2014X | Kept. Three outputs (RE1 to RE3) read a reflective decal |
| Encoder decal | HP7010 | Replace if scratched or peeling |
| Hoop clutch | BB1034 | Kept. Slips when someone grabs the hoop |
| Hoop motor | BB2009, "MOTOR (3270) ROTARY" | A Multi Products 973 DC motor on a 9000-series parallel-shaft gearbox. Often worn by now; see [Hoop motor](../hardware/hoop-motor.md) |
| Basket sensor board | | The 12 V feed powers the board. The 74LS05 open collector on **P3-5** goes to D.2 only after [measurement](../build-guide.md#35-measure-basket-and-position-signals). Never pull this signal to 12 V. |
| Fuses | | Original MDQ ratings apply to the original board. Use the [new fuse schedule](../hardware/connections.md#fuses) for the LRS-150-12 and DIANN converter. |

The original board ran the hoop motor at a fixed 50% duty cycle. The replacement motor is still pending. Leave F5 out. Keep motor power disconnected for every diagnostic test.

Some machines had a ball gate that released balls when a game started. Many have lost it. This project leaves it out; the P3 gate pins stay unconnected.

## Connectors on the old main board

These are tracing hints from the scan on page 19. With all power disconnected, check **every cavity** against its far end before cutting. Record the wire colors and readings on the [harness worksheet](../hardware/connections.md#harness). Use the [build guide](../build-guide.md#3-identify-the-harness) to qualify the loads.

### P2: coin door (15 pins)

| Pin | Signal |
|---|---|
| 1 | Ticket counter − |
| 2 | Coin counter − |
| 3 | Start lamp |
| 4, 5 | +12V |
| 6 | Ground |
| 7 | Speaker +, keep isolated from ground |
| 8 | Key (no wire) |
| 9 | Ticket sense, isolate until [3.4](../build-guide.md#34-identify-the-ticket-dispenser) |
| 10 | Speaker −, keep isolated from ground |
| 11 | Dispenser command, type unknown. Leave the unmarked dispenser disconnected. |
| 12 | Start button |
| 13 | Ground |
| 14 | Coin 2, if present |
| 15 | Coin 1 |

### P3: basket and hoop (12 pins)

| Pin | Signal |
|---|---|
| 1, 2 | Motor pair A, verify and park separately |
| 3, 4 | Motor pair B, verify and park separately |
| 5 | Basket signal to D.2, **never 12 V** |
| 6, 9 | Unused. Trace and insulate each end. |
| 7 | Sensor supply, verify 12 V compatibility before fitting F3 |
| 8 | Position RE1 |
| 10 | Ground |
| 11 | Position RE2 |
| 12 | Position RE3 |

### P4: display (6 pins)

| Pin | Signal |
|---|---|
| 1 | Data |
| 2 | Enable |
| 3 | Unknown auxiliary line. Leave isolated. |
| 4 | Clock |
| 5 | +12V |
| 6 | Ground |

## Open questions

Help answering these is welcome. Open an issue or a pull request.

1. The code the position encoder outputs on RE1 to RE3. The control page assumes 3-bit Gray code across 8 zones until someone probes a real board.
2. What P4 pin 3, "BALL BUTTONS", connects to.
3. The display board's protocol: the chips on HP2000X and the bit order it expects.
4. The levels, polarity and drive current on RE1 to RE3. Measure each output independently.
5. The dispenser model, supply, detector output and command type. Do not infer these from the connector.
