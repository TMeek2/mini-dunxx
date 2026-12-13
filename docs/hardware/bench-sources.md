# Bench sources and corrections

Use the [build guide](../build-guide.md) in order. If two parts differ, stop at the affected branch. A seller photo can identify a candidate. Match its package, revision, connector labels and measurements before you use a rating. The tables are a proposed design. The test sketch and diagrams cannot prove the hardware in your cabinet.

[Controller](#controller) · [Logic](#logic) · [Power](#power) · [Audio](#audio) · [Motion](#motion) · [Orders](#orders) · [Corrections](#corrections)

## Controller

| Source | What to check |
|---|---|
| [Lite pinout](https://github.com/Freenove/Freenove_ESP32_S3_WROOM_Board_Lite/blob/main/Datasheet/ESP32S3_Lite_Pinout.pdf), [FNK0099 documentation](https://docs.freenove.com/projects/fnk0099/en/latest/), [board family](https://store.freenove.com/products/fnk0099) | Read the two 20-pin rows with USB down. The older [setup notes](https://docs.freenove.com/projects/fnk0099/en/latest/fnk0099/codes/C/Preface.html) describe an earlier single-board offer. The current store identifies FNK0099K as a 16 MB two-pack. Use the marking on each module and the [CH343 instructions](https://docs.freenove.com/projects/fnk0099/en/latest/fnk0099/codes/C/Preface.html#installing-ch343). Leave the user LED, RGB LED, UART pins and native USB alone. |
| [FNK0091 supported boards](https://store.freenove.com/products/fnk0091), [terminal and power guide](https://docs.freenove.com/projects/fnk0091/en/latest/fnk0091/codes/tutorial/Preface.html) | Freenove ESP32-S3 series, outer legends, independent indicators, 7 to 12 V jack and 0.5 A limit at the 3.3 V header. Leave the jack empty. |
| [CB9101 V1.1 circuit](https://github.com/Freenove/Freenove_Breakout_Board_for_ESP32/blob/main/Datasheet/CB9101_V1.1_Schematic.pdf), [indicator inverter](https://github.com/Freenove/Freenove_Breakout_Board_for_ESP32/blob/main/Datasheet/74HC04.pdf) | Follow P6, Q2 and P1.20. The 5 V nets are distinct. U3 through U8 sense the signals. At the specified 74HC04 leakage, each 10 kΩ pull-up should lose no more than 10 mV to the indicator input. At a 5 V supply a 3.3 V high may fall short of a guaranteed HC high. Check the actual GPIO levels. See the [power test](connections.md#power-path). |
| [ESP32-S3 chip](https://www.espressif.com/sites/default/files/documentation/esp32-s3_datasheet_en.pdf), [WROOM module](https://www.espressif.com/sites/default/files/documentation/esp32-s3-wroom-1_wroom-1u_datasheet_en.pdf), [DevKitC-1 reference](https://docs.espressif.com/projects/esp-idf/en/v5.0/esp32s3/hw-reference/esp32s3/user-guide-devkitc-1.html) | Check boot straps, memory pins and input thresholds. For a 3.3 V rail the 0.75 × VDD high and 0.25 × VDD low thresholds are about 2.48 V and 0.83 V. Aim for full rails. Recalculate at the measured supply. A DevKitC-1 has 22 pins per row. No offset fixes the mismatch. |
| [ADC sharing](https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-reference/peripherals/adc/adc_oneshot.html), [Arduino installation](https://docs.espressif.com/projects/arduino-esp32/en/latest/installing.html), [serial API](https://docs.espressif.com/projects/arduino-esp32/en/latest/api/serial.html) | ADC2 shares resources with Wi-Fi. This design uses no ADC. The sketch uses the UART console and a second serial port for audio. |

## Logic

| Source | Check before wiring |
|---|---|
| [ICE MD9001](https://parts.icegame.com/products/service-manual-mini-dunxx-md9001) or [service manual listing](https://www.betsonparts.com/service-manual/innovative-concepts-mini-dunxx-service-manual.html), Rev A, basket diagram p. 17 and main board p. 19 | Separate local P1 from main plug P3. Check the receiver regulator and U4 output path. Treat unreadable cavities as unresolved. Verify P2, P3 and P4 by continuity. |
| [TI SN74LS05](https://www.ti.com/lit/ds/symlink/sn74ls05.pdf), recommended conditions | 4.75 to 5.25 V supply, 5.5 V maximum high output voltage in operation, 8 mA low output rating. Treat the combined open collectors as one 8 mA budget. Start with a 10 kΩ test pull-up to 5 V. Use D and its qualified 1 kΩ pull-up for the loaded test. |
| [MOPFOL input and output drawing](https://www.amazon.com/dp/B0GGBTTF49) | The selected version takes 12 V across each input pair and has 3.3 V NPN outputs. Two separate input LED paths with about 2.2 kΩ each explain the approximate current. Confirm the installed resistors and switching levels. No independent certification of the unmarked variant is available. |
| [TI SN74HCT245](https://www.ti.com/lit/ds/symlink/sn74hct245.pdf), N package, pin functions, operating conditions and layout | 4.5 to 5.5 V supply, TTL input limits, 6 mA output check, DIR high and active-low OE grounded. Decouple each IC locally. A 74HC245 has different input thresholds. |
| [Toshiba ULN2803APG](https://toshiba.semicon-storage.com/us/semiconductor/product/linear-ics/transistor-arrays/detail.ULN2803APG.html), [archived Toshiba sheet](https://www.datasheetarchive.com/datasheet/ULN2803APG/Toshiba?term=uln2803apg&version=1), pp. 1 to 4 | Use the APG pin order, clamp common, input minimum of 3.5 V for on and package limits. The 123 mA figure applies to eight outputs at 25 ms and 50% duty. It cannot qualify a continuously lit lamp. Check duty and dissipation separately. |
| [Project I/O order](../../web/PROTOCOL.md), [firmware plan](../../firmware/README.md), [network restrictions](../safety.md#the-network) | Keep the input bits, output bits, supervised test mode and 300 ms jog timeout in the real firmware. A serial-only diagnostic cannot serve the control page or run a game. |

## Power

| Source | What it establishes |
|---|---|
| [ICE manual](https://parts.icegame.com/products/service-manual-mini-dunxx-md9001), setup, power switch and fuse service | The original cord and switch are separate. The HP2001X carried one enclosed AC fuse and two DC fuses. ICE's same-rating MDQ replacement rule applies to that original assembly. |
| [Mean Well LRS-150 specification](https://www.meanwell.com/Upload/PDF/LRS-150/LRS-150-SPEC.PDF), [enclosed supply installation](https://www.meanwell.com/Upload/PDF/Enclosed_Type_EN.pdf) | Check the -12 column, 12 V at 12.5 A, selector ranges, 3 A typical at 115 V and typical cold inrush of 60 A at 230 V. Use the mechanical drawing for terminal order. Check the installation table for conductor size, terminal torque, orientation, clearances and screw depth. The 10 A DC trunk fuse follows [project safety](../safety.md). |
| [Eaton MDQ-4](https://www.eaton.com/us/en-us/skuPage.MDQ-4.html), [archived Eaton sheet](https://www.datasheetarchive.com/datasheet/MDQ-4/Eaton?term=MDQ-4&version=1) | This 4 A time-delay cartridge has a 250 VAC rating. Its table lists only 200 A interrupting capacity at the rated voltage. Do not assume that covers the available fault current. Get an adequate interrupt rating at the actual service voltage. |
| [Bussmann HFA data](https://www.datasheetarchive.com/datasheet/BK%2FHFA/Cooper-Bussmann?term=BK-HFA&version=1) | Enclosed inline holder for ¼ × 1¼ inch 3AG cartridges. This 250 V, 20 A holder has specific conditions of recognition, including 12 AWG copper with a WT-180 crimp. The HFA-HH differs. Have the installer select a compliant combination, including terminations and strain relief. A holder's rating does not size the fuse. |
| [WAGO example](https://www.wago.com/us/wire-splicing-connectors/compact-splicing-connector/p/221-413) | Match the exact 221 variant, conductor range and strip length on the part. Use separate ports for the two old motor leads and the new pigtail, only once you verify both destinations. |

F1 to F6 are design limits for these branches. They are not manufacturer guarantees. Select the correct blade size and check current, startup, temperature and interrupt rating with the actual parts. See [fuse positions](connections.md#fuses) and [5.1](../build-guide.md#51-have-the-ac-section-installed-and-checked). You can finish the DC tests without a mains fuse selection while the cabinet remains disconnected.

## Audio

Use the [DFRobot pin diagram and specifications](https://wiki.dfrobot.com/dfr0299/), [module page](https://www.dfrobot.com/product-1121.html) and [serial command implementation](https://github.com/DFRobot/DFRobotDFPlayerMini/blob/master/DFRobotDFPlayerMini.cpp). Check the 3.2 to 5 V supply range, low-voltage serial input, 1 kΩ series resistor, 9600 baud, card format and speaker outputs. The 100 µF local capacitor and 470 µF bus capacitor are build choices. Check startup and playback on the actual converter. They cannot correct an overvoltage.

## Motion

- Compare the [HiLetgo listing](https://www.amazon.com/dp/B00WSN98DC) with the [module header reference](https://www.handsontec.com/dataspecs/module/BTS7960%20Motor%20Driver.pdf) and [Infineon BTS7960 Rev. 1.1](https://www.robotpower.com/downloads/BTS7960_v1.1_2004-12-07.pdf). The IC is a half-bridge. The module adds a second half and input circuitry. Check the board's actual buffer and resistors. Never treat a chip's typical current limit as a continuous module, connector or motor rating.
- Check the [ICE replacement family](https://parts.icegame.com/products/motor-3270-rotary-bb2009), [Multi Products 9000 DC](https://www.multiproducts.com/custom-motor/model-9000-dc/), [gearbox dimensions](https://www.multiproducts.com/wp-content/uploads/2021/05/9000-Series-Gearbox-Spec-Sheet.pdf) and [motor family data](https://www.multiproducts.com/wp-content/uploads/2021/05/DC-Gearmotors-Product-Data-Sheet_v2.pdf). A family drawing cannot tell you this winding's stall current or the installed shaft diameter.
- The [40 RPM worm candidate](https://www.amazon.com/dp/B07F8TGB9L) needs exact winding data. Its [matching listing](https://www.amazon.co.uk/dp/B07F8TGB9L) quotes running currents only. The [43 RPM planetary candidate](https://www.gobilda.com/5203-series-yellow-jacket-planetary-gear-motor-139-1-ratio-24mm-length-8mm-rex-shaft-43-rpm-3-3-5v-encoder/) specifies 0.25 A free and 9.2 A stalled at 12 V. The latter is specific to 5203-2402-0139. Neither part is ordered.

## Orders

Use the [bill of materials](bill-of-materials.md) for each item link. The [arrival checklist](../build-guide.md#02-check-off-the-december-order) covers the original supplies and the separately ordered Lite two-pack. Use the [second checklist](bill-of-materials.md#additional-parts-for-the-bench) to check off the five additional items. The links below are seller references for a physical cross-check. They are not specifications for an unidentified part.

| Compare | Check on the bench |
|---|---|
| [DIANN](https://www.amazon.com/dp/B0BPRV1K6Q), [same identifier on a second storefront](https://www.amazon.ca/dp/B0BPRV1K6Q) | Red and black input pair, yellow and black output pair on the pictured fixed 12 V to 5 V unit. A common black lead alone cannot identify the positive leads. |
| [Perfboard photo](https://www.amazon.ca/dp/B0G4QTPVZ8), [socket kit](https://www.amazon.ca/dp/B0DJNCKSTY), [terminal drawing](https://www.amazon.com/dp/B0F228R2Q5) | Count only the regular grid. Check the 2.54 mm hole pitch, 7.62 mm DIP rows, terminal body clearance and pin size. Forty terminal pieces make twenty plug/base pairs. Confirm drilling on a scrap pad. |
| [Resistors](https://www.amazon.com/dp/B0F4P352BB), [ceramics](https://www.amazon.com/dp/B0C1V8Q93P), [electrolytics](https://www.amazon.com/dp/B0C1VBXCQM) | Read the bands with a meter check. Match capacitance, lead spacing, voltage and electrolytic polarity. Use the marked lead pitch even when a part differs from the drawing. |
| [Original fuse kit](https://www.amazon.com/dp/B0F6T8X81M), [assortment details](https://www.amazon.de/dp/B0F6T8X81M), [distribution kit](https://www.amazon.ca/dp/B0BN55WVDB) | Four holders and twenty high-value blades. Check both strips, both combs and their current ratings. Only F0 uses an original 10 A blade. |
| [Extra holders](https://www.amazon.com/dp/B0F6NPV287), [small blades](https://www.amazon.com/dp/B07G33XCHM), [insulated rings](https://www.amazon.com/dp/B0CHR87N2D) | Check for four 16 AWG holders, standard ATC/ATO fit, the [specified counts and ratings](connections.md#fuses) and a barrel and ring that fit each DC wire and screw. None of these parts replaces AC protection. |

Some regional pages or individual data sheets may be unavailable. Treat the links as part identifiers. No seller photo proves the variant in a bag. Unidentified wiring, loads and revisions stay off until the checks in phases 1 and 3 pass.

## Corrections

### Supply update

These references use the public files at `5304a1d`. Keep any earlier printout separate from the current instructions.

| Earlier file and lines | Current instructions |
|---|---|
| `README.md:29`, `docs/hardware/bill-of-materials.md:38`, `docs/build-guide.md:47,119` | The original supplies are on hand. The Lite and five additional items are ordered. Use four holders for limited tests or seven in the full layout. One stays spare. |
| `docs/safety.md:11,17`, `docs/hardware/connections.md:23`, `docs/hardware/wiring-map.html:293,359` | Identify both converter pairs. Verify the DC return in 5.3. Keep chassis, earth and speaker leads out of it. Select new AC protection for the installed load. |
| `docs/machines/ice-mini-dunxx.md:36,41-42,65`, `docs/machines/adding-a-machine.md:20`, `docs/hardware/wiring-map.html:340,353,366` | Use D.2 for the basket signal. Verify the second switch, display and dispenser. The ESP32 drives the display through B. |
| `firmware/README.md:33,42`, `docs/hardware/hoop-motor.md:52` | Keep the actual ticket feed and hoop disconnected during diagnostics. Never reconnect the dead board for travel timing. |
| `web/PROTOCOL.md:3,14,40,46`, `web/index.html:928`, `web/MCP.md:3-5` | The simulator uses `tixMotor` for the dispenser command. The label cannot identify P2-11. The USB sketch does not host the page or accept network commands. |

### Original plan

Line numbers refer to the public tree at `57ee200`. The last rows refer to the earlier workshop notes. Use the right column when an older printout differs.

| Earlier file and lines | What changes at the bench |
|---|---|
| `README.md:15-20,28-32`, `docs/hardware/hoop-motor.md:57-60` | The replacement is pending. A candidate and a quote request do not count as an order. The browser demo works. The diagnostic sketch cannot run the game. |
| `docs/hardware/bill-of-materials.md:9-12`, `docs/hardware/wiring.md:103`, `docs/hardware/wiring-map.html:425` | The 44-pin spares cannot use the 40-pin breakout. Fit the FNK0099 Lite only. Check the separate 5 V nets. |
| `docs/hardware/bill-of-materials.md:18-21,29-30,38-50` | Use two HCTs and two APGs. Add decoupling, local and bulk capacitance, pulls, properly sized branch protection and lugs. Check on-hand supplies before buying. |
| `docs/hardware/wiring.md:35-41,69-70`, `docs/hardware/wiring-map.html:226-227,351-352` | Trace before cutting. Terminate for the actual clamp. Only combine verified same-node motor leads in rated splices, with one lead per output screw. |
| `docs/hardware/wiring.md:25,58-60,71-77,97,129,141`, `docs/hardware/wiring-map.html:252-253,273,315,342-346,371` | Eight independent input pairs replace the assumed common. P3-5 goes through D. Neither a floating wire nor a switch to ground proves a sensor is rated for 12 V. Verify ticket sense and RE1 to RE3. |
| `docs/hardware/wiring.md:51-53,60,115-118,131`, `docs/hardware/wiring-map.html:347-350,372,472,475` | GPIO8 to 11 drive C1 before C2. Qualify each load. Never assume 300 mA from a direct 3.3 V input or parallel channels. The dispenser may have a logic command. |
| `docs/hardware/wiring.md:94-99`, `docs/hardware/wiring-map.html:264-283`, `docs/safety.md:7-12` | Retain earth and the selector check. Removing the original board loses all three fuses. The DC trunk fuse does not protect the line. Reassess the AC fuse for the new load. |
| `docs/hardware/wiring.md:27,98,119-120,133-135`, `docs/hardware/wiring-map.html:228-234,283,300,325,373,473` | Buffer RPWM and LPWM. Add GPIO14 on B with separate outputs for both enables. Keep F5 open. Leave IS open. A 43 A chip figure does not qualify a running motor. Check clutch slip only with power off. |
| `docs/hardware/wiring.md:124,137`, `docs/hardware/wiring-map.html:243-246` | Keep the series 1 kΩ. Fit 100 µF on E for installed playback. Use both player grounds. The speaker floats. |
| `docs/machines/ice-mini-dunxx.md:41-42,100-103` | The basket board's supply and output have different limits. The unconfirmed harness and encoder details remain measurements. |
| `firmware/README.md:27,31-45`, `web/PROTOCOL.md:13-14,37-46` | Preserve the I/O order. Future game tests need the actual protocol, position fault stop and command timeout. The USB tests leave ticket payout and movement disabled. |
| Earlier `SHOPPING-LIST.md:11-26,32-38` versus `:50-53,59-62,68,79-80` | Use the dated order for DIANN, HiLetgo, one player, four holders and 7.5 to 25 A blades. Ignore the older alternate converter, driver and quantities. The Lite is a later purchase. |
| Earlier `WIRING.md:38-47,64-71,81-90,99-112`, `wiring-map.html:223-225,243-244,255,262-274,306,334-343,416,463-464` | Apply the same sensor, termination, AC, buffered drive and controller corrections to those prints. |
| Earlier `MOTOR-UPGRADE.md:10-17,24-28,34,44,53-56` | Measure shaft, housing and clutch first. A listing or old cart entry is not a purchase. The chosen planetary example needs a REX-compatible hub. Incremental counts alone do not give an absolute starting position. |
