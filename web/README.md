# Dunxx HQ, the control page

`index.html` is the whole control page: one file, no build step, no frameworks. The ESP32 will serve it on the home network. [Try the demo](https://tmeek2.github.io/mini-dunxx/web/).

The [USB bench sketch](../docs/hardware/bench-test.md) runs on the Lite or a bare 44-pin spare. It has no Wi-Fi server. Use [Serial Monitor](../docs/build-guide.md#81-load-the-test-sketch) for physical checks while game firmware is pending. The Garage controls operate the simulator in demo mode.

## Run it

Open `index.html` in a browser. Opened as a file, with `?demo`, or from GitHub Pages, it runs a demo machine inside the page that plays a game every 20 seconds or so. Served from the cabinet, it connects to the firmware over a WebSocket at `/ws` and falls back to the demo if nothing answers within 2.5 seconds.

The firmware and the page talk through the messages in [PROTOCOL.md](PROTOCOL.md). The demo machine speaks the same protocol, so it's also the reference for the firmware.

## Agents

Use [MCP](MCP.md) with the demo server to test access levels. Run `node web/mcp/demo-server.mjs` from the repository root. Keep remote hardware access off during the rebuild.

## Two styles

The page has two looks while we decide which to keep: the original dark neon one, and a cabinet one that matches the new artwork (lavender laminate, yellow bubble lettering, red LED score panel). The link at the bottom of the page switches between them, and the browser remembers the choice. `?style=cabinet` or `?style=original` in the address picks one directly. The original is the default.

## Test it

Needs Node.js 22 or newer.

```bash
node --test 'web/test/*.test.mjs'
```

The tests check that the script parses, then run the demo machine for ten simulated minutes and check what it sends. `mcp.test.mjs` starts the MCP demo server and checks access levels, the token, cross-site requests and setting validation.

## Serving it from the ESP32

Gzip the file and put it in the LittleFS image as `/index.html.gz`. Serve it with `Content-Encoding: gzip`. It's about 41 KB gzipped while it carries both styles.

The page loads its fonts from Google Fonts and falls back to system fonts when the cabinet has no internet. To work fully offline, put subset WOFF2 files in LittleFS and point the `@font-face` rules at them.
