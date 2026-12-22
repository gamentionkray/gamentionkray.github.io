/* 3D: the whole portfolio is one marble run. Scrolling rolls the ball. Built into assets/js/themes/3d.js, see README. */
import {Scene,PerspectiveCamera,WebGLRenderer,Color,Fog,Group,Mesh,InstancedMesh,Object3D,Vector3,Quaternion,CatmullRomCurve3,TubeGeometry,SphereGeometry,CylinderGeometry,CapsuleGeometry,TorusGeometry,LatheGeometry,ExtrudeGeometry,Shape,Vector2,MeshStandardMaterial,DirectionalLight,HemisphereLight,PMREMGenerator,PCFSoftShadowMap,ACESFilmicToneMapping,PlaneGeometry,ShadowMaterial} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {Font} from 'three/examples/jsm/loaders/FontLoader.js';
import letters from './fredoka-letters.json';
(()=>{
const canvas=document.querySelector('.run-canvas'),root=document.documentElement;if(!canvas)return;
const $$=s=>[...document.querySelectorAll(s)],reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer;try{renderer=new WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});}catch{root.classList.add('no-run');return;}
renderer.shadowMap.enabled=true;renderer.shadowMap.type=PCFSoftShadowMap;renderer.toneMapping=ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;
const scene=new Scene(),camera=new PerspectiveCamera(32,1,.1,120),pm=new PMREMGenerator(renderer);
scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.62;scene.fog=new Fog('#8fd3ff',30,58);
scene.add(new HemisphereLight('#ffffff','#b9a3d0',.75));
const sun=new DirectionalLight('#fff4e2',2.7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:60});sun.shadow.normalBias=.04;sun.shadow.radius=5;scene.add(sun,sun.target);

