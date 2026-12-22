# HiveSense 0.3.0 · PETG prototype

[Print files](STL/) · [Dimensions and triangle counts](manifest.json) · [Wiring](../../Pin_Assignments.md)

**Start with 00_coupon.stl.** All dimensions in mm. Use a 0.4 mm nozzle, 0.2 mm layers, four walls and five top and bottom layers as a starting point. Check bridges over horizontal holes in the slicer. Remove any supports before test fitting. The largest footprint is 174 × 110 including tabs. Verify usable bed area with clips and brim.

| STL stem | One host | Each additional hive | Four hives |
|---|---:|---:|---:|
| 00_coupon | 1 test | reuse | 1 |
| 01_host | 1 | 0 | 1 |
| 01_standard | 0 | 1 | 3 |
| 02_lid, 03_tray, 04_display_back, 05_display_visor | 1 each | 1 each | 4 each |
| 06_base, 06_cap | 1 each | 0 | 1 each |
| 06_baffle | 3 | 0 | 3 |
| 07_spacer | 16 | 0 | 16 |

## Check the hardware

The coupon tests a 3.4 clearance hole, 3.7 × 6 blind pilot for your M3 × 5 × 4 inserts, 12.5 gland opening through a **10 mm** wall, 25 × 15 viewing aperture and 6 cable passage. The display cable wall is 9 thick. Verify the insert manufacturer's pilot recommendation and test on scrap. The gland thread must clear the wall, washer and locknut. Confirm each cable diameter fits its seal, including the thin cell leads. Loose individual conductors need a suitable sealed feedthrough. Check that a terminated power lead can pass or terminate it inside after threading. Adjust the source and repeat the coupon if necessary.

## Controller

1. Mount upright by the external ears on the fixed pallet rail, ports down. Allow clearance for drip loops and screwdriver access. Body 150 × 110 × 51 plus a 4 lid and gasket. The two rows have 32 horizontal and 23 vertical pitch. Dry-fit adjacent nuts and verify clearance to the tray, especially the bottom edge. Use compact glands with clearance for a wrench.
2. Looking into the open case with ports down, the row nearest the back carries front left, front right, rear left and rear right cells in that order. The row nearest the lid carries low-voltage power, DS18B20, OLED and, on the host only, BME280. Label both ends. No RJ45 jacks or extra breather cutout in this version.
3. Fit four tray and six lid inserts. Secure insulated boards to the 126 × 71 tray with ties through the slots and insulating spacers. Keep HX711 next to the cell wires and ESP32 antenna away from metal. Check USB access, slack and the 36 mm space above the tray. Fit four M3 screws with about 4 mm thread engagement. Use removable connections for servicing.
4. Run a continuous narrow closed-cell gasket on the inner edge of the 10 mm rim clear of the screws. Tighten six lid screws evenly, allowing for compressed gasket thickness. Blind holes are 6 deep. Avoid bottoming out. These prints have no certified ingress rating.

## Remote OLED

Body 68 × 50 × 24 plus a 3 front and 15 shade. Four inserts in the back, visor at the top. Bond a clear 32 × 22 thin window behind the aperture with compatible perimeter sealant. Test center the lit OLED before securing it with removable foam pads on the PCB margins. Check the connector clears the cable entry. Strain-relieve and seal the cable, gasket the inner rim and fasten the face with four M3 screws. Use a wedge behind the tabs if you want an upward angle. Mount below an overhang away from the flight path.

## Shared shield

Use white PETG. Mount the base horizontally on an open bracket under cover, with the cable slot clear. Tie the BME280 to insulated spacers through the paired slots with its sensing port exposed. Feed the cable down through the rectangular opening. Stack four 7 mm spacers per level, three open baffles and a solid cap. Use four M3 × 50 bolts with washers and locknuts through the 43 mm stack. Check for clearance to every baffle. These flat plates provide ventilation and shade with limited splash protection. Keep away from direct rain, exhaust, hive heat and sun. Compare readings with a shaded reference.

## Verification and scope

Run `node generate.mjs` here with Node 18+ to rebuild. The generator checks positive signed volume, nondegenerate faces, paired directed edges and a single connected shell before writing each binary STL. Inspect layers and hardware fit separately. Leak-test the empty closed cases with dummy cables and dry tissue before powering anything. Check again after a damp night.

This is a square-cornered functional prototype. The concept art illustrates placement only. The earlier RJ45 plates, integrated OLED lid and sensor pod belong to v0.2.1. Its optional probe clip, cable guard and plate template remain available [here](../HiveSense_Print_Package_v0.2.1/STL/).
