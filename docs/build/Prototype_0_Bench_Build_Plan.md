# Prototype 0 Bench Build Plan

**Goal:** Prove one complete HiveSense electronics node on the workbench before building the outdoor enclosure or scale platform.

## 1. Exit Criteria

Prototype 0 is complete when:

- ESP32 boots reliably
- ESPHome connects to Wi-Fi
- Home Assistant discovers the node
- HX711 produces stable raw readings
- DS18B20 reports internal-temperature data
- BME280 reports temperature, humidity, and pressure
- OLED displays key status
- all sensors can run simultaneously for 24 hours without errors
- firmware can be updated over the air

## 2. Required Parts

- 1 × ESP32 DevKit V1, 30-pin
- 1 × ESP32 screw-terminal breakout
- 1 × HX711 module
- 4 × 50 kg half-bridge load cells
- 1 × waterproof DS18B20 probe
- 1 × BME280 module, 3.3 V
- 1 × SSD1306 OLED, 128×64, I²C
- 1 × 4.7 kΩ resistor
- Dupont jumper wires
- breadboard or temporary terminal connections
- USB-C cable and 5 V USB power source
- multimeter
- known calibration weights

## 3. Pin Assignments

| Device | Signal | ESP32 |
|---|---|---:|
| HX711 | DT | GPIO32 |
| HX711 | SCK | GPIO33 |
| BME280 | SDA | GPIO21 |
| BME280 | SCL | GPIO22 |
| OLED | SDA | GPIO21 |
| OLED | SCL | GPIO22 |
| DS18B20 | Data | GPIO4 |

All sensors use 3.3 V logic.

## 4. Build Sequence

### Step 1 — ESP32 only

- flash a minimal ESPHome image
- confirm Wi-Fi
- confirm logs
- confirm Home Assistant discovery
- record MAC address and assigned node name

### Step 2 — OLED

- connect OLED to I²C
- confirm address, expected `0x3C`
- display:
  - node name
  - Wi-Fi status
  - uptime

### Step 3 — BME280

- connect BME280 to shared I²C bus
- confirm address, expected `0x76`
- compare temperature and humidity with a known room sensor
- verify OLED and BME280 operate together

### Step 4 — DS18B20

- connect:
  - red to 3.3 V
  - black to GND
  - data to GPIO4
- install 4.7 kΩ pull-up from data to 3.3 V
- verify sensor address appears in ESPHome logs
- perform a warm-hand / cool-water response test

### Step 5 — HX711 without load cells

- connect HX711 power and GPIO
- confirm raw values are present
- confirm no boot-loop or timing conflict

### Step 6 — Load-cell bridge

- wire all four half-bridge cells into the required full-bridge configuration
- confirm load direction and repeatability
- temporarily mount cells to a rigid test fixture
- do not calibrate accurately with loose, unsupported cells

### Step 7 — Preliminary calibration

Use at least two known loads:

- zero load
- medium known load
- higher known load

Record:

- raw zero value
- raw loaded value
- provisional calibration factor
- repeatability after removing and replacing the weight

### Step 8 — Combined 24-hour run

Run all modules simultaneously.

Watch for:

- I²C errors
- DS18B20 disconnects
- HX711 drift
- ESP32 reboots
- Wi-Fi dropouts
- OLED corruption

## 5. Data to Record

Create a bench-test record with:

- board model
- ESPHome version
- ESP32 MAC address
- sensor addresses
- BME280 I²C address
- OLED I²C address
- HX711 raw zero
- provisional calibration factor
- Wi-Fi RSSI
- 24-hour uptime result

## 6. Do Not Do Yet

- do not seal anything in an enclosure
- do not permanently solder every connection
- do not build all four nodes
- do not trust weight accuracy from an unmounted load cell
- do not freeze connector selections before the bench test

## 7. Expected Output

At the end of Prototype 0, commit:

- initial ESPHome YAML
- bench wiring diagram
- test results
- discovered sensor addresses
- provisional calibration notes
