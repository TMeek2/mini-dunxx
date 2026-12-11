# Security

The control page and firmware are meant for a home network. The control page has no login, and anyone on the same Wi-Fi can change settings, add credits and drive the hoop motor from the test bench.

- Keep the cabinet on a trusted network. Don't forward a port to it from the internet.
- If you run it somewhere public, such as an event or a shop, put it on its own network or turn off the web server in the firmware.
- Agent access over MCP is off until you turn it on, and needs a token by default. The token keeps agents you didn't set up out; it doesn't stop someone on your Wi-Fi, who can read it from the control page. Details are in [web/MCP.md](web/MCP.md).

## Reporting a problem

For a security issue in the code, use GitHub's private vulnerability reporting on this repository (Security tab, "Report a vulnerability"). Please don't open a public issue for it. For safety issues in the hardware docs, such as wiring that could hurt someone, a public issue is fine and faster.
