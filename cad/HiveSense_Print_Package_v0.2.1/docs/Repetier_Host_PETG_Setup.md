# Repetier-Host PETG Setup — Wanhao Duplicator i3

## Printer setup

- Build volume: 200 × 200 × 180 mm
- Origin: front-left (0,0); do not select “bed center is 0,0”
- Extruder: 1
- Nozzle: 0.4 mm
- Filament: 1.75 mm PETG
- Heated bed: enabled
- Home position: X min, Y min, Z min

Confirm your particular i3's Z height before relying on 180 mm. None of the supplied parts is taller than 48 mm.

## Slicer profile

Use CuraEngine or Slic3r within Repetier-Host with these starting values:

| Setting | Value |
|---|---:|
| Layer height | 0.20 mm |
| First layer | 0.24 mm |
| Line/extrusion width | 0.42–0.45 mm |
| Perimeters/walls | 4 |
| Top layers | 5 |
| Bottom layers | 5 |
| Infill | 25% grid or gyroid |
| Nozzle | 235 °C first layer; 230–235 °C after |
| Bed | 80 °C first layer; 75 °C after |
| First-layer speed | 18–20 mm/s |
| Outer wall speed | 30 mm/s |
| General print speed | 40 mm/s |
| Travel speed | 100–120 mm/s |
| Retraction (direct drive) | 1.0 mm at 25 mm/s |
| Fan | 0% first 3 layers; 25–35% after |
| Brim | 5 mm for base, lid, and BME pod |
| Supports | Off unless the layer preview shows a problem |
| Elephant-foot compensation | 0.15–0.20 mm if available |

If the filament maker specifies a different temperature range, use the lower-middle of that range for the coupon. Do not exceed the safe continuous temperature of an original PTFE-lined hotend; many older Duplicator i3 hotends should be kept around 240 °C or below.

## Bed preparation

1. Dry PETG at about 60–65 °C for 4–6 hours if it strings, pops, or has been open for a while.
2. Level the bed hot, with the bed at 75–80 °C.
3. Clean the surface with isopropyl alcohol.
4. On bare glass, apply a thin glue-stick layer as a release barrier; PETG can bond too aggressively to clean glass.
5. Set the first layer so lines touch with light squish. PETG should not be flattened as hard as PLA.

## Part orientation

- Enclosure base: bottom on bed; no supports.
- Lid: exterior/top face on bed, inner lip upward; no supports.
- Electronics tray, bezel, coupon, RJ45 connector plate, spacer, cable comb, stops, guards, and template: largest flat face on bed.
- BME280 pod body: closed/drain end on bed, open end upward.
- BME280 cap: roof face on bed, skirt upward.
- DS18B20 clip: flat mounting plate on bed.

## First-print acceptance check

The coupon passes when:

- One of the 2.8/3.0/3.2 mm holes gives the M3 fit you want.
- One of the 3.6/3.8/4.0 mm blind boss holes gives a secure heat-set fit for the M3 × 5 × 4 mm inserts without splitting the PETG.
- A 3.2 mm zip-tie slot is open without drilling.
- The OLED visible area is not clipped.
- The round gland sample accepts the gland body without forcing it.
- The actual RJ45 panel jack fits either the rectangular or round test opening and its gasket/flange fully covers the opening.
- Layers are fused, corners stay flat, and there is no brittle under-extrusion.

Coupon feature map when viewed with the long edge horizontal and the OLED opening at the top:

- Upper-left three round holes, left to right: 2.8, 3.0, and 3.2 mm.
- Upper-center rectangle: 22.5 × 12.5 mm OLED visible-area opening.
- Lower-left two slots: 2.8 and 3.2 mm.

The revised coupon is 3.2 mm thick, matching the final RJ45 connector plate. Its raised labels identify each test directly: `M2.8`, `M3.0`, `M3.2`, `OLED`, `I3.6`, `I3.8`, `I4.0`, `S2.8`, `S3.2`, `G12.5`, `RECT`, and `ROUND`.
- Lower-left/center round hole: 12.5 mm cable-gland test.
- Lower-center rounded rectangle: 24.5 × 28.5 mm RJ45 panel-jack test.
- Lower-right round hole: 28.5 mm RJ45 bulkhead test.

Measure any mismatch with calipers and update `src/config.json` before generating the final parts.
