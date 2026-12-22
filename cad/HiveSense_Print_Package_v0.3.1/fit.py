"""Check nominal circular edges in the exported meshes, including assembly interfaces."""
from pathlib import Path
import math,struct
def points(p):
    data=p.read_bytes()
    return {struct.unpack_from('<3f',data,i+j) for i in range(96,len(data),50) for j in [0,12,24]}
meshes={p.stem:points(p) for p in Path('STL').glob('*.stl')}
def ring(name,x,y,z,d,side=False):
    pts=meshes[name]
    count=0
    for X,Y,Z in pts:
        if side:Y,Z=Z,Y
        if abs(Z-z)<.001 and abs(math.hypot(X-x,Y-y)-d/2)<.001:count+=1
    assert count>=32,(name,x,y,z,d,count)
for case in ['01_host','01_standard','04_display_back']:
    big=case.startswith('01')
    w,h=(150,51) if big else (68,24)
    bolts=[(x,y) for x in [-3.5,w+3.5] for y in ([10,55,100] if big else [9,41])]
    if big: bolts.extend([(75,-3.5),(75,113.5)])
    for x,y in bolts:
        ring(case,x,y,h,3.7)
        ring('02_lid' if big else '05_display_visor',x,y,0,3.4)
    if big:
        for x in [18,132]:
            for y in [33,92]:
                ring(case,x,y,12,3.7)
                ring('03_tray',x,y,0,3.4)
        for x in [27,59,91,123]:
            for z in [15,38]:
                if case=='01_standard' and x==123 and z==38: continue
                for face in [0,4.8]:ring(case,x,z,face,12.5,True)
    else:ring(case,34,12,0,6,True)
ring('07_spacer',0,0,0,3.4)
for x in [7,53]:
    for y in [7,49]:
        ring('06_base',x,y,0,3.4)
        for p in ['06_cap','06_baffle']:ring(p,x,56-y,0,3.4)
for x in [18,42]:
    ring('06_base',x,28,0,3.4)
    ring('08_sensor_cradle',x-13,14,0,3.4)
print('Nominal hole positions and diameters passed.')
