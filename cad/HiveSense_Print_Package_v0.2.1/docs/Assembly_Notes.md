# HiveSense Printed-Part Assembly Notes

## Electronics enclosure

1. Print the fit coupon and test the actual RJ45 panel connector before printing the enclosure.
2. Select either the rectangular or round four-port connector plate. Do not print or stack both.
3. Install four female, gasketed/IP-rated RJ45 panel jacks in the selected plate, with their mating faces pointing downward.
4. Cut a continuous 2 mm closed-cell EPDM gasket around the connector bay. Keep the gasket outside the large bay opening and inside the four M3 plate screws.
5. Fasten the connector plate from below and tighten its four screws evenly. Compress the gasket; do not bow the PETG plate.
6. Crimp male RJ45 plugs onto the four blue CAT5e load-cell cables and label them LF, RF, LR, and RR before connection.
7. Deburr the two 12.5 mm gland holes; reserve them for power and the environmental probes.
8. Install heat-set inserts with a temperature-controlled iron. Practice on the coupon's `I3.6`, `I3.8`, and `I4.0` bosses first; use the smallest pilot that seats cleanly without splitting the PETG.
9. Attach ESP32, HX711, and other boards to the universal tray with small UV-resistant ties or M2.5 hardware and nylon spacers.
10. Keep the BME280 outside the enclosure in its louvered pod.
11. Bond a clear polycarbonate panel behind the OLED opening, then fit the bezel over the OLED PCB.
12. Apply one continuous loop of 3 mm closed-cell EPDM tape inside the lid lip. Butt the ends; do not overlap them.
13. Tighten the four lid screws evenly. The goal is uniform gasket compression, not crushing the PETG.

Mount the enclosure so the RJ45 connector plate faces downward. Leave a drip loop below every CAT5e cable before it reaches the male plug. Do not use bare indoor RJ45 keystone jacks outdoors.

## Platform accessories

- Use one overload stop near each corner. Adjust each M5 bolt until it sits about 0.5–1.0 mm below the moving platform at normal unloaded travel, then lock it with a jam nut.
- Load-cell guards protect wiring only; they are not structural mounts and must not contact the moving part of the cell.
- Use the plate template to mark the center of each 4 × 3 × 0.125-inch aluminum plate. Drill locations still depend on the exact load-cell hole spacing.
- Preserve drainage and airflow through the plywood frame. Do not create a water-catching pocket around any printed part.

## Outdoor PETG notes

- Use black or otherwise UV-stabilized PETG if possible.
- Install parts with washers so screw heads do not creep into PETG.
- Recheck lid compression and mounting screws after the first week outdoors and then at seasonal hive inspections.
- Avoid placing the enclosure where the hive body can bear on it when the scale deflects.
