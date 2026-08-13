# Sprint 1 — ESP32 + ESPHome + Home Assistant

**Objective:** Establish the software development path before connecting any sensors.

**Estimated effort:** 1–3 hours  
**Purchases required:** None

## Important Sprint 1 rule

For this sprint:

**Do not connect the HX711, load cells, OLED, DS18B20, or BME280.**

The only hardware needed is:

**Computer → USB cable → ESP32**

We want to know the ESP32/software chain works before adding variables.

---

## 1.1 Prepare the ESP32

- [ ] Put the ESP32 into the screw-terminal breakout.
- [ ] Verify pin alignment carefully.
- [ ] Confirm no pins are bent.
- [ ] Connect the ESP32 to the computer using USB-C.
- [ ] Confirm the power LED illuminates.

## 1.2 Identify the serial connection

- [ ] Confirm the computer detects the ESP32 USB serial interface.
- [ ] Record the serial port/device name.
- [ ] If no serial device appears, stop here and troubleshoot USB before proceeding.

Do not add sensors to solve a USB problem.

## 1.3 Create the first ESPHome node

Use a simple node name:

`hivesense-prototype-0`

- [ ] Create a new ESPHome configuration.
- [ ] Select ESP32 as the device family.
- [ ] Configure the correct ESP32 board.
- [ ] Enter Wi-Fi credentials.
- [ ] Enable ESPHome API.
- [ ] Enable OTA updating.
- [ ] Enable logging.

The first configuration should be intentionally minimal.

## 1.4 First firmware flash

- [ ] Compile the configuration.
- [ ] Flash the ESP32 over USB.
- [ ] Watch the serial log during boot.
- [ ] Confirm there are no repeated boot loops.
- [ ] Confirm Wi-Fi connection succeeds.
- [ ] Record the assigned IP address.

## 1.5 Confirm network operation

Disconnect from USB power temporarily.

Then:

- [ ] Reconnect power.
- [ ] Verify the ESP32 reconnects to Wi-Fi automatically.
- [ ] Confirm it keeps the expected hostname.
- [ ] Confirm it remains online for at least 10 minutes.

## 1.6 Add it to Home Assistant

- [ ] Open Home Assistant.
- [ ] Confirm the ESPHome device is discovered.
- [ ] Add the device.
- [ ] Name it clearly, such as `HiveSense Prototype 0`.
- [ ] Confirm Home Assistant reports the device online.

At this stage there may be almost no useful sensor entities. That is expected.

## 1.7 Add basic diagnostic entities

Add basic ESPHome diagnostics such as:

- [ ] Wi-Fi RSSI.
- [ ] Uptime.
- [ ] ESPHome version.
- [ ] IP address, if desired.
- [ ] Restart control.

Confirm these appear in Home Assistant.

## 1.8 Test OTA updates

This is one of the most important Sprint 1 tests.

Make a harmless firmware change, such as changing a log message or adding a diagnostic entity.

Then:

- [ ] Compile new firmware.
- [ ] Upload it over Wi-Fi instead of USB.
- [ ] Confirm OTA upload succeeds.
- [ ] Confirm the ESP32 reboots.
- [ ] Confirm it reconnects to Home Assistant.

Once OTA works, normal development becomes much easier.

## 1.9 Basic stability test

Leave the ESP32 running for at least several hours.

Preferably let it run overnight.

Check:

- [ ] No unexplained reboot loops.
- [ ] Wi-Fi remains connected.
- [ ] Home Assistant continues receiving status.
- [ ] Uptime increases normally.
- [ ] OTA remains available.

A 24-hour test is ideal but should not prevent you from ending the work session.

## 1.10 Save the initial firmware to GitHub

Create:

`firmware/hivesense-prototype-0.yaml`

- [ ] Save the working ESPHome YAML.
- [ ] Do **not** commit Wi-Fi passwords.
- [ ] Use ESPHome secrets for credentials.
- [ ] Add a short README describing the prototype.
- [ ] Commit.
- [ ] Push.

### Suggested commit

`feat: add initial ESPHome prototype node`

---

# Sprint 1 — Definition of Done

Sprint 1 is complete only when all of these are true:

- [ ] ESP32 boots reliably.
- [ ] ESP32 connects to Wi-Fi.
- [ ] ESP32 appears in Home Assistant.
- [ ] Basic diagnostic entities appear.
- [ ] OTA firmware updates work.
- [ ] The working ESPHome configuration is in GitHub.
- [ ] No external HiveSense sensors are connected yet.

---

# Stop Here

Once Sprint 1 passes, **stop building for that session**.

Do not immediately start wiring every sensor just because the ESP32 works.

The next sprint will be:

## Sprint 2 — Environmental Sensors + OLED

That sprint will add devices **one at a time** in this order:

1. OLED
2. BME280
3. DS18B20
4. All three operating simultaneously

The HX711 and load cells remain untouched until Sprint 3.
