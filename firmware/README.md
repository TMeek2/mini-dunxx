# Firmware

Not written yet. This is the plan; contributions are welcome.

## What it does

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

The pin map is in the [wiring guide](../docs/hardware/wiring.md#esp32-s3-pin-map). Keep it in one header file so other machines can swap it.

## Bring-up order

1. Blink and serial output.
2. Read every input and print changes.
3. Start lamp, then the meters, then one ticket.
4. Sound.
5. Display.
6. Hoop motor at low speed, with the encoder watching for a stall.
7. Wi-Fi, the control page and the WebSocket.
8. The game.

## Safety rules for the code

- Stop the motor if the encoder doesn't change for longer than one full traverse should take.
- Stop the motor if test-bench `jog` commands stop arriving for 300 ms.
- Start with the motor off after a reset or crash.
- Agent access starts off. Agent hardware commands need test mode, and an agent jog stops after 2 seconds at most.
