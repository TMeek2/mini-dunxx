# Safety

**Start with [one bare ESP32-S3 on USB](build-guide.md#81-load-the-test-sketch).** Leave the cabinet unplugged and the motor disconnected. You can also use an enclosed, isolated, current-limited DC source for [loose modules](build-guide.md#12-establish-a-safe-12-v-source). Secure the boards on insulating supports.

## Mains power

- Unplug the cabinet before opening it. Remove USB and bench power too. The ON/OFF switch alone cannot make the cabinet safe.
- Removing the HP2001X removes the original AC fuse and both DC fuses. The ordered automotive holders and blades are **DC only**. Keep the Mean Well LRS-150-12 disconnected until a qualified installer completes [5.1](build-guide.md#51-have-the-ac-section-installed-and-checked), even for a bench test.
- Have the installer check the existing cord, plug, switch, strain relief, protective earth bonds and terminal guards. With the supply disconnected, verify its selector against local service. Use 115 for verified 120 V service.
- The installer must size the enclosed line fuse and holder for this installation and its startup current. The 4 A time-delay 3AG example for 120 V is provisional. The old fuse ratings applied to the original board.
- Close the guarded compartment and cabinet before applying AC. Read only insulated external DC test points. Unplug and verify zero volts before moving a clip or changing a connection.

## Low-voltage side

- Keep the 44-pin boards out of the FNK0091. Seat only the matching Lite with all power off. Use its UART USB port for testing. Leave the barrel jack and 5 V screw empty. Check the [revision and feed path](hardware/connections.md#power-path) before standalone use.
- Follow the [fuse schedule](hardware/connections.md#fuses). F0 protects the 12 V trunk. F1 through F5 protect separate 12 V branches. F6 protects the 5 V output. Disconnect unused feeds at the source. Never increase a fuse to get through startup.
- Identify the unmarked converter leads and optocoupler variant before applying power. Verify the rails in [phase 7](build-guide.md#7-power-up-in-stages) before connecting loads. Never parallel supplies.
- C2 and D need a verified DC return from F.E2 to T−1. Follow [5.3](build-guide.md#53-distribute-5-v-and-33-v) with USB disconnected. Stop if the return is unknown or the converter needs a bond that its maker forbids. Never use protective earth, chassis or the USB shield as a DC return.
- Keep both speaker leads isolated from ground. ESP32 GPIOs take **3.3 V logic only**. Never apply 12 V to basket signal P3-5. Use the [sensor checks](build-guide.md#35-measure-basket-and-position-signals) before connecting any signal.
- Leave the [unmarked dispenser](build-guide.md#34-identify-the-ticket-dispenser) disconnected. Test its command with a dummy resistor. Keep the display unplugged until you know its supply, logic and protocol.

## The hoop

- Keep F5 out and the motor wires insulated through phase 8. The [USB diagnostic](hardware/bench-test.md) cannot control motion safely.
- Before [phase 9 motion tests](build-guide.md#9-add-the-hoop-motor-later), verify the slip clutch, stall current, independent current protection, disconnect and guards. Keep everyone clear of the travel path.
- Prove that reset, position faults and lost jog commands disable both bridge enables with motor power disconnected first. A fuse alone cannot stop a jam safely.

## The network

The control page has no login. Keep the cabinet on your home network, and don't forward a port to it from the internet. See [SECURITY.md](../SECURITY.md).

If you let an agent use the **Everything** access level, it can stop a game, run the hoop motor and pay tickets without anyone at the machine. Leave agents at Settings or lower unless you're standing next to the cabinet.
