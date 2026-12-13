# Build the Mini Dunxx controller

Use this at the bench for the ICE Mini Dunxx with a dead HP2001X. Keep the hoop mechanism, sensors, display, coin door, ticket dispenser, start button and speaker. There is no ball gate in this build. The replacement motor has **not been ordered**. Leave the motor fuse out through phase 8.

| Phase | What you can finish | Where to start |
|---|---|---|
| 0 | Sort deliveries, tools and missing parts | [Unbox](#0-unbox-and-plan) |
| 1 | Prove each loose module on low voltage | [Bench tests](#1-bench-test-the-modules) |
| 2 | Solder and check the boards | [Assembly](#2-build-the-perfboards) |
| 3 | Trace the cabinet before cutting a plug | [Harness](#3-identify-the-harness) |
| 4 | Fit the boards, guards and cable supports | [Mounting](#4-mount-the-hardware) |
| 5 | Protect the AC input and distribute DC | [Power](#5-wire-power) |
| 6 | Land only the wires you identified | [Signals](#6-wire-the-signals) |
| 7 | Test rails and add one branch at a time | [Power up](#7-power-up-in-stages) |
| 8 | Upload the test sketch and check the cabinet | [First tests](#8-flash-and-test) |
| 9 | Qualify a motor, then try motion | [Hoop](#9-add-the-hoop-motor-later) |

**Get a response first.** Leave the cabinet unplugged. With a bare board, a USB data cable and a computer, run [8.1](#81-load-the-test-sketch). The YEJMKJ spare works for that test while you wait for the Lite. Run the dry-contact check in 8.2 next. Add sound and dummy loads on isolated DC. No permanent mounting, mains work, ticket feed or motor is needed for those tests. Keep the LRS-150-12 you have. The control page exists, but the cabinet firmware is still unwritten.

**Get the first input working with what you own.** With USB disconnected, connect a normally open switch between GPIO4 and GND on the bare board. You can use a traced coin switch with both wires free of the door harness. Run mode 0. At 115200 baud expect `11111111` at rest and `01111111` while you press. Disconnect USB before moving the leads. With no switch, compare two boots, one with GPIO4 open and one jumpered to GND. This checks the board and cable without buying parts, cutting plugs or powering the cabinet.

**Add one module next.** If you have an enclosed, isolated, current-limited 12 V DC spare, use 1.2 and 1.3. A loose AC supply still needs 5.1. For sound, go straight to 1.6 with a verified 5 V source. For one input, use 1.4 with the 3.3 V side on USB. You can leave phase 4 and 5.1 for later while you work on isolated DC. Secure the boards on insulating supports even for a short test.

Keep these sheets beside you. Print the [hole plans](hardware/perfboards.md), [connection tables](hardware/connections.md) and [test sketch](hardware/bench-test.md). Use the [source and correction log](hardware/bench-sources.md) when a part differs. This is a proposed build. No one has proved it in a running cabinet yet.

> [!CAUTION]
> Read [Safety](safety.md). Unplug the cabinet before opening it. Remove USB and bench power too. Clip meter leads on with power off. Cover the mains section and close the cabinet before applying AC. Read only insulated, accessible **DC** test points. Shut down and unplug before moving a clip, wire, fuse, card or module.
>
> The old main board takes **all three original fuses** with it. Do not plug the cabinet into the wall until 5.1 passes. Never put 12 V on a GPIO, on a display logic pin or on the basket signal. Do not seat the 44-pin controller in the 40-pin Freenove, even offset.

## 0. Unbox and plan

### 0.1 Pick today's job

**Parts**. Your deliveries, spares, labels and a notebook.

1. Pick the first row you can do with what you have. Skip anything missing.
2. Mark a stopping point. Leave unused supplies and loads unplugged.

| If you have this much | Start here | Stop here |
|---|---|---|
| Labels, phone and meter | 3.1 and the unpowered checks in 3.2 to 3.5 | Keep plugs intact until traced |
| Card and card reader | Prepare a test track in 1.6 | Keep the old files backed up |
| Bare S3 and USB data cable | 1.1 and the bare-board part of 8.1 | No other power on the board |
| Original boards, terminals, wire and soldering tools | Build A in 2.1. Fit C2 and D sockets in 2.3. | Leave chips out. Wait for sensor checks before fitting pull-ups on D. |
| Ceramic and electrolytic assortments | Finish B and C1 in 2.2, then E and F in 2.4 | Check polarity and socket voltages before inserting chips. |
| Protected, current-limited DC supplies | 1.2 to 1.6 and powered identification in phase 3 | Leave the mains cord unplugged |
| Verified parts and protected branches | Run the applicable tests in 8.2 to 8.4. Record remaining checks in 8.5. | Skip unverified loads and firmware checks. Keep F5 out. |

Label a tray **tested**, one **waiting**, one **stop**. Give every cable an ID at both ends. Write down the part marking, supply, current limit, reading and date for each test. If a check fails, switch off, isolate that branch and move it to **stop**. You can continue on an independent branch.

**Check before moving on**. You know which parts are actually on your bench. An order line is not a delivery receipt.

### 0.2 Check off the December order

**Parts**. Original electronics, wire and on-hand items. The original supplies have arrived. The Lite two-pack and five additional supplies were ordered separately.

1. Open one bag at a time. Tick the row only after you check the quantity and markings. Match the actual revision to the drawing.
2. Set the 44-pin boards aside for USB tests. Keep one Lite as a drop-in spare. Separate the parts you already had.

| In | Item and quantity | Check on arrival | Needed in |
|---|---|---|---|
| ☐ | [Freenove FNK0099 Lite N16R8](https://www.amazon.com/dp/B0FRRJCDHF), two ordered separately | Use one, keep the second as a drop-in spare. Count 20 pins per row. Look for 16 MB flash and 8 MB PSRAM. | 1.1, 5 to 8 |
| ☐ | [Freenove FNK0091](https://www.amazon.com/dp/B0CD2512JV), 1 | Use its outer ESP32S3 labels. Check 20 sockets per side, revision and power path. | 1.1, 5 to 8 |
| ☐ | [YEJMKJ S3 N8R8](https://www.amazon.com/dp/B0D93FLZLH), 5 | Bare bench spares only. All 44 pins stay out of the 40-pin breakout. | Optional 1.1, 8.1 |
| ☐ | [Mean Well LRS-150-12](https://www.amazon.com/dp/B00M8TBJLK), 1 | Check the 12 V suffix, case, selector and seven screws. | 1.2 via 5.1, 4, 5, 7 |
| ☐ | [DIANN converter](https://www.amazon.com/dp/B0BPRV1K6Q), 1 ordered pack | Find a 12 V in, 5 V 3 A out unit with two wire pairs. Inspect insulation. | 1.3, 5, 7 |
| ☐ | [HiLetgo BTS7960](https://www.amazon.com/dp/B00WSN98DC), 1 | Check the heatsink, four power clamps, eight logic pins and solder joints. | 1.5, 6.3, 8.4, 9 |
| ☐ | [MOPFOL DST-1R8P-N](https://www.amazon.com/dp/B0GGBTTF49), 1 | Find eight input pairs, eight outputs and VCC/GND. Verify the voltage option in 1.4. | 1.4, 3, 6.1, 8.2 |
| ☐ | [ULN2803APG](https://www.amazon.com/dp/B07W5WRG56), 10 | Set aside two 18-pin parts. Reject bent or broken legs and a 2804 substitution. | 2.3, 6 |
| ☐ | [SN74HCT245N](https://www.amazon.com/dp/B0HP66DHJ5), 10 | Set aside two 20-pin **HCT** parts. Check the notch. HC has different input thresholds. | 2.2, 6 |
| ☐ | [DFPlayer Mini](https://www.amazon.com/dp/B089D5NLW1), 1 | Inspect the card socket, both pin rows and the SPK markings. | 1.6, 2.4, 6.3 |
| ☐ | [Double-sided perfboard kit](https://www.amazon.com/dp/B0G4QTPVZ8), 1 set sold as 54 pieces | Count the 15 boards by size on the [cut sheet](hardware/perfboards.md#stock). Check the header strips. Set aside the small 2.54 mm blocks. | 2 |
| ☐ | [DIP socket assortment](https://www.amazon.com/dp/B0DJNCKSTY), 66 | Look for six 18s and six 20s. Use two of each. Check 7.62 mm between rows. | 2.2, 2.3 |
| ☐ | [Resistors](https://www.amazon.com/dp/B0F4P352BB), 1,000 | Sort the ¼ W parts by meter. Find 1 kΩ, 2.2 kΩ and 10 kΩ. | 1, 2, 3, 8 |
| ☐ | [22 AWG stranded](https://www.amazon.com/dp/B089CQHRDT), six colors | Check red, black, blue, green, yellow and white. Label both ends even if colors differ. | 1, 2, 5, 6 |
| ☐ | [18 AWG silicone](https://www.amazon.com/dp/B07HGTKQ89), red and black | Check the 25 ft spools and the gauge on the insulation. | 5, 9 |
| ☐ | [Blade holders](https://www.amazon.com/dp/B0F6T8X81M), 1 kit | Expect four 14 AWG holders and 20 blades, four each at 7.5, 10, 15, 20 and 25 A. Keep one 10 A. See 0.3. | 5 |
| ☐ | [WAGO 221](https://www.amazon.com/dp/B0CJ5QF4Z2), 12 | Check for three each of 2401, 412, 413 and 415. Read each strip gauge. | 1, 5, 9 |
| ☐ | [Dupont leads](https://www.amazon.com/dp/B01EV70C78), 120 | Sort the three end combinations. Check continuity. Use for logic tests only. | 1, 8 |
| ☐ | [5.08 mm plug-in screw blocks](https://www.amazon.com/dp/B0F228R2Q5), 40 halves | Match plugs to bases. Expect 8 pairs of 2 poles, 7 of 3, 3 of 4 and 2 of 5. Test a pin in scrap. | 2, 6 |
| ☐ | [Joinfworld barrier kit](https://www.amazon.com/dp/B0BN55WVDB), 1 set | Look for two covered 12-position strips, one red comb and one black comb. Verify each pole first. | 4, 5 |
| ☐ | 5-inch mini basketballs, 12 | Put these with the play equipment. Check size and inflation. | 8.2 only |

| Already here | Check | Needed in |
|---|---|---|
| ☐ One 32 GB microSD | Back it up. Check that a reader can see it. | 1.6 |
| ☐ One ferrule crimper and 1,800 ferrules | Match barrels to actual wire area. Tug a sample. | 2, 5, 6 |
| ☐ Heat shrink, 580-piece kit | Check that a sample grips the insulation after shrinking. | 2, 3, 5, 6 |
| ☐ One pack of 100 wire number clips | Check that they grip the harness. Make a number key. | 3 to 6 |

Use the [separate receipt checklist](hardware/bill-of-materials.md#additional-parts-for-the-bench) for the five additional items you ordered.

**Check before moving on**. Mark missing parts by phase. Keep the replacement motor and any coupling parts off the received list.

### 0.3 Check tools and parts

**Parts**. Your tool kit, protective equipment, spare components and the [five ordered supplies](hardware/bill-of-materials.md#additional-parts-for-the-bench).

1. Match your spares and orders to the job. You can do the first USB test with one bare board, a data cable and a computer.
2. Start on a clean insulated surface. Secure each board temporarily. Leave permanent installation until the tests pass.

**Tools if you do not have them**

| Priority | Tool or supply | Job |
|---|---|---|
| Needed | Digital multimeter with insulated clips, continuity, ohms and DC volts | Every phase. Check it on a known source before and after a zero reading. |
| Needed | Isolated, regulated, current-limited bench supply for 12 V and 5 V, plus a known 3.3 V source | 1 and 3 without AC in the cabinet. Use independent channels for simultaneous rails. A USB-powered, disconnected DevKit can supply the small opto output side. |
| Needed | Soldering iron with stand, electronics solder, electronics flux, wick, fume extraction, eye protection | 2. Avoid acid flux. |
| Needed | Strippers, flush cutters, fine pliers, small screwdrivers, torque driver, heat gun and suitable lug crimper | 2 to 6. Use separate dies for ferrules and lugs. |
| Needed | Ruler or calipers, marker, camera, paper tags, clamps, drill with 1.6 mm bit if needed, backing block and deburring tool | Fit, identify and mount. Drill away from electronics. |
| Needed | Computer, USB-C data cable, microSD reader, Arduino IDE with ESP32 support | 1.1, 1.6 and 8 |
| Nice to have | Magnifier, board vise, pin gauge, load bank, DC clamp with peak capture, scope or logic analyzer | Inspect joints and capture short pulses. Get proper capture equipment before qualifying an unknown peak or timing. |

**Parts for the next tests and later installation**

| Priority | Part | Job |
|---|---|---|
| Needed | Short test MP3 you can use, known speaker if the original is unverified | 1.6 |
| Ordered | 100 µF and 470 µF radial electrolytics, one each at 16 V | 2.4. Fit 100 µF at the player and 470 µF on F after F6. |
| Ordered | Two 100 nF ceramic capacitors marked 104 from the 50 V kit | One at each HCT245. Do not skip them for powered tests. |
| On hand | Wire, strips, four 14 AWG holders and an original 10 A blade | 5.2. Confirm 14 AWG copper for the trunk. The original blades cover F0 only. |
| Ordered | Insulated ring lugs, four 16 AWG holders and the standard small blade assortment | 5.2 and 5.3. Use the [four-holder or seven-holder plan](hardware/connections.md#fuses). Wait for correctly sized blades and verified terminations before energizing those branches. |
| Needed | Existing grounded cord and ON/OFF switch, strain relief, enclosed AC fuse and holder, rated cable and lugs, bonding hardware and guarded enclosure | 5.1. Have a qualified person select, install and verify these. Reuse only parts they qualify. |
| Needed for motion | Retained eight-way logic harness, DC disconnect and current protection | 9. Keep motor power disconnected until fitted. |
| Needed for permanent use | Insulating standoffs, plate, cable restraints, grommets, guards and finger-safe covers | 4. Check your spares. A TBC-07 is a possible screw cover. Verify the fit on the existing LRS or use a suitable guard from your spares. The AC compartment still needs a guard. |
| Needed if measurements require it | Protected load driver or confirmed ticket interface | 3.4 and 8.3. Leave held loads out. |
| Nice to have | Spare plug sets and spare low-current blades | Service |

Check the [parts list](hardware/bill-of-materials.md) before buying anything else. Your bare spare and a USB data cable are enough for the first input test on a computer.

**Check before moving on**. Set the meter to volts with the red lead in the V/Ω jack. Never put a meter in current mode across a rail. Use a supply readout or DC clamp for current. An ordinary meter can miss a short peak.

## 1. Bench-test the modules

### 1.1 Prove the controller and breakout

**Parts**. One FNK0099, the FNK0091, USB-C data cable, computer and meter. For an early USB test only, you may use a bare YEJMKJ spare.

1. With everything unpowered, read the [outer terminal labels](hardware/connections.md#carrier). Count 20 pins per side on the Lite. Compare each row end to end. The antenna goes up and the USB connectors down. Both pin rows must line up without bending. Never insert the longer YEJMKJ board, even offset. The terminal labels would point to the wrong pins.
2. Check the [5 V path](hardware/connections.md#power-path) while the breakout is empty. Keep the 7 to 12 V jack empty. Leave the 5 V screw empty on V1.1, on an unknown revision and on every revision during USB tests. A different revision needs explicit input approval and the empty-board checks before any screw feed.
3. With the controller **out** of the breakout, connect just the UART USB port. Check that the serial port appears. Measure 3V3 to GND. Run [8.1](#81-load-the-test-sketch) now. Remove USB. A 44-pin spare stops here. You can also run the bare-board switch test in 8.2.
4. Seat the Lite fully with all pins aligned. With other wiring absent, reconnect only USB. Check L01 to R20 for 3.3 V. Repeat the serial test. Disconnect before wiring.

**Check before moving on**. Look for a serial heartbeat on each setup you tested. The 3.3 V rail stays between 3.15 and 3.45 V. Stop if the regulator heats rapidly, the rail collapses or any row is offset.

### 1.2 Establish a safe 12 V source

**Parts**. Current-limited DC source, meter and protected test leads. For the LRS route, add the parts in 5.1.

1. **Bench route**. Leave the LRS physically disconnected. Set the isolated DC source to 12.0 V with its output off. Start at a 0.10 A limit with no load. Clip red to positive and black to return. Enable the output and check polarity. Use this source for one loose module at a time.
2. **LRS route**. Do [5.1](#51-have-the-ac-section-installed-and-checked) first, even on the bench. With DC loads disconnected, have the installer provide insulated DC test points beyond the cover. Read between +V and −V outside the closed enclosure. Never reach past L or N to adjust the supply.
3. Record the no-load reading. Turn off. On the bench only, clip a 2.2 kΩ, ¼ W resistor across the output and repeat. At 12 V this draws about 5.5 mA. This confirms polarity and a small load only.

**Check before moving on**. Aim for 12.0 V. Accept 11.8 to 12.2 V here. A minus sign means stop and identify polarity. A collapsing rail means stop and remove the load. If you used the bench route, mark the LRS **still to test**.

### 1.3 Check the fixed converter

**Parts**. DIANN unit, protected 12 V bench source, meter and 1 kΩ resistor.

1. The converter leads on this build have no labels. Compare the case and both wire exits with the [listing evidence](hardware/bench-sources.md#orders). The pictured module has a red/black **input** pair and a yellow/black **output** pair. Mark both blacks by their pair. A continuity beep between returns supports a common return. It cannot tell you which positive lead is the input.
2. If there is no label, require an exact physical and lead-pair match to the selected unit and a traceable part identity. If either is uncertain, keep it off. Obtain the maker's wiring diagram for that unit or use a marked replacement. Do not try 12 V on alternate wires.
3. Leave the output unloaded. Clip the meter across the confirmed output. Feed the input 12.0 V at a 0.10 A limit. Read volts DC. Turn off, add 1 kΩ across the output and repeat. Later repeat at the real load in 7.2.
4. The ordered converter is fixed. A screw-adjustable board is a different part. Identify it first. Set a verified adjustable substitute to 5.00 V with no electronics attached.

**Check before moving on**. Target 5.00 V. Use 4.90 to 5.00 V at the player in this build. Quarantine a high, reversed, unstable or current-limited output. The player data gives 5.0 V as the top of its supply range.

### 1.4 Prove all eight optocouplers

**Parts**. Opto board, independent 3.3 V and current-limited DC sources, 10 kΩ resistor, test switch, meter and leads. Leave the GPIOs disconnected.

1. Find the bank of 16 terminals. Look for eight pairs marked `1+`, `1−` through `8+`, `8−`. The other side has eight outputs and a separate VCC/GND pair. Use the [channel table](hardware/connections.md#opto). Do not guess from screw order.
2. The voltage boxes on this board are blank. Check the exact part and component values. The pictured 12 V inputs have **two 2.2 kΩ paths per pair**. Look for `222` or `2201` and trace each resistor to its input LED. On an unpowered board, diode mode may indicate forward polarity. An open reading through a resistor proves nothing. If polarity, supply pins or ratings remain unclear, stop. Never identify a voltage option by raising the voltage until it works.
3. With all supplies off, check for unintended continuity between channels and across the isolation gap. Connect the output VCC to 3.3 V and its GND to the 3.3 V return. Connect a 10 kΩ pull-up from O1 to VCC. Clip the meter from O1 to this GND. Power that side only.
4. Expect near 3.3 V. On the separate input side set a 15 mA limit. With power off, wire confirmed `1+` to +12 V and `1−` through the open test switch to the 12 V return. Turn on. Close the switch. The input should draw about 9 to 10 mA and O1 should fall below 0.75 V. Release it. Expect above 2.60 V, never above the actual 3V3 rail. Do not join the input minus to output VCC.
5. Power off and repeat for 2 to 8. Write down both readings. Check that adjacent channels do not change. If the board sources a high instead of sinking low, or only the indicator responds, stop and identify that version.

**Check before moving on**. Each output passes open and closed. The 12 V side has no conductive path into a GPIO. The installed system will share DC return, so never rely on this board for isolation from mains.

### 1.5 Prove the bridge without a motor

**Parts**. HiLetgo board, 12 V and 5 V supplies, leads, meter, 2.2 kΩ ¼ W resistor, four 10 kΩ pull-downs and three normally open switches. No motor or cabinet.

1. Follow the [BTS7960 table](hardware/connections.md#bridge). Set both supplies to a 0.10 A limit initially. Connect B+ and B− to the 12 V source and VCC/GND to the 5 V source. Join the returns. Leave both IS pins open. Put the resistor across M+ and M−. Put the meter across it, red on M+.
2. With power off, connect each logic input to GND through its own 10 kΩ resistor. Use one normally open switch from +5 V to RPWM and another to LPWM. Use the third to apply +5 V to both enable inputs for this loose-module test only. Leave all switches open. No buffer outputs may be attached.
3. Power logic first. Check all four inputs low. Apply 12 V. Follow the [truth table](hardware/connections.md#bridge) from top to bottom. Hold enable, press one direction, release direction, release enable. Verify zero before testing the other direction.
4. Expect opposite signs close to the supply voltage with one PWM high and both enables high. Disable before changing direction. A floating disabled output has no guaranteed voltage to ground. The resistor should see nearly zero differential volts.
5. End with all controls low. Drop motor supply first, then logic. Remove the resistor and tag both motor leads **parked**.

**Check before moving on**. Both signs appear, disable removes drive and the board stays cool. This proves switching into about 5.5 mA. It says nothing about safe motor current.

### 1.6 Play a known track

**Parts**. Player, backed-up microSD, reader, known speaker suitable for the player, 1 kΩ, optional 100 µF, bare ESP32 with the [test sketch](hardware/bench-test.md), USB cable and separate regulated 5 V.

1. Format the backed-up card as FAT32 if needed. Put a short, quiet MP3 at `/mp3/0001.mp3`. Eject cleanly. Insert it with power off. Use a known 8 Ω speaker rated for at least 3 W for this test, or wait for the original to pass 3.3.
2. Wire the [player pins](hardware/connections.md#player) temporarily. Use a single 1 kΩ between GPIO41 and RX. Connect both player grounds to 5 V return and join this to ESP32 GND. Keep the two positive supplies separate. If you have the 100 µF capacitor, fit it at the player with its positive lead at VCC and negative at GND. The speaker floats between SPK1 and SPK2.
3. Set the player supply to 5.00 V and start with a 0.5 A limit at low volume. Power the player, then USB on the bare ESP32. Wait for the card to initialize. Send `s` once at 115200 baud. It selects low volume and plays file 1. If it resets, stop and check voltage during playback, file naming, the card and speaker load.
4. Unplug USB first. Switch off 5 V. Remove the temporary series resistor when R9 on board A takes over. Keep only one local 100 µF capacitor when E is installed.

**Check before moving on**. You hear the expected file, with no resets. No speaker lead touches ground. If the speaker is still unknown, tag the player **awaiting 3.3**.

## 2. Build the perfboards

### 2.1 Make the passive input strip A

**Parts**. One 40 × 60 mm perfboard, two four-way plug sets, eight 10 kΩ resistors, one 1 kΩ resistor and wire.

1. Follow [A, hole by hole](hardware/perfboards.md#board-a). Test a base in scrap before drilling. Fit its two four-way bases, then the resistors and individual leads.
2. Keep A unplugged at both ends. Label each lead for its FNK0091 screw. Do not solder either controller board to perfboard.
3. Measure each input to the pull-up rail and the single series path from B20 to N20. Do not confuse the serial resistor with the pull-ups.

**Check before moving on**. Eight paths measure about 10 kΩ each to the 3.3 V bus. The player path is 1 kΩ. Both buses are isolated from each other.

### 2.2 Build the two 5 V buffers

**Parts**. Boards B and C1, two 20-pin sockets, two HCT245s, two 100 nF ceramics, resistors, terminals and wire.

1. Follow the [buffer plans](hardware/perfboards.md#buffers). B drives display and bridge logic. C1 raises the four load commands to 5 V. Keep the chips out.
2. Fit sockets with notches up. Install the bypass capacitors close to their sockets. Make the direction, enable, ground and resistor links first. Fit terminal bases, then signal wires.
3. With no inputs attached, feed 5 V at a 0.05 A limit. At both empty sockets measure pins 20 and 1 at 5 V relative to pin 10. Pin 19 must read 0 V. Switch off and discharge. Leave the chips out until 7.2.

**Check before moving on**. Each signal input measures about 10 kΩ to ground. On C1 check pin 5 too. A short would ground GPIO11. On B, pins 12 and 13 must remain independent. Each unused A pin is grounded.

### 2.3 Build the two sink drivers

**Parts**. Boards C2 and D, two 18-pin sockets, two ULN2803APGs, wire, two five-way plugs and 1 kΩ resistors.

1. Follow the [sink plans](hardware/perfboards.md#sinks). C2 sinks lamp, dispenser and meter currents. D turns qualified low-voltage sensor signals into isolated input drive. These boards have different wiring.
2. Wire pin 9 to return. Wire C2 pin 10 to the **same fused positive** as its loads. Wire D pin 10 to the fused opto supply. Pin 10 is the common cathode of the clamp diodes. Never use it as ground.
3. Leave the optional pull-ups on D out until 3.4 and 3.5 identify each signal. Test every empty socket. Leave the chips out until 7.2.

**Check before moving on**. No output shorts to its neighbor. C2 input 1 leads to C1 output 1. D input 2 leads only to the basket landing and its conditional pull-up. No 12 V rail reaches any D input.

### 2.4 Build audio and distribution

**Parts**. Boards E and F, remaining plugs, DFPlayer, 100 µF and 470 µF 16 V capacitors, insulated wire, shrink, clips and meter.

1. Use the [E and F plans](hardware/perfboards.md#auxiliary). Fit the two electrolytics with each stripe toward return. Support the player independently. Leave room to remove the card. Route the speaker pair together.
2. Make the fused feeds and returns on F with wire. Do not carry load current on a chain of solder blobs. Keep all external plugs out.
3. Work through the [solder checklist](hardware/perfboards.md#inspection). Check for whiskers and clipped leads. Clean off flux as its maker directs.

**Check before moving on**. No continuity between 5 V and 12 V, between a positive rail and return, or from either speaker terminal to ground on the bare wiring. Label and bag each checked assembly.

## 3. Identify the harness

### 3.1 Make a map before cutting

**Parts**. Unplugged cabinet, camera, labels, meter, notebook and [P2/P3/P4 worksheet](hardware/connections.md#harness).

1. Unplug the line cord. Remove all other power. Keep away from the old supply section until a qualified person has made it safe. Photograph both faces of each plug, the board legends, keys, latch and wire exits. Keep the old board for reference.
2. Find pin 1 from the marking and a second landmark such as the P2 key. A mating face mirrors a wire-entry view. Copy the orientation onto paper. Number the cavities and put a label on each conductor before separating any bundle.
3. Disconnect the plug at each end where possible. Touch the probes together in Ω mode and record the lead resistance. Probe a cavity and its suspected far end. Expect close to lead resistance, typically under 1 Ω extra. Flex the loom. An open reading means a break or a wrong endpoint. Multiple matches can mean a splice or a path through a load. Isolate the load and repeat.
4. Write down the **actual** color, endpoint and readings. Label unknown extras separately. Never connect an old transformer secondary, unidentified AC feed or rotating light to a DC rail.

**Check before moving on**. Every pin has a measured endpoint, an empty cavity or a hold tag. A harness color is never proof of function.

### 3.2 Separate switches, lamp and meters

**Parts**. Isolated P2, meter, current-limited bench source, labels and access to the door.

1. Probe P2-15, P2-14 and P2-12 in turn against the traced switch return. In continuity mode operate one switch at a time. Open to under 1 Ω means normally open. The reverse means normally closed. An intermediate resistance, shared light or circuit board needs identification before you treat it as a dry contact.
2. Trace P2-4 and P2-5 to the supply sides of the loads. Trace P2-6 and P2-13 to their returns. Confirm the two positives belong on one rail and the two returns belong together. Identify the lamp separately from the start switch. Find both ends of each counter coil. Check for a polarity mark or built-in diode. Do not reverse a suppressed coil.
3. With each load isolated, measure its cold resistance. An open coil needs repair. A very low reading calls for a current check. Keep the specified protection. For a plain 12 V filament, use 12 divided by cold ohms as an initial surge estimate. A meter reading across electronics does not give a usable load current.
4. Confirm the voltage and duty from the actual load or its data. Only then test one load on a fused, current-limited supply. Start low. Respect the specified pulse time for a meter. Record peak, sustained current and whether it reaches normal voltage. If the supply limits or you cannot capture a peak, leave that load disconnected. Use the [C2 limits](hardware/connections.md#sinks).

**Check before moving on**. Only isolated contacts go straight to opto inputs. Each output load has a polarity, voltage, peak and duty entry or a hold tag.

### 3.3 Trace the speaker and display

**Parts**. Isolated P2 speaker pair, P4, meter, camera and display board.

1. Probe P2-7 to P2-10 in Ω mode. A few ohms is plausible for a small dynamic speaker. A short or open is a fault. Check **each** lead to cabinet metal and DC return. Both must be open. Verify impedance and power from the actual speaker or matching data. DC resistance alone cannot tell you its wattage. If you cannot verify it, use the known test speaker.
2. On P4 trace pin 6 to board ground and pin 5 to its supply circuit. Verify the local regulator and polarity before feeding 12 V. Trace 1, 4 and 2 to the receiving ICs. Read their markings and check their data for input direction, supply and thresholds. P4-3 stays insulated. Trace it separately. Do not tie it to a supply.
3. If the supply checks out, power the display alone through a current limit. Start at 0.10 A. Stop at a collapsing rail. A higher setting needs a verified current budget. With the three signal wires open, meter them to P4-6 in DC volts. A level above 5 V, a driven output or an unidentified input means hold. Confirm the receiver rail at a documented test point. A 5 V reading alone does not prove the serial protocol.

**Check before moving on**. Record the speaker rating, P4 receiver IDs and idle levels. Keep display signals off until their direction and valid levels are known. You can test the three buffer outputs with the display unplugged.

### 3.4 Identify the ticket dispenser

**Parts**. Unmarked dispenser and P2, both isolated, meter, light, paper strip and a current-limited supply if qualified.

1. Trace P2-9 to the ticket detector and P2-11 to its destination with power off. Photograph the board, terminals and IC codes. If there is no label, trace the supply and return to the board circuitry. Match the board to a service diagram or a known revision. Never identify an unknown connector by applying 12 V.
2. Distinguish a motor winding from a controller's **run input**. A plain winding has a second motor lead and a low resistance. A board input may require an active high, an active low or a pulse. A resistance reading alone cannot settle that. Keep P2-11 out of C2 until you know the required drive, idle state and current.
3. Only with the supply confirmed, power the dispenser logic separately. Keep the motor inhibited. Probe P2-9 to its verified return in DC volts. Interrupt the optical path with a paper strip or use the documented manual feed. Log covered and clear levels. Classify it using 3.5. Use a scope or pulse capture for a fast output.
4. For an unmarked dispenser with no matching diagram, park **its supply, command and sense**. Separate it physically from a shared door feed. Simulate one ticket pulse with the test switch at opto 4. Never energize the whole door to find out what moves.

**Check before moving on**. The dispenser has a documented interface or is wholly isolated. The rest of the door can proceed separately.

### 3.5 Measure basket and position signals

**Parts**. P3, disconnected motor, meter, isolated supply, 10 kΩ test resistor, verified 5 V rail, nonconductive card and a helper if needed.

1. Trace P3-7 to the boards' supply inputs and P3-10 to return. On the matching ICE basket receiver, **local** P1-3 is 12 V in, P1-1 is ground and P1-2 is signal. Verify those traces to the 7805 and the 74LS05. P3-5 is the signal. The 12 V supply on the same plug does not set its logic voltage.
2. Check each board separately. Use the confirmed supply only. With all outputs disconnected, start with a 0.10 A limit. Read DC volts between signal and its own return. On the receiver, also check the regulator's identified output for about 5 V. Break each beam separately with a card. Try both together. Record all readings. Never put a 12 V pull-up on P3-5.
3. For P3-8, P3-11 and P3-12, log the three readings at left, center, right and every transition. Move a reflective target past the encoder if the mechanism resists. Never force a locked gearbox. Repeat in reverse. Keep the hoop power wires disconnected.
4. If a line floats, first identify the output part and its allowed voltage and sink current. A floating meter reading is **not** a voltage rating. Only for a known 5 V tolerant open collector, add 10 kΩ to regulated 5 V with power off. Recheck both states. Record this as provisional. Repeat under the actual D-board load in 7.2. Switch off before each change.

| Observed result | What you do |
|---|---|
| Known open collector, pulls low, releases to the test pull-up | For a 5 V rated line with enough sink current for the actual pull-up, plan a 1 kΩ resistor in 6.1. At 5 V allow up to 5.27 mA for a 5% resistor plus other loads. Confirm at most 0.5 V low and at least 3.5 V high under load in 7.2. Use this path for the matching basket. |
| Documented driven 0 to 5 V logic | Leave D's pull-up out. Use D only if the output can source the required input current and meets the same loaded levels. |
| Verified 12 V rated sinking output, or isolated contact | If it can sink the measured opto current at the highest rail voltage, bypass D for that channel. Use the contact path in the [channel table](hardware/connections.md#opto). This option excludes the basket. |
| Driven 0 to 12 V | Only a verified source that can supply the measured input current may drive an individual opto pair. Use the sourcing alternative in the table. Do not connect it to D. |
| 3.3 V only, weak sink, negative swing, mid-level, no clear change or unknown rating | Keep it out. Identify the part and use a purpose-rated input stage. Do not move a whole bank to a different voltage. |

**Check before moving on**. You have idle and active levels, driver type and a chosen path for each wire you plan to connect. A missing encoder state or an ambiguous sequence blocks motion. Do not assume Gray code.

### 3.6 Cut and terminate one wire at a time

**Parts**. Completed worksheet, cutters, ferrules, crimper, heat shrink, wire markers and the matching pluggable terminals.

1. Disconnect everything. Verify zero DC volts. Photograph the labeled plugs again. Leave the far-end device connectors intact. Cut only the retired controller ends, leaving a short labeled tail on each old plug for comparison. Save the plugs.
2. Match each new wire end to its tag and repeat continuity to the device. Follow the [termination key](hardware/connections.md#ends). Tug every crimp. Fit the screw plug but leave it unplugged.
3. Close off each unused end individually with insulated end caps or sealed heat shrink. Include P3-6, P3-9, P4-3, any unknown extras and all motor conductors until phase 9. Secure them clear of the mechanism.

**Check before moving on**. No live-capable end is exposed. All old AC wiring is isolated from your new harness. You can remove a plug and put it back by ID alone.

## 4. Mount the hardware

**Defer this phase for bench tests.** On isolated DC you only need secure, insulated temporary supports, protected leads and the fuses for the connected branches. Keep all bare metal clear. Return here before cabinet operation.
### 4.1 Lay out the cabinet

**Parts**. Bare mounting plate, paper templates, standoffs, mounting hardware, cable supports and covers.

1. With the cord out, mark the LRS and AC enclosure near the cord entry. Keep mains wiring in its own protected route. Leave the clearances, ventilation and screw penetration specified by the supply maker. Keep ticket dust and loose balls away.
2. For a temporary bench test, skip permanent drilling. Fix the loose boards on an insulated mat, shield the solder sides and use isolated DC only. For cabinet use, place the covered strips and DC fuses near the source. Keep the bridge near the motor cable with the heatsink in free air. Keep motor and power loops short. Put the converter and F between the rails and logic.
3. Keep the FNK0091 at an accessible edge, with the antenna clear of metal, copper and wiring. Leave room for USB, reset, card removal and terminal plugs. Put D near the sensor wires. Route speaker, serial and encoder pairs apart from motor and AC cables.
4. Check door swing, cable slack through the full safe travel and access to the disconnect. Remove the hardware before drilling. Deburr and vacuum the plate. Fit grommets, then standoffs. Never mount a solder joint against metal.

**Check before moving on**. Nothing can rub, pull a terminal, block a vent or enter the hoop path. No mounting screw hits the underside of a supply or circuit board.

### 4.2 Fasten and label

**Parts**. Tested modules, boards A to F, insulating hardware, clips and labels.

1. Mount the plates and boards. Use unconnected mounting holes or edge supports. Add strain relief before each bundle reaches a board. Support the DFPlayer and plug bodies separately from their solder joints.
2. Mark the 12 V and return strips, fuse IDs, polarity, power test points and every removable plug. Put a **remove USB before external power** label by the FNK0091. Mark the motor disconnect.
3. With all wire plugs still out, check that no circuit pad has accidental continuity to the plate. Leave AC bond verification to 5.1.

**Check before moving on**. All components are fixed. No metal debris remains. Each harness plug can be removed without cutting a wire.

## 5. Wire power

### 5.1 Have the AC section installed and checked

**Parts**. LRS-150-12, qualified installer, approved cord or inlet, strain relief, switch, enclosed line fuse, rated wiring and lugs, earth hardware and touch-safe guarded compartment.

1. Keep the cord out of the wall. Identify the actual local voltage and cord type. Retire the old board, old transformer feed and every abandoned live path. The HP2001X carried the only identified AC fuse and two DC fuses. An old switch, a 10 A DC blade or protection inside the supply does not replace that line fuse.
2. Retain the original cord and rear ON/OFF switch if they pass inspection. Have the installer check the insulation, plug, switch rating and protective conductor. Clamp the outer jacket at the entry. Bond all previously bonded metal, including moving doors, to protective earth using secure dedicated hardware. Use the connection schedule below. Keep insulation and barriers between line wiring and DC.
3. With the supply disconnected, have the installer set the selector for the actual service. Use 115 for the specified 85 to 132 VAC range or 230 for 170 to 264 VAC. Stop outside those ranges. Never change the selector under power.
4. Have the installer choose a compliant AC fuse for the local supply, cable, switch, inrush and available fault current. The old MDQ instruction applies to replacement of original fuses at their original ratings. The new supply is a different load. For 120 V service, the LRS lists 3 A typical at 115 V. A **4 A time-delay MDQ-4** in a listed or recognized, enclosed **3AG inline holder** such as an Eaton HFA is a starting choice for installer review. It allows 3 A at 75% of rating. Confirm line, wire, fault rating, temperature and cold-start energy against the time-current curve. The published 60 A cold-start figure is at 230 V. It supplies neither a 120 V pulse duration nor proof that this fuse survives it. The manual does not establish a new AC fuse size. Do not assume this selection at 230 V. Record **volts ____ amps ____ time characteristic ____ interrupt rating ____**. A blank is a stop.
5. Check [the holder and fuse data](hardware/bench-sources.md#power). A 3AG cartridge measures ¼ × 1¼ inch. The MDQ-4 table gives a 200 A interrupt rating at 250 VAC. Get the required rating at the actual service. For the HFA, check the recognition conditions on wire gauge and tooling. If either part falls short, use a properly rated assembly. A 12 V blade holder cannot go here.
6. Have the installer verify the line path, polarity where applicable, protective bond continuity, insulation and strain relief using the applicable safety tests. A continuity beep alone cannot certify an earth bond. Fit the terminal guard and secure the AC compartment. Route insulated DC test leads to a safe external point.

| Function | Termination to verify while unplugged |
|---|---|
| Identified live | Inlet → enclosed AC fuse near entry → rated line switch → LRS 1, AC/L |
| Identified neutral | Inlet → LRS 2, AC/N, through a linked pole where required. Never switch neutral alone. |
| Protective earth | Inlet → dedicated chassis bond and LRS 3, FG. Retain all metal bonds. Never switch or fuse earth. |
| DC side | 4 and 5 are −V. 6 and 7 are +V. Use the [strip schedule](hardware/connections.md#strip-schedule). |

Use the termination specified for each inlet, fuse holder and switch. Use rated professional crimps and insulated boots. For the LRS terminal block use compatible captive lugs, verify the actual terminal markings and follow the [manufacturer's installation instructions](hardware/bench-sources.md#power). Keep the selector accessible only when unplugged.

**Check before moving on**. Installer sign-off ____ date ____ line fuse ____ earth test ____ cover fitted ____. Only then perform the LRS part of 1.2. Otherwise keep the mains route physically disconnected and continue on isolated bench DC.

### 5.2 Build the 12 V distribution

**Parts**. T+ and T− strips, combs, 14 and 18 AWG wire, matched insulated rings, WAGOs and [holders and blades for the chosen setup](hardware/connections.md#fuses). Add the disconnect before motion.

1. Follow the [fuse and strip tables](hardware/connections.md#fuses). Leave every fuse out. Cover each unused live screw. Run positive and return side by side. Keep switch wiring and 12 V away from the player and antenna.
2. Take only LRS +V through F0 to T+1 and −V to T−1. For bench-only cabinet tests disconnect **both LRS DC leads**. Insulate them. Substitute the current-limited source at the input to F0 and T−1. Never parallel two supplies.
3. For a short bench test, wire F0 and F1. Add F6 in 5.3. Add F3 only for verified sensor tests. Leave all other branches disconnected at the strip. For the full build, follow the seven-position schedule. Join each device to its own numbered return. Check that every empty holder interrupts its feed.
4. Label the F5 position **motor disabled**. Store the provisional blade separately. Leave the bridge power and all cabinet loads unplugged.

**Check before moving on**. With the source leads disconnected, T+ has no continuity to T− or chassis. Every return reaches T−. No branch positive reads through to T+ across an empty holder. No exposed copper shows past a clamp.

### 5.3 Distribute 5 V and 3.3 V

**Parts**. Checked converter, F6, F, A and module supply leads.

1. With every source removed, land the converter input on F1 and T−2. Run its output through F6 to F.E1 and the output return to F.E2. Leave the controller, bridge, USB, sensors and door disconnected so they cannot create an accidental return.
2. C2 and D need a common return to T−. Test the converter's two return leads in Ω mode both ways. If the maker identifies a common return and you measure near lead resistance, leave T−7 empty. For a confirmed isolated output, use the [T−7 bond](hardware/connections.md#low-voltage-fan-out-on-f) only if the maker permits it. If the return is unknown, the readings disagree or bonding is prohibited, stop. Use a compatible converter for this circuit.
3. Connect F.E. Measure F.E2 to T−1. Require a steady reading close to lead resistance, under 1 Ω extra. A brief beep, open circuit or variable reading fails. Never use the USB shield, chassis or earth as a DC return.
4. Feed both HCT buffers, D pull-ups, player and bridge logic from F. Use the [controller feed check](hardware/connections.md#power-path) separately.
5. Feed A J1 from FNK0091 L01. Take A N1 to opto VCC. Join opto GND to logic return. Keep F H3 insulated during USB tests. Never feed the board from USB and the external 5 V pin together.
6. Keep the individual module feeds disconnected at the load ends until phase 7. Label and insulate their free ends or park them in unplugged screw plugs. Keep the converter output separate from the controller while checking it.

**Check before moving on**. Every converter-fed load traces to F6, including the bridge **logic** supply. F.E2 reaches T−1 without USB. No motor load goes through F. The ESP32, player, chips and cabinet loads can all stay disconnected for the first voltage check.

## 6. Wire the signals

### 6.1 Connect the input paths

**Parts**. FNK0091, A, D, opto board, F, phase 3 worksheet and tagged P2 and P3 wires.

1. Use the [opto table](hardware/connections.md#opto). Connect O1 through O8 to A1 and A2 in channel order. Wire the eight A output pads to FNK0091 L03 through L10. Connect the three confirmed dry switch lines to their minus inputs. Check that each closes to the traced return.
2. Fit only the qualified D pull-ups with power off and the socket empty. Defer D.1 to 8.2. Bring P3-5 to D.2. Trace D pin 17 to opto 5−. The red +12 V lead goes to 5+ on the **other side of the driver**. Keep it off D.2. Apply the path you measured for ticket sense and each RE line.
3. For any deferred input leave its supply feed and signal disconnected at the cabinet. Use a temporary test switch as in 1.4 with the corresponding D output removed. Tag that reading as a simulation.

**Check before moving on**. Ring out each path with power removed and ICs out where needed. Each GPIO has exactly one opto output. No two output terminals are joined. Park the cabinet plugs for phase 7.

### 6.2 Connect loads and display

**Parts**. FNK0091, B, C1, C2, F, P2 and P4 plugs, four 2.2 kΩ dummy loads.

1. Connect L11, L14, L15 and L16 to C1 and C1 to C2. Check output order against [the sink table](hardware/connections.md#sinks). Before using a real load, clip a 2.2 kΩ test resistor from **fused** door positive to each output you want to check. Four separate resistors let you see a wrong channel. At 12 V each dissipates about 0.066 W.
2. Keep P2-11 out unless the dispenser is qualified. Never share a dummy resistor with a real load. Leave the lamp and counters out until test time. Wire a separate removable connector for a held branch if needed.
3. Connect R17, R08 and R07 to B. Order B.P as **data, clock, enable**, going to **P4-1, P4-4, P4-2**. Keep B.P unplugged until the display is ready. Insulate P4-3 individually.

**Check before moving on**. Pin 10 on C2 reaches the same fused positive as the loads. No counter or ticket command has a live load attached. The display has no 5 V drive into an unpowered board.

### 6.3 Connect sound and bridge logic

**Parts**. FNK0091, A, B, E, DFPlayer, measured speaker pair, bridge and secured logic harness.

1. Wire R06 to A B20 and A N20 to E2.3. Check the single 1 kΩ at A. Take E1.1 and E1.2 only to the isolated speaker. Keep the card in place.
2. Run L17, L18 and L19 to B. Take B.R1, B.R2, B.L1 and B.L2 to their [named pins](hardware/connections.md#bridge). Check all eight positions with a meter. Leave R_IS and L_IS empty. Use short Dupont leads only for attended dummy tests. Fit a retained header plug before motion. Check for a pull-down on each command at the module. If controls float when disconnected, fit verified pull-downs or keep the bridge out.
3. Keep the motor pair isolated. Secure the four P3 motor wires clear of metal. Leave B+ and B− disconnected until phase 9. Keep the disconnect open and F5 out.

**Check before moving on**. GPIO14 controls both enable paths through separate outputs. Neither enable is strapped high. The bridge remains unable to move the hoop.

## 7. Power up in stages

### 7.1 Check the empty rails

**Parts**. Meter, clip leads, verified source, fuses for the connected branches, labeled plugs and notebook. Keep F5 out. Use the [branch checks in 7.2](#72-add-logic-sensors-and-loads-in-order) to skip any disconnected circuits.

1. On the bench, leave the cabinet unplugged and use an isolated current-limited DC source. For the installed route complete 4 and 5.1 first. Never apply AC with the cabinet open. Arrange protected, labeled external low-voltage test points first.
2. With all sources unplugged, remove output loads, board plugs and ICs. Check polarity, earth sign-off if using AC, covers and individual fuse values. A capacitor may give a brief beep while charging on the meter. A steady near-zero reading between a positive rail and return means stop.
3. Fit F0 alone. Test TP1. Switch off, wait for 0 V and add F1 for TP2 and TP3. If you are checking the converter alone, stop after TP3 and power down. Wait for the [capacitors on B, C1 and F](hardware/perfboards.md#stock) before TP4.
4. Before TP4, disconnect power, verify zero volts and plug F.E back in. Attach the empty logic boards. With USB, bridge, door and sensors still off the circuit, check C2 and D socket pin 9 to T−1 for under 1 Ω extra. If either return is open or unstable, stop and repeat [5.3](#53-distribute-5-v-and-33-v).
5. When both returns pass, keep power off and **fit the 2 A blade at F6**. Keep the player, controller and opto out. Power up for TP4. Power down between every change.

| Test | Red clip | Black clip | Expected DC | Actual |
|---|---|---|---|---|
| TP1 | T+1 after F0 | T−1 | 11.8 to 12.2 V | ____ |
| TP2 | Converter input + after F1 | Its input return | Close to TP1 | ____ |
| TP3 | Converter output + | Its output return | 4.90 to 5.00 V | ____ |
| TP4 | F.E1 then B and C1 pins 20 and 1 | F.E2 then each pin 10 | Close to TP3. Pin 19 to 10 near 0 V. | ____ |
| TP5 | FNK0091 L01 | R20 | 3.15 to 3.45 V on USB | ____ |
| TP6 | Opto VCC | Opto GND | Close to TP5 | ____ |
| TP7 | D pin 10 then C2 pin 10 | Each pin 9 | Close to TP1 with F3 then F2 | ____ |
| TP8 | E2.1 | E2.2 | 4.90 to 5.00 V during playback | ____ |
| TP9 | F.D1 | F.D2 | Close to TP1 with F4 | ____ |
| TP10 | Bridge VCC | Bridge logic GND | Close to TP3. B+ still disconnected. | ____ |

These are commissioning targets. Use the device limits as hard stops. A reading at the supply does not guarantee the same reading at the far end of a cable.

**Check before moving on**. TP1 to TP4 pass. Check that the 470 µF capacitor is correctly oriented, stays cool and discharges. Stop on reversed polarity, excessive voltage, heat, smoke, current limit or an opening fuse. Never bridge a fuse.

### 7.2 Add logic, sensors and loads in order

**Parts**. Tested boards, Lite and breakout, USB cable, verified sensors, player, resistors and meter.

Use only the branches you have wired and checked. Mark skipped readings pending. With the four original holders and correct blades you can test the 5 V path and add F3. For that setup leave F2, F4 and F5 disconnected.

| If this branch is absent | Skip these checks |
|---|---|
| F3, sensors | Leave D and sensor wiring out. Skip steps 3 and 4, TP7 on D and powered cabinet inputs in 8.2. You can still do the bare-board USB test. |
| F2, door | Leave C2 and the door unplugged. Skip step 5, TP7 on C2 and 8.3. |
| F4, display | Leave P4 unplugged. Skip TP9. You can still test the unloaded outputs of B in 8.4. |

1. Upload mode 0 to the bare controller first if you skipped 1.1. Remove USB. With power off, align the notches and insert only the chips for the tests you are running. Check for folded legs. Test the controller by itself at TP5. Then add the opto and A for TP6. Confirm that the eight open lines are high. Check the difference with and without the breakout as described on the [pin sheet](hardware/connections.md#terminal-labels).
2. Keep GPIO leads unplugged while independently powering modules. Once verified, power down and connect them. Bring up the 5 V receivers before the USB controller. Take the controller off first at shutdown. Never leave a driven signal connected to an unpowered receiver. Isolate each harness before a separate supply test.
3. Leave all dispenser connections off, including P2-9. Leave out the D.1 pull-up and isolate D pin 18 from opto 4 for the switch simulation. Ground unused D inputs on the board side only after isolating their pull-ups and sensor leads. With power off, fit the 1 A blade at F3. Power the verified sensors and D together. Check TP7 on D.
4. For signals routed through D, measure each input relative to D pin 9. Require at most 0.5 V low and at least 3.5 V high, within the sensor's rating. On every connected opto output, including the paths that bypass D, require below 0.75 V and above 2.60 V. If any check fails, shut down and isolate that channel. Only now accept events in 8.2.
5. With power off, fit the 1 A blade at F2 with dummy loads only. Test TP7 on C2. Verify that the four outputs sit near door positive through their resistors at reset. Keep an unidentified dispenser completely off the door feed.
6. Add the player. Measure TP8. For the display branch, power down, fit the 1 A blade at F4 and measure TP9 under power with P4 unplugged. Add bridge logic only at TP10. Check both enables and both PWMs low. Power-cycle with the dummy loads still in place. A reset must not command any load.
7. Log current at idle and during sound and each test. Measure the 5 V rail during a cold start with both added capacitors. Stop on cycling, sag or overshoot. Use a scope for fast excursions if resets occur. A healthy unloaded reading does not rule out brownouts.

**Check before moving on**. Each added branch has a reading. The 5 V loads stay below F6's budget. The 12 V total includes the converter input, not the 5 V currents counted again. Keep headroom below F0, every fuse, the converter rating and cable limits.

## 8. Flash and test

### 8.1 Load the test sketch

**Parts**. Bare board, computer, USB-C data cable and the [serial test sketch](hardware/bench-test.md). Remove the controller from the breakout with all power off for flashing.

1. Install Arduino IDE 2. Under Preferences, add the [ESP32 package index](https://espressif.github.io/arduino-esp32/package_esp32_index.json) to Additional Boards Manager URLs. Install **esp32 by Espressif Systems** in Boards Manager. The sketch targets the 3.x core. Select **ESP32S3 Dev Module**.
2. Take the port marked UART, not the native USB port. Set **USB CDC On Boot** to Disabled for this UART route. Choose OPI PSRAM. For the FNK0099K N16R8 set 16 MB flash and a 16 MB partition such as 3 MB APP / 9.9 MB FATFS. For any verified N8R8 board select 8 MB flash and an 8 MB partition. Confirm the marking first.
3. Connect the USB data cable only. Select the port that appeared. If none appears, try a known data cable and identify the USB bridge. The Lite uses a CH343. Follow [Freenove's driver steps](hardware/bench-sources.md#controller) for that board.
4. Copy the sketch with `mode = 0`. Verify, then Upload. If the port exists but it cannot connect, hold BOOT, tap EN/RST, release BOOT and retry. Tap reset once after upload. Open Serial Monitor at 115200 with no line ending.
5. Look for `mode 0  11111111` on a bare board. The repeating line is the heartbeat. It avoids depending on the RGB LED. Reconnect only the tested circuits with power off.

**Check before moving on**. The log repeats without resets. This is a hardware test. **There is no game firmware to flash yet.** Opening the existing web page in a browser runs a simulation until real firmware serves it and responds.

### 8.2 Check the eight inputs

**Parts**. Mode 0, test switch, opto, A, D, traced contacts and sensors. A bare ESP32 and switch suffice for the first check.

1. On a bare board use a dry switch to GND only. Try each input in this order. Fit leads with power removed. In the cabinet use the tested input stage. Do not short a powered sensor to ground to simulate it.
2. Operate one control at a time. Check **only** the expected position changes. Log the resting and active bits. Insert a ball by hand through the stationary hoop. Block each beam separately. Move the encoder target through its safe range.
3. Simulate a ticket with a switch on opto 4 as in 7.2. For a real detector, first verify its separate supply and output in 3.4. Power down. Remove the test switch. Keep the feed motor and P2-11 disconnected. Only if you can isolate the motor, connect the verified sense path from 3.5. For D.1 remove the temporary ground. Before soldering a qualified pull-up, remove the chip and disconnect all leads. Repeat the resistance and polarity checks before reinserting D. Restore D pin 18 to 4− only for that path.
4. Power the detector and its interface together. Repeat the loaded checks from 7.2. Pass one paper gap through the detector. Repeat slowly and observe release. If you cannot power both together or keep the feed motor off, stick to simulation.

| Printed position | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Signal | Coin 1 | Coin 2 | Start | Ticket | Basket | RE1 | RE2 | RE3 |
| GPIO | 4 | 5 | 6 | 7 | 15 | 16 | 17 | 18 |
| Protocol bit | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| Rest / active | ____ | ____ | ____ | ____ | ____ | ____ | ____ | ____ |

**Check before moving on**. Each active line changes and returns. Record missing coin slots as absent. Record simulated channels separately. Keep the raw encoder sequence. A successful simulation proves the input electronics alone.

### 8.3 Test the door outputs

**Parts**. Mode 1 with resistors only, C1, C2, F2 and meter. For later mode 2 tests use only qualified loads.

1. Disconnect real loads and upload mode 1. Clip from the selected C2 output to pin 9. With the 2.2 kΩ test loads fitted, expect near +12 V at idle. Send `1`, `2`, `3`, then `4` separately. Expect a fall near ground for 1.5 seconds and a return high. Probe the corresponding C1 output if it fails. Expect near 5 V while commanded.
2. Confirm the order is lamp, dispenser command, ticket meter and coin meter. In mode 1, `2` pulses GPIO9 for 1.5 seconds. Test it with the **dummy resistor only**. If a low exceeds the load's allowed threshold, leave that channel out.
3. Remove power and all loads. Upload mode 2. Attach only the qualified lamp. Try `1`. It should light briefly. For each verified counter try one `3` or `4` only if 25 ms is permitted. Record the count before and after. A real test advances a mechanical count.
4. Keep P2-11 isolated until its drive is identified and firmware can stop after the first verified ticket event or a short independent timeout. Then load one strip, stand at the disconnect and request **one** ticket. Stop on no pulse, a second ticket or continuing motion. Until then record **dummy only**.

**Check before moving on**. Every output is either proved at the stated load or explicitly held. No load energizes on boot. Do not repeat a failed pulse to force a jammed meter.

### 8.4 Check sound, display and bridge logic

**Parts**. Mode 0 for sound. Mode 1 for resistors and unloaded logic. Keep P4 and the motor disconnected.

1. With the player powered, send `s` in mode 0. Check file 1 at low volume. For later tracks prepare `0002.mp3` through `0008.mp3` in the same folder.
2. Return to mode 1 with real loads removed. Send `d`, `k`, `e` one at a time. Probe B.P1, B.P2 and B.P3 to logic return. Expect only the selected line near 5 V, then low. On the harness these go to P4-1, P4-4 and P4-2. Keep the display off until you know the receiver chips, bit order, clock edge, frame length and enable polarity.
3. With the bridge motor pins empty and B+ disconnected, send `r`, `l`, `a`. Measure RPWM, LPWM, then both enables to logic GND. Expect 0 V at rest and near 5 V for the selected function. Confirm the loaded high meets the fitted buffer's threshold. The sketch never commands PWM and enable together.
4. Restore mode 0. With power off, remove the dummy resistors. Keep unproved devices disconnected.

**Check before moving on**. One correct sound, three separate display transitions and four correct bridge logic levels are recorded. An actual display frame and hoop motion are still pending.

### 8.5 Record what works

**Parts**. Test record, [firmware plan](../firmware/README.md) and [page protocol](../web/PROTOCOL.md).

1. Record each function as **measured**, **simulated**, **held** or **absent**. Save the photo set, cavity worksheet, polarity table, current peaks, fuse list and encoder sequence with the cabinet.
2. For future firmware, map `io.in` bits 0 to 7 in the order above. Convert raw polarity to actual events. Map `io.out` bits 0 to 3 to the four C2 channels. Confirm one credit per intended coin, one start, one basket per ball, known display digits, one ticket per optical event and the right meter counts.
3. Once real firmware exists, test its `/ws` handshake and live input changes on a private network. Confirm a physical switch changes the page and that you are outside simulation. Check test-mode restrictions on `lamp`, `pulse` and `jog`. Check `sound` tracks 1 through 8. Leave remote hardware access off and do not forward ports.
4. Stop here without a motor. Store F5 outside the cabinet. A stationary hoop is enough to prove the scoring input. The diagnostic sketch does not play a round.

**Check before moving on**. No loose live ends remain. Everything that depends on future firmware, unknown signal levels or the unpurchased motor stays tagged. Keep the cabinet out of public use.

## 9. Add the hoop motor later

### 9.1 Choose a motor and prove the fit

**Parts**. Original mechanism, calipers, straightedge, notebook and the [motor references](hardware/bench-sources.md#motion). No motor purchase is assumed.

1. With power removed, support the backboard. Mark shaft center, clutch height, bracket orientation, mounting pattern, end travel and cable clearance. Check the bearing and reflective decal. Keep the original BB1034 slip clutch. Confirm it works independently of the gearbox. Do not force a worm drive backward.
2. Read the old motor plate. Check whether the original BB2009 can be reused or rebuilt. Ask for the actual voltage, speed under load, starting and locked-rotor current, duty and mounting drawing for the quoted unit. The 9000-series drawing shows family dimensions. Measure the actual clutch bore, shaft flat, length, bolt spacing, offset and housing depth before selecting parts.
3. Compare the original to the [coupling plan](hardware/hoop-motor.md). If replacing, match the shaft profile as well as its diameter. An 8 mm D shaft and an 8 mm REX shaft require different mating hardware. Select a supported stub shaft, bearing, collars and coupling for the measured bore. Align both shafts without forcing the bearing sideways. Retain the original release function. Guard the coupling.

| Option, none newly ordered | Known at 12 V | What still blocks power |
|---|---|---|
| Existing BB2009 or quoted equivalent | ICE describes a reversing 12 V drive and historical 50% duty | Verify the actual gear ratio, current and condition. A family data sheet cannot establish stall current. |
| BRINGSMART 40 RPM worm candidate | Listing gives 0.35 A no load and 1.6 A rated at about 30 RPM | **Stall unknown**. Get a verified figure. Check right-angle fit and clutch slip. |
| 5203-2402-0139 planetary candidate | 43 RPM free, 0.25 A no load, **9.2 A stalled** | A stalled motor alone nearly consumes F0. Check controller, protection and shaft compatibility before choosing it. |

**Check before moving on**. You have a specific data sheet or supplier confirmation, sufficient travel, an operating clutch, a guard and a current budget. A motor in a wish list or quote is not an order.

### 9.2 Prove electrical and mechanical protection

**Parts**. Qualified motor, DC-rated current limiter or protective disconnect, matched F5, meter with peak capture, secured logic connector, guarded mechanism and motion-capable firmware.

1. Compare worst-case starting, running and locked-rotor currents with the actual branch fuse curve, wire, connector, bridge cooling, disconnect, PSU and other simultaneous loads. For example, 9.2 A plus 1 A elsewhere already exceeds the 10 A trunk. A 43 A chip current-limit figure is not the board's continuous rating. Never deliberately lock the hoop to measure stall.
2. Keep F5 out if startup or stall is unknown. Do not assume a 3 A blade opens immediately at stall. Set independent current protection to stop a jam within the verified limits of the weakest part. Check motor braking and return energy against the supply's limits. Provide a suitable clamp or energy sink if needed. Do not route motor current through a perfboard.
3. Test the firmware with the bridge motor supply physically open. On reset, fault, loss of position changes or stale commands, require **both PWMs and both enables low**. Verify a lost jog stream stops within 300 ms, including a locked phone. Require a short travel-specific no-change deadline, a direction interlock, limited duty and a maximum run time independent of the encoder. Reject impossible position changes. Never test an obstruction with a hand.
4. With all power off, trace each of the four P3 motor wires to the isolated motor terminals. Join only confirmed duplicate paths as in [the bridge table](hardware/connections.md#bridge). Put the disconnect within reach. Check M+ and M− are isolated from chassis and return. Keep the original motor disconnected if testing a replacement.

**Check before moving on**. An independent stop, proven firmware, known safe current, guarded clutch and measured position feedback are all present. **The supplied sketch cannot pass this gate.**

### 9.3 Try supervised motion

**Parts**. Signed-off setup from 9.2, helper, current monitor, small ball and guarded disconnect.

1. Start with motor power off. Center the mechanism without back-driving a locked gear. Confirm the position bits agree. Secure the cabinet and keep everyone out of the travel path. Assign one person to the disconnect.
2. Only now fit the qualified F5 with power removed. Start at the lowest verified duty for one short jog away from the nearest limit. Stop. Check direction, current, coast distance and encoder changes. If direction is wrong, switch off and correct the direction mapping before trying again.
3. Test the opposite direction after a full stop. Increase travel gradually. Check limit margins at both ends. Release the jog control. Confirm stop on release, lost connection and reset first without load, then under guarded, supervised conditions. Stop on noise, binding, a hot connector, missed feedback or excess current.
4. Close all guards before a trial round. Compare physical coins, starts, baskets, displayed score, sounds, meters and tickets with the recorded events. Recheck the wiring and temperatures after shutdown. Keep the machine out of service until every safety and gameplay check passes.

**Check before moving on**. Record measured currents, stop times, end clearances, final fuse ratings and any held item. Disconnect power if a check fails. Never leave an experimental setup running unattended.
