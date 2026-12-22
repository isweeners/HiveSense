# HiveSense · v0.3.1

Build one working hive scale first, then repeat it for up to four hives. Each ESP32 reads four half-bridge cells through one HX711, measures internal temperature with a DS18B20 and drives a separate SSD1306 display. **Only Hive 1 has a BME280.** Home Assistant shows those outdoor readings once for the whole apiary. Keep the fifth ESP32 as a spare.

![Assembled printed parts](cad/HiveSense_Print_Package_v0.3.1/Assembled.jpg)

Start with the [v0.3.1 fit coupon](cad/HiveSense_Print_Package_v0.3.1/STL/00_coupon.stl). The [v0.3.0 files](cad/HiveSense_Print_Package_v0.3.0/) remain available for existing builds.

## Build in short sprints

| Sprint | Work | Ready when |
|---|---|---|
| 1 · Fit | [Parts list](docs/bom.html) · [Print guide and STLs](cad/HiveSense_Print_Package_v0.3.1/) | Coupon fits your inserts, cable glands and display |
| 2 · Bench | [Pin map](Pin_Assignments.md) · [Firmware](firmware/) | Sensors appear in logs, display works, all corners respond |
| 3 · Scale | [Solid deck](hardware/) · [Calibration](firmware/) | Known masses repeat at center and corners |
| 4 · Field | Mount the cases on fixed wood and add the [dashboard card](home-assistant/apiary.yaml) | Dry cases, stable overnight readings and working Wi-Fi |
| 5 · Repeat | Print standard controllers for hives 2–4 | Each has unique credentials and calibration, weather appears once |

## Prototype status

The meshes passed digital topology checks. Print fit, leak resistance, load capacity and ESPHome builds still need verification. The [previous package](cad/HiveSense_Print_Package_v0.2.1/) remains available for integrated displays and RJ45 builds. Follow the v0.3.1 guide for new builds. E-paper remains a future option.

Use sensor trends to prompt inspections. Confirm suspected queen loss, swarming or disease in person.

The static site uses the repository root and [index.html](index.html). See the [changelog](CHANGELOG.md).
