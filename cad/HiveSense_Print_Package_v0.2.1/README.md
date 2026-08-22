# HiveSense PETG Print Package

This package contains the printable parts for one HiveSense beehive-monitoring node. It is sized for a Wanhao Duplicator i3 (200 × 200 mm bed), PETG, a 0.4 mm nozzle, and Repetier-Host.

The design carries forward the HiveSense hardware layout:

- ESP32 DevKit V1 / ESP-WROOM-32, 30-pin
- HX711 on GPIO32/GPIO33
- SSD1306 0.96-inch OLED and BME280 on GPIO21/GPIO22
- JST-XH internal wiring and M3 fasteners
- Side-mounted weather-resistant electronics box with four downward-facing RJ45 panel jacks
- Separate rear/downward glands only for power and environmental probes
- Four-corner load-cell platform using 4 × 3 × 0.125-inch aluminum plates

## Start here

1. Open `STL/00_fit_check_coupon.stl` in Repetier-Host.
2. Apply the PETG settings in `docs/Repetier_Host_PETG_Setup.md`.
3. Slice, inspect the layer preview, and print the coupon.
4. Test your M3 hardware, 12.5 mm gland/body clearance, OLED opening, and both RJ45 bulkhead cutout styles.
5. Choose the connector plate matching the purchased RJ45 panel jack; print only that plate style.
6. If the fits are good, print the enclosure base, lid, electronics tray, OLED bezel, and selected RJ45 plate.
7. Print the BME280 pod, probe clips, load-cell guards, overload stops, and plate template as needed.

Do not start with the enclosure. The coupon is a short calibration print that can prevent a multi-hour reprint.

## What is included

| STL | Qty/node | Purpose |
|---|---:|---|
| `00_fit_check_coupon` | 1 test | 3.2 mm-thick, embossed-label coupon checking M3 screws/inserts, slots, OLED, 12.5 mm gland, rectangular RJ45, and round RJ45 fits |
| `01_enclosure_base` | 1 | Weather-resistant housing with gasketed underside connector bay, two utility glands, and mounting ears |
| `02_enclosure_lid` | 1 | Lipped, M3-fastened lid with OLED opening |
| `03_universal_electronics_tray` | 1 | Slotted tray for ESP32 breakout, HX711, and wiring |
| `04_oled_bezel` | 1 | Retains OLED/clear window on the lid interior |
| `05_side_mount_spacer` | 1 | Keeps the enclosure off damp platform wood |
| `06_bme280_pod_body` | 1 | Draining, louvered ambient sensor pod |
| `07_bme280_pod_cap` | 1 | Rain cap for BME280 pod |
| `08_ds18b20_probe_clip` | 1–4 | Clip for a 6 mm stainless temperature probe |
| `09_cable_comb` | 1 | Internal cable organization/strain relief |
| `10_overload_stop` | 4 | Adjustable platform over-travel protection; uses M5 hardware |
| `11_load_cell_cable_guard` | 4 | Protects the load-cell cable transition |
| `12_aluminum_plate_alignment_template` | 1 | Marks centerlines on 4 × 3-inch aluminum plates |
| `13_rj45_connector_plate_rectangular` | 1 option | Four rectangular RJ45 panel-jack openings; install only if the coupon matches |
| `14_rj45_connector_plate_round` | 1 option | Four round RJ45 bulkhead openings; install only if the coupon matches |

## Weather sealing

PETG itself is not the gasket. Use 3 mm closed-cell EPDM foam tape inside the lid lip, a clear polycarbonate window bonded behind the OLED opening, and correctly sized IP68 fittings. Use a continuous 2 mm closed-cell EPDM gasket between the RJ45 connector plate and the enclosure bottom. Install four gasketed/IP-rated RJ45 female panel jacks facing downward, and leave a drip loop in every external CAT5e cable. The two round wall holes are only for power and environmental probes.

RJ45 panel hardware is not standardized. The included rectangular openings are 24.5 × 28.5 mm with 1.5 mm corner radii; the round openings are 28.5 mm diameter. Print the coupon first. If neither fits, edit the `rj45` values in `src/config.json` and regenerate before printing the connector plate or enclosure.

Coupon labels: `M2.8`, `M3.0`, and `M3.2` are the M3 round-hole tests; `OLED` is the display window; `I3.6`, `I3.8`, and `I4.0` are blind pilot holes for the M3 × 5 × 4 mm heat-set inserts; `S2.8` and `S3.2` are adjustment slots; `G12.5` is the utility-gland hole; and `RECT`/`ROUND` are the two RJ45 bulkhead styles. The coupon is the same 3.2 mm thickness as the final connector plate.

The BME280 belongs in the separate louvered pod. Putting it inside the sealed electronics box would mainly measure electronics-box temperature and humidity, not ambient hive conditions.

## Parametric changes

Edit `src/config.json`, then run:

```bash
npm install
npm run generate
npm run validate
```

The generator recreates every STL and `manifest.json`. Common adjustments are the cable-gland hole, OLED visible opening, enclosure dimensions, and fit allowance.

## Non-printed parts still required

- M3 stainless screws, washers, and heat-set inserts or thread-forming screws
- M5 bolts/nuts for adjustable overload stops
- Four gasketed/IP-rated RJ45 female panel jacks or bulkhead couplers
- Male RJ45 plugs on the four blue CAT5e load-cell cables
- IP68 cable glands for power and environmental probes (verify panel-hole diameter)
- 2 mm closed-cell EPDM sheet/tape for the removable connector plate gasket
- 3 mm closed-cell EPDM foam tape
- 1–1.5 mm clear polycarbonate for the OLED window
- UV-resistant cable ties
- Stainless mounting screws for the wooden platform

The 4 × 3-inch aluminum plates and plywood platform remain structural parts and should not be replaced by PETG.
