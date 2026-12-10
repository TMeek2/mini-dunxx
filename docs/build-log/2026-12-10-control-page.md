# Dunxx HQ, the control page

While waiting on parts, we built the page the ESP32 will serve on the home network. [Try it](https://tmeek2.github.io/mini-dunxx/web/): with no cabinet connected, a demo machine plays a game every 20 seconds or so.

![Dunxx HQ in demo mode](../images/control-page.jpg)

## What's on it

- **Court.** A seven-segment scoreboard with a countdown ring, a live radar of where the hoop is, a chart of where baskets get made, and play-by-play. Three quick baskets set the scoreboard on fire.
- **Hoop Lab.** Drag five points to set how fast the hoop moves through a game, add random direction flips and a pause at each end, and preview it live. House rules cover game length, points, ticket payout, coins, free play and volume.
- **Legends.** A top-10 podium, arcade-style initials entry after a high score, a "ghost race" of your last game against the record, and lifetime counters that roll like an odometer.
- **Garage.** A live light for every input, a test bench that drives each output and jogs the hoop, a soundboard, and light-show cues.
- **Showtime.** A full-screen scoreboard for a TV beside the machine.

It's one HTML file of about 28 KB gzipped, with no build step, so the ESP32 can serve it straight from flash. It talks to the firmware over a WebSocket. The messages are written down in [PROTOCOL.md](../../web/PROTOCOL.md), and the firmware will implement them.

## How it was checked

The page went through three rounds of review by three different AI models plus a separate code review. They found about 30 issues, including initials arrows that ran backwards, a jog button that kept the motor running when the phone switched apps, edits lost during a save, and chart labels too small to read on a phone. All of them were fixed. A test runs the demo machine for ten simulated minutes on every change.

## Next

1. Firmware that speaks the protocol.
2. Hook the page to the real cabinet.
