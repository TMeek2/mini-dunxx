# Safety

This project rewires a machine that plugs into the wall and has a motor that moves near kids' hands. Take these seriously.

## Mains power

- **Unplug the cabinet before opening it.** Turning off the switch isn't enough; the cord and switch stay live.
- The power supply's input side (L, N and ground) carries mains voltage. If you haven't wired mains before, have someone who has check the cord, switch and supply connections before the first plug-in.
- **Set the Mean Well's input voltage switch** to match your mains (115V or 230V) before plugging in. The wrong setting destroys the supply.
- Keep the cabinet's ground wire connected to the supply's ground terminal and to the metal chassis parts it was bonded to.
- Use slow-blow fuses where the original used slow-blow (MDQ) fuses, at the original ratings. Put a 10A fuse on the 12V output.
- Cover the supply's terminal block so nothing can touch it when the back panel is open.

## Low-voltage side

- Wire everything with power off. Check the 12V, 5V and 3.3V rails with a meter before connecting the ESP32 or modules.
- All grounds connect together. A missing ground is the most common cause of strange behavior.
- Don't feed 12V signals straight into the ESP32. Its pins are 3.3V only; inputs go through the optocoupler board.

## The hoop

- The moving hoop is a pinch point. Keep hands clear during motor tests, and test at low speed first.
- Keep the original slip clutch working. It protects both the gearbox and fingers when someone grabs the hoop.
- The firmware has to stop the motor when the position sensor stops changing, and when a phone stops sending jog commands from the test bench.

## The network

The control page has no login. Keep the cabinet on your home network, and don't forward a port to it from the internet. See [SECURITY.md](../SECURITY.md).

If you let an agent use the **Everything** access level, it can stop a game, run the hoop motor and pay tickets without anyone at the machine. Leave agents at Settings or lower unless you're standing next to the cabinet.
