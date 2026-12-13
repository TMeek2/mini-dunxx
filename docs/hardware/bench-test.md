# USB bench sketch

This is a diagnostic for [phase 8](../build-guide.md#8-flash-and-test). It runs locally over serial. The game, web server and motor protection firmware are still missing. The sketch never starts a network or interprets a phone command.

> [!CAUTION]
> Unplug the motor wires and remove F5. Disconnect the ticket dispenser and P4. For the detector-only exception in 8.2, keep the feed motor and P2-11 physically disconnected. Unplug all output loads for upload and reset. Use one USB source for the controller. Never feed its 5 V screw at the same time. Power off before changing any wire. See the [power paths](connections.md#power-path).

Use the bare FNK0099 Lite or a bare 44-pin YEJMKJ spare for the first test. Only the Lite fits the FNK0091. Follow the [board and flash settings](../build-guide.md#81-load-the-test-sketch) for your actual module.

### 8.1 Copy and upload

**Parts**. Computer, USB data cable, bare ESP32-S3 and a jumper or dry switch.

1. Create a new Arduino sketch named `DunxxBench`. Replace the entire editor contents with the code below. Leave `mode` at 0.
2. Upload. Open Serial Monitor at 115200, **no line ending**. Send one character at a time. The first column of digits is coin 1. The last is RE3. The values are raw pin levels. An open input normally reads 1. A change at the screw is more useful than an indicator LED.
3. Expect `11111111` with the bare inputs open. Unplug USB. Fit a dry switch between GPIO4 and GND, then reconnect USB. Expect `01111111` while pressed. You can also use a jumper and compare two boots. Remove power before every wiring change.

**Check before moving on**. You see `mode 0` and the recurring line of eight digits. A USB reset leaves all output commands low. Save the sketch before any mode change.

### 8.2 Choose only one test mode

**Parts**. Sketch, meter, [dummy loads](../build-guide.md#62-connect-loads-and-display) and the module under test.

| Set `mode` to | Send | What you should see |
|---|---|---|
| 0, inputs and audio | `?` or operate a switch | Raw levels in the order printed below. No power output can be commanded. |
| 0, player powered | `s` | UART1 transmits volume 4 and MP3 folder track 1 at 9600 8N1. TX only. |
| 1, resistors only | `1` `2` `3` `4`, one at a time | Lamp, dispenser, ticket meter, coin meter test paths, one high for 1.5 seconds. |
| 1, P4 unplugged | `d` `k` `e`, one at a time | Data, clock, enable, one high for 1.5 seconds. No display protocol is sent. |
| 1, bridge power disconnected | `r` `l` `a`, one at a time | RPWM, LPWM or the pair of enables high for 1.5 seconds. No PWM and enable together. |
| 2, verified loads only | `1` | Lamp on for 0.8 seconds. Test the lamp by itself. |
| 2, verified loads only | `3` or `4` | A single 25 ms pulse to the corresponding counter. Verify its permitted pulse first. Command 2 is blocked. |
| All | `x` | Drop outputs immediately in the normal loop. This is not a safety disconnect. |

1. With power removed, take off every load before changing modes. Set the number at the top of the sketch and re-upload. Disconnect USB. Attach only the setup for that row with all supplies off.
2. Reconnect as in phase 7. Confirm the mode after boot. Send one character. Wait for `off` before sending another. The sketch ignores other start commands during a pulse. Do not paste strings or hold a key down.
3. After testing, disconnect the loads and restore mode 0. Never use mode 1 on real outputs. Use the physical disconnect if the software hangs.

**Check before moving on**. Only the named output changes. It returns low. An unexpected output, reset or missed release means stop.

```cpp
#include <Arduino.h>

constexpr int mode = 0;
static_assert(mode >= 0 && mode <= 2, "Choose mode 0, 1 or 2");
constexpr uint8_t inputs[] = {4, 5, 6, 7, 15, 16, 17, 18};
constexpr uint8_t outputs[] = {8, 9, 10, 11, 21, 39, 40, 12, 13, 14};
constexpr char keys[] = "1234dkerla";
static_assert(sizeof(keys) - 1 == sizeof(outputs), "Check the key list");
bool pulsing = false;
uint32_t started = 0;
uint32_t duration = 0;
uint32_t reported = 0;
int previous = -1;

void allOff() {
  digitalWrite(14, LOW);
  for (uint8_t pin : outputs) digitalWrite(pin, LOW);
  pulsing = false;
}

void playerFrame(uint8_t op, uint8_t arg) {
  uint8_t frame[] = {0x7e, 0xff, 6, op, 0, 0, arg, 0, 0, 0xef};
  uint16_t sum = 0;
  for (int i = 1; i <= 6; ++i) sum += frame[i];
  uint16_t check = uint16_t(0 - sum);
  frame[7] = check >> 8;
  frame[8] = check & 0xff;
  Serial1.write(frame, sizeof(frame));
  Serial1.flush();
}

void soundTest() {
  Serial1.begin(9600, SERIAL_8N1, 47, 41);
  delay(100);
  playerFrame(0x06, 4);
  delay(300);
  playerFrame(0x12, 1);
  delay(100);
  Serial1.end();
  pinMode(41, INPUT);
  Serial.println("Sent track 1");
}

void command(char key) {
  if (key == 'x') {
    allOff();
    Serial.println("off");
    return;
  }
  if (key == '?') previous = -1;
  if (pulsing) return;
  if (mode == 0 && key == 's') {
    soundTest();
    return;
  }
  if (mode == 0) return;
  if (mode == 2 && key != '1' && key != '3' && key != '4') return;
  for (size_t i = 0; i < sizeof(outputs); ++i) {
    if (key != keys[i]) continue;
    allOff();
    duration = mode == 1 ? 1500 : (key == '1' ? 800 : 25);
    started = millis();
    digitalWrite(outputs[i], HIGH);
    pulsing = true;
    return;
  }
}

void setup() {
  for (uint8_t pin : outputs) {
    pinMode(pin, OUTPUT);
    digitalWrite(pin, LOW);
  }
  for (uint8_t pin : inputs) pinMode(pin, INPUT_PULLUP);
  Serial.begin(115200);
  Serial.println("coin1 coin2 start ticket basket RE1 RE2 RE3");
}

void loop() {
  uint32_t now = millis();
  if (pulsing && now - started >= duration) {
    allOff();
    Serial.println("off");
  }
  if (Serial.available()) command(char(Serial.read()));
  int levels = 0;
  for (uint8_t pin : inputs) levels = (levels << 1) | digitalRead(pin);
  if (levels != previous || now - reported >= 2000) {
    Serial.printf("mode %d  ", mode);
    for (int i = 7; i >= 0; --i) Serial.print((levels >> i) & 1);
    Serial.println();
    previous = levels;
    reported = now;
  }
}
```

The input printout is a polling aid. It can miss short pulses, especially while transmitting audio. Use a scope or logic analyzer to measure pulse widths. Counter times are nominal loop deadlines. Never depend on them as hardware protection.

Return to [first tests](../build-guide.md#8-flash-and-test). The [serial command source](https://github.com/DFRobot/DFRobotDFPlayerMini/blob/master/DFRobotDFPlayerMini.cpp) documents the folder command and checksum.
