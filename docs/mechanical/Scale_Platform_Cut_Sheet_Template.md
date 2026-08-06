# Scale Platform Cut-Sheet Template

**Version:** 0.1  
**Status:** Measurement-dependent template

This template is intentionally not a final fabrication drawing.  
Complete the measurements after the exact load cells arrive.

## 1. Design Envelope

### Hive footprint

- Width: **16.25 in**
- Depth: **19.88 in**

### Proposed platform outside size

- Width: **16.25 in**
- Depth: **20.00 in**

### Existing support

- Narrowest pallet width: **22.00 in**
- One hive per pallet

## 2. Materials

| Material | Thickness | Planned Use |
|---|---:|---|
| Plywood | 0.75 in | top and bottom structural frame |
| Aluminum sheet | 2 mm | load-cell reinforcement plates |
| Stainless M3 hardware | varies | electronics and enclosure |
| Load-cell hardware | TBD | platform assembly |

## 3. Plywood Cut List

Fill in after final structural layout.

| Part | Quantity | Width | Length | Notes |
|---|---:|---:|---:|---|
| Top perimeter long rail | 2 | TBD | 20.00 in | 3–4 in nominal rail width |
| Top perimeter short rail | 2 | TBD | TBD | sized for 16.25 in total width |
| Bottom perimeter long rail | 2 | TBD | 20.00 in | |
| Bottom perimeter short rail | 2 | TBD | TBD | |
| Top crossmember | 2 or 3 | 3.00 in nominal | TBD | |
| Bottom crossmember | 1 or 2 | 3.00 in nominal | TBD | |

## 4. Aluminum Reinforcement Plates

Recommended starting point:

- 8 plates total
- one above and one below each load cell
- starting size: approximately **3 in × 4 in**
- final size based on load-cell body and mounting pattern

| Plate | Quantity | Width | Length | Hole Pattern |
|---|---:|---:|---:|---|
| Load-cell doubler | 8 | 3.00 in provisional | 4.00 in provisional | TBD |

## 5. Load-Cell Coordinates

Coordinate origin:

- front-left corner of the platform
- X across the 16.25 in width
- Y along the 20.00 in depth

Provisional cell-center inset:

- 2.0 to 2.5 in from each edge

| Cell | X | Y |
|---|---:|---:|
| Front-left | TBD | TBD |
| Front-right | TBD | TBD |
| Rear-left | TBD | TBD |
| Rear-right | TBD | TBD |

Do not finalize coordinates until the load-cell mounting geometry is measured.

## 6. Overload Stops

Recommended:

- one stop near each load cell
- four total
- adjustable
- lock nut required
- initial clearance target: **0.5–1.0 mm below normal loaded travel**

| Stop | X | Y | Hardware |
|---|---:|---:|---|
| Front-left | TBD | TBD | TBD |
| Front-right | TBD | TBD | TBD |
| Rear-left | TBD | TBD | TBD |
| Rear-right | TBD | TBD | TBD |

## 7. Lateral Guides

Use non-load-bearing guides only.

Requirements:

- prevent the upper frame from sliding off the lower frame
- maintain visible clearance
- do not touch during normal vertical loading
- do not transmit vertical load

Guide geometry: **TBD after prototype fit test**

## 8. Cable Routing

- route all four cell cables toward the rear
- anchor cables to the lower frame
- provide short flexible service loops at each cell
- keep cables clear of moving frame parts
- use a protected exit toward the HX711 enclosure

## 9. Weather Protection

- seal all plywood faces
- seal cut edges and drilled holes
- include drainage paths
- include splash shielding around cells
- avoid trapping water between top and bottom frames
- do not fully seal the cavity airtight

## 10. Required Measurements Before Finalizing

- load-cell body X/Y/Z
- mounting-hole spacing
- foot-pad diameter and height
- load-cell cable exit direction
- aluminum plate available sheet dimensions
- exact hive bottom-board contact footprint
- expected maximum hive weight
- desired total platform height

## 11. Prototype Validation

Before replication:

1. test zero repeatability
2. test each corner with the same known load
3. test center load
4. test off-center load
5. test side push sensitivity
6. leave 150–200 lb applied for several days
7. remove load and verify zero return
8. inspect for plywood compression or aluminum deformation
