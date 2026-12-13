# Perfboard drilling and solder sheets

Use these during [phase 2](../build-guide.md#2-build-the-perfboards). Keep the [electrical tables](connections.md) open. Each drawing shows the **component side**. The jumpers go on the reverse. Count the holes on the board. Do not drill through a printout.

[Stock](#stock) · [A](#board-a) · [B and C1](#buffers) · [C2 and D](#sinks) · [E and F](#auxiliary) · [Inspection](#inspection)

## Stock

Start with passive board A using the original supplies. From the [ordered assortments](bill-of-materials.md#additional-parts-for-the-bench), set aside two 100 nF ceramics marked 104 for B and C1. Use the 100 µF 16 V electrolytic on E and the 470 µF 16 V one on F. Match the footprint before soldering.

The [matching kit listing](https://www.amazon.ca/dp/B0G4QTPVZ8) shows five sizes. The grid counts below come from the product photo. They exclude elongated end pads and mounting holes. Check the boards in your hand. Do not assume the printed numbering matches.

| Size | Regular holes pictured, across × down | Use | Left over |
|---|---|---|---|
| 70 × 90 mm | 26 × 31 | Spare | 1 |
| 50 × 70 mm | 18 × 24 | B, F | 0 |
| 40 × 60 mm | 14 × 20 | A, C1, C2, D | 1 |
| 30 × 70 mm | 10 × 24 | E | 1 |
| 20 × 80 mm | 6 × 28 | Fit test or spare | 5 before tests |

| Board | 2-pole sets | 3-pole sets | 4-pole sets | 5-pole sets |
|---|---|---|---|---|
| A | 0 | 0 | 2 | 0 |
| B | 2 | 1 | 0 | 0 |
| C1 | 0 | 0 | 0 | 0 |
| C2 | 0 | 0 | 0 | 1 |
| D | 0 | 0 | 0 | 1 |
| E | 1 | 1 | 0 | 0 |
| F | 4 | 2 | 0 | 0 |
| Used | 7 | 4 | 2 | 2 |
| Spare | 1 | 3 | 1 | 0 |

Use the **5.08 mm** green plug and base sets. The smaller 2.54 mm blocks in the board kit are different. Sort out 18 × 10 kΩ for A, B and C1, one 1 kΩ for A and up to five 1 kΩ for D. Leave enough 1 kΩ and 2.2 kΩ parts for test loads. Use two 100 nF ceramic capacitors, one 100 µF and one 470 µF radial electrolytic, both 16 V. Reserve two 20-pin and two 18-pin narrow DIP sockets.

### 2.0 Prepare each board

**Parts**. Ruler, meter, scrap board, marker, insulated hookup wire, soldering tools, block sets, drill and eye protection.

1. Put the long dimension vertically. Mark the first regular round hole at upper left A1. Columns go A to Z, rows go down. Use every letter, including I and O. Mark the same corner on the back. Check adjacent pads for **no** continuity. Stripboard with connected rows will short this plan. If the regular grid is short, transfer the whole pattern to a larger spare. Keep the same origin and check the edge clearance.
2. Count 2.54 mm per space. A 5.08 mm base uses alternate holes. Seat only the base. Plug the removable screw half into it for clearance testing. Face the wire entries toward the nearest long edge. Unplug it for soldering. Number each group **top down**.
3. Test a spare pad. The [terminal drawing](https://www.amazon.com/dp/B0F228R2Q5) shows a 1 mm square tail and a 1.60 mm drilled hole. If needed, clamp a bare board to scrap wood and drill **only the base holes** to the required size. Wear eye protection and control fiberglass dust. Never force the pins or drill a populated board. Inspect both faces. Remove loose copper. Reject a cracked board or a damaged neighboring pad.
4. At each named **keeper**, solder a short formed copper link through the intact adjacent hole and around the base tail on the underside. Solder the wrap to the tail. It is the electrical connection even if the drilled pad lost its copper. Use the keeper for the outgoing wire. Restrain the connector body and cable mechanically. If it rocks or an adjacent pad lifts, stop and use a board with suitable plated holes or a supported terminal carrier.
5. Read a chain such as `D3 → E3 → I4` as two insulated point-to-point links. Strip only at the pads. Connect multiple leads at a pad on the solder side. Do not force several strands through one hole. A resistor **between** two named holes is a component, never bridge those holes with wire. The two faces of a plated hole are one node.
6. Use 22 AWG for logic, short 18 AWG copper for the power runs on F. Lay a heavy wire flat on the solder side if the hole is too small. Anchor it independently. Keep exposed copper only at the named pads. A continuous bus wire may serve several taps. Do not make current paths from solder alone.

```text
                 FRONT                         BACK, flipped sideways
                  top                                  top
             A B C D E F ...                    ... F E D C B A
           1 o o o o o o                          o o o o o o 1
           2 o o o o o o                          o o o o o o 2
           3 o o 1 k o o   C3 screw base          o o k=1 o o 3
           4 o o o o o o                          o o o o o o 4
           5 o o 2 k o o   C5 screw base          o o k=2 o o 5
                 ↑ ↑                                  ↑ ↑
                pin keeper                     keeper   pin
```

**Check before moving on**. A sample base plugs in without strain. Its pin connects to the keeper only. The adjacent screw is isolated. Dry fit all parts and check USB, screw access, standoffs and covers before drilling the real boards.

## Board A

### 2.1 Passive input and audio strip

**Parts**. One 40 × 60 mm board, two four-way bases, eight 10 kΩ resistors, one 1 kΩ resistor and wire. The controller plugs into the FNK0091. Only passive parts go on A.

![A. Eight pull-ups, opto supply and serial resistor](layouts/a.svg)

1. Fit bases A1 and A2. Leave their mating plugs loose. Wire one white lead from each N-column signal pad to its numbered [FNK0091 terminal](connections.md#carrier). Do not put two wires in the same screw.
2. Fit R1 through R8 from F to J at rows **3, 5, 7, 9, 12, 14, 16, 18**. Each is 10 kΩ. Their J ends share 3.3 V. Run the 3.3 V supply into J1 from the L01 screw. Run N1 to opto VCC. The opto ground comes separately from F.
3. Fit R9, 1 kΩ, between F20 and J20. Link B20 to F20 and J20 to N20. Insulate the serial pair from the 3.3 V bus. These two J-column nets must remain separate.
4. Use one short insulated wire for each named breakout lead. Solder at the board and ferrule the end at the screw if that clamp permits. L and R in the lead names refer to the left and right **breakout** rows. The number in parentheses is the actual printed label.

| Plug | Base pins, top down | Keepers, same order |
|---|---|---|
| A1 | C3, C5, C7, C9 | D3, D5, D7, D9 |
| A2 | C12, C14, C16, C18 | D12, D14, D16, D18 |

| Net | Solder links in order |
|---|---|
| 3V3 | N1 → J1 → J3 → J5 → J7 → J9 → J12 → J14 → J16 → J18 |
| GPIO4 | D3 → F3 → N3 |
| GPIO5 | D5 → F5 → N5 |
| GPIO6 | D7 → F7 → N7 |
| GPIO7 | D9 → F9 → N9 |
| GPIO15 | D12 → F12 → N12 |
| GPIO16 | D14 → F14 → N14 |
| GPIO17 | D16 → F16 → N16 |
| GPIO18 | D18 → F18 → N18 |
| GPIO41 | B20 → F20 |
| Player RX | J20 → N20 |

| Solder pad | External lead to | Solder pad | External lead to |
|---|---|---|---|
| J1 | L01 (3V3) | N1 | Opto VCC |
| N3 | L03 (4) | N5 | L04 (5) |
| N7 | L05 (6) | N9 | L06 (7) |
| N12 | L07 (15) | N14 | L08 (16) |
| N16 | L09 (17) | N18 | L10 (18) |
| B20 | R06 (41) | N20 | E2.3 |

**Check before moving on**. With the FNK0091 and opto disconnected, each input screw measures about 10 kΩ to N1 and about 20 kΩ to its neighbor. B20 to N20 measures 1 kΩ. J18 to J20 must be open. Check each N-column signal to its matching removable screw.

## Buffers

### 2.2 B and C1

**Parts**. B on 50 × 70 mm, C1 on 40 × 60 mm, two DIP-20 sockets and two SN74HCT245Ns, ten 10 kΩ resistors, two 100 nF capacitors, three bases for B.

1. On both boards put the notch at the top. Pin 1 goes in H6. Pins 1 through 10 run **down H6 to H15**. Pins 11 through 20 run **up K15 to K6**. Leave I and J between the rows. Verify the socket and IC notch separately.
2. Fit a 100 nF ceramic at **K5 and M5** on each board. Run short links from K5 to pin 20 and M5 to pin 19. Pin 19 must also have a short ground link to pin 10. Keep this loop short and close to the chip.
3. On B fit R1 to R6 from **B7 to F7** through **B12 to F12**, one resistor per row. On C1 use R1 to R4 from **B7 to F7** through **B10 to F10** only. All are 10 kΩ to return. The links below ground unused inputs. Leave unused output pins open.
4. Bring the named leads in at the blue rings. Solder one end there and use the [connection sheet](connections.md#buffers) for the other. On B, link pins 7 and 8 **only on the input side**.

#### B

![B. Display and bridge buffer with seven independent outputs](layouts/b.svg)

| Plug | Base pins, top down | Keepers, same order |
|---|---|---|
| B.P | P3, P5, P7 | O3, O5, O7 |
| B.R | P11, P13 | O11, O13 |
| B.L | P17, P19 | O17, O19 |

| Net | Solder links in order |
|---|---|
| 5V | F3 → H6 → K6 → K5 |
| Return | F17 → H15 → K7 → M5 |
| Unused | H15 → H14 |
| R17 (21) | A7 → B7 → H7 |
| R08 (39) | A8 → B8 → H8 |
| R07 (40) | A9 → B9 → H9 |
| L17 (12) | A10 → B10 → H10 |
| L18 (13) | A11 → B11 → H11 |
| L19 (14) | A12 → B12 → H12 |
| Pull-downs | F17 → F12 → F11 → F10 → F9 → F8 → F7 |
| Enable | H12 → H13 |
| Data | K8 → O3 |
| Clock | K9 → O5 |
| Display enable | K10 → O7 |
| RPWM | K11 → O11 |
| LPWM | K12 → O17 |
| R_EN | K13 → O13 |
| L_EN | K14 → O19 |

| Solder pad | External lead to | Solder pad | External lead to |
|---|---|---|---|
| F3 | F +5 V | F17 | F return |
| A7 | R17 (21) | A8 | R08 (39) |
| A9 | R07 (40) | A10 | L17 (12) |
| A11 | L18 (13) | A12 | L19 (14) |

#### C1

![C1. Load buffer with four inputs and four output leads](layouts/c1.svg)

| Net | Solder links in order |
|---|---|
| 5V | F3 → H6 → K6 → K5 |
| Return | F17 → H15 → K7 → M5 |
| Unused | H15 → H14 → H13 → H12 → H11 |
| L11 (8) | A7 → B7 → H7 |
| L14 (9) | A8 → B8 → H8 |
| L15 (10) | A9 → B9 → H9 |
| L16 (11) | A10 → B10 → H10 |
| Pull-downs | F17 → F10 → F9 → F8 → F7 |
| Load 1 | K8 → M8 |
| Load 2 | K9 → M9 |
| Load 3 | K10 → M10 |
| Load 4 | K11 → M11 |

| Solder pad | External lead to | Solder pad | External lead to |
|---|---|---|---|
| F3 | F +5 V | F17 | F return |
| A7 | L11 (8) | A8 | L14 (9) |
| A9 | L15 (10) | A10 | L16 (11) |
| M8 | C2 B6 | M9 | C2 B7 |
| M10 | C2 B8 | M11 | C2 B9 |

**Check before moving on**. With sockets empty and cables free, each signal input measures about 10 kΩ to pin 10. B pins 7 and 8 share one pull-down. On C1, stop the ground links at H11. H10 is the coin meter input. Check H10 to H11 for about 10 kΩ with no chip fitted. A short means stop. Pins 1 and 20 have continuity. Pins 10 and 19 have continuity. Confirm 5 V and 0 V as in [2.2](../build-guide.md#22-build-the-two-5-v-buffers) before installing chips.

## Sinks

### 2.3 C2 and D

**Parts**. Two 40 × 60 mm boards, two DIP-18 sockets, two ULN2803APGs, two five-way plugs and up to five 1 kΩ resistors.

1. On both boards put the notch up. Pins 1 through 9 run down **F6 to F14**. Pins 10 through 18 run up **I14 to I6**. Leave G and H empty under the chip. Keep the chips out until you finish testing the wiring.
2. On C2 land the four wires from C1. The fifth screw is a covered test point connected to fused door positive. Never connect a fifth load to it.
3. On D the five optional 1 kΩ parts run **J4 to N4, J6 to N6, J8 to N8, J10 to N10, J12 to N12**. Fit R2 for the verified open-collector basket. Fit any other resistor only when [the signal test](../build-guide.md#35-measure-basket-and-position-signals) calls for a pull-up. The J end is signal. The N end is +5 V. Leave unused resistor positions open. Do not jumper across them.
4. If bypassing a D channel, remove its pull-up, leave its input terminal empty, link that chip input to F14 and omit its wire to the opto. The N-column **odd** rows go to the opto. The **even** rows carry the pull-up supply.

#### C2

![C2. Four load outputs and a fused clamp rail](layouts/c2.svg)

| Plug | Base pins, top down | Keepers, same order |
|---|---|---|
| C2 | L4, L6, L8, L10, L12 | K4, K6, K8, K10, K12 |

| Net | Solder links in order |
|---|---|
| Return | B14 → F14 → F13 → F12 → F11 → F10 |
| Clamp | K16 → I14 → K12 |
| IN1 | B6 → F6 |
| OUT1 | I6 → K4 |
| IN2 | B7 → F7 |
| OUT2 | I7 → K6 |
| IN3 | B8 → F8 |
| OUT3 | I8 → K8 |
| IN4 | B9 → F9 |
| OUT4 | I9 → K10 |

| Solder pad | External lead to | Solder pad | External lead to |
|---|---|---|---|
| B14 | F return | K16 | F door + |
| B6 | C1 M8 | B7 | C1 M9 |
| B8 | C1 M10 | B9 | C1 M11 |

#### D

![D. Sensor inputs, five conditional pull-up positions and five opto wires](layouts/d.svg)

| Plug | Base pins, top down | Keepers, same order |
|---|---|---|
| D | C4, C6, C8, C10, C12 | D4, D6, D8, D10, D12 |

| Net | Solder links in order |
|---|---|
| Return | B14 → F14 → F13 → F12 → F11 |
| Clamp | K16 → I14 |
| IN1 | D4 → F6 → J4 |
| OUT1 | I6 → N5 |
| IN2 | D6 → F7 → J6 |
| OUT2 | I7 → N7 |
| IN3 | D8 → F8 → J8 |
| OUT3 | I8 → N9 |
| IN4 | D10 → F9 → J10 |
| OUT4 | I9 → N11 |
| IN5 | D12 → F10 → J12 |
| OUT5 | I10 → N13 |
| Pull-ups | N16 → N12 → N10 → N8 → N6 → N4 |

| Solder pad | External lead to | Solder pad | External lead to |
|---|---|---|---|
| B14 | F return | K16 | F sensor + |
| N5 | Opto 4− | N7 | Opto 5− |
| N9 | Opto 6− | N11 | Opto 7− |
| N13 | Opto 8− | N16 | F +5 V |

**Check before moving on**. Pin 9 goes to return. Pin 10 goes only to its clamp feed. Before inserting D, measure 1 kΩ from D.2 to N16 for a fitted basket resistor and open circuit from D.2 to K16. Repeat for the other fitted pull-ups. Do not confuse N16 with K16.

## Auxiliary

### 2.4 E and F

**Parts**. 30 × 70 mm board E, 50 × 70 mm board F, eight plug sets, DFPlayer, one 100 µF and one 470 µF electrolytic (both 16 V), insulated wire and heat shrink.

1. Keep the player on an insulated support alongside E. Run short pigtails from its marked pins to the H-column pads below. Solder at both ends. Slide shrink onto the leads before soldering and cover exposed player joints individually. Do not force the player's two rows into perfboard holes. Twist the two speaker wires together.
2. Fit CE, 100 µF 16 V, close to the player. Put positive at F10 and the stripe at F12 **on E**. On F fit CF, 470 µF 16 V, positive H21 and stripe J21. Form the leads to 5.08 mm pitch without bending against the seal. Leave both vents clear. Check polarity before power.
3. On F, solder the positive and return buses with separate continuous conductors. For each listed chain turn or branch only at the stated taps. Use 18 AWG on the feed runs. At the rings solder the listed insulated pigtail to the bus. Keep the tap exposed only long enough to solder it. Insulate and support the finished runs.
4. F.E3 and F.F3 are unused. Leave the screws empty. F22 and F23 are landing pads for the sensor bus only. They have no external cable.

#### E

![E. Speaker and player power and serial terminals](layouts/e.svg)

| Plug | Base pins, top down | Keepers, same order |
|---|---|---|
| E1 | C3, C5 | D3, D5 |
| E2 | C11, C13, C15 | D11, D13, D15 |

| Net | Solder links in order |
|---|---|
| CE + | F10 → D11 |
| CE − | F12 → D13 |
| Player 6 | D3 → H3 |
| Player 8 | D5 → H5 |
| Player 1 | D11 → H11 |
| Player 7 | D13 → H13 |
| Player 2 | D15 → H15 |
| Player 10 | D13 → H17 |

| Solder pad | External lead to | Solder pad | External lead to |
|---|---|---|---|
| H3 | Player pin 6 | H5 | Player pin 8 |
| H11 | Player pin 1 | H13 | Player pin 7 |
| H15 | Player pin 2 | H17 | Player pin 10 |

#### F

![F. Door, sensors, display and logic rail distribution](layouts/f.svg)

| Plug | Base pins, top down | Keepers, same order |
|---|---|---|
| F.A | C3, C5 | D3, D5 |
| F.B | C9, C11 | D9, D11 |
| F.C | C15, C17 | D15, D17 |
| F.D | P3, P5 | O3, O5 |
| F.E | P9, P11, P13 | O9, O11, O13 |
| F.F | P17, P19, P21 | O17, O19, O21 |

| Net | Solder links in order |
|---|---|
| CF + | H21 → H13 |
| CF − | J21 → K17 |
| Door + | F3 → D3 → D5 → F5 |
| Door return | F9 → D9 → D11 |
| Display + | M3 → O3 |
| Display return | M5 → O5 |
| Logic + | O9 → H9 → H7 → H5 → H3 |
| Logic + | H9 → H11 → H13 |
| Logic return | O11 → K11 → K9 → K7 → K5 → K3 |
| Logic return | K11 → K13 → K15 → K17 |
| Sensor + | O17 → F23 → F22 → F21 → F20 → F19 → F18 → F17 → F16 → F15 → F14 → F13 |
| Sensor + | F22 → D15 |
| Sensor return | O19 → D17 |

| Solder pad | External lead to | Solder pad | External lead to |
|---|---|---|---|
| F3 | F2 door feed | F5 | C2 K16 |
| F9 | T−3 door return | M3 | F4 display feed |
| M5 | T−5 display return | H3 | Controller 5 V feed |
| H5 | B F3 | H7 | C1 F3 |
| H9 | D N16 | H11 | E2.1 |
| H13 | Bridge VCC | K3 | R20 (GND) |
| K5 | B F17 | K7 | C1 F17 |
| K9 | C2 B14 | K11 | D B14 |
| K13 | E2.2 | K15 | Opto GND |
| K17 | Bridge GND | F13 | Opto 1+ |
| F14 | Opto 2+ | F15 | Opto 3+ |
| F16 | Opto 4+ | F17 | Opto 5+ |
| F18 | Opto 6+ | F19 | Opto 7+ |
| F20 | Opto 8+ | F21 | D K16 |
| F22 | Bus tap only | F23 | Bus tap only |

**Check before moving on**. With loads and plugs removed, F has distinct door, display, sensor and logic positives. Check that each pair of positive buses is open and that no positive reaches a return. Confirm both E speaker pins are isolated from ground.

## Inspection

- [ ] Check the top-left reference, DIP notch, pin count and screw order against the component side.
- [ ] Inspect both sides under magnification. Remove clippings, solder bridges, loose strands and overheated joints.
- [ ] Ring out every jumper and keeper. Compare the far end with the [electrical sheet](connections.md). Probe the removable plug screw as well as the base.
- [ ] With the chip and harness absent, check for shorts to adjacent pins. Intentional ground and supply joins must agree with the jumper lists.
- [ ] Measure resistance across every fitted resistor before inserting chips. Check polarity on any electrolytic.
- [ ] Tug every soldered lead gently. Secure the bundle separately. Recheck continuity while flexing it.
- [ ] Test empty socket power. Switch off. Wait for 0 V. Fit the underside insulating shield. Leave the chips out until [7.2](../build-guide.md#72-add-logic-sensors-and-loads-in-order).
- [ ] Write the board ID on the plug and base. Store spare plugs and chips separately. Return to [phase 3](../build-guide.md#3-identify-the-harness).
