# Agent access (MCP)

The demo server implements the [Model Context Protocol](https://modelcontextprotocol.io) (MCP). You can use it to read the simulated machine and test access to settings and controls. The [USB sketch](../docs/hardware/bench-test.md) has no network endpoint. Keep remote hardware access off until the [cabinet checks](../docs/build-guide.md#85-record-what-works) pass.

Access starts off. For the demo, use the control page's **Garage** tab and **Agents** card.

## Try it before the hardware exists

The demo machine from the control page can run with the real endpoint:

```bash
node web/mcp/demo-server.mjs --level settings
```

It prints the address, a token, and the command to add it to Claude Code. Use `--level read|settings|full`, `--open` for no token, `--token TOKEN` to pick one, and `--host 0.0.0.0` to reach it from another computer.

## Connecting an agent

On the cabinet the endpoint is `http://<cabinet address>/mcp`. The firmware also answers as `dunxx.local` over mDNS, so `http://dunxx.local/mcp` works on most home networks. The Agents card shows the address, the token and a ready-to-paste setup for Claude Code and JSON-configured clients:

```bash
claude mcp add --transport http mini-dunxx http://dunxx.local/mcp --header "Authorization: Bearer <token>"
```

```json
{ "mcpServers": { "mini-dunxx": { "type": "http", "url": "http://dunxx.local/mcp", "headers": { "Authorization": "Bearer <token>" } } } }
```

## Access levels

Each level includes the ones above it. An agent only sees the tools its level allows.

| Level | Tools |
|---|---|
| Off | none; every request gets 403 |
| Read | `get_status`, `get_settings`, `get_scores`, `get_stats`, `get_recent_events`, `get_system` |
| Settings | `update_settings`, `comp_credit`, `play_sound`, `light_cue` |
| Everything | `set_test_mode`, `jog_hoop`, `set_start_lamp`, `pulse_output` |

Hardware tools refuse to run unless the machine is in test mode, which stops the game. `jog_hoop` runs for at most 2 seconds, stops early if test mode ends or the access level drops below Everything, and only reports success once the motor has stopped; the firmware's own 300 ms jog timeout still applies. `update_settings` checks every value against the same ranges and steps as the control page and rejects anything else.

Tools that change the machine run one at a time and wait for the machine to confirm the change before they answer, so an agent can call them back to back. Settings apply right away, including to a game in progress.

The tool names, descriptions and input schemas are in [mcp/mcp.mjs](mcp/mcp.mjs). The firmware serves the same list.

## Transport

- Streamable HTTP, JSON-RPC 2.0, one message per `POST /mcp`. Responses are `application/json`; the server never opens an SSE stream, so `GET /mcp` returns 405.
- Methods: `initialize`, `ping`, `tools/list`, `tools/call`. Notifications get `202` with no body. Batches are refused.
- Protocol versions: `2025-11-25`, `2025-06-18` and `2025-03-26`. The server answers with the client's version if it's on that list, otherwise the newest.
- No sessions: the server doesn't send `Mcp-Session-Id`.
- Request bodies over 16 KB get 413. Stop reading at the limit instead of buffering the whole body first.
- A `tools/call` sent as a notification (no `id`) is ignored, so nothing that changes the machine runs without an answer.

## Security

- **Token.** By default every request needs `Authorization: Bearer <token>`. The token is 32 random hex characters, made on the cabinet from its hardware random number generator (`esp_fill_random`, never `rand()`) and saved to flash. "New token" on the Agents card replaces it, and agents with the old one get 401. You can turn the token off if you trust everything on your network.
- **Web pages can't use it.** The `Host` header must be an IP address, `localhost` or a `.local` name, and a request with an `Origin` header for any other host gets 403. Together these stop a web page you visit from calling the cabinet through your browser, including by pointing its own domain at the cabinet's address (DNS rebinding). They hold even with the token turned off. Router-made names such as `cabinet.lan` or `cabinet.home.arpa` are refused for the same reason; use the IP address or `dunxx.local`.
- **The control page itself has no login.** Anyone who can open the control page can read the token from the Agents card. The token keeps agents you didn't set up from connecting; it doesn't protect the cabinet from people on your Wi-Fi. See [SECURITY.md](../SECURITY.md).
- Agent changes show up in Play by Play, so you can see what an agent did.

## For the firmware

Mirror [mcp/mcp.mjs](mcp/mcp.mjs): `handleHttp` for the checks, in that order, then `handleMessage`. The tests in [test/mcp.test.mjs](test/mcp.test.mjs) describe the behavior to match. Ready-made ESP32 MCP server libraries exist, including Espressif's `mcp-c-sdk` component, if one fits better than handling the JSON-RPC by hand with ArduinoJson. The agent settings travel over the WebSocket protocol as `agents` (see [PROTOCOL.md](PROTOCOL.md)).

The firmware runs an agent's jog itself instead of streaming `jog` commands, and cancels it the moment test mode changes, the access level drops, the token changes or is switched back on, or a control page sends its own `jog`. A 2-second jog holds one HTTP connection open, so allow for that in the web server's connection limit. Send an `io` report as soon as a pulse starts, so a short counter pulse can't fall between two reports. When access changes after a hardware command was sent, the tool answers "Sent, but ... not confirmed" rather than "Stopped early", so an agent checks before retrying.
