# HiveSense Sprint Plan

The goal is to keep HiveSense small enough to make steady progress over time without turning it into a second job. Do not move to the next sprint until the current sprint's Definition of Done is met.

## Version 1 Scope

Version 1 is intentionally limited to one complete, reliable prototype hive before replication.

- One ESP32 per hive
- Four 50 kg load cells per hive
- One HX711 per hive
- One internal DS18B20 temperature probe
- One external BME280 ambient sensor
- One SSD1306 OLED
- Wi-Fi communication
- ESPHome firmware
- Home Assistant integration
- Build and validate one prototype hive first

## Sprint Roadmap

- Sprint 0 — Project Reset & Organization
- Sprint 1 — ESP32 + ESPHome + Home Assistant Bring-up
- Sprint 2 — OLED, BME280, and DS18B20
- Sprint 3 — HX711 and Load Cells
- Sprint 4 — Integrated Bench Prototype
- Sprint 5 — Scale Platform
- Sprint 6 — Enclosures
- Sprint 7 — First Hive Installation
- Sprint 8 — Stabilization
- Sprint 9 — Replication

## Version 2+ Backlog

Explicitly defer these until Version 1 is working reliably:

- Solar power
- Battery operation
- LoRa
- Microphone/acoustic sensing
- E-paper display
- Queen-loss prediction
- Swarm prediction
- Advanced analytics
- Multi-hive predictive models

## Working Rules

1. One primary sprint objective at a time.
2. Build one complete hive node before building multiple nodes.
3. Keep each sprint independently stoppable and resumable.
4. Document decisions, test results, and lessons learned in GitHub.
5. Use the Definition of Done as the gate for moving forward.
6. Do not expand Version 1 simply because a future feature sounds useful.

## Documentation Model

- `docs/project/SPRINT_PLAN.md` — master roadmap and scope
- `docs/sprints/` — detailed sprint checklists
- `docs/progress/` — dated session and progress notes
- GitHub is the source of truth for what was decided, built, tested, and learned.
