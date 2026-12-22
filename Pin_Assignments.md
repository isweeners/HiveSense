# HiveSense Hardware Pin Assignments

**Version:** 0.3.0\
**Status:** Prototype

## Design Goals

Every HiveSense node uses the same GPIO assignments so firmware, wiring,
and enclosures are interchangeable.

------------------------------------------------------------------------

# Controller

-   **Board:** ESP32 DevKit V1
-   **Module:** ESP-WROOM-32 (30-pin)
-   **Logic Voltage:** 3.3 V

------------------------------------------------------------------------

# GPIO Assignments

  GPIO     Function                  Notes
  -------- ------------------------- -------------------------------------
  GPIO32   HX711 DT                  Load cell data
  GPIO33   HX711 SCK                 Load cell clock
  GPIO21   I²C SDA                   Shared by OLED + BME280
  GPIO22   I²C SCL                   Shared by OLED + BME280
  GPIO4    DS18B20 OneWire           Supports multiple probes on one bus
  GPIO2    Status LED                Reserved
  GPIO34   Battery Voltage Monitor   Reserved (ADC input only)
  GPIO35   Solar Voltage Monitor     Reserved (ADC input only)
  GPIO16   UART RX                   Reserved
  GPIO17   UART TX                   Reserved
  GPIO25   Buzzer                    Reserved
  GPIO26   Expansion                 Reserved
  GPIO27   Expansion                 Reserved
  GPIO12   Expansion                 Reserved
  GPIO13   Expansion                 Reserved
  GPIO14   Expansion                 Reserved

------------------------------------------------------------------------

# I²C Devices

  Device         Address
  -------------- ---------
  SSD1306 OLED   0x3C
  BME280         0x76

Hive 1 hosts both devices on GPIO21 and GPIO22. Hives 2–4 have only the OLED on this bus. Check the scan for 0x77 on alternate BME280 modules. Never run the bus between pallets.

------------------------------------------------------------------------

# OneWire Bus

-   GPIO4
-   4.7 kΩ pull-up resistor to 3.3 V
-   One DS18B20 initially
-   One probe per node in v0.3.0

------------------------------------------------------------------------

# HX711

  Signal   GPIO
  -------- --------
  DT       GPIO32
  SCK      GPIO33

Supply from 3.3 V.

------------------------------------------------------------------------

# Wire Color Standard

  Signal         Color
  -------------- --------
  3.3 V          Red
  GND            Black
  SDA            Blue
  SCL            Green
  HX711 DT       White
  HX711 SCK      Orange
  DS18B20 Data   Yellow

------------------------------------------------------------------------

# Future Expansion

Reserved for:

-   Solar charging
-   Battery monitoring
-   MEMS microphone
-   LoRa
-   GPS
-   Additional environmental sensors

------------------------------------------------------------------------

# Design Rules

1.  All logic operates at **3.3 V**.
2.  Build the matching hive YAML for each ESP32. Only Hive 1 includes weather.
3.  Use JST-XH connectors for internal modules (planned).
4.  Use M3 hardware throughout.
5.  Keep all field wiring labeled and keyed.

------------------------------------------------------------------------

# Revision History

## v0.3.0

Shared weather on Hive 1. Signal pins unchanged.

## v0.1

Initial hardware pin assignment.
