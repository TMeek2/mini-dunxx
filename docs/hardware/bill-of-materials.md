# Mini Dunxx parts list

Start with the [build guide](../build-guide.md). Use its [unboxing checklist](../build-guide.md#02-check-off-the-december-order) for package counts, arrival checks and the first job each part unlocks. These links identify the selected versions. Check the parts in front of you before wiring.

## What you can use now

The original electronics and wiring supplies are on hand. Keep the Mean Well supply, both wire sets and the four original fuse holders. You also have the microSD card, ferrules, heat shrink and labels. Check the gauge of any spare trunk wire before using it.

| When | What you can do |
|---|---|
| Now | Use a bare 44-pin spare for the [USB check](../build-guide.md#81-load-the-test-sketch). Build [A](perfboards.md#board-a), prepare the card and trace the unplugged harness. |
| When the Lite arrives | Check both rows, the revision and the [power path](connections.md#power-path). Seat one Lite in the FNK0091 with power removed. Use USB alone for the controller. |
| As the five items arrive | Use the [receipt checklist](#additional-parts-for-the-bench). Finish the buffers, audio and power boards as their capacitors arrive. Fuse only the circuits you can verify. |
| Before permanent use | Check [installation parts](#before-cabinet-service). Keep the motor disconnected and the cabinet unplugged until the relevant checks pass. |

## Controller and interfaces

| Part | Qty used | What to check |
|---|---|---|
| [Freenove FNK0099 Lite N16R8](https://www.amazon.com/dp/B0FRRJCDHF) | 1 | Two-pack ordered separately. Check for the FNK0099K N16R8 version and 20 pins per side. Save the other as a spare. |
| [Freenove FNK0091](https://www.amazon.com/dp/B0CD2512JV) | 1 | On hand. Use its outer 40-pin S3 labels. Leave the barrel jack empty. Check the [5 V feed](connections.md#power-path) before using a screw as an input. |
| [YEJMKJ N8R8](https://www.amazon.com/dp/B0D93FLZLH) | 0 in cabinet | Five bench spares. They have 44 pins. Never insert one offset in the 40-pin breakout. |
| [MOPFOL DST-1R8P-N](https://www.amazon.com/dp/B0GGBTTF49) | 1 | The voltage boxes are blank. Check all eight pairs and [prove the 12 V input and 3.3 V output option](../build-guide.md#14-prove-all-eight-optocouplers) before use. |
| [ULN2803APG](https://www.amazon.com/dp/B07W5WRG56) | 2 of 10 | C2 switches qualified loads. D translates low-voltage sensor signals into opto drive. |
| [SN74HCT245N](https://www.amazon.com/dp/B0HP66DHJ5) | 2 of 10 | B drives the display and bridge logic. C1 drives C2 at 5 V. |
| [HiLetgo BTS7960 bridge](https://www.amazon.com/dp/B00WSN98DC) | 1 | Two PWM inputs and switched enables. Leave motor power disconnected. |
| [DFRobot DFPlayer Mini](https://www.amazon.com/dp/B089D5NLW1) | 1 | Keep the original speaker if it passes the isolation and rating checks. |
| [32 GB microSD](https://www.amazon.com/dp/B08L5HMJVW) | 1 on hand | FAT32. Back up existing files first. |

## Original power and fabrication supplies

| Part | Qty | Use |
|---|---|---|
| [Mean Well LRS-150-12](https://www.amazon.com/dp/B00M8TBJLK) | 1 | Keep the 12 V, 12.5 A supply. Set 115 for verified 120 V service before first power. |
| [DIANN 12 V to 5 V, 3 A](https://www.amazon.com/dp/B0BPRV1K6Q) | 1 pack, use 1 | Fixed 15 W converter. [Identify both unmarked pairs](../build-guide.md#13-check-the-fixed-converter) before power. Check 5 V under load and prove the return. |
| [Joinfworld 12-way covered strips](https://www.amazon.com/dp/B0BN55WVDB) | 2 strips in one kit | Red comb for T+, black for T−. Keep each on its own strip. |
| [14 AWG ATC/ATO holder kit](https://www.amazon.com/dp/B0F6T8X81M) | 4 holders, 20 blades | Four of each from 7.5 to 25 A. Use a 10 A blade on F0. None is an AC line holder. |
| [Perfboard set](https://www.amazon.com/dp/B0G4QTPVZ8) | 1 | Use seven of the 15 boards. See [stock and layout](perfboards.md#stock). |
| [DIP sockets](https://www.amazon.com/dp/B0DJNCKSTY) | 1 set of 66 | Two DIP-18 and two DIP-20 sockets, 7.62 mm row spacing. |
| [Resistors](https://www.amazon.com/dp/B0F4P352BB) | 1 set of 1,000 | 18 × 10 kΩ, up to 6 × 1 kΩ, plus test resistors. |
| [5.08 mm pluggable screw blocks](https://www.amazon.com/dp/B0F228R2Q5) | 20 mating pairs | Use 7 two-way, 4 three-way, 2 four-way and 2 five-way. |
| [22 AWG stranded](https://www.amazon.com/dp/B089CQHRDT), [18 AWG stranded](https://www.amazon.com/dp/B07HGTKQ89) | One set each | Signals and fused branches. Use existing rated 14 AWG copper on the 10 A trunk. Confirm gauge before cutting. |
| [WAGO 221](https://www.amazon.com/dp/B0CJ5QF4Z2) | 12 | Lever joins for holder tails, converter and verified motor pairs. |
| [Dupont leads](https://www.amazon.com/dp/B01EV70C78) | 120 | Attended low-current tests only. |
| [Ferrules and crimper](https://www.amazon.com/dp/B0DRJ9CDNG), [shrink tubing](https://www.amazon.com/dp/B01MFA3OFA), [wire labels](https://www.amazon.com/dp/B0DKG24CDJ) | One kit each on hand | Match the terminals. Do not put a bootlace ferrule under a bare barrier screw. |

## Additional parts for the bench

**All five items are ordered.** Check off each package after you unpack it and verify its contents. The Freenove Lite two-pack is a separate order.

| Received | Part | Qty | Check on arrival |
|---|---|---|---|
| ☐ | [50 V ceramic assortment](https://www.amazon.com/dp/B0C1V8Q93P) | 1 kit | 2.2. Use two 100 nF parts marked 104, 5.08 mm pitch. Fit one per HCT245 on B and C1. |
| ☐ | [Electrolytic assortment](https://www.amazon.com/dp/B0C1VBXCQM) | 1 kit | 2.4. Check polarity. Fit one 100 µF 16 V at E and one 470 µF 16 V on F after F6. |
| ☐ | [16 AWG standard blade holders](https://www.amazon.com/dp/B0F6NPV287) | 1 four-pack | 5.2 and 5.3. Match the standard ATC/ATO blades. Use three for F3, F4 and F6 in the full build. Keep one spare. |
| ☐ | [Standard size small blades](https://www.amazon.com/dp/B07G33XCHM) | 1 assortment | 5 to 7. Set aside three 1 A for F2/F3/F4 and two 2 A for F1/F6. Reserve one 3 A for review in phase 9. **Leave F5 empty.** Check [ratings](connections.md#fuses). |
| ☐ | [Insulated ring terminals](https://www.amazon.com/dp/B0CHR87N2D) | 1 assortment | 5.2. DC screws only. Match the barrel to the wire and the ring to the stud. Check cover clearance. Crimp with an insulated-lug die and tug. |

The full layout uses seven of the eight holders. Keep the original 10 A blade for F0. The other six positions use the small assortment. F6 protects **5 V**. F0 through F5 are on **12 V**. For the short bench setup, see [which four holders to use](connections.md#fuses).

## Before cabinet service

These items are outside the follow-up order. Check your spares first.

- Keep the existing cord and ON/OFF switch if they pass inspection. Removing the main board removes its AC protection. Have the installer qualify a [3AG inline holder and time-delay fuse](bench-sources.md#power), strain relief, earth bonds, touch-safe enclosure and terminal guard. No mains installation is needed for isolated DC testing.
- Check your stock of insulated spacers, screws, cable restraints and grommets before mounting. Use an approved 5 V USB supply path if the breakout cannot accept an external feed. Get a secured 2 × 4 logic plug and a rated DC disconnect before motion.
- Keep the sensor boards, display, coin door, start button, ticket unit and speaker as each passes inspection. A high-current load or incompatible command needs its own qualified interface. Keep unidentified leads isolated.
- **Replacement hoop motor pending.** No motor or coupling parts have been ordered for this guide. Keep the clutch. Measure first and check [stall current](../build-guide.md#91-choose-a-motor-and-prove-the-fit). There is no ball gate.
- See [tools if you need them](../build-guide.md#03-check-tools-and-parts). A meter is essential.
