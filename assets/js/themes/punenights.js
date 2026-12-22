/* Costa Krishna. Everything is local: no recordings, no tracking, progress stays on this device. */
(()=>{
'use strict';
const main=document.querySelector('.open-world'),p=window.PORTFOLIO_PROFILE;if(!main||!p)return;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,wait=ms=>new Promise(r=>setTimeout(r,ms));
/* ---------- progress: 25 things, 4% each ---------- */
const KEY='kt-costa',save=(()=>{try{const s=JSON.parse(localStorage.getItem(KEY));return s&&Array.isArray(s)?s:[];}catch{return [];}})(),done=new Set(save.filter(x=>/^(m-|c-|k-|s-|radio$|friday$)/.test(x)));
const CODES=['HIREME','FLAMINGO','HURRICANE','NIGHT','PARTY'];
function tally(){
 const n=t=>[...done].filter(x=>x.startsWith(t)).length,pc=Math.min(100,done.size*4);$('[data-percent]').textContent=pc+'%';$('[data-found]').textContent=n('c-');
 $('[data-tally]').textContent=`Missions ${n('m-')}/7, flamingos ${n('c-')}/6, codes ${n('k-')}/5, secrets ${n('s-')}/5, radio ${done.has('radio')?1:0}/1, bad deploys ${done.has('friday')?1:0}/1.`;$('.done').style.setProperty('--pc',pc+'%');
 $$('[data-chai]').forEach(b=>{b.classList.toggle('taken',done.has('c-'+b.dataset.chai));});root.classList.toggle('gold',n('c-')>=6);
}
function earn(id){if(done.has(id))return false;done.add(id);try{localStorage.setItem(KEY,JSON.stringify([...done]));}catch{}tally();if(done.size===25)setTimeout(()=>banner('100%','You found everything. Now you have to email me.','good',5200),2600);return true;}
let bt=0;const box=$('.banner');
function banner(big,small,kind='good',ms=2800){clearTimeout(bt);box.className='banner '+kind;$('strong',box).textContent=big;$('span',box).textContent=small;void box.offsetWidth;box.classList.add('show');bt=setTimeout(()=>box.classList.remove('show'),ms);}
/* ---------- wanted level ---------- */
const CLUES=['auto','shirt','face','cam','laptop','cv'];let level=0,cool=0,hidden=false;const jokes=['','Someone heard that horn.','A recruiter has your description.','Two recruiters are on LinkedIn right now.','They have your résumé.','They are checking your GitHub.','Maximum demand. Every recruiter on the coast.'];
function wanted(n){level=Math.max(0,Math.min(6,n));$$('.stars i').forEach((s,i)=>s.classList.toggle('on',i>=6-level));$('.stars').setAttribute('aria-label',`Wanted level ${level} of 6`);$$('[data-clue]').forEach(c=>{const i=CLUES.indexOf(c.dataset.clue);c.classList.toggle('on',i<level&&!(hidden&&c.dataset.clue==='face'));});root.classList.toggle('chased',level>=3);clearTimeout(cool);if(level)cool=setTimeout(()=>wanted(level-1),9000);}
/* ---------- streets and GPS ---------- */
const S=JSON.parse($('#streets').textContent),near=S.n.map(()=>[]);S.r.forEach(([a,b])=>{const d=Math.hypot(S.n[a][0]-S.n[b][0],S.n[a][1]-S.n[b][1]);near[a].push([b,d]);near[b].push([a,d]);});
function path(a,b){const D=S.n.map(()=>1e9),P=[],Q=new Set(S.n.keys());D[a]=0;while(Q.size){let u=-1;for(const i of Q)if(u<0||D[i]<D[u])u=i;Q.delete(u);if(u===b)break;for(const [v,d] of near[u])if(D[u]+d<D[v]){D[v]=D[u]+d;P[v]=u;}}const o=[b];while(o[0]!==a)o.unshift(P[o[0]]);return o.map(i=>S.n[i]);}
const cab=$('.cab'),route=$('.route'),gps=$('.gps');const centre=id=>{const at=$('.atlas'),t=$('.town');at.scrollTo({left:S.n[S.m[id]][0]/1000*t.clientWidth-at.clientWidth/2,behavior:reduced?'instant':'smooth'});};let here=S.s,trip=0;
const put=(x,y,a)=>cab.setAttribute('transform',`translate(${x} ${y}) rotate(${a})`);put(...S.n[here],0);
function drive(id,quiet){
 const to=S.m[id],i=p.projects.findIndex(x=>x.id===id),name=p.projects[i].name,pts=path(here,to),brief=$('.brief');cancelAnimationFrame(trip);here=to;centre(id);
 route.setAttribute('d','M'+pts.map(q=>q.join(' ')).join('L'));const L=route.getTotalLength(),arrive=()=>{brief.classList.remove('travelling');gps.textContent=`Mission ${i+1} of ${p.projects.length}: ${name}`;route.style.strokeDasharray='';route.style.strokeDashoffset='';if(!quiet&&earn('m-'+id)&&[...done].filter(x=>x.startsWith('m-')).length===7)banner('All missions found','Seven projects, zero parking tickets.');};
 if(quiet||reduced||!L){const q=pts[pts.length-1];put(q[0],q[1],0);arrive();return;}
 brief.classList.add('travelling');gps.textContent=`Driving to ${name}`;const t0=performance.now(),T=Math.min(2600,650+L*2.1);
 const go=now=>{const k=Math.min(1,(now-t0)/T),q=k<.5?2*k*k:1-2*(1-k)*(1-k),a=route.getPointAtLength(L*q),b=route.getPointAtLength(Math.min(L,L*q+3)),c=route.getPointAtLength(Math.max(0,L*q-3));put(a.x,a.y,Math.atan2(b.y-c.y,b.x-c.x)*180/Math.PI+90);route.style.strokeDasharray=`${L} ${L}`;route.style.strokeDashoffset=-L*q;if(k<1)trip=requestAnimationFrame(go);else arrive();};trip=requestAnimationFrame(go);
}
main.addEventListener('click',ev=>{const b=ev.target.closest('[data-action=select]');if(b)drive(b.dataset.project);});
drive(p.projects[0].id,true);
/* ---------- minimap follows the scroll ---------- */
const mini=$('.mini'),tour=[5,2,1,4,8,12,16,17,14,10,11,23].reduce((o,n,i,a)=>i?o.concat(path(a[i-1],n).slice(1)):[S.n[n]],[]),mr=$('.mini-route'),mc=$('.mini-cab');mr.setAttribute('d','M'+tour.map(q=>q.join(' ')).join('L'));
let ticking=false;function follow(){ticking=false;if(!mini.clientWidth)return;const L=mr.getTotalLength(),k=Math.min(1,scrollY/Math.max(1,document.body.scrollHeight-innerHeight)),a=mr.getPointAtLength(L*k),b=mr.getPointAtLength(Math.min(L,L*k+4)),c=mr.getPointAtLength(Math.max(0,L*k-4));mc.setAttribute('transform',`translate(${a.x} ${a.y}) rotate(${Math.atan2(b.y-c.y,b.x-c.x)*180/Math.PI+90})`);mini.setAttribute('viewBox',`${a.x-130} ${a.y-130} 260 260`);}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(follow);}},{passive:true});addEventListener('resize',follow);follow();
/* ---------- tool wheel ---------- */
const slices=$$('.slot[data-slice]'),groups=$$('.skill-group');function pick(i){slices.forEach((s,n)=>s.setAttribute('aria-pressed',String(n===i)));groups.forEach((g,n)=>g.classList.toggle('on',n===i));$('[data-hub]').textContent=$('h3',groups[i]).textContent;$('[data-hubn]').textContent=$$('li',groups[i]).length+' tools';}
slices.forEach((s,i)=>{s.addEventListener('click',()=>pick(i));s.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')pick(i);});s.addEventListener('keydown',e=>{if(/Arrow/.test(e.key)){e.preventDefault();const n=(i+(/Right|Down/.test(e.key)?1:-1)+slices.length)%slices.length;slices[n].focus();pick(n);}});});
/* ---------- clock ---------- */
const clock=()=>{$('[data-clock]').textContent=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit'}).format(new Date());};clock();setInterval(clock,15000);
/* ---------- radio, made of oscillators ---------- */
let ac=null,out=null,timer=0,station=-1,beat=0,next=0,rain=null;const names=['Compile FM','Low Tide Radio','Poolside Beats'],hz=n=>440*2**((n-69)/12);
function sound(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return false;ac=new A();const c=ac.createDynamicsCompressor();out=ac.createGain();out.gain.value=.32;out.connect(c);c.connect(ac.destination);const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;sound.noise=b;}ac.resume();return true;}
function tone(t,n,len,type='sawtooth',vol=.2,cut=1800,to=null){const o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(n,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);f.type='lowpass';f.frequency.setValueAtTime(cut,t);f.frequency.exponentialRampToValueAtTime(Math.max(90,cut*.35),t+len);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(f);f.connect(g);g.connect(out);o.start(t);o.stop(t+len+.05);}
function hiss(t,len,vol,fr,type='highpass'){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=sound.noise;f.type=type;f.frequency.value=fr;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(f);f.connect(g);g.connect(out);s.start(t,Math.random());s.stop(t+len+.02);}
const tunes=[
 {step:60/104/4,play(i,t){const bar=(i>>4)%4,ch=[[45,60,64,69],[41,60,65,69],[48,60,64,67],[43,59,62,67]][bar],s=i%16;if(s%2===0)tone(t,hz(ch[0]-(s%8===6?0:12)),.2,'sawtooth',.26,520);if(s%4===0)tone(t,150,.18,'sine',.75,900,42);if(s%8===4)hiss(t,.18,.35,1400,'bandpass');if(s%4===2)hiss(t,.05,.1,7000);tone(t,hz(ch[1+[0,1,2,1,0,2,1,2][i%8]]+12),.16,'square',.05,2600);if(s===0)for(const n of ch.slice(1))tone(t,hz(n),2.1,'sawtooth',.05,1300);}},
 {step:60/68/2,play(i,t){const ch=[[50,57,60,65,69],[43,55,59,62,65],[48,55,59,64,67],[45,57,60,64,67]][(i>>3)%4],s=i%8;if(s===0)ch.forEach((n,k)=>tone(t+k*.03,hz(n+(k?0:-12)),3.1,'triangle',k?.12:.24,1100));if([3,5,6].includes(s))tone(t,hz(ch[1+(i*7)%4]+12),1.4,'sine',.13,1700);if(s%4===2)hiss(t,.07,.05,5200);}},
 {step:60/98/4,play(i,t){const s=i%16;if([0,6,8,14].includes(s))tone(t,118,.3,'sine',.95,600,56);if([3,4,7,11,12,15].includes(s)){tone(t,330,.09,'triangle',.3,2200,240);hiss(t,.05,.12,2600,'bandpass');}if(s%2===0)hiss(t,.03,.07,8000);const m=[62,null,65,67,69,null,67,65,62,60,62,null,65,null,62,null,69,null,72,69,67,null,65,67,69,67,65,62,60,null,62,null][i%32];if(m)tone(t,hz(m+12),.26,'triangle',.16,3200);if(s===0)tone(t,hz(38),1.9,'sawtooth',.07,420);}}
];
function tune(n){
 clearInterval(timer);if(rain){rain.stop();rain=null;}station=n;$$('.stations button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));$('.radio-toggle').textContent=n<0?'Radio off':names[n];if(n<0)return;if(!sound()){station=-1;$('.radio-toggle').textContent='No sound here';return;}
 if(n===1){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=sound.noise;s.loop=true;f.type='lowpass';f.frequency.value=950;g.gain.value=.13;s.connect(f);f.connect(g);g.connect(out);s.start();rain=s;}
 beat=0;next=ac.currentTime+.08;timer=setInterval(()=>{if(next<ac.currentTime-.5)next=ac.currentTime+.05;while(next<ac.currentTime+.25){tunes[n].play(beat++,next);next+=tunes[n].step;}},60);if(earn('radio'))banner('Radio on',names[n]+' is live from this tab.');
}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-radio]');if(!b)return;const v=b.dataset.radio;tune(v==='next'?(station+2)%4-1:+v===station?-1:+v);});
addEventListener('pagehide',()=>tune(-1));
/* ---------- things that fall from the sky ---------- */
const fx=$('.fx');function shower(kind,n,ms){if(reduced)return;for(let i=0;i<n;i++){const s=document.createElement('i');s.className=kind;s.style.cssText=`left:${Math.random()*100}%;--d:${Math.random()*1.6}s;--t:${2.4+Math.random()*2.4}s;--r:${Math.random()*720-360}deg;--h:${Math.random()*360}`;if(kind==='note')s.textContent='$';fx.append(s);setTimeout(()=>s.remove(),ms);}}
/* ---------- the horn ---------- */
let honks=0;$('.horn').addEventListener('click',()=>{if(sound()){const t=ac.currentTime+.01;for(const k of [0,.2])for(const n of [392,494])tone(t+k,n,.15,'square',.22,2400);}const a=$('.p-ride');a.classList.remove('beep');void a.offsetWidth;a.classList.add('beep');honks++;if(honks%2===0){wanted(level+1);banner('★'.repeat(level),jokes[level],'warn',2200);}});
/* ---------- never deploy on a Friday ---------- */
let down=false;$('.friday').addEventListener('click',async()=>{if(down)return;down=true;root.classList.add('down');banner('Prod is down','You deployed on a Friday.','bad',4200);wanted(level+2);if(ac&&station>=0){out.gain.linearRampToValueAtTime(.04,ac.currentTime+.4);}await wait(4300);root.classList.remove('down');down=false;if(ac)out.gain.linearRampToValueAtTime(.32,ac.currentTime+.6);const f=$('.friday');f.textContent='Roll back quietly';setTimeout(()=>{f.textContent='Deploy to production';},6000);if(earn('friday'))banner('Rolled back','Nobody saw anything.');});
/* ---------- hidden flamingos ---------- */
$$('[data-chai]').forEach(b=>b.addEventListener('click',()=>{if(earn('c-'+b.dataset.chai)){const n=[...done].filter(x=>x.startsWith('c-')).length;if(sound())[0,.09,.18].forEach((d,i)=>tone(ac.currentTime+d,hz(76+i*4),.25,'triangle',.25,4000));banner(n<6?`Flamingo ${n} of 6`:'The whole flock',n<6?'It was judging your lawn.':'The title turns to gold. You earned it.');}}));
/* ---------- the living city: one painting, five kinds of light, real depth ---------- */
const sunset=.7,living=(()=>{
 const box=$('.living'),view=$('canvas',box),sun=$('.sun',box),day=$('.day',box),stage=$('.stage'),frame=$('.frame'),cover=$('.cover');
 let t=sunset,to=t,open=0,wet=0,px=0,py=0,tx=0,ty=0,raf=0,seen=true,gl=null,U={},ready=0,flash=0,W=0,H=0;
 const words=[[.14,'First light'],[.34,'Morning'],[.56,'Afternoon'],[.8,'Golden hour'],[.88,'Dusk'],[2,'Night']];
 // Across the sky and down behind the towers. The moon comes up where the sun went down.
 const at=v=>[.08+.84*v,v<.8?.42-.33*Math.sin(Math.PI*v/.8):.42-.21*Math.sin(Math.PI*(v-.8)/.4)];
 function place(){const [x,y]=at(t);sun.style.left=x*100+'%';sun.style.top=y*100+'%';sun.setAttribute('aria-valuenow',Math.round(t*100));sun.setAttribute('aria-valuetext',words.find(w=>t<w[0])[1]);sun.classList.toggle('moon',t>.8);root.style.setProperty('--dusk',Math.max(0,Math.min(1,(t-.72)/.2)).toFixed(3));}
 function pick(v,jump){to=Math.max(0,Math.min(1,v));if(jump||reduced)t=to;const n=to<.5?'dawn':to>.8?'night':'';if((root.dataset.hour||'')!==n)root.dataset.hour=n;place();wake();}
 let drag=false;const move=e=>{const r=box.getBoundingClientRect();pick(((e.clientX-r.left)/r.width-.08)/.84,true);};
 sun.addEventListener('pointerdown',e=>{e.preventDefault();sun.focus({preventScroll:true});drag=true;sun.setPointerCapture(e.pointerId);box.classList.add('used');rest();});
 sun.addEventListener('pointermove',e=>{if(drag)move(e);});for(const k of ['pointerup','pointercancel'])sun.addEventListener(k,()=>{drag=false;});
 sun.addEventListener('keydown',e=>{const d={ArrowRight:.04,ArrowUp:.04,ArrowLeft:-.04,ArrowDown:-.04,PageUp:.2,PageDown:-.2}[e.key],v=e.key==='Home'?0:e.key==='End'?1:d?to+d:null;if(v===null)return;e.preventDefault();box.classList.add('used');rest();pick(v);});
 function scrolled(){if(reduced)return;const r=stage.getBoundingClientRect(),run=r.height-frame.offsetHeight;open=run>0?Math.max(0,Math.min(1,-r.top/run)):0;root.style.setProperty('--o',open.toFixed(4));cover.classList.toggle('away',open>.42);wake();}
 addEventListener('scroll',scrolled,{passive:true});
 if(matchMedia('(hover:hover)').matches&&!reduced)frame.addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;wake();});
 const small=innerWidth<760,file=small?{day:'assets/art/costa/city-s.webp?v=68ea11d9',night:'assets/art/costa/city-night-s.webp?v=fba97b5f',dawn:'assets/art/costa/city-dawn-s.webp?v=8a6dc097',rain:'assets/art/costa/city-rain-s.webp?v=82fad012'}:{day:'assets/art/costa/city.webp?v=d87c9a90',night:'assets/art/costa/city-night.webp?v=211419bc',dawn:'assets/art/costa/city-dawn.webp?v=10ce348b',rain:'assets/art/costa/city-rain.webp?v=0a4af548'};
 const get=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src;});
 const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
 const FS=`precision highp float;
uniform sampler2D day,night,dawn,rain,deep;uniform vec2 res,look,sun;uniform float time,kn,kd,kr,focus,zoom,flash,has;
float hash(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float streak(vec2 f,float n,float speed){vec2 p=vec2(f.x*n+f.y*n*.16,f.y*3.);float c=floor(p.x),h=hash(vec2(c,n));float y=fract(p.y*.5-time*speed*(.8+h*.5)+h*7.);return smoothstep(.5,.0,abs(fract(p.x)-.5)*2.6)*smoothstep(.0,.06,y)*smoothstep(.16,.06,y)*step(.45,h);}
void main(){
 vec2 f=gl_FragCoord.xy/res;f.y=1.-f.y;float ra=res.x/res.y,ri=2.333;
 vec2 s=ra<ri?vec2(ra/ri,1.):vec2(1.,ri/ra);
 vec2 uv=(1.-s)*vec2(focus,.3)+f*s;uv=(uv-vec2(.5,.42))/zoom+vec2(.5,.42);
 vec2 q=uv;for(int i=0;i<6;i++){float z=texture2D(deep,q).r;q=uv+look*(z-.3);}
 float z=texture2D(deep,q).r,air=1.-smoothstep(.015,.05,z);
 q.x+=air*(sin(time*.05+q.y*9.)*.005+sin(time*.031)*.006);
 vec3 d=texture2D(day,q).rgb,a=texture2D(dawn,q).rgb,n=texture2D(night,q).rgb,r=texture2D(rain,q).rgb;
 vec3 c=mix(d,a,kd*has);c*=1.+.12*kd*smoothstep(.45,.1,sun.y);
 // Windows come on one by one as it gets dark.
 vec2 cell=floor(q*vec2(170.,73.));float h=hash(cell),lit=smoothstep(.12,.34,n.r-n.b)*(1.-air);
 float on=smoothstep(h*.75,h*.75+.12,kn);vec3 dark=mix(n*.55,n*(1.05+.14*lit*sin(time*(1.+h*2.)+h*40.)),max(on,1.-lit));
 c=mix(c,dark,kn*has);
 c=mix(c,mix(r,r*n*1.6+n*.35,kn),kr*has);
 // Sun and moon sit behind the hills because the painting knows how far away everything is.
 vec2 p=(f-sun)*vec2(ra,1.);float l=length(p),up=1.-kr*.8;
 vec3 warm=mix(vec3(1.,.55,.28),vec3(1.,.95,.78),smoothstep(.42,.12,sun.y));
 vec3 tone=mix(warm,vec3(.72,.78,1.),smoothstep(.2,.6,kn));
 float disc=smoothstep(.053,.049,l)*air,halo=exp(-l*4.2)*mix(.24,.62,air)*mix(1.,.45,kn);
 c+=tone*halo*up*(1.-c*.55);
 vec3 face=mix(vec3(1.,.97,.8),vec3(.93,.95,1.)-.13*smoothstep(.022,.0,length(p-vec2(-.014,-.01)))-.1*smoothstep(.016,.0,length(p-vec2(.017,.014))),smoothstep(.2,.6,kn));
 c=mix(c,face,disc*up);
 if(kr>.01){float w=streak(f,90.*ra*.6,1.5)*.5+streak(f+.3,46.*ra*.6,1.9)*.75;c+=vec3(.75,.85,1.)*w*.34*kr;c+=flash*vec3(.45,.5,.75)*mix(.35,1.,air);}
 c*=1.-.28*smoothstep(.55,1.05,length((f-.5)*vec2(1.,.9)));
 gl_FragColor=vec4(c,1.);
}`;
 function tex(unit,img){const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,0);for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);}
 async function start(){
  try{
   const [a,z]=await Promise.all([get(file.day),get('assets/art/costa/city-depth.webp?v=c3e49b14')]);
   gl=view.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)return;
   const pr=gl.createProgram();for(const [k,src] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const s=gl.createShader(k);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(pr,s);}
   gl.linkProgram(pr);gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
   ['day','night','dawn','rain','deep','res','look','sun','time','kn','kd','kr','focus','zoom','flash','has'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));['day','night','dawn','rain','deep'].forEach((k,i)=>gl.uniform1i(U[k],i));
   for(const i of [0,1,2,3])tex(i,a);tex(4,z);ready=1;box.classList.add('gl');wake();
  }catch(e){gl=null;console.warn('Living city is off:',e.message);}
 }
 // The other three paintings load only when someone is about to see them.
 let asked=false;async function rest(){if(asked)return;asked=true;const [n,d,r]=await Promise.all([file.night,file.dawn,file.rain].map(f=>get(f).catch(()=>null)));if(gl){[n,d,r].forEach((im,i)=>im&&tex(i+1,im));ready=2;wake();}}
 view.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;box.classList.remove('gl');});
 const smooth=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v);};
 let last=0,had=0;function draw(now){
  raf=0;if(document.hidden||!seen)return;
  if(now-last<15&&!reduced){raf=requestAnimationFrame(draw);return;}const dt=Math.min(.05,(now-last)/1000);last=now;
  t+=(to-t)*Math.min(1,dt*2.6);if(Math.abs(to-t)<.001)t=to;px+=(tx-px)*Math.min(1,dt*4);py+=(ty-py)*Math.min(1,dt*4);const want=root.classList.contains('monsoon')?1:0;wet+=(want-wet)*(reduced?1:Math.min(1,dt*1.6));had+=((ready>1?1:0)-had)*(reduced?1:Math.min(1,dt*3));if(want||to!==sunset)rest();
  if(want&&!reduced&&Math.random()<.004)flash=1;flash=Math.max(0,flash-dt*3.4);place();
  if(gl){const r=box.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,small?1.6:1.35),w=Math.round(r.width*q),h=Math.round(r.height*q);if(w!==W||h!==H){view.width=W=w;view.height=H=h;gl.viewport(0,0,W,H);}
   const [sx,sy]=at(t);gl.uniform2f(U.res,W,H);gl.uniform2f(U.look,-px*.03,-py*.018+open*.012);gl.uniform2f(U.sun,sx,sy);gl.uniform1f(U.time,reduced?0:now/1000);gl.uniform1f(U.kn,smooth(.74,.93,t));gl.uniform1f(U.kd,1-smooth(.4,.64,t));gl.uniform1f(U.kr,wet);gl.uniform1f(U.focus,W/H<1.4?.22+open*.62:.5);gl.uniform1f(U.zoom,1.16-open*.1);gl.uniform1f(U.flash,flash);gl.uniform1f(U.has,had);gl.drawArrays(gl.TRIANGLES,0,3);}
  if(!reduced)raf=requestAnimationFrame(draw);
 }
 const wake=()=>{if(!raf)raf=requestAnimationFrame(draw);};
 new IntersectionObserver(es=>{seen=es[0].isIntersecting;if(seen)wake();}).observe(box);document.addEventListener('visibilitychange',wake);addEventListener('resize',()=>{scrolled();wake();});new MutationObserver(wake).observe(root,{attributes:true,attributeFilter:['class']});
 place();scrolled();start();
 return {pick};
})();
/* ---------- the flight: every scene opens inside the depth of the one before ---------- */
(()=>{
 const reel=$('.reel'),view=$('.lens canvas'),shots=$$('.reel .place');if(reduced||!reel)return;reel.classList.add('tall'); // Full height from the start, so menu links below land in the right place.
 const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
 const FS=`precision highp float;uniform sampler2D A,ZA,B,ZB;uniform vec2 res,look,ca,cb;uniform float u,t,time;
vec2 fit(vec2 f,vec2 c){float ra=res.x/res.y,ri=1.7778;vec2 s=ra<ri?vec2(ra/ri,1.):vec2(1.,ri/ra);return (1.-s)*vec2(c.x,.5)+f*s;}
vec2 fly(sampler2D Z,vec2 uv,vec2 c,float z0,float k){vec2 q=c+(uv-c)/z0;for(int i=0;i<7;i++){float z=texture2D(Z,q).r;q=c+(uv-c)/(z0+k*(.12+2.6*z*z))+look*(z-.3);}return q;}
void main(){vec2 f=gl_FragCoord.xy/res;f.y=1.-f.y;
 vec2 q=fly(ZA,fit(f,ca),ca,1.06+.12*u,t*t);float z=texture2D(ZA,q).r;vec3 c=texture2D(A,q).rgb;
 if(t>.001){vec2 b=fly(ZB,fit(f,cb),cb,1.06,0.);float m=smoothstep(0.,.16,t*1.35-z*1.05-.02*sin(f.x*40.+time));
  c=mix(c,texture2D(B,b).rgb,m);c+=m*(1.-m)*4.*vec3(1.,.42,.5)*.55*(1.-t*.5);}
 c*=1.-.34*smoothstep(.5,1.05,length((f-.5)*vec2(1.,.95)));c=mix(c,vec3(.045,.04,.1),smoothstep(.62,1.,1.-f.x)*.45);gl_FragColor=vec4(c,1.);}`;
 const small=innerWidth<760,FILES=small?['assets/art/costa/film-1-s.webp?v=411a63de','assets/art/costa/film-2-s.webp?v=f1ec9789','assets/art/costa/film-3-s.webp?v=eb71da8b','assets/art/costa/film-4-s.webp?v=751c5be3','assets/art/costa/film-5-s.webp?v=ac9ea757']:['assets/art/costa/film-1.webp?v=8326e04b','assets/art/costa/film-2.webp?v=144091e2','assets/art/costa/film-3.webp?v=307d724c','assets/art/costa/film-4.webp?v=c342c2c6','assets/art/costa/film-5.webp?v=5beaddc2'];
 const DEEP=['assets/art/costa/film-1-depth.webp?v=c2efb471','assets/art/costa/film-2-depth.webp?v=9801a667','assets/art/costa/film-3-depth.webp?v=06800957','assets/art/costa/film-4-depth.webp?v=2a7ee647','assets/art/costa/film-5-depth.webp?v=04c9ee3a'],AIM=[[.5,.42],[.5,.6],[.55,.36],[.36,.42],[.46,.3]];
 let gl=null,U={},raf=0,seen=false,begun=false,px=0,py=0,tx=0,ty=0,last=0;const tex=[],asked=[];
 const get=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src;});
 const make=im=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,x);for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);return x;};
 async function need(i){if(i<0||i>4||asked[i])return;asked[i]=true;try{const [a,z]=await Promise.all([get(FILES[i]),get(DEEP[i])]);if(!gl)return;tex[i]=[make(a),make(z)];wake();}catch{asked[i]=false;}}
 async function start(){if(begun)return;begun=true;try{gl=view.getContext('webgl',{antialias:false,alpha:false});if(!gl)throw Error('no WebGL');const pr=gl.createProgram();
  for(const [k,src] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const s=gl.createShader(k);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(pr,s);}
  gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  for(const n of ['A','ZA','B','ZB','res','look','ca','cb','u','t','time'])U[n]=gl.getUniformLocation(pr,n);['A','ZA','B','ZB'].forEach((n,i)=>gl.uniform1i(U[n],i));await need(0);if(tex[0])reel.classList.add('live');need(1);
 }catch(e){gl=null;reel.classList.remove('tall');console.warn('The flight is off:',e.message);}}
 function draw(now){raf=0;if(!gl||!seen||document.hidden||!tex[0])return;const dt=Math.min(.05,(now-last)/1000);last=now;px+=(tx-px)*Math.min(1,dt*3.5);py+=(ty-py)*Math.min(1,dt*3.5);
  const h=shots[0].offsetHeight||1,s=Math.max(0,Math.min(4.999,-reel.getBoundingClientRect().top/h)),want=Math.floor(s);let i=want,v=s-want;need(want);need(want+1);while(i&&!tex[i]){i--;v=1;}
  const w=view.clientWidth,g=view.clientHeight,q=Math.min(devicePixelRatio||1,small?1.5:1.3),W=Math.round(w*q),H=Math.round(g*q);if(view.width!==W||view.height!==H){view.width=W;view.height=H;gl.viewport(0,0,W,H);}
  const n=tex[i+1],t=n&&i<4?Math.max(0,Math.min(1,(v-.56)/.42)):0,b=n||tex[i];[tex[i][0],tex[i][1],b[0],b[1]].forEach((x,k)=>{gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,x);});
  gl.uniform2f(U.res,W,H);gl.uniform2f(U.look,-px*.03+Math.sin(now*.00031)*.004,-py*.018+Math.sin(now*.00023)*.003);gl.uniform2f(U.ca,...AIM[i]);gl.uniform2f(U.cb,...AIM[Math.min(4,i+1)]);gl.uniform1f(U.u,v);gl.uniform1f(U.t,t);gl.uniform1f(U.time,now/1000%1000);gl.drawArrays(gl.TRIANGLES,0,3);raf=requestAnimationFrame(draw);}
 const wake=()=>{if(!raf&&gl)raf=requestAnimationFrame(draw);};
 if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;},{passive:true});
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen){start();wake();}},{rootMargin:'60% 0px'}).observe(reel);document.addEventListener('visibilitychange',wake);
 view.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;reel.classList.remove('live');});
})();
/* ---------- cheat codes ---------- */
let hour=0;const setTime=n=>{hour=n;living.pick([sunset,.95,.2][n]);};
const cheats={
 HIREME(){shower('note',60,6500);wanted(6);banner('Mission passed','Correct answer. My email is right there.');},
 FLAMINGO(){root.classList.add('glow');setTimeout(()=>root.classList.remove('glow'),14000);banner('Flamingo radar','Hidden birds glow for a few seconds.');},
 HURRICANE(){const on=root.classList.toggle('monsoon');banner(on?'Hurricane':'Clear skies',on?'The beach is closed. The bar is not.':'Somebody go and find the parasols.');},
 NIGHT(){setTime(root.dataset.hour==='night'?0:1);banner(hour?'Night':'Sunset',hour?'The strip is wide awake.':'Back to golden hour.');},
 PARTY(){shower('petal',70,6500);root.classList.add('dance');setTimeout(()=>root.classList.remove('dance'),9000);if(station!==2)tune(2);banner('Pool party','No reason needed.');}
};
function cheat(code){code=code.toUpperCase().replace(/[^A-Z]/g,'');if(!Object.hasOwn(cheats,code))return false;cheats[code]();if(done.has('k-'+code)||!CODES.includes(code))return true;earn('k-'+code);return true;}
let typed='',arrows='';addEventListener('keydown',ev=>{if(ev.ctrlKey||ev.metaKey||ev.altKey||/INPUT|TEXTAREA/.test(ev.target.tagName)||ev.target.closest?.('portfolio-theme-picker'))return;if(/^[a-z]$/i.test(ev.key)){typed=(typed+ev.key.toUpperCase()).slice(-12);for(const c of CODES)if(typed.endsWith(c)){typed='';cheat(c);}}
 const k={ArrowUp:'U',ArrowDown:'D',ArrowLeft:'L',ArrowRight:'R'}[ev.key];if(k){arrows=(arrows+k).slice(-8);if(arrows==='UUDDLRLR'){arrows='';root.classList.toggle('bighead');banner('Big head mode','Some codes are older than all of us.');}}});
