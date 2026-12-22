// HiveSense 0.3.1 | units mm | select a part with -D 'part="01_host"'
part="00_coupon";
$fn=32;
wall=4.8; pilot=3.7; through=3.4; gland=12.5;
groove=2.6; depth=1.5; e=0.05;
module rr(w,d,h,r=7){
 hull()for(x=[r,w-r],y=[r,d-r]) translate([x,y,0])cylinder(h=h,r=r);
}
module hole(x,y,z,h,d){translate([x,y,z]) cylinder(h=h,d=d);}
module channel(w,d,h){
 a=(wall-groove)/2; b=a+groove;
 difference(){
  translate([a,a,h-depth])rr(w-2*a,d-2*a,depth+e,7-a);
  translate([b,b,h-depth-e])rr(w-2*b,d-2*b,depth+3*e,7-b);
 }
}
module bolts(w,d){
 for(x=[-3.5,w+3.5],y=w>100?[10,d/2,d-10]:[9,d-9])translate([x,y,0])children();
 if(w>100)for(y=[-3.5,d+3.5])translate([w/2,y,0])children();
}
module outline(w,d,h){
 rr(w,d,h);
 bolts(w,d) cylinder(h=h,r=5.5);
}
module tab(){
 difference(){
  union(){
   translate([-16,-9,0])rr(18,18,4,4);
   for(y=[-8,5])hull(){
    translate([-13,y,3])cube([14,3,1]);
    translate([-1,y,3])cube([2,3,12]);
   }
  }
  hole(-9,0,-1,6,4.6);
 }
}
module traypoints(){for(x=[18,132],y=[33,92])translate([x,y,0])children();}
module shell(w,d,h,host=false){
 big=w>100;
 difference(){
  union(){
   outline(w,d,h);
   for(y=big?[31,79]:[25]){
    translate([0,y,0])tab();
    translate([w,y,0])mirror([1,0,0])tab();
   }
  }
  translate([wall,wall,3])rr(w-2*wall,d-2*wall,h,7-wall);
  channel(w,d,h);
  bolts(w,d)translate([0,0,h-6])cylinder(h=7,d=pilot);
  if(big){
   for(x=[27,59,91,123],z=[15,38])if(host||x!=123||z!=38)
    translate([x,-1,z])rotate([-90,0,0])cylinder(h=wall+2,d=gland);
  }else translate([34,-1,12])rotate([-90,0,0])cylinder(h=wall+2,d=6);
 }
 if(big)traypoints()difference(){cylinder(h=12,d=10);translate([0,0,6])cylinder(h=7,d=pilot);}
}
module lid(w,d,h){
 difference(){
  outline(w,d,h);
  bolts(w,d)translate([0,0,-1])cylinder(h=h+2,d=through);
  if(w<100)translate([21.5,17.5,-1])rr(25,15,h+2,1);
 }
 if(w<100){
  translate([4,43,h-e])cube([60,3,23+e]);
  for(x=[4,61])hull(){
   translate([x,15,h-e])cube([3,30,1]);
   translate([x,34,h-e])cube([3,11,23+e]);
  }
 }
}
module tray(){
 difference(){
  translate([12,27,0])rr(126,71,3,4);
  traypoints()translate([0,0,-1])cylinder(h=5,d=through);
  for(x=[28,46,66,86,106,122],y=[35,53,71,87])translate([x-2,y-4,-1])rr(4,8,5,1);
 }
}
// Stack plates are exported upside down for support-free printing.
module taper(a,b,z,h){
 hull(){
  translate([-a,-a,z])rr(60+2*a,56+2*a,e,4+a);
  translate([-b,-b,z+h-e])rr(60+2*b,56+2*b,e,4+b);
 }
}
module shield(kind){
 difference(){
  union(){
   rr(60,56,3,4);
   if(kind=="base")for(x=[-14,58])translate([x,19,0])rr(16,18,3,4);
   else taper(0,7,0,8);
  }
  if(kind=="base"){
   for(x=[-7,67])hole(x,28,-1,5,4.6);
   for(x=[18,42])hole(x,28,-1,5,through);
   translate([24,7,-1])rr(12,6,5,2);
   for(x=[9,48])translate([x,19,-1])rr(3,18,5,1);
  }else{
   taper(0,6,3,6);
   if(kind=="baffle")translate([11,11,-1])rr(38,34,6,3);
  }
  for(x=[7,53],y=[7,49])hole(x,y,-1,12,through);
 }
}
module cradle(){
 difference(){
  rr(34,28,2.5,3);
  for(x=[5,29])hole(x,14,-1,5,through);
  for(y=[3,22])translate([8,y,-1])rr(18,3,5,1);
 }
 for(y=[7,18])translate([7,y,2.4])cube([20,3,4.1]);
}
module coupon(){
 difference(){
  rr(90,39,wall,7);
  channel(90,39,wall);
  hole(11,11,-1,8,through);hole(29,20,-1,8,gland);hole(79,20,-1,8,6);
  translate([43,12,-1])rr(25,15,8,1);
 }
 difference(){hole(11,27,0,11,10);hole(11,27,5,7,pilot);}
}
if(part=="00_coupon")coupon();
if(part=="01_host"||part=="01_standard")shell(150,110,51,part=="01_host");
if(part=="02_lid")lid(150,110,4);
if(part=="03_tray")tray();
if(part=="04_display_back")shell(68,50,24);
if(part=="05_display_visor")lid(68,50,3);
if(part=="06_base")shield("base");
if(part=="06_cap")shield("cap");
if(part=="06_baffle")shield("baffle");
if(part=="07_spacer")difference(){cylinder(d=8,h=7);hole(0,0,-1,9,through);}
if(part=="08_sensor_cradle")cradle();
