# HiveSense System Architecture

**Version:** 0.1  
**Status:** Draft

## 1. Purpose

HiveSense is a modular, open-source beehive monitoring platform based on ESP32, ESPHome, and Home Assistant.

Each hive node measures:

- total hive weight
- internal hive temperature
- ambient temperature
- ambient humidity
- barometric pressure
- device health and connectivity

## 2. Deployment Model

Each hive has one independent node.

```text
Hive 1 Node ─┐
Hive 2 Node ─┼── Wi-Fi ── ESPHome API ── Home Assistant
Hive 3 Node ─┤
Hive 4 Node ─┘
```

This provides:

- fault isolation
- independent calibration
- shorter sensor wiring
- interchangeable nodes
- simpler scaling from one hive to four

## 3. Per-Hive Physical Modules

### 3.1 Scale Platform

Contains:

- four 50 kg half-bridge load cells
- plywood structural frame
- 2 mm aluminum reinforcement plates
- overload stops
- cable routing to HX711

The scale sits between the hive and the existing wooden pallet.

### 3.2 Main Electronics Enclosure

Contains:

- ESP32 DevKit V1, 30-pin, ESP-WROOM-32
- screw-terminal breakout
- HX711 amplifier
- 4.7 kΩ DS18B20 pull-up resistor
- power distribution
- connectors and cable strain relief

The enclosure is mounted under or beside the pallet and is optimized for weather protection and serviceability.

### 3.3 Internal Hive Temperature Probe

A waterproof DS18B20 probe is routed into the hive.

Purpose:

- track brood-area or internal-hive temperature
- measure temperature stability over time
- compare colony behavior between hives

### 3.4 Ambient Sensor Pod

A separate vented pod contains the BME280.

Purpose:

- ambient temperature
- relative humidity
- barometric pressure

The pod is shaded and physically separated from the warm electronics enclosure.

### 3.5 Remote Display Head

A small separate enclosure contains the SSD1306 OLED.

Purpose:

- local weight display
- temperature display
- Wi-Fi and sensor status
- calibration and service feedback

The display is mounted where it can be read without crouching under the hive.

## 4. Electrical Architecture

### 4.1 GPIO Map

| Function | GPIO |
|---|---:|
| HX711 DT | GPIO32 |
| HX711 SCK | GPIO33 |
| I²C SDA | GPIO21 |
| I²C SCL | GPIO22 |
| DS18B20 OneWire | GPIO4 |

### 4.2 I²C Bus

Shared devices:

- BME280
- SSD1306 OLED

Expected addresses:

- BME280: `0x76`
- SSD1306: `0x3C`

The remote OLED and ambient BME280 may share the same I²C bus. Final cable lengths must be tested on the bench before enclosure design is frozen.

### 4.3 OneWire Bus

- one DS18B20 installed initially
- one 4.7 kΩ pull-up resistor to 3.3 V
- capacity for additional probes later

## 5. Software Architecture

```text
Sensors
   ↓
ESPHome on ESP32
   ↓
Wi-Fi
   ↓
Home Assistant ESPHome Integration
   ↓
Entities, history, dashboards, automations
```

### ESPHome responsibilities

- sensor acquisition
- filtering
- calibration values
- health diagnostics
- local OLED output
- OTA firmware updates
- Home Assistant API

### Home Assistant responsibilities

- long-term history
- dashboards
- daily weight change
- nectar-flow trends
- alerting
- cross-hive comparison
- future anomaly scoring

## 6. Data Products

Initial entities per hive:

- raw HX711 value
- filtered hive weight
- internal hive temperature
- ambient temperature
- ambient humidity
- barometric pressure
- Wi-Fi RSSI
- uptime
- API status

Derived Home Assistant entities:

- 1-hour weight delta
- 24-hour weight delta
- daily minimum and maximum
- overnight consumption
- temperature variability
- hive-to-hive deviation

## 7. Reliability Principles

1. No single sensor should be used as definitive evidence of colony state.
2. Queen-loss and swarm alerts must be presented as confidence-based anomalies.
3. Weight calibration is per hive.
4. Field wiring must be strain-relieved.
5. All hive nodes should use the same pinout and firmware structure.
6. Main enclosure weather sealing takes priority over local-display convenience.

## 8. Future Expansion

Reserved directions:

- battery and solar monitoring
- MEMS microphone
- acoustic feature extraction
- LoRa
- e-paper display
- additional hive temperature probes
- predictive analytics

E-paper is explicitly a future display option; Version 1 remains OLED-based.
