# Hoop motor

**No replacement or coupling parts have been ordered.** Check the existing BB2009 for repair first. The [bench supplies](bill-of-materials.md#additional-parts-for-the-bench) cover the electronics. Keep F5 out. Follow [phase 9](../build-guide.md#9-add-the-hoop-motor-later) for fit, current limits and motion tests.
The hoop slides side to side on a small DC gearmotor through a slip clutch. On a 20-year-old machine the gearbox is often worn: it grinds, the hoop wobbles, and there's play in the output shaft. Worn gears and bearings cause that, and the motor itself is usually fine.

## The original

| | |
|---|---|
| ICE part | BB2009, "MOTOR (3270) ROTARY" |
| Actual motor | Multi Products 973 DC motor on a 9000-series parallel-shaft gearbox (Multi Products, Racine, Wisconsin) |
| Gearbox case | About 2.75" × 4.69", six mounting holes 2.38" apart side to side ([spec sheet](https://www.multiproducts.com/wp-content/uploads/2021/05/9000-Series-Gearbox-Spec-Sheet.pdf)) |
| Output shaft | 3/8" or 1/2" depending on build; **measure yours** |
| Speed | Not published for this part. The 9000 series spans about 2 to 40 RPM, and the old board ran it at 50% duty |
| Clutch | BB1034, held on the output shaft with an E-clip |

## Options

| Option | Cost | Notes |
|---|---|---|
| Rebuild the original | About $100 plus parts | [Pinball Resource](https://www.pbresource.com/motor.html) rebuilds Multi Products gearmotors, typically in about a week. Call before shipping |
| New original motor | About $230–335 | ICE and Betson list BB2009; new-old-stock shows up on eBay |
| Custom from Multi Products | Quote | They build 9000-series units to order, including 12V windings and steel gears |
| Replacement gearmotor coupled to the original clutch | $55–120 | Requires a mounting plate and a coupling. Check fit and current first. |

We couldn't find anyone online who had already upgraded this motor, so the coupled design below is new. Results will go in the [build log](../build-log/).

## Coupled replacement

Keep the original clutch, backboard bracket and bearing. Mount a new gearmotor so its shaft sits exactly where the old output shaft was, and join them with a short stub shaft.

```
   backboard bracket
        │
   [ original clutch ]   ← set screws on the new stub shaft
   ( shaft collar )      ← replaces the old E-clip, no groove needed
   ═══╪═══ top plate + flanged ball bearing
      │   new steel stub shaft (3/8" or 1/2")
   [ rigid clamp coupling, 8mm → stub shaft ]
      │   motor shaft (8mm)
   ═══╪═══ bottom plate, bolted to the old gearbox holes
   [ new gearmotor ]
```

Four standoffs join the plates so the motor shaft, coupling and bearing stay in line. The coupling has to be stronger than the clutch, so use a rigid clamp-style coupling, not a small jaw or spider coupling. The clutch is what protects the drive when someone grabs the hoop or a ball hits it hard.

### Measure first

1. Output shaft diameter inside the clutch: 3/8" (9.5mm) or 1/2" (12.7mm).
2. The old gearbox mounting holes: count, spacing, screw size.
3. Distance from the mounting face to the clutch.
4. Record any known travel time. Do not reconnect the dead board. If you have no reliable timing, wait for the guarded motion tests in phase 9.

### Motor choices

| Motor | Speed | Notes | About |
|---|---|---|---|
| 12V worm gearmotor, 40 RPM, 8mm D shaft (31ZY gearbox) | 40 RPM free, about 30 loaded | Self-locking, about 3.9 N·m rated, 1.6A. Output is at a right angle, so check it fits sideways in the motor housing. M4 mounting holes on 36.5 × 24.5mm. [Example, B07F8TGB9L](https://www.amazon.com/dp/B07F8TGB9L). Candidate only. Verify the exact winding and stall current. | $29 |
| goBILDA 5203 Yellow Jacket, 139:1 | 43 RPM | Quiet steel planetary gears, ball bearings and a built-in encoder that could report exact hoop position. [goBILDA / ServoCity](https://www.servocity.com/5203-series-yellow-jacket-planetary-gear-motors/) | $55 |

Check voltage, stall current, driver cooling and protection for the exact motor first. The 43 RPM 5203-2402-0139 has an 8 mm REX shaft and a 9.2 A stall rating at 12 V. Check the [manufacturer data](bench-sources.md#motion). Use a matching hub. The firmware can slow a motor down with PWM but can't speed it past its rated RPM, so pick one at least as fast as you want the hoop at its quickest. For comparison, another maker's moving-hoop game uses 32 RPM.

A self-locking worm gear can't be back-driven. If the clutch is stuck, a hit on the hoop goes straight into the gearbox, so check that the clutch slips by hand before the first game.

### Coupling parts (3/8" shaft)

These are examples for a measured fit. Check both shaft profiles. A round 8 mm bore does not establish compatibility with the REX shaft.

| Part | Example | About |
|---|---|---|
| 8mm to 3/8" rigid clamp coupling | [B0F43ZYRYY](https://www.amazon.com/dp/B0F43ZYRYY) | $10 |
| FR6-2RS flanged bearing, 3/8" bore (7/8" hole) | [4-pack, B0F4XRL5J6](https://www.amazon.com/dp/B0F4XRL5J6) | $6 |
| 3/8" stainless rod, cut to length | [B0D5JCZ8CV](https://www.amazon.com/dp/B0D5JCZ8CV) | $10 |
| 3/8" shaft collars | [B0FK4W4DD6](https://www.amazon.com/dp/B0FK4W4DD6) | $9 |
| Plates (1/4" aluminum or plywood) and four standoffs | Hardware store, or laser-cut | $10–30 |

For a 1/2" shaft, use an FR8-2RS bearing (1-1/8" hole, [B08H27MZJD](https://www.amazon.com/dp/B08H27MZJD)) and 1/2" rod, collars and an 8mm-to-1/2" coupling.

### Making the plates

Print a 1:1 drilling template from your measurements and drill by hand, or order laser-cut plates. Line up the bearing and the motor shaft before tightening anything: turn the shaft by hand and make sure it spins without binding.
