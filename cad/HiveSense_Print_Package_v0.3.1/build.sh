#!/bin/sh
set -eu
cd "$(dirname "$0")"
mkdir -p STL
for p in 00_coupon 01_host 01_standard 02_lid 03_tray 04_display_back 05_display_visor 06_base 06_baffle 06_cap 07_spacer 08_sensor_cradle
do
 openscad --export-format binstl -D "part=\"$p\"" -o "STL/$p.stl" HiveSense.scad
done
python3 verify.py
python3 fit.py
