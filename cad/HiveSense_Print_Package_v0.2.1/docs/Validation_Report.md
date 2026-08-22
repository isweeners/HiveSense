# STL Validation Report

Package revision: 0.2.1

All 15 STL files were regenerated from `src/config.json` and checked after export.

Validation criteria:

- Binary STL structure and facet data readable
- Source solid passes convex-polygon and manifold-edge validation before STL serialization
- Exported STL contains finite, nondegenerate triangles with consistent normals and winding
- No part exceeds the Wanhao Duplicator i3's 200 × 200 mm bed

Result: **PASS — 15 of 15 files**

Largest footprint: 00_fit_check_coupon, 190 × 100 × 9.65 mm.  
Tallest part: 01_enclosure_base, 154 × 121 × 48 mm.

This validation confirms source manifold integrity, exported STL structure, and printer-bed fit. The RJ45/M3/OLED/gland fit-check coupon is still required because printer calibration and vendor connector dimensions vary.
