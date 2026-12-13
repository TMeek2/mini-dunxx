# Mini Dunxx bench connection sheets

Use these with the [build sequence](../build-guide.md). Print this page and the [hole plans](perfboards.md). The terminal IDs below are labels **you apply**. Numbers on P2, P3 and P4 identify the old main-board plugs, never the local connectors on the sensors.

[Ends](#ends) · [Power](#fuses) · [Controller](#carrier) · [Inputs](#opto) · [Buffers](#buffers) · [Sinks](#sinks) · [Bridge](#bridge) · [Audio](#player) · [Harness](#harness)

> [!WARNING]
> Unplug the cabinet, USB and bench sources before changing a connection. The old AC and DC fuses left with the main board. Follow [5.1](../build-guide.md#51-have-the-ac-section-installed-and-checked) before using AC. Keep F5 out. Use only the paths that pass phase 3.

## Ends

Read the two end codes in order, from source to destination. All internal board links are **S to S**. The [hole plans](perfboards.md) include the socket leg, resistor and terminal-base solder joints.

| Code | Treatment |
|---|---|
| S | Solder the conductor or component lead to the named pad. Strip only the solder length. Insulate crossings. Sleeve exposed off-board solder joints with heat shrink and support the cable. |
| T | Land a stranded wire in a cage screw terminal. Use a bootlace ferrule sized to the wire if the clamp accepts it. Strip to the maker's depth, crimp, seat fully, torque and tug. Use bare strands only where that clamp specifies them. Never tin the clamped end. |
| L | Crimp a correctly sized insulated ring or captive fork under the barrier or supply screw as allowed by its maker. Use one listed lug per screw. Fit the insulating cover. No bare ferrule under a flat screw head. |
| W | Lift the lever, strip to the gauge on the exact WAGO body, insert clean straight strands to the stop and close. One conductor per port. No solder or ferrule. Check the window and tug. |
| H | Use a matching insulated female crimp contact in a retained housing on a header. Tug the crimp and strain-relieve the housing. A loose Dupont lead is for supervised logic tests only. |
| X | Leave the pin empty. Individually insulate and secure any loose wire with an end cap or sealed heat shrink. Never bundle bare ends under one cap. |

Use 22 AWG for board wires unless indicated. Use white for sensor signals, green for logic commands, blue for 5 V, yellow for 3.3 V, red for 12 V and black for DC return. Mark each end with the **net name**. In the [DIANN listing](bench-sources.md#orders), yellow is the **5 V output**. The leads here are unmarked. [Identify both pairs](../build-guide.md#13-check-the-fixed-converter) before trusting any color. Sleeve and tag them. Original colors stay on the worksheet. Reserve green/yellow striped insulation for protective earth.

## Fuses

These DC ratings are conservative **starting limits for this layout**. Confirm continuous and peak loads, wire insulation, length, bundle derating, fuse curves, holder and connector ratings first. Reduce a fuse for any weaker link. If a normal load exceeds the design, leave it off and redesign the branch. Never increase a fuse just to get through startup.

| Fuse | Rating and wire after fuse | Location and purpose |
|---|---|---|
| AC | At 120 V only, propose a 4 A, 250 VAC MDQ time-delay 3AG for installer review in 5.1 | Live conductor at entry in an enclosed mains holder. Record the actual marking before sign-off. Never fit a DC blade here. |
| F0 | 10 A, 14 AWG red | At LRS +V before any distribution |
| F1 | 2 A, 18 AWG red | At T+2, DIANN input |
| F2 | 1 A, 18 AWG red | At T+3, door and C2 clamps |
| F3 | 1 A, 18 AWG red | At T+4, sensor boards, opto inputs and D clamps |
| F4 | 1 A, 18 AWG red | At T+5, display supply |
| F5 | 3 A provisional ceiling, 18 AWG red | At T+6, bridge B+ through a DC-rated disconnect. **Leave out** until phase 9 qualifies the motor and a current limit. |
| F6 | 2 A, 18 AWG blue or clearly marked red | At converter +5 V output before board F. Budget the entire 5 V load below this limit. |

Use DC-rated fuses and holders with adequate interrupt capacity for the source. Put each holder at its feed. Keep any unfused stub short and protected at the upstream wire rating. F3 is a 1 A wiring limit. Verify every downstream lead and connector is suitable before fitting it. Use a lower-rated fuse for a weaker part. A fuse protects wiring. It cannot guarantee a safe motor stop or protect a semiconductor in time.

Use the [ordered small blades and holders](bill-of-materials.md#additional-parts-for-the-bench) with the original kit. Match the standard ATC/ATO size. Only F0 takes a blade from the original kit.

| Setup | Original 14 AWG holders | New 16 AWG holders | Blades to fit as each branch passes |
|---|---|---|---|
| Short bench test | F0, F1 and F6. Add F3 for sensors. | None required | F0 10 A, F1 and F6 2 A each, optional F3 1 A. Leave the other feeds physically disconnected. |
| Full layout | F0, F1, F2 and F5 | F3, F4 and F6. Keep one spare. | F0 10 A, F1 and F6 2 A each, F2 through F4 1 A each. Keep F5 empty pending phase 9. |

To change setups, unplug all sources, verify zero volts and remove all blades. Reassign the original holders to F0, F1, F2 and F5. Fit the new holders, label both ends and check every value against the table. Fit each blade only at its test step.

### Strip schedule

Use **two** 12-position strips. The table assumes you have identified the unmarked DIANN pairs in [1.3](../build-guide.md#13-check-the-fixed-converter). Number them 1 through 12 from the marked end. Fit the red comb on the back of T+ only. Fit black on the back of T− only. Each pole's two screws connect front to back. Before adding combs, confirm isolation side to side. Afterwards confirm the full length of each bus and isolation between buses. If you only have one strip, wait for another. Never bridge opposite polarities.

| Position | T+ front, red | T− front, black |
|---|---|---|
| 1 | LRS 6 (+V) → F0 → T+1, 14 AWG, L to L via holder | LRS 4 (−V) → T−1, 14 AWG, L to L |
| 2 | T+2 → F1 → DIANN IN+, L to W, factory red to W | T−2 → DIANN IN−, L to W, factory input black to W |
| 3 | T+3 → F2 → F door feed pad, L to S | T−3 → F door return pad, L to S |
| 4 | T+4 → F3 → F.F1, L to T | T−4 → F.F2, L to T |
| 5 | T+5 → F4 → F display feed pad, L to S | T−5 → F display return pad, L to S |
| 6 | T+6 → F5 → disconnect → B+, L to T via rated switch terminals | T−6 → B−, L to T |
| 7 | Empty and covered. | Leave empty for a converter with a common return. For an isolated output approved for bonding, connect T−7 to the OUT− join below with 18 AWG black, L to W. Otherwise stop. |
| 8 to 12 | No front lugs. Covered, still live when powered. | No front lugs. Covered return. |

Use 18 AWG black on returns 2 to 6. Take each holder tail directly to the bus. It must withstand the upstream protection. Keep 16 AWG tails short, outside hot bundles and rated for 10 A. Factory holder tails stay intact where possible. To change gauge, join the protected tail and the downstream lead **W to W** in a rated two-port lever connector. Use matched insulated switch crimps where a device has tabs. Never stack two loose wires in a clamp. Keep LRS 5 (−V) and 7 (+V) covered and empty.

### Low-voltage fan-out on F

| Source | Destination and end treatment |
|---|---|
| DIANN OUT+ yellow | W to F6 input tail W, F6 output to F.E1 T, with a W to W transition if needed |
| DIANN OUT− black | W to W, 18 AWG to F.E2 T. For an isolated converter that allows bonding, use one three-port 221-413 to join OUT−, F.E2 and T−7. A common return to T− is mandatory for C2 and D. If bonding is prohibited or unclear, replace the converter before proceeding. Run the [return test](../build-guide.md#53-distribute-5-v-and-33-v). |
| F door +12 V and return pads | Feed P2-4/5 and P2-6/13 only after proving the splices. Use the separate door landings below. F door + also feeds C2 pin 10, S to S. |
| F.F1 sensors +12 V, F.F2 return | Feed P3-7/10 via F.C. Eight individual red S to T wires go to the eight opto plus terminals for sinking mode. One red S to S wire goes to D pin 10. |
| F display pads | Feed P4-5/6 via F.D. Keep disconnected until verified. |
| F 5 V bus | Separate wires to the [controller feed](#power-path) if qualified, B pin 20 S, C1 pin 20 S, D pull-up rail S, E2.1 T and bridge VCC H. Start each at S. |
| F logic return | Separate wires to R20 GND T, B pin 10 S, C1 pin 10 S, C2 pin 9 S, D pin 9 S, E2.2 T, opto GND T and bridge GND H. Start each at S. |
| L01 3V3 | Yellow T to S to A J1. A N1 to opto output VCC, S to T. |

For 5 V, keep runs short. Use 22 AWG only on individual low-current drops rated for F6. Measure voltage at the load. Do not route a motor return through F or through a logic connector. DC return, metal chassis and protective earth have different jobs. Do not add a DC-to-earth strap by habit.

## Carrier

Use the **FNK0099 Lite N16R8** in the **FNK0091**. Face the components toward you with antenna up, USB ports down and the empty barrel jack below. Read the **outer ESP32S3** legends. The left screw row is L, the right row is R. Count from 01 at the antenna to 20 at USB. L/R numbers are bench references. The names below are the markings. The Lite calls reset EN. Some breakout legends call it RST.

| Position | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| L | 3V3 | EN | 4 | 5 | 6 | 7 | 15 | 16 | 17 | 18 |
| R | TX | RX | 1 | 2 | 42 | 41 | 40 | 39 | 38 | 37 |

| Position | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|---|
| L | 8 | 3 | 46 | 9 | 10 | 11 | 12 | 13 | 14 | 5V |
| R | 36 | 35 | 0 | 45 | 48 | 47 | 21 | 20 | 19 | GND |

### Power path

Do not confuse the yellow **S** signal pins with the red **5V0** distribution row or the separate 3.3 V power header. The GPIO screws carry **3.3 V logic only**. Limit the breakout's 3.3 V output to 0.5 A maximum. Use it only for small signals and the opto side here. The 7 to 12 V jack stays empty. No 12 V wire lands anywhere on this breakout.

| Source | Destination | Rule |
|---|---|---|
| USB data cable to the Lite UART port | Controller and its regulator | First tests and flashing. F H3 disconnected and insulated. Use the cable alone for the controller. |
| F H3, fused 5 V | L20 `5V`, S to T **only on an approved input revision** | For a documented direct-feed board after the test below, unplug USB first. Leave all other supply inputs empty. |
| F K3 | R20 `GND`, S to T | Common logic reference. Use the three-port splice below only for the optional adapter. Fit before signals, even on USB. |
| L01 `3V3` | A J1, T to S | A N1 feeds opto VCC, S to T. No 5 V on this lead. |

**Check L20 before use.** The [CB9101 V1.1 schematic](https://github.com/Freenove/Freenove_Breakout_Board_for_ESP32/blob/main/Datasheet/CB9101_V1.1_Schematic.pdf) places P6's 5V screw on `VCC-5V` and P1 socket position 20 on `USB-5V`. Q2 separates the nets and its gate depends on the jack supply. The labels alone do not establish a safe reverse feed.

1. With the board empty and all power removed, record its revision. Probe L20 to the left socket's bottom contact in Ω mode both ways, then diode mode. A diode reading, unequal readings or open circuit means **no screw feed**. Even a low resistance needs the maker's approval for input on that revision. Never jumper Q2 or try feeding a power output.
2. Only if the maker specifies L20 as a regulated 5 V **input** and the path is direct, test it on the empty board. Current limit the known 5 V source. Check polarity and 4.90 to 5.00 V at the controller socket to R20. Check again under load before service. Shut down before insertion.
3. On V1.1 or if unsure, leave L20 empty. Use host USB for the controller and the separate buck for peripherals. For standalone service you can use a verified regulated USB supply to the UART port. Leave F H3 insulated. Keep F K3 to R20.
4. To use the buck instead, select a rated 5 V to USB **source** adapter with input screw terminals and a compliant cable. Run F H3 to adapter +5 V, S to T. Replace the direct K3 lead with one three-port 221-413. Join F K3 (S to W), R20 (T to W) and adapter return (T to W). Verify 5 V and polarity at the adapter before plugging the cable into the UART port. Include the controller in F6's load budget. Keep L20 empty. Never use a cut cable with guessed conductors or connect a second USB source.

### Terminal labels

Direction is relative to the ESP32. A is a **passive strip**. Each input path starts with a white T-to-T wire from the named opto output to A. At the numbered A pad, a short S-to-T lead goes to the FNK0091 screw. Each has a separate 10 kΩ pull-up to 3V3.

| GPIO | FNK0091 screw | Direction and level | Connection |
|---|---|---|---|
| 4 | L03 `4` | In 0/3.3 V | O1 → A1.1 → A N3, coin 1 |
| 5 | L04 `5` | In 0/3.3 V | O2 → A1.2 → A N5, coin 2 |
| 6 | L05 `6` | In 0/3.3 V | O3 → A1.3 → A N7, start |
| 7 | L06 `7` | In 0/3.3 V | O4 → A1.4 → A N9, ticket |
| 15 | L07 `15` | In 0/3.3 V | O5 → A2.1 → A N12, basket |
| 16 | L08 `16` | In 0/3.3 V | O6 → A2.2 → A N14, RE1 |
| 17 | L09 `17` | In 0/3.3 V | O7 → A2.3 → A N16, RE2 |
| 18 | L10 `18` | In 0/3.3 V | O8 → A2.4 → A N18, RE3 |
| 8 | L11 `8` | Out 0/3.3 V | C1 A7 → pin 2, lamp, T to S |
| 9 | L14 `9` | Out 0/3.3 V | C1 A8 → pin 3, dispenser, T to S |
| 10 | L15 `10` | Out 0/3.3 V | C1 A9 → pin 4, ticket meter, T to S |
| 11 | L16 `11` | Out 0/3.3 V | C1 A10 → pin 5, coin meter, T to S |
| 12 | L17 `12` | Out 0/3.3 V | B A10 → pin 5, RPWM, T to S |
| 13 | L18 `13` | Out 0/3.3 V | B A11 → pin 6, LPWM, T to S |
| 14 | L19 `14` | Out 0/3.3 V | B A12 → pins 7 and 8, enable request, T to S |
| 21 | R17 `21` | Out 0/3.3 V | B A7 → pin 2, data, T to S |
| 39 | R08 `39` | Out 0/3.3 V | B A8 → pin 3, clock, T to S |
| 40 | R07 `40` | Out 0/3.3 V | B A9 → pin 4, display enable, T to S |
| 41 | R06 `41` | Out 0/3.3 V | A B20, T to S → R9 1 kΩ → A N20 to E2.3, S to T |
| 47 | R16 `47` | In 3.3 V logic | Reserved for the test UART receive pin, X. Leave player TX open. |

Leave GPIO26 to 32 for flash and 33 to 37 for octal memory. Leave straps 0, 3, 45, 46, USB 19/20, the console and its LEDs 43/44, GPIO2's board indicator and GPIO48's RGB LED alone. Avoid external JTAG on 39 to 42 with this map. There are no analog inputs. Keep ADC2 out of the plan while Wi-Fi is active. Leave all unlisted screws empty.

The FNK0091 indicators use **74HC04 inputs**. LED current comes from the inverter outputs. The supplied chip data gives up to 1 µA input leakage, about **0.01 V** on a 10 kΩ pull-up per input. That is a small DC load. A 5 V HC input may still fail to recognize a 3.3 V high. Trust the meter and serial bits. Check both states before and after attaching the breakout. Investigate a level shift, heating or chatter. Never raise a GPIO pull-up to 5 V to light an indicator.

## Opto

Verify the unmarked voltage option in [1.4](../build-guide.md#14-prove-all-eight-optocouplers) before applying power. The selected module uses **separate pairs**. An input is on when current flows from `n+` to `n−`. In the normal sinking arrangement, each plus gets its own wire from F's fused 12 V sensor bus. The common is made by those wires. There is no single input COM screw in this layout. The output VCC and GND belong on the 3.3 V side. The NPN transistor pulls the corresponding O terminal low. With the 3V3 rail at 3.15 to 3.45 V, require open above 2.60 V and active below 0.75 V. Aim for full rails. Some boards print `01` instead of `O1`.

| Input | Plus, S to T | Minus, to T | Output, T to T | Meaning of a low at the GPIO |
|---|---|---|---|---|
| 1 | F sensor + | P2-15 dry contact | O1 → A1.1 | Contact closed |
| 2 | F sensor + | P2-14 dry contact if present | O2 → A1.2 | Contact closed |
| 3 | F sensor + | P2-12 dry contact | O3 → A1.3 | Contact closed |
| 4 | F sensor + | D pin 18, S | O4 → A1.4 | Qualified ticket signal high via D |
| 5 | F sensor + | D pin 17, S | O5 → A2.1 | Basket signal high via D |
| 6 | F sensor + | D pin 16, S | O6 → A2.2 | RE1 high via D |
| 7 | F sensor + | D pin 15, S | O7 → A2.3 | RE2 high via D |
| 8 | F sensor + | D pin 14, S | O8 → A2.4 | RE3 high via D |

Dry contacts return to the traced P2 ground. For **4, 6, 7 or 8 only**, [3.5](../build-guide.md#35-measure-basket-and-position-signals) may prove a different path. For a 12 V rated sink, disconnect D and land the signal on `n−`. Keep `n+` on sensor +. For a 12 V source, remove the sensor + lead **at both ends** and disconnect D. Put the signal on `n+` and the device return on `n−`. Do not combine either alternative with D or its pull-up. Ground unused D inputs, leave their outputs open and park unmatched wires. Record which edge means a real event.

## Buffers

Use two SN74HCT245N chips. Fit 100 nF directly between each chip's VCC and ground. Both buffers run A to B. Pin 19 is active low. An input high needs at least 2 V, a low at most 0.8 V. Provide one 10 kΩ pull-down per independent command at the receiving A input. These hold outputs low during reset. Check the actual reset waveform before connecting loads.

| Pin | Name | Board B, display and bridge | Board C1, cabinet outputs |
|---|---|---|---|
| 1 | DIR | +5 V | +5 V |
| 2 | A1 | R17 data | L11 lamp |
| 3 | A2 | R08 clock | L14 dispenser |
| 4 | A3 | R07 display enable | L15 ticket meter |
| 5 | A4 | L17 RPWM | L16 coin meter |
| 6 | A5 | L18 LPWM | Ground |
| 7 | A6 | L19 enable | Ground |
| 8 | A7 | Link to pin 7 | Ground |
| 9 | A8 | Ground | Ground |
| 10 | GND | Logic return | Logic return |
| 11 | B8 | X | X |
| 12 | B7 | B.L2 → L_EN | X |
| 13 | B6 | B.R2 → R_EN | X |
| 14 | B5 | B.L1 → LPWM | X |
| 15 | B4 | B.R1 → RPWM | C2 pin 4 |
| 16 | B3 | B.P3 → P4-2 enable | C2 pin 3 |
| 17 | B2 | B.P2 → P4-4 clock | C2 pin 2 |
| 18 | B1 | B.P1 → P4-1 data | C2 pin 1 |
| 19 | /OE | Ground | Ground |
| 20 | VCC | +5 V | +5 V |

Wire C1 to C2 **S to S**. Do not connect the display while its supply is off. Do not join pins 12 and 13 on B. Each drives a separate enable load. The module drawing shows 1 kΩ pull-downs. Two such loads on one output would exceed the HCT's 6 mA drive specification. Check each actual input load and high level separately.

## Sinks

Use two ULN2803APG DIP-18s. Each output pulls toward ground when the matching input is high. Pin 10 returns inductive kick to that load's positive rail. It does not power the chip. Wire the two COM pins to their **own** branches. The outputs do not supply positive voltage.

| Pin | Function | Board C2 | Board D |
|---|---|---|---|
| 1 | IN1 | C1 pin 18 | D.1 ticket sense |
| 2 | IN2 | C1 pin 17 | D.2 basket sense |
| 3 | IN3 | C1 pin 16 | D.3 RE1 |
| 4 | IN4 | C1 pin 15 | D.4 RE2 |
| 5 | IN5 | Ground | D.5 RE3 |
| 6 | IN6 | Ground | Ground |
| 7 | IN7 | Ground | Ground |
| 8 | IN8 | Ground | Ground |
| 9 | Emitter | Logic return | Logic return |
| 10 | COM | Door +12 V after F2, C2.5 test point | Sensor +12 V after F3 |
| 11 | OUT8 | X | X |
| 12 | OUT7 | X | X |
| 13 | OUT6 | X | X |
| 14 | OUT5 | X | Opto 8− |
| 15 | OUT4 | C2.4 → P2-2 coin meter | Opto 7− |
| 16 | OUT3 | C2.3 → P2-1 ticket meter | Opto 6− |
| 17 | OUT2 | C2.2 → P2-11 only for a qualified sink load | Opto 5− |
| 18 | OUT1 | C2.1 → P2-3 lamp | Opto 4− |

**C2 qualification.** Use a 100 mA peak per-channel screening limit here, including cold inrush. This is a design limit. Check the actual duty, simultaneous channels, package dissipation and air temperature against the [APG data](bench-sources.md#logic). A 500 mA absolute maximum is no operating target. At 100 mA allow for up to about 1.1 V drop across a conducting channel. Budget heat as the sum of drop × current × duty for all channels. Do not parallel outputs. Use a suitably protected external driver if needed. For a run input, verify its pull-up, off state and required low threshold under load. If the ticket unit needs a positive drive, do not use C2.2.

**D qualification.** Fit one 1 kΩ to +5 V only on each confirmed open-collector line. The basket's LS05 can sink 8 mA under its stated conditions. A 1 kΩ pull-up at 5 V adds about 5 mA. Allow up to 5.27 mA at 5% tolerance. Include any existing load. Keep the signal at or below 5 V here. It must never see the 12 V opto feed. A released input also drives D, so measure the **loaded** high. A low below 0.5 V should turn D off and let O5 rise. A high of at least 3.5 V should turn D on and pull O5 low. Power the sensor and interface together in use. Disconnect the signal if either side is independently powered down.

## Bridge

Match **printed names**. The common IBT-2 numbering is a cross-check. Do not infer position from the heatsink. HiLetgo's picture and board revisions can differ. Trace ground first. No pin named IS goes to a GPIO.

| Header pin or screw | Connection | Level and treatment |
|---|---|---|
| 1 RPWM | B.R1, B pin 15 | 0/5 V, active high, T to H |
| 2 LPWM | B.L1, B pin 14 | 0/5 V, active high, T to H |
| 3 R_EN | B.R2, B pin 13 | 0/5 V, low disables, T to H |
| 4 L_EN | B.L2, B pin 12 | 0/5 V, low disables, T to H |
| 5 R_IS | X | Current sense or fault output, leave open |
| 6 L_IS | X | Current sense or fault output, leave open |
| 7 VCC | F logic + | 5 V logic, S to H |
| 8 GND | F logic return | 0 V, S to H |
| B+ | T+6 via F5 and disconnect | 12 V, red 18 AWG, L to T |
| B− | T−6 | Return, black 18 AWG, L to T. Leave both bridge power leads off until phase 9 after the loose-module test. |
| M+ | Verified P3-1 and P3-2 pair | Switched, mark both ends M+, 18 AWG, see below |
| M− | Verified P3-3 and P3-4 pair | Switched, mark both ends M−, 18 AWG, see below |

Where two old wires go to one output, first prove both terminate on the same motor node **with the motor disconnected**. Use a separate rated two-pole distribution block with two independent screw landings and one feeder per pole, or the supported lever joins below. Use T ends for approved cages or L ends for barrier screws. Run one 18 AWG pigtail per pole to the corresponding M screw, T. For a secured lever join use one three-port 221-413 per pole, W, W and W to the pigtail, then T. Never stuff two ferrules under one screw. Each conductor must safely carry the branch current even if its partner opens. Neither motor terminal is ground.

| R_EN and L_EN | RPWM | LPWM | Expected M+ minus M− with the test resistor |
|---|---|---|---|
| Both low | Low | Low | Disabled, near 0 V across resistor |
| Both high | Low | Low | Near 0 V, active braking on the usual board |
| Both high | High | Low | Close to one rail magnitude, record sign |
| Both high | Low | Low | Return to zero |
| Both low | Low | Low | Disable and check zero |
| Both high | Low | Low | Start the second test at zero |
| Both high | Low | High | Opposite sign |
| Both high | Low | Low | Return to zero |
| Both low | Low | Low | Disabled again |

Use this table only with a dummy load. Never command both PWMs high. Take both low, then disable and wait for a full stop before reversal. Do not fit a single flyback diode across a reversing motor.

## Player

Face the card holder toward you with the card opening at the bottom, like the [pin diagram](https://wiki.dfrobot.com/DFPlayer_Mini_SKU_DFR0299). Pin 1 is upper left. Follow the **labels** if the holder or board differs.

| Pin | Name | Connection and level |
|---|---|---|
| 1 | VCC | E2.1, regulated 5 V, S to S on E |
| 2 | RX | E2.3, 3.3 V UART from GPIO41 via one 1 kΩ resistor, S to S |
| 3 | TX | X, no return serial wire |
| 4 | DAC_R | X, line audio |
| 5 | DAC_L | X, line audio |
| 6 | SPK1 | E1.1 → P2-7, floating speaker output |
| 7 | GND | E2.2, 0 V |
| 8 | SPK2 | E1.2 → P2-10, floating speaker output |
| 9 | IO_1 | X |
| 10 | GND | E2.2, 0 V |
| 11 | IO_2 | X |
| 12 | ADKEY_1 | X |
| 13 | ADKEY_2 | X |
| 14 | USB+ | X |
| 15 | USB− | X |
| 16 | BUSY | X, status output |

Fit 100 µF 16 V across the player supply on E, positive at VCC. The 470 µF 16 V capacitor goes on F after F6. Check [both polarities](perfboards.md#auxiliary). The player runs from 5 V here. Its serial logic is around 3.3 V. Do not feed a 5 V serial line into the ESP32. Never ground SPK1 or SPK2, share a speaker return or connect the old amplifier in parallel.

## Harness

Write the color and far endpoint you actually trace. Fill the final column with Ω for passive paths or idle/active volts and polarity for powered paths. Mark every unproved row **hold**. Use the [measurement procedure](../build-guide.md#3-identify-the-harness) before landing anything. All assigned old wire ends use T except for the motor transition described above. X means insulated and secured.

| Cavity | Candidate signal | Landing after verification | Color / destination | Reading |
|---|---|---|---|---|
| P2-1 | Ticket meter low side | C2.3 | ____ | ____ |
| P2-2 | Coin meter low side | C2.4 | ____ | ____ |
| P2-3 | Start lamp low side | C2.1 | ____ | ____ |
| P2-4 | Door +12 V | F.A1 | ____ | ____ |
| P2-5 | Door +12 V | F.A2 | ____ | ____ |
| P2-6 | Door return | F.B1 | ____ | ____ |
| P2-7 | Speaker + | E1.1 | ____ | ____ |
| P2-8 | Key, no wire expected | X | ____ | ____ |
| P2-9 | Ticket detector | D.1 or qualified opto 4 path | ____ | ____ |
| P2-10 | Speaker − | E1.2 | ____ | ____ |
| P2-11 | Dispenser command | Hold unless C2.2 qualified | ____ | ____ |
| P2-12 | Start switch | Opto 3− | ____ | ____ |
| P2-13 | Door return | F.B2 | ____ | ____ |
| P2-14 | Coin 2 | Opto 2− if fitted | ____ | ____ |
| P2-15 | Coin 1 | Opto 1− | ____ | ____ |
| P3-1 | Hoop A | M+ pair in phase 9 | ____ | ____ |
| P3-2 | Hoop A | M+ pair in phase 9 | ____ | ____ |
| P3-3 | Hoop B | M− pair in phase 9 | ____ | ____ |
| P3-4 | Hoop B | M− pair in phase 9 | ____ | ____ |
| P3-5 | Basket | D.2 only, no 12 V | ____ | ____ |
| P3-6 | Unused | X | ____ | ____ |
| P3-7 | Sensor supply | F.C1 | ____ | ____ |
| P3-8 | RE1 | D.3 or qualified opto 6 path | ____ | ____ |
| P3-9 | Unused | X | ____ | ____ |
| P3-10 | Sensor return | F.C2 | ____ | ____ |
| P3-11 | RE2 | D.4 or qualified opto 7 path | ____ | ____ |
| P3-12 | RE3 | D.5 or qualified opto 8 path | ____ | ____ |
| P4-1 | Display data | B.P1 | ____ | ____ |
| P4-2 | Display enable | B.P3 | ____ | ____ |
| P4-3 | Unknown auxiliary line | X | ____ | ____ |
| P4-4 | Display clock | B.P2 | ____ | ____ |
| P4-5 | Display +12 V | F.D1 | ____ | ____ |
| P4-6 | Display return | F.D2 | ____ | ____ |

| Position or event | RE1 | RE2 | RE3 | Basket / ticket | Notes |
|---|---|---|---|---|---|
| Left stop, motor off | ____ | ____ | ____ | ____ | ____ |
| Transition, copy for each | ____ | ____ | ____ | ____ | ____ |
| Center | ____ | ____ | ____ | ____ | ____ |
| Right stop, motor off | ____ | ____ | ____ | ____ | ____ |
| Return pass | ____ | ____ | ____ | ____ | ____ |
| Beam clear / blocked | ____ | ____ | ____ | ____ | ____ |
| Ticket paper / gap | ____ | ____ | ____ | ____ | ____ |

Return to [mounting](../build-guide.md#4-mount-the-hardware) or [staged power-up](../build-guide.md#7-power-up-in-stages).
