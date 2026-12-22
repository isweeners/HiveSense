# Changelog

## 0.3.1 · Mechanical prototype

- Rounded 4.8 mm walls, external screw bosses, continuous gasket channels and gusseted tabs. Allow 16 inserts per node.
- Deeper OLED visor with side shades, sloped weather plates and a removable sensor cradle.
- Added OpenSCAD source, 12 STLs, mesh and alignment tests, assembly renders and revised fit coupon.
- Firmware, pin assignments and shared weather host unchanged. Physical fit and exposure tests pending.

## 0.3.0 · Shared weather prototype

- One shielded BME280 per apiary on Hive 1. Separate OLED per hive.
- Seven or eight direct cable entries replace the RJ45 panel on new builds.
- Parametric STL generator, fit coupon, solid-deck notes, ESPHome templates and a Home Assistant card.
- Physical fit, weather exposure and firmware validation pending.

## Earlier planning

### Added

- ADR-0004 for the external BME280 ambient sensor pod
- system architecture document
- Prototype 0 bench build plan
- scale platform cut-sheet template

### Confirmed

- one DS18B20 inside each hive
- one BME280 in a separate ambient pod
- OLED remains the Version 1 display
- e-paper remains a future display option
- remote OLED display head remains the preferred local-display architecture
