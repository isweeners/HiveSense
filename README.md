# HiveSense

HiveSense is an open-source beehive monitoring platform built around ESP32, ESPHome, Home Assistant, HX711 load-cell measurement, DS18B20 internal temperature sensing, and BME280 ambient sensing.

## Documentation site

This repository is ready to publish as a simple static GitHub Pages site.

### Publish from the main branch

1. Create a new GitHub repository, such as `hivesense`.
2. Upload all files in this package to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.

GitHub Pages supports publishing static files directly from a selected branch and either the repository root or `/docs` folder.

## Current status

- Hardware selection in progress
- Four-hive architecture selected
- PETG enclosure planned
- ESPHome configuration not yet committed
- Mechanical scale frame not yet finalized

## Safety and interpretation

HiveSense is a monitoring and anomaly-detection project. It should not make definitive biological diagnoses. Suspected queen loss, swarming, starvation, or disease must be confirmed by a beekeeper inspection.

## Planned repository structure

- `index.html` — project landing page
- `docs/architecture.html` — architecture
- `docs/bom.html` — bill of materials
- `firmware/` — ESPHome YAML
- `cad/` — STEP, STL, and source CAD
- `hardware/` — wiring diagrams and mechanical drawings
- `home-assistant/` — dashboard and automations
