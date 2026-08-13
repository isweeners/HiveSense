# Sprint 0 — Project Reset & Organization

**Objective:** Make HiveSense easy to stop and restart without losing track of decisions, parts, or next steps.

**Estimated effort:** 1–2 hours  
**Purchases required:** None

## Repository cleanup

- [ ] Confirm the current repository folders and documentation are present.
- [ ] Commit any currently uncommitted work.
- [ ] Push the repository to GitHub.
- [ ] Confirm GitHub matches the local copy.

## Freeze Version 1 scope

Version 1 includes:

- [ ] One ESP32 per hive
- [ ] Four 50 kg load cells per hive
- [ ] One HX711 per hive
- [ ] One internal DS18B20 temperature probe
- [ ] One external BME280 ambient sensor
- [ ] One SSD1306 OLED
- [ ] Wi-Fi communication
- [ ] ESPHome firmware
- [ ] Home Assistant integration
- [ ] One prototype hive built first

Defer to Version 2+:

- [ ] Solar power
- [ ] Battery operation
- [ ] LoRa
- [ ] Microphone/acoustic sensing
- [ ] E-paper display
- [ ] Queen-loss prediction
- [ ] Swarm prediction
- [ ] Advanced analytics
- [ ] Building all four nodes simultaneously

## Inventory check

Confirm one complete prototype electronics set is available:

- [ ] ESP32 DevKit V1, 30-pin ESP-WROOM-32
- [ ] ESP32 screw-terminal breakout
- [ ] HX711
- [ ] Four 50 kg half-bridge load cells
- [ ] Waterproof DS18B20
- [ ] BME280
- [ ] SSD1306 0.96-inch OLED
- [ ] 4.7 kΩ resistor
- [ ] USB-C cable
- [ ] Dupont jumper wires
- [ ] 22 AWG stranded wire
- [ ] Breadboard
- [ ] Multimeter
- [ ] Soldering station
- [ ] Heat-shrink tubing
- [ ] M3 hardware
- [ ] Heat-set inserts

Mechanical parts can remain boxed for now:

- [ ] 3/4-inch plywood
- [ ] 4 × 3 × 0.125-inch aluminum plates
- [ ] Exterior fasteners
- [ ] Sealer/paint

## Prototype hardware

- [ ] Label one ESP32 `HiveSense Prototype 0`.
- [ ] Select one breakout board, HX711, OLED, BME280, and DS18B20 for the prototype.
- [ ] Keep the remaining hardware boxed as spares/future nodes.

## Pin assignments

| Function | ESP32 GPIO |
|---|---:|
| HX711 DT | GPIO32 |
| HX711 SCK | GPIO33 |
| I2C SDA | GPIO21 |
| I2C SCL | GPIO22 |
| DS18B20 Data | GPIO4 |
| Status LED | GPIO2 reserved |

- [ ] Verify the repository pin-assignment document matches this table.

## Definition of Done

Sprint 0 is complete when:

- [ ] GitHub is current.
- [ ] Version 1 scope is documented.
- [ ] One prototype electronics kit is separated from spare parts.
- [ ] Pin assignments are documented.
- [ ] The sprint backlog exists.
- [ ] The project can be resumed later without reconstructing prior decisions.