const C={red:'#f2382c',blue:'#2457ff',yellow:'#ffc21a',green:'#12a868',pink:'#ff6fb5',cream:'#fff6e6',ink:'#1d1a33',violet:'#7a4dff',orange:'#ff7a1f'};
const made={};const mat=(c,o={})=>{const k=c+JSON.stringify(o);return made[k]??=new MeshStandardMaterial({color:c,roughness:.28,metalness:0,...o});};
const mesh=(g,c,x=0,y=0,z=0,o)=>{const m=new Mesh(g,typeof c==='string'?mat(c,o):c);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m;};
const box=(w,h,d,r=.12)=>new RoundedBoxGeometry(w,h,d,5,Math.min(r,w/2.01,h/2.01,d/2.01)),ball=(r,s=40)=>new SphereGeometry(r,s,s/2),cyl=(a,b,h,s=56)=>new CylinderGeometry(a,b,h,s);
const extrude=(sh,d,b=.07)=>{const g=new ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:5,curveSegments:14});g.translate(0,0,-d/2);return g;};
const poly=pts=>new Shape(pts.map(p=>new Vector2(...p)));
const font=new Font(letters);
// Every letter is its own toy block so it can hop when the ball goes past.
function text(str,size,depth,colours){
 const g=new Group();let x=0;[...str].forEach((ch,i)=>{const gl=letters.glyphs[ch];const m=mesh(extrude(font.generateShapes(ch,size),depth,.05*size/2),colours[i%colours.length]);const h=new Group();m.position.y=0;h.add(m);h.position.x=x;h.userData.hop=true;g.add(h);x+=gl.ha/letters.resolution*size*1.04;});
 g.children.forEach(c=>c.position.x-=x/2);return g;
}
const pawn=(c,s=1)=>{const g=new Group();const pr=[[0,0],[.62,0],[.64,.1],[.5,.24],[.28,.62],[.2,1.05],[.34,1.12],[.34,1.2],[0,1.24]].map(p=>new Vector2(...p));g.add(mesh(new LatheGeometry(pr,48),c),mesh(ball(.42),c,0,1.55));g.scale.setScalar(s);return g;};
const arrow=(c,s=1)=>{const m=mesh(extrude(poly([[0,.95],[.75,.05],[.3,.05],[.3,-.95],[-.3,-.95],[-.3,.05],[-.75,.05]]),.35),c);m.scale.setScalar(s);return m;};
const cursor=(c,s=1)=>{const m=mesh(extrude(poly([[0,1.2],[0,-.55],[.42,-.16],[.7,-.82],[1.02,-.68],[.75,-.04],[1.3,-.04]]),.3,.09),c);m.scale.setScalar(s);return m;};
const toys={
 cue(){const g=new Group();g.add(mesh(new CapsuleGeometry(.85,1.3,16,48),C.red,0,3.1));for(let i=0;i<4;i++){const t=mesh(new TorusGeometry(.86,.06,12,60),C.cream,0,3.75-i*.28);t.rotation.x=Math.PI/2;g.add(t);}const arc=mesh(new TorusGeometry(1.35,.14,20,60,Math.PI),C.ink,0,2.75);arc.rotation.z=Math.PI;g.add(arc,mesh(cyl(.14,.14,1),C.ink,0,1),mesh(cyl(.95,1.1,.3),C.ink,0,.3));[[.8,1.9],[1.5,2.4],[.9,2.95]].forEach(([h,x],i)=>{for(const s of [1,-1]){const b=mesh(new CapsuleGeometry(.14,h,8,20),[C.yellow,C.blue,C.green][i],s*x,3);b.userData.beat=i+1;g.add(b);}});return g;},
 nexus(){const g=new Group();[[3.6,C.blue,0],[3.3,C.yellow,.16],[3,C.red,-.2]].forEach(([w,c,r],i)=>{const b=new Group();b.add(mesh(box(w,.66,2.5,.1),c),mesh(box(w-.12,.46,2.44,.04),C.cream,.12));b.position.y=.42+i*.68;b.rotation.y=r;g.add(b);});const bulb=mesh(ball(.72),mat(C.yellow,{emissive:'#ffb400',emissiveIntensity:.55,roughness:.12}),0,3.35);bulb.userData.beat=2;g.add(bulb,mesh(cyl(.34,.3,.5),C.ink,0,2.55));return g;},
 ems(){const g=new Group();g.add(mesh(cyl(1.05,1.15,1.1),C.yellow,0,.6));const boss=pawn(C.violet,1.3);boss.position.y=1.15;g.add(boss);[[-2,.5,C.green],[2,.5,C.orange],[-1.1,1.6,C.blue],[1.2,1.65,C.pink]].forEach(([x,z,c])=>{const p=pawn(c,.92);p.position.set(x,.06,z);p.userData.hop=true;g.add(p);});return g;},
 pulse(){const g=new Group();const pts=[[-2.7,2],[-1.4,2],[-.9,3.5],[0,.7],[.7,2.9],[1.1,2],[2.7,2]].map(p=>new Vector3(p[0]*1.1,p[1]+.3,.1));const cu=new CatmullRomCurve3(pts,false,'catmullrom',.12);g.add(mesh(new TubeGeometry(cu,160,.17,18),C.ink));[pts[0],pts[6]].forEach(p=>g.add(mesh(ball(.17),C.ink,p.x,p.y,p.z)));[[-2.6,3.1,C.red,1.05],[1.2,3.2,C.green,.95],[1.5,1.3,C.blue,.9]].forEach(([x,y,c,s],i)=>{const m=cursor(c,s);m.position.set(x,y,.7);m.userData.float=i;g.add(m);});return g;},
 mailcraft(){const g=new Group();g.add(mesh(box(4,2.7,.7,.16),C.cream,0,1.9));const flap=mesh(extrude(poly([[-1.9,0],[1.9,0],[0,-1.55]]),.12,.06),C.pink,0,3.16,.38);g.add(flap,mesh(cyl(.42,.42,.2),C.red,0,1.75,.62));g.children[2].rotation.x=Math.PI/2;const l=mesh(ball(.55),C.red,1.95,3.25,.3);l.userData.beat=2;g.add(l);g.rotation.x=-.05;return g;},
 sftp(){const g=new Group();[C.blue,C.ink,C.violet].forEach((c,i)=>{g.add(mesh(box(2.7,.98,2,.14),c,-.6,.6+i*1.08));g.add(mesh(ball(.12,20),mat(i%2?C.yellow:'#7dffb0',{emissive:i%2?C.yellow:'#38ff8f',emissiveIntensity:.7}),-1.6,.6+i*1.08,1),mesh(box(1.1,.12,.06,.03),C.cream,-.2,.6+i*1.08,1));});const u=arrow(C.green,.95),d=arrow(C.orange,.95);u.position.set(1.75,2.4,.4);d.position.set(2.9,1.6,.4);d.rotation.z=Math.PI;u.userData.float=0;d.userData.float=2;g.add(u,d);return g;},
 talentscan(){const g=new Group(),p=pawn(C.ink,1.35);p.position.y=.2;g.add(p);const ring=new Group();ring.userData.orbit=1;for(let i=0;i<16;i++){const a=i/16*Math.PI*2;ring.add(mesh(ball(.27,28),[C.red,C.yellow,C.green,C.blue,C.pink,C.violet][i%6],Math.cos(a)*2.25,1.8+Math.sin(a*2)*.35,Math.sin(a)*2.25));}const t=mesh(new TorusGeometry(2.25,.05,10,90),C.cream,0,1.8);t.rotation.x=Math.PI/2;ring.add(t);g.add(ring);return g;},
 cap(){const g=new Group();g.add(mesh(cyl(1.15,1.25,1.1),C.ink,0,1.3));const b=mesh(box(3.5,.2,3.5,.08),C.ink,0,2);b.rotation.y=Math.PI/4;g.add(b,mesh(ball(.16,20),C.yellow,0,2.2),mesh(cyl(.05,.05,1.3,12),C.yellow,2.2,1.4),mesh(cyl(.08,.24,.6,20),C.yellow,2.2,.6));const s=mesh(box(1.9,.07,.07,.03),C.yellow,1.1,2.14);g.add(s);g.rotation.x=.12;return g;},
 tray(n){const g=new Group();g.add(mesh(box(5.2,.35,3.6,.15),C.cream,0,.2));for(const [w,d,x,z] of [[5.2,.25,0,1.7],[5.2,.25,0,-1.7],[.25,3.6,2.5,0],[.25,3.6,-2.5,0]])g.add(mesh(box(w,.75,d,.1),C.blue,x,.55,z));const cols=[C.red,C.yellow,C.green,C.violet,C.pink,C.orange,C.blue];let k=0;n.forEach((count,gr)=>{for(let i=0;i<count;i++,k++){const row=k/8|0,m=mesh(ball(.27,28),cols[gr],-2.05+(k%8)*.585,.66,-1.28+row*.51);m.userData.hop=true;g.add(m);}});return g;},
 cup(){const g=new Group(),pr=[[0,0],[1.5,0],[1.7,.2],[2.05,1.9],[2.2,2],[2.05,2.1],[1.85,2],[1.5,.4],[0,.35]].map(p=>new Vector2(...p));g.add(mesh(new LatheGeometry(pr,72),mat(C.blue,{side:2})));const cs=[C.yellow,C.green,C.pink,C.violet,C.orange];for(let i=0;i<19;i++){const a=i*2.4,q=i<12?1.32:.62;g.add(mesh(ball(.46,28),cs[i%5],Math.cos(i<12?i/12*6.283:a)*q,i<12?1.62:1.5,Math.sin(i<12?i/12*6.283:a)*q));}const t=text('HELLO!',1.35,.4,[C.red,C.yellow,C.green,C.pink,C.violet,C.orange]);t.position.set(0,.1,-2.7);g.add(t);t.position.y=4.1;return g;}
};
/* ---------- the run ---------- */
const stops=$$('[data-stop]'),gap=9.5,narrow=()=>innerWidth<860;
const spots=[],pts=[],stations=[];let side=1;
stops.forEach((el,i)=>{
 const s=el.dataset.side==='left'?-1:1,y=-i*gap,x=s*4.1;stations.push({el,x,y,s});
 // Enter from the far side, pass in front of the toy, then swing round the back.
 if(i===0)pts.push(new Vector3(x+5.8,y+2.7,1.4),new Vector3(x+3.6,y+1.35,2.2));
 pts.push(new Vector3(x-.2,y+.42,2.35));spots[i]=pts.length-1;
 if(i<stops.length-1){
  const ns=stops[i+1].dataset.side==='left'?-1:1,nx=ns*4.1;
  if(i%3===1){pts.push(new Vector3(x-s*3.4,y-.7,2));const cx=0,cz=-.6;for(let k=0;k<=9;k++){const a=Math.PI*(.5+k/4)*s;pts.push(new Vector3(cx+Math.cos(a)*2.1*1,y-1.4-k*.52,cz+Math.sin(a)*s*2.1));}pts.push(new Vector3(nx-ns*3.3,y-gap+1.75,1.2));}
  else{pts.push(new Vector3(x-s*3.2,y-.8,1.7),new Vector3(x-s*4.6,y-2,-1.6),new Vector3(0,y-3.6,-3.4),new Vector3(nx+ns*2.6,y-5.2,-3),new Vector3(nx+ns*4.3,y-6.9,-.4),new Vector3(nx+ns*3,y-gap+1.5,2.1));}
 }
});
// The last stretch drops the ball into the cup.
const L=stations.length-1,end=stations[L];pts.length=spots[L]-1;pts.push(new Vector3(end.x+end.s*3.6,end.y+3.3,.9),new Vector3(end.x+end.s*1.9,end.y+2.7,.3),new Vector3(end.x+end.s*.5,end.y+2.05,0),new Vector3(end.x,end.y+1.3,0));spots[L]=pts.length-1;
const curve=new CatmullRomCurve3(pts,false,'centripetal');curve.arcLengthDivisions=4000;
const S=3000,path=curve.getSpacedPoints(S),at=spots.map(i=>{let b=0,d=1e9;path.forEach((p,k)=>{const q=p.distanceToSquared(pts[i]);if(q<d){d=q;b=k;}});return b/S;});
// Stop beside the toy, not in front of it.
const len=curve.getLength();at.forEach((v,i)=>{if(i<L)at[i]=Math.max(0,v-2.5/len);});
const railEnd=1-1.9/len;
const R=.52,rails=new Group(),up=new Vector3(0,1,0),offs=[[],[]],tan=new Vector3(),lat=new Vector3();
path.forEach((p,k)=>{if(k%4||k/S>railEnd)return;curve.getTangentAt(k/S,tan);lat.crossVectors(tan,up).normalize();for(const j of [0,1])offs[j].push(p.clone().addScaledVector(lat,(j?1:-1)*.36).add(new Vector3(0,-.42,0)));});
offs.forEach(o=>rails.add(mesh(new TubeGeometry(new CatmullRomCurve3(o),1500,.085,10),C.cream)));
const tie=new InstancedMesh(new CapsuleGeometry(.055,.72,4,10),mat(C.cream),190),dummy=new Object3D();tie.castShadow=true;
for(let i=0;i<190;i++){const u=i/189*railEnd*.985;curve.getPointAt(u,dummy.position);curve.getTangentAt(u,tan);lat.crossVectors(tan,up).normalize();dummy.position.y-=.5;dummy.quaternion.setFromUnitVectors(up,lat);dummy.updateMatrix();tie.setMatrixAt(i,dummy.matrix);}
rails.add(tie);scene.add(rails);
// One mast holds every deck.
const depth=(stops.length-1)*gap;scene.add(mesh(cyl(.42,.42,depth+40,32),C.cream,0,-depth/2,-7));
const arm=s=>{const c=new CatmullRomCurve3([new Vector3(0,-1.4,0),new Vector3(-s*1.2,-2.1,-2.2),new Vector3(-s*4.1,-2.6,-5.5)]);return mesh(new TubeGeometry(c,40,.26,16),C.cream);};
const PAD=[C.orange,C.violet,C.green,C.red,C.yellow,C.blue,C.pink];
const counts=canvas.dataset.counts.split(',').map(Number);
stations.forEach((st,i)=>{
 const k=st.el.dataset.stop;let toy;
 if(k==='name'){toy=new Group();const a=text('KRISHNA',2.05,.7,[C.red,C.yellow,C.blue,C.green,C.pink,C.orange,C.violet]),b=text('THORAT',2.05,.7,[C.blue,C.green,C.red,C.violet,C.yellow,C.pink]);a.position.y=2.75;b.position.y=.45;toy.add(a,b);}
 else if(k.startsWith('year')){toy=text(k.slice(4),2.6,.8,[PAD[i%7],PAD[(i+2)%7],PAD[(i+4)%7],PAD[(i+5)%7]]);toy.children.forEach(c=>c.position.y=.25);const g=new Group();g.add(toy);toy=g;}
 else toy=k==='tray'?toys.tray(counts):toys[k]();
 const g=new Group();g.position.set(st.x,st.y-.75,k==='cup'?0:-1.5);const deck=k==='name'?mesh(box(9.4,.5,3,.2),PAD[i%7],0,-.25):mesh(cyl(3.35,3.35,.5,80),PAD[i%7],0,-.25);if(k!=='cup')g.add(deck,mesh(cyl(1.5,.5,1.1,48),C.cream,0,-1),arm(st.s));g.add(toy);scene.add(g);st.group=g;st.toy=toy;st.spin=0;st.v=0;st.hit=0;
});
const marble=mesh(ball(R,64),mat(C.red,{roughness:.08,metalness:.1}));const stripe=mesh(new TorusGeometry(R*.985,.055,14,70),C.cream);marble.add(stripe);scene.add(marble);
/* ---------- moving ---------- */
const skies=['#8fd3ff','#ffc0a8','#a9efc9','#cdbcff','#ffe27a','#ffb9dc','#a8e0ff','#d4f088','#ffcf94'].map(c=>new Color(c)),sky=new Color(skies[0]);let shift=0;
let marks=[];const measure=()=>{marks=stations.map(({el})=>{const r=el.getBoundingClientRect();return r.top+scrollY+Math.min(r.height,innerHeight)/2;});};
function size(){const w=innerWidth,h=innerHeight;renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.75));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();measure();wake();}
const goal=()=>{const y=scrollY+innerHeight/2;if(y<=marks[0])return 0;for(let i=1;i<marks.length;i++)if(y<marks[i])return i-1+(y-marks[i-1])/(marks[i]-marks[i-1]);return marks.length-1;};
// Linger near each toy, hurry in between.
const ease=t=>{const i=Math.floor(t),f=t-i;return i+(f*f*(3-2*f)*.65+f*.35);};
let cur=0,yaw=0,pitch=0,tyaw=0,tpitch=0,raf=0,last=0,clock=0,quiet=0;const pos=new Vector3(),prev=new Vector3(),look=new Vector3(),axis=new Vector3(),q=new Quaternion();let placed=false;
function frame(now){
 raf=0;const dt=Math.min(.05,(now-last)/1000||.016);last=now;clock+=reduced?0:dt;
 const g=goal(),before=cur;cur+=(g-cur)*(reduced?1:1-Math.exp(-dt*6.5));if(Math.abs(g-cur)<.0004)cur=g;
 const e=Math.min(stations.length-1,ease(cur)),i=Math.floor(e),j=Math.min(i+1,stations.length-1),f=e-i,u=at[i]+(at[j]-at[i])*f;
 curve.getPointAt(Math.min(1,Math.max(0,u)),pos);
 if(placed){const d=pos.clone().sub(prev),len=d.length();if(len>1e-5){axis.crossVectors(up,d).normalize();marble.quaternion.premultiply(q.setFromAxisAngle(axis,Math.min(len/R,2.5)));}}
 placed=true;prev.copy(pos);marble.position.copy(pos);
 const near=Math.round(e),n=narrow();
 stations.forEach((st,k)=>{
  st.group.visible=Math.abs(k-e)<2.2;if(!st.group.visible)return;const d=Math.abs(k-e);
  if(d<.32)st.hit=Math.min(1,st.hit+dt*3);else st.hit=Math.max(0,st.hit-dt*2);
  st.spin+=st.v*dt;st.v*=Math.exp(-dt*2.2);if(!dragging)st.spin*=Math.exp(-dt*.5);st.group.rotation.y=st.spin+(n?0:-st.s*.2);
  let h=0;st.toy.traverse(o=>{const v=o.userData;if(v.hop){if(v.y===undefined)v.y=o.position.y;const w=Math.max(0,Math.sin(clock*5-h*.55))*(1-Math.abs(st.hit*2-1));o.position.y=v.y+(reduced?0:w*.7);h++;}
   if(v.beat&&!reduced)o.scale.setScalar(1+Math.sin(clock*5+v.beat*1.7)*.1*st.hit);if(v.float!==undefined&&!reduced){if(v.y===undefined)v.y=o.position.y;o.position.y=v.y+Math.sin(clock*2+v.float*2)*.16*st.hit;}if(v.orbit)o.rotation.y+=reduced?0:dt*.7*st.hit;});
 });
 const a=stations[i],b=stations[j],sx=a.x+(b.x-a.x)*f,sy=a.y+(b.y-a.y)*f,hero=Math.max(0,1-e*1.6);
 tyaw+=(yaw-tyaw)*.07;tpitch+=(pitch-tpitch)*.07;
 const dist=n?30+hero*8:22.5+hero*4.5;const cy=sy+Math.max(0,e-stations.length+2)*.8+(n?-1.7-hero*1.4:1.3);look.set(n?sx:sx*.1,cy,-.5);
 camera.position.set(look.x+Math.sin(tyaw)*dist,cy+3.4+tpitch*4,Math.cos(tyaw)*dist);camera.lookAt(look);
 sun.position.set(look.x+7,sy+15,12);sun.target.position.set(look.x,sy,0);
 const s1=skies[(i+shift)%skies.length],s2=skies[(j+shift)%skies.length];sky.copy(s1).lerp(s2,f);renderer.setClearColor(sky);scene.fog.color.copy(sky);
 const hex='#'+sky.getHexString();root.style.setProperty('--sky',hex);
 renderer.render(scene,camera);
 const moving=Math.abs(cur-before)>.0002||cur!==g||dragging||stations.some(s=>Math.abs(s.v)>.01||Math.abs(s.spin)>.004)||Math.abs(yaw-tyaw)>.001;quiet=moving?0:quiet+dt;
 // Toys near the ball keep playing for a while, then the page rests to save battery.
 if(!document.hidden&&(moving||(!reduced&&quiet<8)))wake();
}
const wake=()=>{if(!raf)raf=requestAnimationFrame(frame);};
let dragging=false,dx=0;
canvas.addEventListener('pointerdown',e=>{dragging=true;dx=e.clientX;canvas.setPointerCapture(e.pointerId);wake();});
canvas.addEventListener('pointermove',e=>{if(!dragging)return;const s=stations[Math.round(ease(cur))],d=(e.clientX-dx)*.01;dx=e.clientX;s.spin+=d;s.v=d/.016*.5;wake();});
for(const t of ['pointerup','pointercancel'])canvas.addEventListener(t,()=>{dragging=false;wake();});
if(!reduced)addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;yaw=(e.clientX/innerWidth-.5)*-.16;pitch=(e.clientY/innerHeight-.5)*.5;quiet=0;wake();},{passive:true});
addEventListener('scroll',()=>{quiet=0;wake();},{passive:true});addEventListener('resize',size);document.addEventListener('visibilitychange',wake);
new ResizeObserver(()=>{measure();wake();}).observe(document.body);
/* ---------- buttons ---------- */
const roll=document.querySelector('[data-run=roll]');let rolling=0;
const halt=()=>{cancelAnimationFrame(rolling);rolling=0;roll.setAttribute('aria-pressed','false');roll.textContent='Roll for me';};
roll.addEventListener('click',()=>{if(rolling){halt();return;}roll.setAttribute('aria-pressed','true');roll.textContent='Stop';if(scrollY+innerHeight>document.body.scrollHeight-20)scrollTo({top:0,behavior:'instant'});let y=scrollY,t=performance.now();const go=n=>{y+=(n-t)*.2;t=n;scrollTo({top:y,behavior:'instant'});if(y+innerHeight>=document.body.scrollHeight-2){halt();return;}rolling=requestAnimationFrame(go);};rolling=requestAnimationFrame(go);});
for(const t of ['wheel','touchstart','keydown'])addEventListener(t,e=>{if(rolling&&!(t==='keydown'&&/Enter| /.test(e.key))&&e.target!==roll)halt();},{passive:true});
document.querySelector('[data-run=paint]').addEventListener('click',()=>{shift=(shift+1)%skies.length;const v=Object.values(C).slice(0,5).concat(C.violet,C.orange),r=1+Math.floor(Math.random()*5);Object.values(made).forEach(m=>{const k=v.indexOf('#'+m.color.getHexString());if(k>=0)m.color.set(v[(k+r)%v.length]);});quiet=0;wake();});
canvas.addEventListener('webglcontextlost',()=>root.classList.add('no-run'));
root.classList.add('running');size();
})();
