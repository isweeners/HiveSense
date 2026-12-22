# HiveSense 0.3.1 · Mechanical prototype

[Fit coupon](STL/00_coupon.stl) · [All STLs](STL/) · [Dimensions](manifest.json) · [Pin map](../../Pin_Assignments.md)

![Controller, remote OLED and shared shield](Assembled.jpg)

The host lives on Hive 1. Hives 2–4 use the standard box. The [v0.3.0](../HiveSense_Print_Package_v0.3.0/) firmware and port order still apply. Use matching 0.3.1 housings and covers. The mounting pattern changed. These renders show the printed parts without hardware.

## Print order

| Files under STL | Pilot | Each additional hive |
|---|---:|---:|
| 00_coupon | 1 | reuse |
| 01_host | 1 | 0 |
| 01_standard | 0 | 1 |
| 02_lid, 03_tray | 1 each | 1 each |
| 04_display_back, 05_display_visor | 1 each | 1 each |
| 06_base, 06_cap, 08_sensor_cradle | 1 each | 0 |
| 06_baffle | 3 | 0 |
| 07_spacer | 16 | 0 |

Use PETG, 0.4 mm nozzle, 0.2 mm layers, four perimeters and five top and bottom layers as a starting point. Print as exported, centered on the bed. Inspect the horizontal gland openings for bridging and support needs. The 182 × 128 mm controller footprint leaves only 9 mm per side on a full 200 mm bed before any brim or clips. Verify actual travel and keep clips clear.

**Test before the long prints.** The 90 × 39 mm coupon includes a 4.8 mm panel, 12.5 mm gland hole, 6 mm cable hole, 25 × 15 mm OLED aperture, 3.4 mm screw clearance and a 3.7 × 6 mm blind insert pilot. Check the pilot against the actual M3 × 5 × 4 insert. Test the gland with its nut, washer and real cable. The coupon tests wall thickness in a flat orientation. Check horizontal holes again after printing the shell.

The continuous groove is 2.6 wide × 1.5 deep. Trial-fit a soft 2 mm round gasket cord, nominally squeezed 25% with the lid seated. Use a continuous loop or seal the joint per material instructions. Check compression all around. Budget about 0.8 m per hive including trimming. Screws sit outside this seal.

## Assemble one controller and display

![Open cases with removable tray highlighted](Open.jpg)

1. Mount on the fixed pallet rail, ports down, clear of the moving scale. Use low-profile fasteners through the 4.6 mm tab holes. The tabs have gussets with 10 mm between them. Keep cables slack across the moving gap and form drip loops.
2. Looking into the upright controller, the rear row carries front-left, front-right, rear-left and rear-right load cells. The lid row carries low-voltage power, internal probe, OLED and shared BME280 from left to right. Standard boxes omit the last hole. Use individually sealed cables. Confirm connector passage before terminating cables.
3. Check gland shoulders against the center lid boss. Centers are 32 mm apart horizontally and 23 vertically. At the two middle positions the boss leaves 10.5 mm radial clearance on one side. Aim for at most 20 mm across the widest points and test tool access. Check internal nut clearance too.
4. Install eight lid, four tray and four display inserts per hive. Start with M3 × 8 screws for the 4 mm lid and M3 × 7 or M3 × 8 for the 3 mm tray and display front. Verify engagement without bottoming in the 6 mm pockets. Tighten evenly.
5. Secure insulated boards on the slotted 126 × 71 tray with ties or standoffs. The tray sits 12 mm above the exterior back and leaves 36 mm to the lid, 7.2 mm side gaps and 22.2 mm from the inside cable wall to the tray edge. Confirm installed heights and bend radii. Keep the antenna clear of metal and the HX711 close to the bridge wires.
6. Bond a thin 32 × 22 mm clear window behind the display opening. Center the powered OLED before securing it with removable pads on the PCB margins. Check cable exit and strain relief. Seal the 6 mm passage. Fit the 23 mm deep visor with the shade above the screen.
7. Test both closed boxes **without electronics** with dummy cables and dry tissue before deployment. Inspect for water after gentle spray and again after a damp night. Printed shells have no certified ingress rating.

## Shared BME280 shield

![Stack and exploded view with spacers and cradle in amber](Shield.jpg)

Print all shield components in white. The base stays horizontal with open drainage underneath. Attach its ears to a sheltered bracket before stacking the plates. The sloped skirts overhang the mounting holes.

1. Fit the 34 × 28 cradle at the center of the base with two low-profile M3 × 10 bolts and nuts underneath. Check nut engagement. The two holes are 24 mm apart. Pass a thin tie through the slots before tightening. Route the cable through the base opening. Rest the sensor PCB on the two raised rails with the sensing port unobstructed. Check tie and screw clearance against your particular breakout.
2. Use four M3 × 50 bolts with washers and locking nuts. Stack four 7 mm spacers per level, three open baffles, then the solid cap. **Flip each baffle and the cap over from print orientation** so the skirts slope down toward the outside. The base and cradle remain upright. The plate center spacing is 10 mm. The clamped stack is 43 mm.
3. Confirm that nothing touches the sensor or blocks airflow. Install in shade near Hive 1, away from direct rain, sun and hive exhaust. Compare readings with a shaded reference before relying on them.

## Rebuild and checks

Run `sh build.sh` with OpenSCAD 2021.01 and Python 3.9+ installed. Edit HiveSense.scad to tune fit. The scripts verify edge pairing, nonzero triangle area, connected shells, positive signed volumes and nominal mating hole positions on the exported meshes. Update fit.py if intentionally changing those dimensions. These checks do not establish strength, PCB fit, seal quality or field accuracy.
