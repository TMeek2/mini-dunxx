# Wiring guide

Start with the [bench guide](../build-guide.md) and [safety checks](../safety.md). This revision uses the FNK0099 Lite in the FNK0091. Leave the cabinet unplugged. Test a coin switch on USB before cutting a wire.

## The controller in one picture

```text
Isolated 12 V DC or approved LRS installation
  F0 → T+ → F1 → 5 V converter → F6 → F distribution
          → F2 → door            F3 → sensors and opto inputs
          → F4 → display         F5 → disconnect → bridge (leave F5 out)

Dry switches ──────────────────────────→ opto 1 to 3 → A → Lite
Qualified sensors → D as needed ───────→ opto 4 to 8 → A → Lite
Lite → C1 buffer → C2 sinks → qualified door loads
Lite → B buffer → display and bridge control pins
Lite → A series resistor → E player → isolated speaker
```

This drawing omits return wires. The [connection sheets](connections.md) give both ends. The Lite runs from USB during testing. Check the [five ordered supplies](bill-of-materials.md#additional-parts-for-the-bench) before assembling the fused branches. Check the [power path](connections.md#power-path) before connecting a separate 5 V source. Leave the barrel jack empty.

## Before you cut

Photograph and trace the harness with all power removed. Record the connector face, key, cavity, wire color and far end on the [worksheet](connections.md#harness). The [interactive map](wiring-map.html) helps you trace a function. Use the numbered tables and the actual readings for assembly.

## Mini Dunxx: old pins to new terminals

### P2: coin door (15 pins)

Start with [3.2](../build-guide.md#32-separate-switches-lamp-and-meters). Isolate the speaker from ground. Keep the unmarked dispenser disconnected until [3.4](../build-guide.md#34-identify-the-ticket-dispenser). Measure lamp and meter currents before fitting a load to [C2](connections.md#sinks).

### P3: basket and hoop (12 pins)

**Never pull P3-5 to 12 V.** The receiver accepts 12 V on its supply. Its signal uses a low-voltage open collector. Follow [3.5](../build-guide.md#35-measure-basket-and-position-signals) and [D](connections.md#sinks). A floating encoder output needs identification before you select a pull-up. Park motor leads separately until [phase 9](../build-guide.md#9-add-the-hoop-motor-later).

### P4: display (6 pins)

Trace power and the logic family in [3.3](../build-guide.md#33-trace-the-speaker-and-display). Test data, clock and enable on [B](connections.md#buffers) with P4 disconnected. The display protocol remains open.

## Power

Removing the HP2001X removes the three original fuses. Use [5.1](../build-guide.md#51-have-the-ac-section-installed-and-checked) before wall power. Use the [fuse and strip schedule](connections.md#fuses) on DC. The original holders cover a short bench test. For all seven DC positions add three of the four new holders. F6 protects the 5 V output. Verify the [return from F.E2 to T−1](../build-guide.md#53-distribute-5-v-and-33-v) before fitting it.

## ESP32-S3 pin map

Use the [40 screw positions](connections.md#carrier) and [GPIO table](connections.md#terminal-labels). GPIO14 requests bridge enable through two separate outputs of B. The 44-pin boards are USB bench spares only.

## Module notes

- [Optocouplers](connections.md#opto) have eight separate input pairs. Board A pulls outputs up to 3.3 V.
- [B and C1](connections.md#buffers) each need a 100 nF ceramic and drive 5 V logic. [C2 and D](connections.md#sinks) switch current to ground.
- [Bridge](connections.md#bridge) enables stay off at reset. Keep both current-sense outputs open.
- [Player](connections.md#player) receives serial through 1 kΩ. Fit 100 µF on E and 470 µF on F. Keep both speaker wires clear of ground.

## Check before power-up

Complete [phase 7](../build-guide.md#7-power-up-in-stages). Use the [serial sketch](bench-test.md) to test one channel at a time. Game firmware is still pending.

## Adapting this to another machine

Use the [machine template](../machines/adding-a-machine.md). Repeat the voltage, polarity, current and fuse checks for that machine. See [what changed in this plan](bench-sources.md#corrections).
