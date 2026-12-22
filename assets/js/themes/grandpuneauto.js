/* Grand Pune Auto. Everything is local: no recordings, no tracking, progress stays on this device. */
(()=>{
'use strict';
const main=document.querySelector('.open-world'),p=window.PORTFOLIO_PROFILE;if(!main||!p)return;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,wait=ms=>new Promise(r=>setTimeout(r,ms));
/* ---------- progress: 20 things, 5% each ---------- */
const KEY='kt-pune',save=(()=>{try{const s=JSON.parse(localStorage.getItem(KEY));return s&&Array.isArray(s)?s:[];}catch{return [];}})(),done=new Set(save.filter(x=>/^(m-|c-|k-|radio$|friday$)/.test(x)));
const CODES=['HIREME','CHAI','MONSOON','NIGHT','BOLLYWOOD'];
function tally(){
 const n=t=>[...done].filter(x=>x.startsWith(t)).length,pc=Math.min(100,done.size*5);$('[data-percent]').textContent=pc+'%';$('[data-found]').textContent=n('c-');
 $('[data-tally]').textContent=`Missions ${n('m-')}/7, chai ${n('c-')}/6, codes ${n('k-')}/5, radio ${done.has('radio')?1:0}/1, bad deploys ${done.has('friday')?1:0}/1.`;$('.done').style.setProperty('--pc',pc+'%');
 $$('[data-chai]').forEach(b=>{b.classList.toggle('taken',done.has('c-'+b.dataset.chai));});root.classList.toggle('gold',n('c-')>=6);
}
function earn(id){if(done.has(id))return false;done.add(id);try{localStorage.setItem(KEY,JSON.stringify([...done]));}catch{}tally();if(done.size===20)setTimeout(()=>banner('100%','You found everything. Now you have to email me.','good',5200),2600);return true;}
let bt=0;const box=$('.banner');
function banner(big,small,kind='good',ms=2800){clearTimeout(bt);box.className='banner '+kind;$('strong',box).textContent=big;$('span',box).textContent=small;void box.offsetWidth;box.classList.add('show');bt=setTimeout(()=>box.classList.remove('show'),ms);}
/* ---------- wanted level ---------- */
let level=0,cool=0;const jokes=['','Someone heard that horn.','A recruiter has your description.','Two recruiters are on LinkedIn right now.','They have your résumé.','Maximum demand. Every recruiter in Pune.'];
function wanted(n){level=Math.max(0,Math.min(5,n));$$('.stars i').forEach((s,i)=>s.classList.toggle('on',i>=5-level));$('.stars').setAttribute('aria-label',`Wanted level ${level} of 5`);root.classList.toggle('chased',level>=3);clearTimeout(cool);if(level)cool=setTimeout(()=>wanted(level-1),9000);}
/* ---------- streets and GPS ---------- */
const S=JSON.parse($('#streets').textContent),near=S.n.map(()=>[]);S.r.forEach(([a,b])=>{const d=Math.hypot(S.n[a][0]-S.n[b][0],S.n[a][1]-S.n[b][1]);near[a].push([b,d]);near[b].push([a,d]);});
function path(a,b){const D=S.n.map(()=>1e9),P=[],Q=new Set(S.n.keys());D[a]=0;while(Q.size){let u=-1;for(const i of Q)if(u<0||D[i]<D[u])u=i;Q.delete(u);if(u===b)break;for(const [v,d] of near[u])if(D[u]+d<D[v]){D[v]=D[u]+d;P[v]=u;}}const o=[b];while(o[0]!==a)o.unshift(P[o[0]]);return o.map(i=>S.n[i]);}
const cab=$('.cab'),route=$('.route'),gps=$('.gps');let here=S.s,trip=0;
const put=(x,y,a)=>cab.setAttribute('transform',`translate(${x} ${y}) rotate(${a})`);put(...S.n[here],0);
function drive(id,quiet){
 const to=S.m[id],i=p.projects.findIndex(x=>x.id===id),name=p.projects[i].name,pts=path(here,to),brief=$('.brief');cancelAnimationFrame(trip);here=to;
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
const slices=$$('.slice'),groups=$$('.skill-group');function pick(i){slices.forEach((s,n)=>s.setAttribute('aria-pressed',String(n===i)));groups.forEach((g,n)=>g.classList.toggle('on',n===i));$('[data-hub]').textContent=$('h3',groups[i]).textContent;$('[data-hubn]').textContent=$$('li',groups[i]).length+' tools';}
slices.forEach((s,i)=>{s.addEventListener('click',()=>pick(i));s.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')pick(i);});s.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(i);}if(/Arrow/.test(e.key)){e.preventDefault();const n=(i+(/Right|Down/.test(e.key)?1:-1)+slices.length)%slices.length;slices[n].focus();pick(n);}});});
/* ---------- clock ---------- */
const clock=()=>{$('[data-clock]').textContent=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit'}).format(new Date());};clock();setInterval(clock,15000);
/* ---------- radio, made of oscillators ---------- */
let ac=null,out=null,timer=0,station=-1,beat=0,next=0,rain=null;const names=['Compile FM','Monsoon Radio','Tapri Beats'],hz=n=>440*2**((n-69)/12);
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
const fx=$('.fx');function shower(kind,n,ms){if(reduced)return;for(let i=0;i<n;i++){const s=document.createElement('i');s.className=kind;s.style.cssText=`left:${Math.random()*100}%;--d:${Math.random()*1.6}s;--t:${2.4+Math.random()*2.4}s;--r:${Math.random()*720-360}deg;--h:${Math.random()*360}`;if(kind==='note')s.textContent='₹';fx.append(s);setTimeout(()=>s.remove(),ms);}}
/* ---------- the horn ---------- */
let honks=0;$('.honk').addEventListener('click',()=>{if(sound()){const t=ac.currentTime+.01;for(const k of [0,.2])for(const n of [392,494])tone(t+k,n,.15,'square',.22,2400);}const a=$('.p-ride');a.classList.remove('beep');void a.offsetWidth;a.classList.add('beep');honks++;if(honks%2===0){wanted(level+1);banner('★'.repeat(level),jokes[level],'warn',2200);}});
/* ---------- never deploy on a Friday ---------- */
let down=false;$('.friday').addEventListener('click',async()=>{if(down)return;down=true;root.classList.add('down');banner('Prod is down','You deployed on a Friday.','bad',4200);wanted(level+2);if(ac&&station>=0){out.gain.linearRampToValueAtTime(.04,ac.currentTime+.4);}await wait(4300);root.classList.remove('down');down=false;if(ac)out.gain.linearRampToValueAtTime(.32,ac.currentTime+.6);const f=$('.friday');f.textContent='Roll back quietly';setTimeout(()=>{f.textContent='Deploy to production';},6000);if(earn('friday'))banner('Rolled back','Nobody saw anything.');});
/* ---------- hidden chai ---------- */
$$('[data-chai]').forEach(b=>b.addEventListener('click',()=>{if(earn('c-'+b.dataset.chai)){const n=[...done].filter(x=>x.startsWith('c-')).length;if(sound())[0,.09,.18].forEach((d,i)=>tone(ac.currentTime+d,hz(76+i*4),.25,'triangle',.25,4000));banner(n<6?`Chai ${n} of 6`:'All the chai',n<6?'Still hot.':'You are now extremely awake. Golden hour unlocked.');}}));
/* ---------- cheat codes ---------- */
const times=['','night','dawn'];let hour=0;const setTime=n=>{hour=n;root.dataset.hour=times[n];};
const cheats={
 HIREME(){shower('note',60,6500);wanted(5);banner('Mission passed','Correct answer. My email is right there.');},
 CHAI(){root.classList.add('glow');setTimeout(()=>root.classList.remove('glow'),14000);banner('Chai radar','Hidden glasses glow for a few seconds.');},
 MONSOON(){const on=root.classList.toggle('monsoon');banner(on?'Monsoon':'Dry season',on?'Traffic now moves at walking speed.':'The potholes remain.');},
 NIGHT(){setTime(hour===1?0:1);banner(hour?'Night':'Sunset',hour?'The city never sleeps. Neither do the dogs.':'Back to golden hour.');},
 BOLLYWOOD(){shower('petal',70,6500);root.classList.add('dance');setTimeout(()=>root.classList.remove('dance'),9000);if(station!==2)tune(2);banner('Song break','No reason needed.');}
};
function cheat(code){code=code.toUpperCase().replace(/[^A-Z]/g,'');if(!Object.hasOwn(cheats,code))return false;cheats[code]();if(done.has('k-'+code)||!CODES.includes(code))return true;earn('k-'+code);return true;}
let typed='',arrows='';addEventListener('keydown',ev=>{if(ev.ctrlKey||ev.metaKey||ev.altKey||/INPUT|TEXTAREA/.test(ev.target.tagName)||ev.target.closest?.('portfolio-theme-picker'))return;if(/^[a-z]$/i.test(ev.key)){typed=(typed+ev.key.toUpperCase()).slice(-12);for(const c of CODES)if(typed.endsWith(c)){typed='';cheat(c);}}
 const k={ArrowUp:'U',ArrowDown:'D',ArrowLeft:'L',ArrowRight:'R'}[ev.key];if(k){arrows=(arrows+k).slice(-8);if(arrows==='UUDDLRLR'){arrows='';root.classList.toggle('bighead');banner('Big head mode','Some codes are older than all of us.');}}});
$('.dial').addEventListener('submit',ev=>{ev.preventDefault();const i=$('#code'),v=i.value.trim();if(!v)return;const ok=cheat(v);$('.dialled').textContent=ok?'Accepted.':'Wrong number. Read the messages for clues.';if(ok)i.value='';});
/* ---------- the sun is a button if you look closely ---------- */
$('.p-me').addEventListener('click',()=>{setTime((hour+1)%3);});
tally();
console.info('%cGrand Pune Auto','font:700 28px sans-serif;color:#ff5f8f','\nLooking under the bonnet? Good. Try typing HIREME on the page.');
})();
