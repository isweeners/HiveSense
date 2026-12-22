"""Check exported triangles and connected edges with Python 3. No dependencies."""
import json,struct,collections,math
from pathlib import Path
def check(p):
    data=p.read_bytes()
    n=struct.unpack_from('<I',data,80)[0]
    assert len(data)==84+50*n
    edges={};points=set();vol=0
    for i in range(n):
        v=struct.unpack_from('<9f',data,96+50*i)
        a,b,c=v[:3],v[3:6],v[6:]
        points.update([a,b,c])
        for x,y in [(a,b),(b,c),(c,a)]:
            assert x!=y and (x,y) not in edges,(p,i,x,y)
            edges[x,y]=i
        u=[x-y for x,y in zip(b,a)]
        w=[x-y for x,y in zip(c,a)]
        cross=[u[j-2]*w[j-1]-u[j-1]*w[j-2] for j in range(3)]
        assert math.hypot(*cross)>1e-10,(p,i)
        vol+=sum(x*y for x,y in zip(a,cross))/6
    adj=collections.defaultdict(list)
    for (x,y),i in edges.items():
        adj[i].append(edges[y,x])
    stack=[0];seen=set()
    while stack:
        i=stack.pop()
        if i not in seen:
            seen.add(i);stack.extend(adj[i])
    assert len(seen)==n and vol>0,p
    return dict(triangles=n,volume_mm3=round(vol),size=[round(max(t)-min(t),3) for t in zip(*points)])
if __name__=='__main__':
    report={p.stem:check(p) for p in sorted(Path('STL').glob('*.stl'))}
    assert len(report)==12
    Path('manifest.json').write_text(json.dumps(report,indent=2)+'\n')
    print(report)