$('.dial').addEventListener('submit',ev=>{ev.preventDefault();const i=$('#code'),v=i.value.trim();if(!v)return;const ok=cheat(v);$('.dialled').textContent=ok?'Accepted.':'Wrong number. Read the messages for clues.';if(ok)i.value='';});
/* ---------- the sun is a button if you look closely ---------- */
$('.key .bg').addEventListener('click',()=>{setTime((['','night','dawn'].indexOf(root.dataset.hour||'')+1)%3);});

/* ---------- disguises ---------- */
$$('[data-tab-w]').forEach(b=>b.addEventListener('click',()=>{const items=b.dataset.tabW==='items';$$('[data-tab-w]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('.ring.tools').hidden=items;$('.ring.items').hidden=!items;$('.face').hidden=!items;$('.hub p').hidden=items;}));
$$('[data-wear]').forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));$('i',b).textContent=on?'On':'Off';root.classList.toggle('w-'+b.dataset.wear,on);hidden=$$('[data-wear][aria-pressed=true]').length>0;if(on&&level)wanted(level-1);else wanted(level);if(on&&earn('s-disguise'))banner('Unrecognisable','Nobody on this coast has ever seen this man.');}));
/* ---------- the macaw knows things ---------- */
const squawks=[['c-','Squawk! Flamingos! In the corners!'],['k-','Squawk! Read the messages! Then dial!'],['s-ufo','Squawk! Look at the sky! At night!'],['s-dog','Squawk! Drive! Find the dog!'],['s-disguise','Squawk! Try the other tab on the wheel!'],['friday','Squawk! Red button! Do it!']];let said=0;
$('.polly').addEventListener('click',()=>{if(sound()){const t=ac.currentTime;tone(t,1500,.12,'square',.12,5200,900);tone(t+.15,1900,.16,'square',.12,5200,1000);}earn('s-parrot');const open=squawks.filter(([k])=>k.endsWith('-')?[...done].filter(x=>x.startsWith(k)).length<(k==='c-'?6:5):!done.has(k));banner(open.length?open[said++%open.length][1]:'Squawk! 418! I am a teapot!',open.length?'The macaw has said too much.':'The macaw has run out of secrets.','warn',3200);});
$('.ufo').addEventListener('click',ev=>{ev.stopPropagation();$('.ufo').classList.add('gone');earn('s-ufo');banner('They took the logs','Officially, it was a weather balloon.');setTimeout(()=>$('.ufo').classList.remove('gone'),9000);});
/* ---------- free roam: a small road engine ---------- */
(()=>{
const view=$('.screen canvas'),g=view.getContext('2d'),plate=$('.nav-plate canvas'),m=plate.getContext('2d'),ui=$('.ui');if(!g)return;
const SEG=200,DRAW=150,ROAD=1050,CAM=.86,HIGH=1150,road=[];let W=0,H=0;
const add=(n,curve,hill)=>{const y0=road.length?road[road.length-1].y1:0;for(let i=0;i<n;i++){const k=i/n,s=.5-.5*Math.cos(k*Math.PI*2);road.push({curve:curve*s,y0:road.length?road[road.length-1].y1:0,y1:y0+hill*(.5-.5*Math.cos((i+1)/n*Math.PI)),things:[]});}};
[[60,0,0],[90,2.6,900],[70,-3.4,-500],[80,0,1200],[110,3.8,-900],[70,-2,300],[90,-4.4,-900],[60,0,700],[110,3,0],[90,-2.8,-800]].forEach(a=>add(...a));{const l=road.length,d=road[l-1].y1;for(let i=0;i<60;i++){const s=road[l-60+i],k=(i+1)/60;s.y1-=d*k;if(i<59)road[l-60+i+1].y0=s.y1;}}
const N=road.length,LEN=N*SEG;let seed=5;const boards0=p.projects.map((_,i)=>Math.round((i+.55)*N/p.projects.length));const R=()=>(seed=seed*16807%2147483647)/2147483647;
const put=(i,kind,x,o={})=>road[((i%N)+N)%N].things.push({kind,x,...o});
for(let i=8;i<N;i+=3){const s=i%2?1:-1,near=boards0.some(b=>Math.abs(b-i)<9);if(!near)put(i,R()>.36?'palm':'block',s*(1.35+R()*1.9),{v:R()*3|0});if(i%15===2)put(i,'lamp',s*-1.22,{flip:s});if(i%51===20&&!near)put(i,'stall',s*1.24);}
const boards=p.projects.map((x,i)=>{const at=Math.round((i+.55)*N/p.projects.length);put(at,'board',i%2?1.3:-1.3,{project:x});return {at,x};});
const cups=[];for(let i=24;i<N;i+=26){const c={kind:'cup',x:(R()-.5)*1.3,got:0};cups.push(c);road[i].things.push(c);}
const dogs=[90,430].map(i=>{const d={kind:'dog',x:1.12,i};road[i].things.push(d);return d;});
const cars=Array.from({length:13},(_,i)=>({kind:['bus','scooter','cow'][i%3],x:[-.55,.5,.05,-.2][i%4],z:(i+1.4)/13*LEN,v:i%3===2?260:2300+R()*1700}));
const PAL={'':{sky:['#2d176b','#c23d8c','#ff8f6b','#ffd07a'],land:['#d99a7c','#dda283'],road:['#6f6390','#6a5e8a'],edge:['#fff0dc','#e58fa6'],city:'#5c2380',sun:'#fff0a8',ink:'#1d0838',fog:'255,150,130'},night:{sky:['#04061c','#0e1244','#2c1c6b','#7a2f86'],land:['#0b1030','#0e1438'],road:['#20224e','#1c1e47'],edge:['#58f0ff','#2a2d73'],city:'#0d1040',sun:'#dfe8ff',ink:'#04061c',fog:'70,40,130'},dawn:{sky:['#3aa7cf','#a5dfe0','#ffe0bd','#ffbfa0'],land:['#ddc79a','#e2cda2'],road:['#8d86a8','#857ea1'],edge:['#fff','#d9647a'],city:'#7b8fb5',sun:'#fffbe0',ink:'#2b1748',fog:'255,214,190'}};
let c=PAL[''];
// Paintings. Until they arrive, or if they fail, the drawn versions below are used.
const FILES={palm:'assets/art/costa/palm.webp?v=fe08dbeb',gulmohar:'assets/art/costa/gulmohar.webp?v=d75422e9',raintree:'assets/art/costa/raintree.webp?v=0190de08',stall:'assets/art/costa/stall.webp?v=39168dab',wada:'assets/art/costa/wada.webp?v=2ee83025',flats:'assets/art/costa/flats.webp?v=62ccfc5e',tower:'assets/art/costa/tower.webp?v=1cae4c76',wadaN:'assets/art/costa/wada-night.webp?v=ec09ea77',flatsN:'assets/art/costa/flats-night.webp?v=3ab824c4',towerN:'assets/art/costa/tower-night.webp?v=669ac1fb',lamp:'assets/art/costa/lamp.webp?v=24dbb919',cup:'assets/art/costa/cup.webp?v=1c1c8e3b',board:'assets/art/costa/board.webp?v=f46e3093',bus:'assets/art/costa/bus.webp?v=fac484f3',scooter:'assets/art/costa/scooter.webp?v=c701a767',cow:'assets/art/costa/cow.webp?v=05a0bf36',dog:'assets/art/costa/dog.webp?v=43a4726a',autoL:'assets/art/costa/auto-left.webp?v=c9232dcb',autoM:'assets/art/costa/auto-back.webp?v=a048e8cc',autoR:'assets/art/costa/auto-right.webp?v=bb6fab1f',sky:'assets/art/costa/sky.webp?v=92c93077',skyN:'assets/art/costa/sky-night.webp?v=7823e4be',skyD:'assets/art/costa/sky-dawn.webp?v=976eefbb',road:'assets/art/costa/road.webp?v=73ba3c31',verge:'assets/art/costa/verge.webp?v=4bfa831d'},pics={};
let painted=false;function paint(){if(painted)return;painted=true;Promise.all(Object.entries(FILES).map(([k,src])=>new Promise(r=>{const i=new Image();i.onload=()=>{pics[k]=i;r();};i.onerror=r;i.src=src;}))).then(()=>{store.clear();wake();});}
const TINT={'':null,night:'#5a62b0',dawn:'#e4efff'};
// A painted sprite in the light of the hour, with room for live words on top.
function shaded(x,w,h,im,lit){x.drawImage(im,0,0,w,h);const k=TINT[root.dataset.hour||''];if(k&&!lit){x.globalCompositeOperation='multiply';x.fillStyle=k;x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-in';x.drawImage(im,0,0,w,h);x.globalCompositeOperation='source-over';}}
const TALL={palm:2700,gulmohar:2500,raintree:1300,stall:1250,wada:2300,flats:3400,tower:4000,lamp:1500,cup:430,bus:1120,scooter:640,cow:430,dog:420,board:1750};
function words(x,text,X,Y,max,size,font,fill,turn=0){x.save();x.translate(X,Y);x.transform(1,Math.tan(turn),0,1,0,0);x.fillStyle=fill;x.textAlign='center';x.textBaseline='middle';do{x.font=font.replace('$',size);size-=2;}while(size>8&&x.measureText(text).width>max);x.fillText(text,0,0);x.restore();}
function painting(t,n){
 let k=t.kind;if(k==='palm')k=['palm','gulmohar','raintree'][t.v];if(k==='block')k=['wada','flats','tower'][t.v];const im=pics[n==='night'&&pics[k+'N']?k+'N':k];if(!im)return null;
 const w=im.width,h=im.height,tall=TALL[k];
 return [sprite('p-'+k+n+(t.flip||'')+(t.project?.id||''),w,h,x=>{if(t.flip<0){x.translate(w,0);x.scale(-1,1);}shaded(x,w,h,im,n==='night'&&(im===pics[k+'N']||k==='cup'||k==='lamp'||k==='stall'));
  if(k==='bus'){words(x,'PRODUCTION',w*.5,h*.3,w*.5,52,'600 $px oswald,Arial','#251046');words(x,'HANDLE WITH CARE',w*.5,h*.42,w*.46,30,'600 $px oswald,Arial','#c2255c');}
  if(k==='board'){words(x,t.project.name,w*.5,h*.19,w*.84,82,'600 $px oswald,Arial','#251046');words(x,t.project.subtitle,w*.5,h*.34,w*.84,30,'700 $px jost,Arial','#251046');}
 }),tall*w/h,tall];}
// Sprites are drawn once and reused.
const store=new Map(),sprite=(key,w,h,draw)=>{if(store.has(key))return store.get(key);const s=document.createElement('canvas');s.width=w;s.height=h;draw(s.getContext('2d'),w,h);store.set(key,s);return s;};
const paths=new Map(),P=(x,d,f)=>{if(!paths.has(d))paths.set(d,new Path2D(d));x.fillStyle=f;x.fill(paths.get(d));};
function art(t){const n=root.dataset.hour||'',real=painting(t,n);if(real)return real;switch(t.kind){
 case 'palm':return [sprite('palm'+n,300,420,x=>{P(x,'M140 420Q150 280 132 150L150 148Q172 280 168 420Z',c.ink);x.translate(142,150);for(let i=0;i<11;i++){x.save();x.rotate((-205+i*23)*Math.PI/180);P(x,'M0 0Q58 -46 138 8Q118 -4 104 12Q92 -8 78 8Q66 -12 52 6Q36 -12 0 0Z',i%2?c.ink:c.city);x.restore();}}),1750,2450];
 case 'block':return [sprite('block'+n+t.v,240,460,x=>{const w=[190,220,170][t.v],h=[330,250,430][t.v],o=(240-w)/2;x.fillStyle=c.city;x.fillRect(o,460-h,w,h);x.fillStyle=c.ink;x.globalAlpha=.35;x.fillRect(o+w*.72,460-h,w*.28,h);x.globalAlpha=1;for(let yy=460-h+18;yy<440;yy+=26)for(let k=0;k<5;k++)if((yy*7+k*13+t.v*5)%5<3){x.fillStyle=['#ffd98a','#ff8fb3','#8df3ff'][(yy+k)%3];x.fillRect(o+14+k*(w-20)/5,yy,(w-60)/6,13);}x.fillStyle=['#ff5f8f','#58f0ff','#ffd23f'][t.v];x.fillRect(o,460-h,w,7);}),1250,2400];
 case 'lamp':return [sprite('lamp'+n+t.flip,160,400,x=>{if(t.flip<0){x.translate(160,0);x.scale(-1,1);}P(x,'M22 400V40Q22 16 48 16H120V26H50Q34 26 34 44V400Z',c.ink);x.fillStyle='#fff3b0';x.fillRect(96,24,40,9);const l=x.createRadialGradient(116,34,4,116,34,70);l.addColorStop(0,'#fff3b0aa');l.addColorStop(1,'#fff3b000');x.fillStyle=l;x.fillRect(40,20,120,110);}),520,1300];
 case 'cup':return [sprite('cup',90,120,x=>{const l=x.createRadialGradient(45,64,4,45,64,45);l.addColorStop(0,'#ffd23fcc');l.addColorStop(1,'#ffd23f00');x.fillStyle=l;x.fillRect(0,18,90,100);P(x,'M20 30H70L62 104Q45 110 28 104Z','#ffffff88');P(x,'M23 44H67L60 100Q45 105 30 100Z','#b1491e');P(x,'M23 44H67L66 54H24Z','#f0a45c');}),230,300];
 case 'dog':return [sprite('dog',200,150,x=>{P(x,'M40 70Q60 50 130 58Q150 60 150 90L148 140H132L128 104H72L66 140H50L48 100Q30 84 18 50Q34 66 46 66Z','#d99a5b');P(x,'M124 62Q126 26 150 24L156 10L168 26Q192 34 190 50Q180 62 160 60Q152 84 134 80Z','#e8b27a');P(x,'M150 24L144 2L166 24Z','#8a5424');P(x,'M184 42h9v8h-9z','#1d0838');x.fillStyle='#1d0838';x.fillRect(164,34,6,6);}),430,320];
 case 'cow':return [sprite('cow',220,210,x=>{P(x,'M50 60Q110 34 170 60Q192 100 178 150L172 206H152L148 160H72L68 206H48L42 150Q28 100 50 60Z','#fff6e8');P(x,'M60 66Q90 60 94 90Q82 124 54 112ZM150 70Q176 80 170 120Q146 116 142 92Z','#7a4a34');P(x,'M88 40Q110 20 132 40L140 78Q110 104 80 78Z','#fff6e8');P(x,'M88 40Q66 30 62 6Q80 26 96 32ZM132 40Q154 30 158 6Q140 26 124 32Z','#cbb28a');P(x,'M90 70Q110 62 130 70L128 88Q110 98 92 88Z','#ff9fae');x.fillStyle='#1d0838';x.fillRect(92,52,7,7);x.fillRect(121,52,7,7);}),520,500];
 case 'bus':return [sprite('bus',260,300,x=>{P(x,'M20 40Q20 14 46 14H214Q240 14 240 40V262H20Z','#d3143c');P(x,'M20 176H240V262H20Z','#ffe9c9');P(x,'M36 48H224V140H36Z','#2a1450');P(x,'M36 48H110L60 140H36Z','#5b3fa8');x.fillStyle='#ffd23f';x.fillRect(70,20,120,20);x.fillStyle='#1d0838';x.font='700 17px Arial';x.textAlign='center';x.fillText('PRODUCTION',130,36);x.fillStyle='#ff4b5c';x.fillRect(30,196,26,20);x.fillRect(204,196,26,20);P(x,'M36 262h36v30h-36zM188 262h36v30h-36z','#140a26');x.fillStyle='#1d0838';x.font='700 19px Arial';x.fillText('HORN OK PLEASE',130,246);}),900,1040];
 case 'scooter':return [sprite('scooter',130,220,x=>{P(x,'M50 150h30v64h-30z','#140a26');P(x,'M34 108Q65 92 96 108L88 176H42Z','#17a3a8');P(x,'M56 120h18v14h-18z','#ff4b5c');P(x,'M34 118Q30 62 65 58T96 118Q65 128 34 118Z','#ffb0c8');P(x,'M44 40a21 21 0 1 1 42 0v14q-21 10 -42 0z','#5b2a9a');P(x,'M12 100h24v8H12zM94 100h24v8H94z','#140a26');}),330,560];
 case 'board':return [sprite('board'+t.project.id,560,460,x=>{x.fillStyle='#1d0838';x.fillRect(120,250,22,210);x.fillRect(418,250,22,210);x.fillRect(0,0,560,262);const l=x.createLinearGradient(0,0,560,260);l.addColorStop(0,'#ff5f8f');l.addColorStop(.6,'#ff9b52');l.addColorStop(1,'#ffd05c');x.fillStyle=l;x.fillRect(12,12,536,238);x.fillStyle='#1d0838';x.textAlign='center';let f=92;const F='"archivo-black",Arial';do{x.font=`400 ${f}px ${F}`;f-=4;}while(x.measureText(t.project.name).width>500);x.fillText(t.project.name,280,138);f=34;do{x.font=`700 ${f}px jost,Arial`;f-=2;}while(x.measureText(t.project.subtitle).width>500);x.fillText(t.project.subtitle,280,198);}),2000,1640];}}
/* the auto from behind */
function cab(x,y,s,lean){const k=lean<-.3?'autoL':lean>.3?'autoR':'autoM',im=pics[k],hr=root.dataset.hour||'';
 if(im){const h=290,w=h*im.width/im.height,sp=sprite('cab'+k+hr,im.width,im.height,q=>{shaded(q,im.width,im.height,im);const W2=im.width,H2=im.height,o=k==='autoL'?-.115:k==='autoR'?.115:0;words(q,'KT 418',W2*(.5+o),H2*(o?.8:.835),W2*.13,30,'600 $px oswald,Arial','#251046',o*.3);});
  g.save();g.translate(x,y);g.scale(s,s);
  if(hr==='night'){g.globalCompositeOperation='lighter';const b=g.createLinearGradient(0,-60,0,-330);b.addColorStop(0,'#ffe2a066');b.addColorStop(1,'#ffe2a000');g.fillStyle=b;g.beginPath();g.moveTo(-120,-60);g.lineTo(-190,-330);g.lineTo(190,-330);g.lineTo(120,-60);g.fill();g.globalCompositeOperation='source-over';}
  g.fillStyle='#0b022088';g.beginPath();g.ellipse(0,-4,w*.52,16,0,0,7);g.fill();g.rotate(lean*.035);g.drawImage(sp,-w/2,-h,w,h);
  if(braking||hr==='night'){g.globalCompositeOperation='lighter';for(const v of k==='autoM'?[-.36,.36]:k==='autoL'?[-.4,.1]:[-.1,.4]){const r=braking?44:26,b=g.createRadialGradient(v*w,-h*.38,2,v*w,-h*.38,r);b.addColorStop(0,'#ff3b4ecc');b.addColorStop(1,'#ff3b4e00');g.fillStyle=b;g.fillRect(v*w-r,-h*.38-r,r*2,r*2);}g.globalCompositeOperation='source-over';}
  g.restore();return;}
 g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#0b022088';g.beginPath();g.ellipse(0,2,150,15,0,0,7);g.fill();g.rotate(lean*.07);P(g,'M-104 -34h38v36h-38zM66 -34h38v36h-38z','#140a26');P(g,'M-128 -122Q0 -140 128 -122L134 -26H-134Z','#1fae6b');P(g,'M-134 -48H134V-26H-134Z','#0d6a4a');P(g,'M-112 -124L-94 -232Q0 -258 94 -232L112 -124Z','#1f1235');P(g,'M-92 -142L-78 -216Q0 -232 78 -216L92 -142Z','#ffb27a');P(g,'M-30 -142q-2 -48 30 -48t30 48z','#2f73c9');P(g,'M-19 -196a19 21 0 1 1 38 0q0 22 -19 22t-19 -22z','#1b0a35');P(g,'M-104 -222Q-92 -262 0 -266T104 -222Q0 -248 -104 -222Z','#ffc21f');P(g,'M-112 -124L-100 -198L-92 -200L-100 -128ZM112 -124L100 -198L92 -200L100 -128Z','#ffc21f');const b=braking?'#ff2b4e':'#c2183c';P(g,'M-122 -108h28v20h-28zM94 -108h28v20h-28z',b);P(g,'M-46 -84H46V-54H-46Z','#ffd23f');g.fillStyle='#1d0838';g.font='700 19px Arial';g.textAlign='center';g.fillText('KT 418',0,-62);g.fillStyle='#fff';g.font='700 15px Arial';g.fillText('DEPLOY LATER',0,-103);g.restore();}
let pos=0,x=0,speed=0,steer=0,playing=false,focus=false,braking=false,shake=0,mood=1,energy=.6,eye=1,cash=0,sky=0,dist=0,raf=0,last=0,seen=false,lean=0,sub=0,dogT=0;const held={l:0,r:0};
const TOP=9200,say=(t,ms=3200)=>{const el=$('.sub');el.textContent=t;el.classList.add('on');clearTimeout(sub);sub=setTimeout(()=>el.classList.remove('on'),ms);};
function size(){const r=view.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.6);W=Math.round(r.width*d);H=Math.round(r.height*d);view.width=W;view.height=H;}
const wrap=z=>((z%LEN)+LEN)%LEN;
function step(dt){
 const slow=focus&&eye>.02?.38:1;if(focus&&eye>0)eye=Math.max(0,eye-dt*.22);else eye=Math.min(1,eye+dt*.06);dt*=slow;
 const i=Math.floor(pos/SEG)%N,want=playing?(held.r?1:0)-(held.l?1:0)+steer:Math.max(-1,Math.min(1,(-x+Math.sin(pos/5200)*.35)*2.2));lean+=(want-lean)*Math.min(1,dt*9);
 speed+=((TOP*(.72+energy*.28)*(Math.abs(x)>1.02?.34:1))-speed)*dt*.9;braking=Math.abs(x)>1.02||shake>0;x+=lean*dt*1.75*(speed/TOP)-road[i].curve*dt*.15*(speed/TOP);x=Math.max(-1.5,Math.min(1.5,x));
 pos=wrap(pos+speed*dt);dist+=speed*dt;sky+=road[i].curve*dt*speed*.000016;energy=Math.max(0,energy-dt*.012);mood=Math.min(1,mood+dt*.02);shake=Math.max(0,shake-dt*2);
 const me=wrap(pos+CAM*HIGH),k=Math.floor(me/SEG)%N;
 for(const s of [road[k],road[(k+1)%N]])for(const t of s.things)if(t.kind==='cup'&&!t.got&&Math.abs(t.x-x)<.34){t.got=performance.now();energy=Math.min(1,energy+.2);cash+=10;$('[data-cash]').textContent='$'+cash;if(playing&&ac)tone(ac.currentTime,hz(84),.16,'triangle',.18,5000);}
 for(const t of cups)if(t.got&&performance.now()-t.got>14000)t.got=0;
 for(const v of cars){v.z=wrap(v.z+v.v*dt);const d=wrap(v.z-me+LEN/2)-LEN/2;if(d>-90&&d<230&&Math.abs(v.x-x)<(v.kind==='bus'?.46:.32)){if(playing&&!shake){shake=1;speed*=.18;mood=Math.max(0,mood-.22);cash=Math.max(0,cash-20);$('[data-cash]').textContent='$'+cash;wanted(level+1);say(v.kind==='cow'?'The alligator has right of way. The alligator always has right of way.':v.kind==='bus'?'You rear-ended Production.':'Sorry! Wrong lane!');if(ac)hiss(ac.currentTime,.25,.5,700,'lowpass');}else if(!playing)x+=(x>v.x?1:-1)*dt*1.6;v.z=wrap(v.z+60);}}
 const nb=boards.map(b=>({b,d:wrap(b.at*SEG-me)})).sort((a,b)=>a.d-b.d)[0];$('[data-km]').textContent=(nb.d/60000).toFixed(2)+' km';if(nb.d<520&&said2!==nb.b){said2=nb.b;say(`${nb.b.x.name}: ${nb.b.x.subtitle}`,3600);}
 for(const d of dogs)if(!dogT&&wrap(d.i*SEG-me)<1500&&wrap(d.i*SEG-me)>200){dogT=1;$('.prompt').hidden=false;setTimeout(()=>{$('.prompt').hidden=true;},8000);setTimeout(()=>{dogT=0;},15000);}
 if(playing&&dist>240000&&earn('s-drive'))banner('Local legend','Four kilometres without checking a map.');
}
let said2=null;
function render(){
 c=PAL[root.dataset.hour||''];const base=Math.floor(pos/SEG)%N,part=(pos%SEG)/SEG,camY=HIGH+road[base].y0+(road[base].y1-road[base].y0)*part,hz_=H*.47;
 g.setTransform(1,0,0,1,shake?(Math.random()-.5)*shake*W*.012:0,shake?(Math.random()-.5)*shake*W*.012:0);
 const s=g.createLinearGradient(0,0,0,hz_+H*.06);c.sky.forEach((q,i)=>s.addColorStop(i/3,q));g.fillStyle=s;g.fillRect(-20,-20,W+40,H+40);
 const view_=pics[{night:'skyN',dawn:'skyD'}[root.dataset.hour]||'sky'],sx=W*(.62-((sky*.35)%2));
 if(view_){const h=H*.86,w=h*view_.width/view_.height,y=hz_+H*.05-h,o=((sky*W*.5)%(w*2)+w*2)%(w*2);for(let i=0;i<4;i++){const X=i*w-o;if(X>W||X+w<0)continue;if(i%2){g.save();g.translate(X+w,0);g.scale(-1,1);g.drawImage(view_,-1,y,w+2,h);g.restore();}else g.drawImage(view_,X-1,y,w+2,h);}
  const l=g.createRadialGradient(sx,hz_-H*.2,H*.02,sx,hz_-H*.2,H*.42);l.addColorStop(0,c.sun+'aa');l.addColorStop(1,c.sun+'00');g.fillStyle=l;g.fillRect(0,0,W,hz_);g.fillStyle=c.sun;g.beginPath();g.arc(sx,hz_-H*.27,H*.055,0,7);g.fill();}
 else{g.fillStyle=c.sun;g.beginPath();g.arc(sx,hz_-H*.1,H*.13,0,7);g.fill();
 g.fillStyle=c.city;const cw=W/26;for(let i=-2;i<30;i++){const o=((sky*W*.5)%(cw*4)+cw*4)%(cw*4),q=(i*37+11)%17,h=H*(.05+q/17*.13);g.fillRect(i*cw-o+cw*2,hz_-h+H*.03,cw*.86,h+H*.04);}}
 let maxy=H,dx=-(road[base].curve*part),off=0;const pts=[];
 for(let n=0;n<DRAW;n++){const i=(base+n)%N,r=road[i],z1=n*SEG-part*SEG,z2=z1+SEG,p1=pr(z1,r.y0,off),p2=pr(z2,r.y1,off+dx);off+=dx;dx+=r.curve;
  const e={i,p1,p2,clip:maxy,n,ok:false};pts.push(e);if(z1<=CAM*60||p2.y>=maxy||p2.y>=p1.y)continue;e.ok=true;const lit=(i>>2)&1;
  g.fillStyle=c.land[lit];g.fillRect(-20,p2.y,W+40,p1.y-p2.y+1);const near_=n<46&&pics.road&&pics.verge&&ground();if(near_)lay(near_[1],p1,p2,i,n,8,0);quad(p1,p2,1.13,c.edge[lit]);quad(p1,p2,1,c.road[lit]);if(near_)lay(near_[0],p1,p2,i,n,1,1);if(lit)for(const l of [-.34,.34])strip(p1,p2,l,.018,'#ffe9b8');
  if(p2.f>.02){g.fillStyle=`rgba(${c.fog},${Math.min(.75,p2.f)})`;g.fillRect(-20,p2.y,W+40,p1.y-p2.y+1);}maxy=p2.y;}
 for(let n=DRAW-1;n>0;n--){const e=pts[n];if(!e)continue;const q=e.p1;if(q.s<=0)continue;
  for(const t of road[e.i].things)if(!(t.kind==='cup'&&t.got))stamp(t,q,e.clip,n);
  for(const v of cars)if(Math.floor(v.z/SEG)%N===e.i){const f=(v.z%SEG)/SEG;stamp(v,{x:q.x+(e.p2.x-q.x)*f,y:q.y+(e.p2.y-q.y)*f,s:q.s+(e.p2.s-q.s)*f,w:q.w+(e.p2.w-q.w)*f},e.clip,n);}}
 cab(W/2+lean*W*.012,H*.955+Math.sin(pos/90)*H*.0025*(speed/TOP),H/760,lean);
 if(focus&&eye>.02){g.fillStyle='#5b2a9a3d';g.fillRect(-20,-20,W+40,H+40);const v=g.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.62);v.addColorStop(0,'#0000');v.addColorStop(1,'#12042fcc');g.fillStyle=v;g.fillRect(-20,-20,W+40,H+40);}
 $('.b-mood i').style.scale=`${mood} 1`;$('.b-chai i').style.scale=`${energy} 1`;$('.b-focus i').style.scale=`${eye} 1`;map2();
 function pr(z,y,o){const s=CAM/Math.max(1,z/1000)/1000*1,k=CAM/Math.max(20,z);return {x:W/2+k*(o-x*ROAD)*H*.62,y:hz_+k*(camY-y)*H*.62,w:k*ROAD*H*.62,s:k*H*.62,f:Math.max(0,(z/(DRAW*SEG)-.35))*1.1};}
}
// Two strips of painted ground in the colour of the hour, drawn row by row so they follow the road.
function ground(){const n=root.dataset.hour||'',make=(k,wide)=>sprite('g-'+k+n,512*wide,512,x=>{for(let i=0;i<wide;i++)x.drawImage(pics[k],i*512,0,512,512);x.globalCompositeOperation='multiply';x.fillStyle={'':k==='road'?'#d3bfe6':'#ffcdb8',night:'#3a3f8a',dawn:k==='road'?'#dcd8f0':'#fff6e4'}[n];x.fillRect(0,0,512*wide,512);});return [make('road',1),make('verge',4)];}
function lay(im,a,b,i,n,wide,clip){const h=a.y-b.y+1,k=im.height/6;g.globalAlpha=(clip?.72:.85)*Math.min(1,(46-n)/22);if(clip){g.save();g.beginPath();g.moveTo(a.x-a.w,a.y+1);g.lineTo(a.x+a.w,a.y+1);g.lineTo(b.x+b.w,b.y);g.lineTo(b.x-b.w,b.y);g.clip();}g.drawImage(im,0,(5-i%6)*k,im.width,k,a.x-a.w*wide,b.y,a.w*2*wide,h);if(clip)g.restore();g.globalAlpha=1;}
function quad(a,b,m2,col){g.fillStyle=col;g.beginPath();g.moveTo(a.x-a.w*m2,a.y+1);g.lineTo(a.x+a.w*m2,a.y+1);g.lineTo(b.x+b.w*m2,b.y);g.lineTo(b.x-b.w*m2,b.y);g.fill();}
function strip(a,b,l,w,col){g.fillStyle=col;g.beginPath();g.moveTo(a.x+a.w*(l-w),a.y+1);g.lineTo(a.x+a.w*(l+w),a.y+1);g.lineTo(b.x+b.w*(l+w),b.y);g.lineTo(b.x+b.w*(l-w),b.y);g.fill();}
function stamp(t,q,clip,n){const a=art(t);if(!a)return;const [im,w,h]=a,sw=w*q.s,sh=h*q.s;if(sw<2||sw>W*2.4)return;let X=q.x+t.x*q.w-sw/2;if(t.kind==='cup'||t.kind==='dog'){}else if(Math.abs(t.x)>1.1)X=t.x<0?q.x+t.x*q.w-sw:q.x+t.x*q.w;const Y=q.y-sh,cut=Math.max(0,q.y-clip);if(cut>=sh||X>W||X+sw<0)return;g.globalAlpha=Math.min(1,(DRAW-n)/18);g.drawImage(im,0,0,im.width,im.height*(1-cut/sh),X,Y,sw,sh-cut);if(focus&&eye>.02&&(t.kind==='board'||t.kind==='cup')){g.strokeStyle='#ffd23f';g.lineWidth=3;g.strokeRect(X,Y,sw,sh-cut);}g.globalAlpha=1;}
// A light plate with the road ahead drawn as a pink route.
const plan=(()=>{let a=0,X=0,Y=0;return road.map(s=>{a+=s.curve*.0042;X+=Math.sin(a)*3;Y-=Math.cos(a)*3;return [X,Y,a];});})();
function map2(){const i=Math.floor(pos/SEG)%N,[X,Y,A]=plan[i];m.setTransform(1,0,0,1,0,0);const dark_=root.dataset.hour==='night';m.fillStyle=dark_?'#14123a':'#e9e4f7';m.fillRect(0,0,260,170);m.translate(130,122);m.rotate(-A);m.translate(-X,-Y);const go=(f,t)=>{m.beginPath();for(let k=f;k<t;k+=3){const q=plan[((i+k)%N+N)%N];if(i+k<0||i+k>=N)continue;k===f?m.moveTo(q[0],q[1]):m.lineTo(q[0],q[1]);}m.stroke();};m.lineCap=m.lineJoin='round';m.strokeStyle=dark_?'#2e2a6e':'#b9aee0';m.lineWidth=17;go(-60,140);m.strokeStyle=dark_?'#5a55b0':'#fff';m.lineWidth=12;go(-60,140);m.strokeStyle='#ff3f94';m.lineWidth=6;go(0,140);for(const b of boards){const q=plan[b.at];m.fillStyle='#ffb000';m.beginPath();m.arc(q[0],q[1],6,0,7);m.fill();}m.setTransform(1,0,0,1,130,122);m.fillStyle=dark_?'#ffd23f':'#1d0838';m.beginPath();m.moveTo(0,-11);m.lineTo(9,9);m.lineTo(0,4);m.lineTo(-9,9);m.fill();$('[data-compass]').style.rotate=(-A)+'rad';}
function loop(now){raf=0;if(!seen||document.hidden)return;const dt=Math.min(.045,(now-last)/1000);last=now;if(!reduced||playing)step(dt);render();if(!reduced||playing)raf=requestAnimationFrame(loop);}
const wake=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(loop);}};
new IntersectionObserver(es=>{seen=es[0].isIntersecting;if(seen){paint();if(!W)size();wake();}else{focus=false;held.l=held.r=0;}},{rootMargin:'80px'}).observe(view);
document.addEventListener('visibilitychange',wake);addEventListener('resize',()=>{if(W)size();wake();});document.fonts?.ready.then(()=>{store.clear();wake();});new MutationObserver(wake).observe(root,{attributes:true,attributeFilter:['data-hour']});
const take=on=>{playing=on;ui.classList.toggle('playing',on);$('.take').textContent=on?'Let it drive':'Take the wheel';if(on){view.focus({preventScroll:true});say('Next stop: work.');wake();}};
$('.take').addEventListener('click',()=>{sound();take(!playing);});
const key=(ev,v)=>{const k=ev.key;if(k==='Escape'&&v){take(false);view.blur();return;}const l=k==='ArrowLeft'||k==='a',r=k==='ArrowRight'||k==='d';if(!l&&!r&&k!==' '&&!/^[123]$/.test(k))return;ev.preventDefault();ev.stopPropagation();if(l||r){if(v&&!playing)take(true);held[l?'l':'r']=v;}if(k===' ')focus=!!v;if(v&&/^[123]$/.test(k)&&!$('.prompt').hidden)dog(['pet','scold','study'][k-1]);};
view.addEventListener('keydown',e=>key(e,1));view.addEventListener('keyup',e=>key(e,0));view.addEventListener('blur',()=>{held.l=held.r=0;focus=false;});
let sx=0,drag=false;view.addEventListener('pointerdown',e=>{drag=true;sx=e.clientX;view.setPointerCapture(e.pointerId);if(!playing)take(true);});view.addEventListener('pointermove',e=>{if(drag)steer=Math.max(-1,Math.min(1,(e.clientX-sx)/70));});for(const t of ['pointerup','pointercancel'])view.addEventListener(t,()=>{drag=false;steer=0;});
$$('[data-steer]').forEach(b=>{const v=+b.dataset.steer,set=on=>{if(on&&!playing)take(true);if(v<0)held.l=on;else if(v>0)held.r=on;else focus=!!on;};b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);set(1);});for(const t of ['pointerup','pointercancel'])b.addEventListener(t,()=>set(0));b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();set(1);}});b.addEventListener('keyup',()=>set(0));});
function dog(a){$('.prompt').hidden=true;mood=Math.min(1,mood+.3);say({pet:'Good boy. That is one friend on this beach for life.',scold:'He did nothing wrong. He will remember this.',study:'Beach dog. Sleeps on warm bonnets. Knows every lifeguard by name.'}[a],4200);if(a==='pet'&&level)wanted(level-1);if(earn('s-dog'))setTimeout(()=>banner(a==='scold'?'Really?':'Good human',a==='scold'?'The dog forgives you. The page does not.':'Dog approved.'),900);}
$$('[data-dog]').forEach(b=>b.addEventListener('click',()=>dog(b.dataset.dog)));
window.__roam={jump:i=>{pos=wrap(i*SEG);}};
})();
const warm=()=>{if(root.classList.contains('warm'))return;root.classList.add('warm');if(mini.clientWidth){const i=document.createElementNS('http://www.w3.org/2000/svg','image');for(const [k,v] of Object.entries({href:'assets/art/costa/map.webp?v=964cb241',width:1000,height:600,preserveAspectRatio:'none'}))i.setAttribute(k,v);$('#city rect').after(i);}};addEventListener('scroll',warm,{once:true,passive:true});
tally();
console.info('%cCosta Krishna','font:700 28px sans-serif;color:#ff5f8f','\nLooking under the bonnet? Good. Try typing HIREME on the page.');
})();
