# Firmware

The game firmware is still unwritten. Use the [USB bench sketch](../docs/hardware/bench-test.md) for local serial tests. It has no web server or motor protection. **Disconnect the dispenser, P4 and the motor. Leave F5 out.** In mode 1, `2` pulses GPIO9 for 1.5 seconds. Test that path with a dummy resistor only.

The cabinet target is the Freenove FNK0099 Lite N16R8 on the FNK0091. The 44-pin N8R8 boards are bare USB spares only. Never seat one in that breakout. Follow the [upload settings](../docs/build-guide.md#81-load-the-test-sketch) for the board in your hand.

## Planned features

- Runs the game: credits, start, a timed round, scoring, ticket payout, attract mode.
- Drives the hoop motor through the BTS7960, following the speed routine set in the control page.
- Reads the hoop position encoder and the basket sensor.
- Drives the score display, the start lamp, the ticket dispenser and the meters.
- Plays sounds through the DFPlayer Mini.
- Serves [the control page](../web/) gzipped from LittleFS and speaks [the protocol](../web/PROTOCOL.md) over a WebSocket at `/ws`.
- Saves settings, the top-10 board and lifetime stats to flash.
- Sends WLED presets to an optional second ESP32 running the lights.
- Serves agent access over MCP at `/mcp` and answers as `dunxx.local` over mDNS ([web/MCP.md](../web/MCP.md)).

## Suggested stack

- Arduino core for ESP32 (3.x), built with PlatformIO.
- ESPAsyncWebServer and AsyncTCP for HTTP and the WebSocket.
- ArduinoJson for messages.
- DFRobotDFPlayerMini for sound. Play tracks with `playMp3Folder(n)`, which reads `mp3/0001.mp3` and so on; plain `play(n)` uses the order files were copied to the card.
- Preferences or LittleFS for saved data.

## Pins

Use the [GPIO and terminal table](../docs/hardware/connections.md#terminal-labels). Keep the assignments in one header when you implement the game. Preserve the bit order in the [protocol](../web/PROTOCOL.md).

- Read optocoupler outputs through A. Measure active levels and encoder transitions before you interpret them.
- Drive the four qualified door outputs through C1 and C2. Keep the dispenser command off until its interface is known.
- Use B for display and bridge logic. GPIO14 drives two separate buffered enables. Use GPIO12 and GPIO13 for the two PWM commands.
- Send audio commands on GPIO41 through one 1 kΩ resistor to the player. Leave the return wire off GPIO47.

## Bring-up order

1. Start in mode 0 on USB. Verify the heartbeat and a dry switch between GPIO4 and GND. No LED is required.
2. Follow [phase 7](../docs/build-guide.md#7-power-up-in-stages) for powered modules. Read inputs and play a known track.
3. Follow [phase 8](../docs/build-guide.md#8-flash-and-test) for dummy loads and logic tests. Leave P4, the ticket feed and motor power disconnected. Test only qualified lamp and meter loads in mode 2.
4. When the game firmware exists, verify the display protocol, ticket interface, Wi-Fi and WebSocket with each load isolated until its checks pass.
5. Test motor interlocks with the motor supply disconnected. Complete [phase 9](../docs/build-guide.md#9-add-the-hoop-motor-later) before allowing motion.

## Safety rules for the code

- Set a short no-change timeout from measured encoder spacing and speed. Also enforce an independent maximum run time. Disable both enables and both PWM outputs on a fault.
- Stop the motor if test-bench `jog` commands stop arriving for 300 ms.
- Default to both enables and both PWM outputs low at startup and after reset. Require a full stop before reversing.
- Agent access starts off. Agent hardware commands need test mode, and an agent jog stops after 2 seconds at most.
