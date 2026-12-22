import {mkdirSync,writeFileSync} from 'node:fs';
// Millimetres. Ordered additive and subtractive boxes, round bores in flat faces.
// Run with Node 18+ in this directory. No packages required.
function generate(){
const output={};
let boxes=[],holes=[];
function box(x,y,z,w,d,h,fill=true){boxes.push([[x,y,z],[x+w,y+d,z+h],fill])}
function cut(...args){box(...args,false)}
// u,v cyclic axes perpendicular to axis k. A square tunnel gets a round liner.
function bore(u,v,start,end,diam,k=2){
 const r=diam/2, s=Math.ceil(r*10+2)/10;
 const pos=(x,y,z)=>k===2?[x,y,z]:k===1?[y,z,x]:[z,x,y];
 cut(...pos(u-s,v-s,start),...pos(2*s,2*s,end-start));
 holes.push({u,v,start,end,r,s,pos,k});
}
const round=x=>Math.round(x*1e5)/1e5;
function save(name){
 const faces=[];
 const tri=(a,b,c)=>faces.push([a,b,c].map(p=>p.map(round)));
 const axes=[0,1,2].map(i=>[...new Set(boxes.flatMap(([a,b])=>[round(a[i]),round(b[i])]))].sort((a,b)=>a-b));
 const [X,Y,Z]=axes, nx=X.length, ny=Y.length;
 const id=(i,j,k)=>i+nx*(j+ny*k);
 const solid=new Set();
 for(const [a,b,fill] of boxes){
  const lo=a.map((x,i)=>axes[i].indexOf(round(x))), hi=b.map((x,i)=>axes[i].indexOf(round(x)));
  for(let k=lo[2];k<hi[2];k++)for(let j=lo[1];j<hi[1];j++)for(let i=lo[0];i<hi[0];i++)
   solid[fill?'add':'delete'](id(i,j,k));
 }
 for(const n of solid){
  const p=[n%nx,Math.floor(n/nx)%ny,Math.floor(n/(nx*ny))];
  for(let k=0;k<3;k++)for(const sign of [-1,1]){
   if(solid.has(n+sign*[1,nx,nx*ny][k]))continue;
   const a=(k+1)%3,b=(k+2)%3;
   function pt(i,j){return p.map((q,t)=>axes[t][q+(t===k?Number(sign>0):t===a?i:j)])}
   const A=pt(0,0),B=pt(1,0),C=pt(1,1),D=pt(0,1);
   // Omit square tunnel walls, retained faces share their edges with the liner.
   if(holes.some(h=>{
    if(h.k===k)return h.start>0 && A[k]===h.start &&
      Math.abs((A[a]+C[a])/2-h.u)<h.s && Math.abs((A[b]+C[b])/2-h.v)<h.s;
    const m=A.map((x,t)=>(x+C[t])/2),j=(h.k+1)%3,l=(h.k+2)%3;
    return m[h.k]>h.start&&m[h.k]<h.end&&Math.abs(Math.max(Math.abs(m[j]-h.u),Math.abs(m[l]-h.v))-h.s)<1e-6;
   }))continue;
   if(sign>0){tri(A,B,C);tri(A,C,D)}else{tri(A,C,B);tri(A,D,C)}
  }
 }
 for(const {u,v,start,end,r,s,pos,k} of holes){
  for(let side=0;side<4;side++){
   const rot=(x,y,z)=>pos(u+[x,-y,-x,y][side],v+[y,x,-y,-x][side],z);
   const axis=(k+1+side%2)%3;
   const ticks=axes[axis].map(t=>round((t-(side%2?v:u))*(side<2?1:-1))).filter(t=>Math.abs(t)<=s).sort((a,b)=>a-b);
   const arc=(i,z)=>rot(r*Math.sin(Math.PI*(i/24-0.25)),-r*Math.cos(Math.PI*(i/24-0.25)),z);
   for(const z of [start,end]){
    if(z===start && start>0){
     for(let j=0;j<12;j++)tri(pos(u,v,z),arc(j,z),arc(j+1,z));
     continue;
    }
    const face=(a,b,c)=>{
     const x=(k+1)%3,y=(k+2)%3;
     if((b[x]-a[x])*(c[y]-a[y])-(b[y]-a[y])*(c[x]-a[x])<=0)throw Error(name+' reversed '+[a,b,c]);
     if(z===end)tri(a,b,c);else tri(a,c,b);
    };
    let i=0,j=0;
    while(i<ticks.length-1||j<12){
     const A=rot(ticks[i],-s,z), B=arc(j,z);
     if(i<ticks.length-1&&j===6){
      face(A,rot(ticks[++i],-s,z),B)
     }else face(A,arc(++j,z),B)
    }
   }
   for(let i=0;i<12;i++){
    const a=arc(i,start),b=arc(i+1,start),c=arc(i+1,end),d=arc(i,end);
    tri(a,c,b);tri(a,d,c)
   }
  }
 }
 const sub=(a,b)=>a.map((x,i)=>x-b[i]);
 const cross=(a,b)=>a.map((_,i)=>a[(i+1)%3]*b[(i+2)%3]-a[(i+2)%3]*b[(i+1)%3]);
 const buf=new ArrayBuffer(84+50*faces.length),view=new DataView(buf);
 view.setUint32(80,faces.length,true);
 const edges=new Map(),links=faces.map(()=>[]);let volume=0;
 faces.forEach(([a,b,c],i)=>{
  for(const [p,q] of [[a,b],[b,c],[c,a]]){
   const key=p+'>'+q;
   if(edges.has(key))throw Error(name+' duplicate '+key);
   edges.set(key,i);
   const other=edges.get(q+'>'+p);
   if(other!==undefined){links[i].push(other);links[other].push(i)}
  }
  const N=cross(sub(b,a),sub(c,a)),L=Math.hypot(...N);
  if(L<1e-8)throw Error(name+' degenerate '+[a,b,c]);
  volume+=a.reduce((t,x,j)=>t+x*N[j],0)/6;
  [...N.map(x=>x/L),...a,...b,...c].forEach((x,j)=>view.setFloat32(84+50*i+4*j,x,true))
 });
 const seen=new Set(),stack=[0];
 while(stack.length){const i=stack.pop();if(!seen.has(i)){seen.add(i);stack.push(...links[i])}}
 if(seen.size!==faces.length||links.some(x=>x.length!==3)||volume<=0)throw Error(name+' topology '+seen.size+'/'+faces.length+' '+faces[links.findIndex(x=>x.length!==3)]);
 output[name]={bytes:new Uint8Array(buf),triangles:faces.length,volume_mm3:Math.round(volume),size:axes.map(t=>round(t.at(-1)-t[0]))};
 boxes=[];holes=[];
}
const insert=3.7, screw=3.4, gland=12.5;
function ears(w,d){
 for(const x of [-12,w])for(const y of [4,d-18]){
  box(x,y,0,12,14,4);bore(x+6,y+7,0,4,4.6);
 }
}
function rim(w,d,h,t){
 box(0,0,0,w,d,h);cut(t,t,3,w-2*t,d-2*t,h-3);
}
function lidHoles(w,d,h,base){
 for(const x of (w>100?[4,w/2,w-4]:[4,w-4]))for(const y of [4,d-4])
  bore(x,y,base?h-6:0,h,base?insert:screw);
}
function trayHoles(base){
 for(const x of [18,132])for(const y of [33,92]){
  if(base)box(x-5,y-5,3,10,10,9);
  bore(x,y,base?6:0,base?12:3,base?insert:screw)
 }
}
box(0,0,0,88,37,10);
bore(9,9,0,10,screw);bore(9,26,4,10,insert);
bore(26,18,0,10,gland);bore(78,18,0,10,6);cut(43,11,0,25,15,10);
save('00_coupon');
for(const shared of [true,false]){
 rim(150,110,51,10);ears(150,110);lidHoles(150,110,51,true);trayHoles(true);
 for(const x of [27,59,91,123])for(const z of [15,38])
  if(shared||x!==123||z!==38)bore(z,x,0,10,gland,1);
 save(shared?'01_host':'01_standard')
}
box(0,0,0,150,110,4);lidHoles(150,110,4,false);save('02_lid');
box(12,27,0,126,71,3);trayHoles(false);
for(const x of [28,46,66,86,106,122])for(const y of [35,53,71,87])cut(x-2,y-4,0,4,8,3);
save('03_tray');
rim(68,50,24,9);ears(68,50);lidHoles(68,50,24,true);
bore(12,34,0,9,6,1);save('04_display_back');
box(0,0,0,68,50,3);cut(21.5,17.5,0,25,15,3);lidHoles(68,50,3,false);
// Outer face up. Keep visor clear of screw heads.
box(10,43,3,48,3,15);save('05_display_visor');
// Weather shield stack. Cap, three open baffles and a draining base.
// Four M3 through rods with 7 mm spacers. Cable exits through base slot.
function shield(kind){
 box(0,0,0,60,56,3);
 for(const x of [7,53])for(const y of [7,49])bore(x,y,0,3,screw);
 if(kind==='baffle')cut(13,12,0,34,32,3);
 if(kind==='base'){
  ears(60,56);
  for(const x of [16,41])cut(x,19,0,3,18,3);
  cut(24,7,0,12,6,3);
 }
 save('06_'+kind)
}
for(const k of ['cap','baffle','base'])shield(k);
box(0,0,0,8,8,7);bore(4,4,0,7,screw);save('07_spacer');
return output;
}
mkdirSync('STL',{recursive:true});
const report={};
for(const [name,{bytes,...stats}] of Object.entries(generate())){
 writeFileSync('STL/'+name+'.stl',bytes);
 report[name]=stats;
}
writeFileSync('manifest.json',JSON.stringify(report,null,2)+'\n');
