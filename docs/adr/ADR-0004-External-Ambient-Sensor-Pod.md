# ADR-0004: External Ambient Sensor Pod

- **Status:** Accepted
- **Date:** 2026-08-05

## Context

HiveSense needs two distinct temperature measurements:

1. **Internal hive temperature** from a waterproof DS18B20 probe placed inside the hive
2. **Ambient conditions** from a BME280 measuring:
   - temperature
   - relative humidity
   - barometric pressure

Mounting the BME280 inside the sealed electronics enclosure would create several problems:

- the enclosure would slow humidity equilibration
- heat from the ESP32 and voltage regulator could bias temperature readings
- a sealed cavity would not represent true outside air
- opening the main enclosure for sensor service would compromise weather sealing

## Decision

The BME280 will be mounted in a **separate external ambient sensor pod**.

The pod will:

- be physically separate from the sealed electronics cavity
- be vented to outside air
- include a rain hood or louvered weather shield
- have a downward drainage path
- protect against direct splash, debris, and insects
- connect to the main electronics enclosure using a short four-conductor cable
- use the same I²C bus as the OLED, subject to cable-length validation

## Placement

Preferred placement:

- shaded
- below or beside the hive
- away from direct solar heating
- away from hive exhaust or warm air leaving the entrance
- high enough to avoid standing water and mud splash

## Rationale

Separating the ambient sensor improves measurement quality while preserving the integrity of the main enclosure.

## Consequences

### Positive

- better ambient temperature accuracy
- faster humidity response
- easier sensor replacement
- reduced thermal contamination from electronics
- simpler weather sealing for the main enclosure

### Negative

- one additional small enclosure
- one additional cable run
- more assembly and mounting work
- sensor pod must be designed to resist wind-driven rain

## Future considerations

A later revision may use a small radiation shield if direct or reflected solar heating proves significant.

The BME280 remains the ambient sensor for Version 1.
