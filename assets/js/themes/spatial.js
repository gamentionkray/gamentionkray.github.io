/* Spatial: windows on a circle around the reader. CSS does the 3D; this turns the view. */
(()=>{
'use strict';
const main=document.querySelector('.spatial');if(!main)return;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,panes=$$('.pane'),looks=$$('[data-look]'),STEP=52,wide=matchMedia('(min-width:1000px) and (min-height:560px)'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const put=panes.map(()=>({x:0,y:0,z:0}));let at=0,yaw=0,goal=0,pitch=0,pg=0,raf=0,lx=0,ly=0;
function paint(){
 raf=0;const k=calm?1:.11;yaw+=(goal-yaw)*k;pitch+=(pg-pitch)*k;const on=wide.matches;root.classList.toggle('around',on);
 root.style.setProperty('--yaw',yaw.toFixed(3));root.style.setProperty('--pitch',pitch.toFixed(3));
 panes.forEach((p,i)=>{const d=Math.abs(i*STEP-yaw),q=put[i];p.style.setProperty('--fade',Math.max(0,Math.min(1,1.75-d/58)).toFixed(3));p.style.setProperty('--mx',q.x+'px');p.style.setProperty('--my',q.y+'px');p.style.setProperty('--mz',q.z+'px');p.inert=on&&i!==at;});
 if(Math.abs(goal-yaw)>.02||Math.abs(pg-pitch)>.02)wake();
}
const wake=()=>{if(!raf)raf=requestAnimationFrame(paint);};
function look(i,scroll){at=Math.max(0,Math.min(panes.length-1,i));goal=at*STEP;looks.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===at)));panes.forEach((p,n)=>p.classList.toggle('on',n===at));if(scroll&&!wide.matches)panes[at].scrollIntoView({behavior:calm?'instant':'smooth',block:'start'});wake();}
looks.forEach((b,i)=>b.addEventListener('click',()=>look(i,true)));
// Page links and anchors turn towards the right window.
const find=h=>panes.findIndex(p=>{try{return h.length>1&&(p.matches(h)||p.querySelector(h));}catch{return false;}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const i=a.hash==='#main'?0:find(a.hash);if(i>=0){look(i);if(wide.matches)e.preventDefault();}});
if(location.hash){const i=find(location.hash);if(i>=0){look(i);yaw=goal;}}
// Drag the scenery to look around; let go near a window and it settles there.
let pull=null;const room=$('.room');
main.addEventListener('pointerdown',e=>{if(!wide.matches||e.target.closest('.glass,.grab'))return;pull={x:e.clientX,g:goal};main.setPointerCapture(e.pointerId);main.classList.add('pulling');});
main.addEventListener('pointermove',e=>{if(pull){goal=Math.max(-16,Math.min((panes.length-1)*STEP+16,pull.g-(e.clientX-pull.x)*.09));wake();}});
const drop=()=>{if(!pull)return;pull=null;main.classList.remove('pulling');look(Math.round(goal/STEP));};main.addEventListener('pointerup',drop);main.addEventListener('pointercancel',drop);
if(!calm)addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||pull)return;lx=e.clientX/innerWidth-.5;ly=e.clientY/innerHeight-.5;root.style.setProperty('--lx',lx.toFixed(3));root.style.setProperty('--ly',ly.toFixed(3));pg=ly*-3;wake();},{passive:true});
addEventListener('keydown',e=>{if(!wide.matches||e.target.closest('input,portfolio-theme-picker')||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='ArrowRight'){look(at+1);e.preventDefault();}if(e.key==='ArrowLeft'){look(at-1);e.preventDefault();}if(e.key==='Escape')shut();});
// Grab a window by its bar.
panes.forEach((p,i)=>{const g=$('.grab',p);let m=null;g.addEventListener('pointerdown',e=>{if(!wide.matches)return;m={x:e.clientX-put[i].x,y:e.clientY-put[i].y};g.setPointerCapture(e.pointerId);p.classList.add('held');});g.addEventListener('pointermove',e=>{if(!m)return;put[i].x=Math.max(-420,Math.min(420,e.clientX-m.x));put[i].y=Math.max(-200,Math.min(200,e.clientY-m.y));wake();});for(const t of ['pointerup','pointercancel'])g.addEventListener(t,()=>{m=null;p.classList.remove('held');});g.addEventListener('wheel',e=>{if(!wide.matches)return;e.preventDefault();put[i].z=Math.max(-420,Math.min(220,put[i].z-e.deltaY*.6));wake();},{passive:false});});
$('.tidy').addEventListener('click',()=>{put.forEach(q=>{q.x=q.y=q.z=0;});shut();wake();});
// A project steps forward in front of its window.
let from=null;function shut(){const w=$('.work.open');if(!w)return;w.classList.remove('open');main.classList.remove('deep');from?.focus({preventScroll:true});}
$$('.app').forEach(b=>b.addEventListener('click',()=>{const w=$('#project-'+b.dataset.open);if(!wide.matches){w.scrollIntoView({behavior:calm?'instant':'smooth',block:'center'});return;}shut();from=b;w.classList.add('open');main.classList.add('deep');$('.shut',w).focus({preventScroll:true});}));
$$('.shut').forEach(b=>b.addEventListener('click',shut));
$('.dial-s input').addEventListener('input',e=>root.style.setProperty('--in',e.target.value/100));
wide.addEventListener('change',()=>{shut();wake();});
// On phones the dock follows the scroll.
const io=new IntersectionObserver(es=>{if(wide.matches)return;for(const e of es)if(e.isIntersecting)looks.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===panes.indexOf(e.target))));},{rootMargin:'-45% 0px -50%'});panes.forEach(p=>io.observe(p));
look(at);
})();
