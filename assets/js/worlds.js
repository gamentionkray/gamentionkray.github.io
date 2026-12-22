/* Local theme interactions. All content is already in the HTML; this file only changes how it is shown. */
(()=>{
'use strict';
const p=window.PORTFOLIO_PROFILE,theme=document.documentElement.dataset.theme;
if(!p)return;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],body=document.body;
// Heavy pictures below the first screen wait for the first sign of a visitor (see .warm in the theme styles).
const warm=()=>document.documentElement.classList.add('warm');for(const t of ['scroll','pointerdown','keydown'])addEventListener(t,warm,{once:true,passive:true});if(location.hash||scrollY>0)warm();
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,behavior=reduced?'instant':'smooth';
const storage={get:(k,f)=>{try{return JSON.parse(localStorage.getItem('kt-'+k))??f;}catch{return f;}},set:(k,v)=>{try{localStorage.setItem('kt-'+k,JSON.stringify(v));return true;}catch{return false;}}};
const text=(s,v)=>{const el=$(s);if(el)el.textContent=v;};
const press=(s,test)=>$$(s).forEach(b=>b.setAttribute('aria-pressed',String(test(b))));
const pick=a=>a[Math.floor(Math.random()*a.length)];

function select(id){
 const i=p.projects.findIndex(x=>x.id===id);if(i<0)return;
 $$('[data-reader]>.work').forEach(w=>w.classList.toggle('active',w.id==='project-'+id));
 press('[data-action=select]',b=>b.dataset.project===id);
 body.style.setProperty('--sel',i);body.dataset.project=id;
 $$('.show svg').forEach((g,n)=>g.classList.toggle('on',n===i));
 const r=$('[data-reader]');if(r&&!reduced){r.classList.remove('changed');void r.offsetWidth;r.classList.add('changed');}
}
// Links to a record that is currently hidden in a reader open it first.
document.addEventListener('click',ev=>{const a=ev.target.closest('a[href^="#project-"]');if(a&&$('[data-reader]'))select(a.hash.slice(9));});

const toggles={focus:'focus',grid:'grid',annotations:'annotations',compact:'compact',evening:'evening',edition:'edition',softness:'soft',constellation:'constellation',phosphor:'amber','noir-light':'noir-light',crt:'crt',negatives:'negatives',overprint:'overprint',wind:'wind',redact:'redacted',play:'playing'};

const questState=new Set(storage.get('quests',[]).filter?.(id=>p.projects.some(x=>x.id===id))||[]);
function updateQuests(){
 const total=p.projects.length,n=questState.size;
 text('[data-quest-status]',`${n} of ${total} quests explored`);body.style.setProperty('--quest',n/total);
 $$('[data-action=quest]').forEach(b=>{const on=questState.has(b.dataset.project);b.setAttribute('aria-pressed',String(on));b.textContent=on?'Explored (undo)':'Mark explored';b.closest('.quest')?.classList.toggle('explored',on);});
}
updateQuests();

const initialTerrain=$$('.terrain-cell').map(c=>[c.className,c.getAttribute('aria-label')]);
const initialBoard=$('.board-columns')?.innerHTML;
let blockTool='grass';
function countBoard(){$$('.board-column').forEach(c=>{const n=$('[data-count]',c);if(n)n.textContent=$$('.board-card',c).length;});}
function moveCard(card,column){
 const target=$(`[data-column="${column}"]`);if(!target||!card)return;
 $('.cards',target).append(card);$('select',card).value=column;countBoard();
 text('[data-board-status]',`${$('h4',card).textContent} moved to ${$('h3 span',target).textContent}.`);
}

let px=0,py=0;const collected=new Set();
function collect(id){
 if(collected.has(id)){select(id);return;}
 collected.add(id);select(id);$$('.game-signal').forEach(b=>b.classList.toggle('collected',collected.has(b.dataset.project)));gameStatus();
}
function gameStatus(){text('[data-game-status]',`Chests opened: ${collected.size} / ${p.projects.length}${collected.size===p.projects.length?'. You found them all!':''}`);}
function updateGame(){
 const arena=$('.game-arena');if(!arena)return;arena.style.setProperty('--px',px);arena.style.setProperty('--py',py);
 $$('.game-signal').forEach(b=>{if(+b.style.getPropertyValue('--gx')===px&&+b.style.getPropertyValue('--gy')===py)collect(b.dataset.project);});gameStatus();
}
function move(d){const v={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]}[d];if(!v)return;px=Math.max(0,Math.min(11,px+v[0]));py=Math.max(0,Math.min(6,py+v[1]));$('.game-player')?.classList.toggle('left',d==='left');updateGame();}

let signal=0,spotlight=0,comp=0,top=10;
const signals=['cyan','magenta','yellow'];
const raise=el=>{el.style.zIndex=++top;};
function resetPositions(){for(const el of $$('.sticker-work,.desk-window,.drag')){el.style.translate='';delete el.dataset.dx;delete el.dataset.dy;}}
function hopTo(el){if(!el)return;raise(el);el.scrollIntoView({behavior,block:'center'});el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),900);}

const actions={
 select:b=>select(b.dataset.project),
 collect:b=>{px=+b.style.getPropertyValue('--gx');py=+b.style.getPropertyValue('--gy');updateGame();select(b.dataset.project);},
 move:b=>move(b.dataset.direction),
 'restart-game':()=>{px=py=0;collected.clear();$$('.game-signal').forEach(el=>el.classList.remove('collected'));updateGame();select(p.projects[0].id);},
 shuffle:()=>{
  // Swap only between tiles of the same width so the wall never opens a gap.
  for(const sel of ['.wall>.work.w2','.wall>.work:not(.w2)']){
   const tiles=$$(sel),marks=tiles.map(t=>{const m=document.createComment('');t.before(m);return m;});
   const order=[...tiles];for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
   if(order.length>1&&order.every((t,i)=>t===tiles[i]))order.push(order.shift());
   marks.forEach((m,i)=>m.replaceWith(order[i]));
  }
 },
 remix:()=>{const hue=Math.floor(Math.random()*330)+15;body.style.setProperty('--hue',hue+'deg');$$('.maximal-world .work,.maximal-world .job').forEach(el=>{el.style.setProperty('--r',(Math.random()*5-2.5).toFixed(2)+'deg');});body.classList.add('remixed');},
 geometry:()=>{comp=(comp+1)%4;body.dataset.comp=comp;},
 sticker:b=>{const on=b.classList.toggle('sticker-pop');b.textContent=on?'Nice click!':'Press me';},
 'reset-stickers':resetPositions,arrange:resetPositions,
 hop:b=>hopTo($(b.dataset.to)),
 'start-menu':b=>{const el=$('.start-menu');el.hidden=!el.hidden;b.setAttribute('aria-expanded',String(!el.hidden));},
 signal:()=>{signal=(signal+1)%3;signals.forEach((s,i)=>body.classList.toggle('signal-'+s,i===signal));text('[data-signal]',signals[signal]);},
 stamp:b=>{const s=$('[data-stamp]');s.hidden=false;$('span',s).textContent=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium'}).format(new Date());b.textContent='Stamped';},
 engine:b=>{const on=body.classList.toggle('engine-on');b.setAttribute('aria-pressed',String(on));b.textContent=on?'Stop engine':'Start engine';text('[data-engine]',on?'Engine running':'Engine stopped');},
 'block-tool':b=>{blockTool=b.dataset.value;press('[data-action=block-tool]',el=>el===b);text('[data-build-status]',`${b.textContent.trim()} selected. Tap a square.`);},
 block:b=>paint(b),
 'reset-world':()=>{$$('.terrain-cell').forEach((c,i)=>{[c.className]=initialTerrain[i];c.setAttribute('aria-label',initialTerrain[i][1]);});text('[data-build-status]','World reset.');},
 quest:b=>{const id=b.dataset.project;questState.has(id)?questState.delete(id):questState.add(id);storage.set('quests',[...questState]);updateQuests();},
 filter:b=>{press('[data-action=filter]',el=>el===b);$$('.case-study').forEach(el=>el.hidden=!!b.dataset.value&&el.dataset.category!==b.dataset.value);},
 'reset-board':()=>{$('.board-columns').innerHTML=initialBoard;countBoard();text('[data-board-status]','Board reset.');},
 'career-stop':b=>{const n=+b.dataset.stop;press('[data-action=career-stop]',el=>el===b);$$('[data-career-reader] .job').forEach((j,i)=>j.classList.toggle('active',i===n));},
 spotlight:()=>{const rows=$$('.studio-world .work');body.classList.add('spotlight');rows.forEach((r,i)=>r.classList.toggle('spotlit',i===spotlight));rows[spotlight].scrollIntoView({behavior,block:'center'});spotlight=(spotlight+1)%rows.length;},
 pen:b=>{document.body.style.setProperty('--pen',b.dataset.color);press('[data-action=pen]',x=>x===b);},
 'save-contact':b=>{
  const card=`BEGIN:VCARD\r\nVERSION:3.0\r\nN:Thorat;Krishna;;;\r\nFN:${p.name}\r\nTITLE:${p.role}\r\nEMAIL:${p.email}\r\nURL:${p.linkedin}\r\nEND:VCARD\r\n`;
  const url=URL.createObjectURL(new Blob([card],{type:'text/vcard'})),a=document.createElement('a');a.href=url;a.download='krishna-thorat.vcf';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);b.textContent='Saved';
 }
};
function paint(c){const next=blockTool==='erase'?'':blockTool;c.className='terrain-cell'+(next?' '+next:'');c.setAttribute('aria-label',c.getAttribute('aria-label').replace(/, .*/,', '+(next||'empty')));text('[data-build-status]',next?`Placed ${next}.`:'Cleared.');}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-action]');if(!b)return;const a=b.dataset.action;
 if(toggles[a]){b.setAttribute('aria-pressed',String(body.classList.toggle(toggles[a])));return;}
 actions[a]?.(b);
});
// SVG groups act as buttons in some worlds, so give them the same keys.
document.addEventListener('keydown',ev=>{const b=ev.target.closest?.('g[role=button]');if(b&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();actions[b.dataset.action]?.(b);}});

const mix=(a,b,t)=>'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(' ')+')';
const ranges={
 foil:v=>body.style.setProperty('--foil',v+'deg'),
 'document-scale':v=>body.style.setProperty('--doc',v/100),
 'drawing-zoom':v=>body.style.setProperty('--zoom',v/100),
 sun:v=>{ // dawn, noon, dusk, night
  const s=[[[247,190,150],[252,226,190],[196,120,86],[122,66,50],[88,42,36]],[[120,190,225],[226,238,232],[222,164,104],[190,120,66],[146,84,46]],[[92,52,104],[246,136,84],[158,78,66],[96,42,52],[60,26,40]],[[10,14,40],[36,42,84],[40,40,72],[24,24,50],[13,13,30]]];
  const f=v/100*3,i=Math.min(2,Math.floor(f)),t=f-i;['--sky1','--sky2','--d1','--d2','--d3'].forEach((n,k)=>body.style.setProperty(n,mix(s[i][k],s[i+1][k],t)));
  body.style.setProperty('--sx',(8+v*.84)+'%');body.style.setProperty('--sy',(62-Math.sin(v/100*Math.PI)*50)+'%');body.style.setProperty('--stars',Math.max(0,(v-66)/34));body.classList.toggle('night',v>62);text('[data-time]',['Dawn','Midday','Dusk','Night'][Math.round(v/100*3)]);
 },
 depth:v=>{const list=$$('.ocean-world .work');list.forEach((w,i)=>w.classList.toggle('active-depth',i===v));list[v]?.scrollIntoView({behavior,block:'center'});text('[data-depth]',p.projects[v].name);}
};
document.addEventListener('input',ev=>{const el=ev.target;
 if(el.dataset.range)ranges[el.dataset.range]?.(+el.value);
 if(el.matches('[data-library-search]')){const q=el.value.trim().toLowerCase();let n=0;$$('.library-book').forEach(b=>{b.hidden=!b.dataset.search.includes(q);if(!b.hidden)n++;});text('[data-library-status]',`${n} of ${p.projects.length} books match`);$('.library-empty').hidden=n!==0;}
 if(el.matches('[data-write]'))text('[data-written]',el.value||el.placeholder);
 if(el.matches('[data-notes]'))text('[data-note-status]',storage.set('field-note',el.value)?'Saved on this device.':'This browser blocks storage, so the note lasts for this visit.');
});
document.addEventListener('change',ev=>{if(ev.target.matches('[data-move-card]'))moveCard(ev.target.closest('.board-card'),ev.target.value);});
let dragging=null;
document.addEventListener('dragstart',ev=>{const c=ev.target.closest?.('.board-card');if(c){dragging=c;c.classList.add('lifting');ev.dataTransfer.effectAllowed='move';ev.dataTransfer.setData('text/plain',c.id);}});
document.addEventListener('dragend',()=>{dragging?.classList.remove('lifting');dragging=null;$$('.drag-over').forEach(c=>c.classList.remove('drag-over'));});
document.addEventListener('dragover',ev=>{const c=ev.target.closest?.('.board-column');if(c&&dragging){ev.preventDefault();$$('.drag-over').forEach(x=>x!==c&&x.classList.remove('drag-over'));c.classList.add('drag-over');}});
document.addEventListener('drop',ev=>{const c=ev.target.closest?.('.board-column');if(c&&dragging){ev.preventDefault();moveCard(dragging,c.dataset.column);}});

if($('[data-notes]'))$('[data-notes]').value=storage.get('field-note','');
if($('[data-clock]')){const tick=()=>{const now=new Date();text('[data-clock]',new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit'}).format(now));const m=(now.getUTCHours()*60+now.getUTCMinutes()+330)%1440;$$('.face').forEach(f=>{f.style.setProperty('--h',m/2+'deg');f.style.setProperty('--m',m%60*6+'deg');});};tick();setInterval(tick,15000);}
if($('[data-date]'))text('[data-date]',new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'full'}).format(new Date()));
$('.game-arena')?.addEventListener('keydown',ev=>{const d={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'}[ev.key];if(d){ev.preventDefault();move(d);}});
if(theme==='dota2')document.addEventListener('keydown',ev=>{if(ev.ctrlKey||ev.metaKey||ev.altKey||/INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)||ev.target.closest('portfolio-theme-picker,pulse-widget'))return;const i='qwerdfg'.indexOf(ev.key.toLowerCase());if(i>=0)select(p.projects[i].id);});

// Drag blocks across the terrain with a mouse; taps and keys use the click handler.
const terrain=$('.terrain');
if(terrain){let down=false;terrain.addEventListener('pointerdown',ev=>{down=ev.pointerType==='mouse'&&ev.button===0;});addEventListener('pointerup',()=>down=false);terrain.addEventListener('pointerover',ev=>{const c=ev.target.closest('.terrain-cell');if(down&&c)paint(c);});}

// Movable windows and stickers: pointer or arrow keys, kept inside the page.
for(const handle of $$('.window-handle,.sticker-work h3,.drag>.grip')){
 const el=handle.closest('.desk-window,.sticker-work,.drag');handle.tabIndex=0;handle.setAttribute('role','button');handle.setAttribute('aria-label',`Move ${handle.textContent.trim()}. Drag, or use the arrow keys.`);
 let start=null;
 const to=(x,y)=>{const r=el.getBoundingClientRect(),left=r.left-+(el.dataset.dx||0);const nx=Math.max(8-left,Math.min(Math.max(8-left,document.documentElement.clientWidth-left-r.width-8),x)),ny=Math.max(-300,Math.min(400,y));el.dataset.dx=nx;el.dataset.dy=ny;el.style.translate=`${nx}px ${ny}px`;};
 el.addEventListener('pointerdown',()=>raise(el));
 handle.addEventListener('pointerdown',ev=>{if(ev.button)return;start=[ev.clientX,ev.clientY,+(el.dataset.dx||0),+(el.dataset.dy||0)];handle.setPointerCapture(ev.pointerId);});
 handle.addEventListener('pointermove',ev=>{if(start)to(start[2]+ev.clientX-start[0],start[3]+ev.clientY-start[1]);});
 for(const n of ['pointerup','pointercancel'])handle.addEventListener(n,()=>start=null);
 handle.addEventListener('keydown',ev=>{const d={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]}[ev.key];if(d){ev.preventDefault();raise(el);to(+(el.dataset.dx||0)+d[0],+(el.dataset.dy||0)+d[1]);}});
}
// Foil cards catch the light under the pointer.
if(!reduced)$$('.foil').forEach(c=>c.addEventListener('pointermove',ev=>{const r=c.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;c.style.setProperty('--rx',((.5-y)*9).toFixed(2)+'deg');c.style.setProperty('--ry',((x-.5)*9).toFixed(2)+'deg');c.style.setProperty('--foil',(x*220+y*140).toFixed(0)+'deg');}));
$$('.foil').forEach(c=>c.addEventListener('pointerleave',()=>['--rx','--ry','--foil'].forEach(v=>c.style.removeProperty(v))));

// Mind map: hand-drawn spokes from the centre to every branch.
const mind=$('.mind');
if(mind){
 const draw=()=>{const svg=$('.spokes',mind),o=mind.getBoundingClientRect(),m=$('.me',mind).getBoundingClientRect(),cx=m.x+m.width/2-o.x,cy=m.y+m.height/2-o.y;svg.replaceChildren(...$$('.branch',mind).map((b,i)=>{const r=b.getBoundingClientRect(),x=r.x-o.x,y=r.y-o.y,tx=Math.max(x+34,Math.min(x+r.width-34,cx)),ty=Math.max(y+24,Math.min(y+r.height-24,cy)),p=document.createElementNS('http://www.w3.org/2000/svg','path'),k=i%2?16:-16;p.setAttribute('d',`M${cx} ${cy}Q${(cx+tx)/2+k} ${(cy+ty)/2-k} ${tx} ${ty}`);p.style.stroke=getComputedStyle(b).getPropertyValue('--b');return p;}));};
 new ResizeObserver(draw).observe(mind);document.fonts?.ready.then(draw);
}

// App views on the phone theme.
const views=$$('.view');
if(views.length){
 const tabs=$$('.app-tabs a'),show=(target,scroll=true)=>{const v=target?.closest?.('.view')||views[0];views.forEach(x=>x.classList.toggle('on',x===v));tabs.forEach(t=>t.dataset.tab===v.dataset.view?t.setAttribute('aria-current','page'):t.removeAttribute('aria-current'));if(!scroll)return;const s=$('.screen');s.scrollTop=0;if(innerWidth<=560)scrollTo(0,0);if(target?.classList?.contains('work'))target.scrollIntoView({block:'start'});};
 show($(location.hash.length>1?location.hash:'#none'),false);
 document.addEventListener('click',ev=>{const a=ev.target.closest('.mobile-world a[href^="#"]');if(!a)return;ev.preventDefault();show(a.hash==='#main'?views[0]:$(a.hash));});
}

// Shell. Input is only ever written with textContent.
const form=$('#command-form');
if(form){
 const input=$('#command'),log=$('#terminal-log'),past=[];let at=0;
 const say=v=>{const l=document.createElement('p');l.textContent=v;log.append(l);while(log.children.length>60)log.firstChild.remove();log.scrollTop=log.scrollHeight;};
 const job=j=>`${j.dates}\n  ${j.role}, ${j.company}\n  ${j.context}\n${j.points.map(s=>'  - '+s).join('\n')}`;
 const cmds={
  help:()=>'ls                list projects\ncat <project>     read one, e.g. cat cue\nopen <project>    open its site, if it has one\nwhoami            profile\nskills            toolkit\nexperience        career\neducation         degrees and certificates\ncontact           email and links\ntheme             change theme\nclear             clear the screen',
  ls:()=>p.projects.map(x=>x.id.padEnd(12)+x.subtitle).join('\n'),
  cat:q=>{const x=p.projects.find(x=>x.id===q||x.name.toLowerCase()===q);return x?`${x.name}: ${x.subtitle}\n${x.description}\n${x.detail}\n[${x.stack.join(', ')}]${x.url?'\n'+x.url:''}`:`cat: ${q||'(nothing)'}: no such project. Try ls.`;},
  open:q=>{const x=p.projects.find(x=>x.id===q);if(!x)return 'open: no such project. Try ls.';if(!x.url)return `${x.name} has no public link.`;window.open(x.url,'_blank','noopener');return `Opening ${x.url}`;},
  whoami:()=>`${p.name}\n${p.role}, ${p.location}\n${p.about}`,
  skills:()=>Object.entries(p.skills).map(([k,v])=>`${k}: ${v.join(', ')}`).join('\n'),
  experience:()=>p.experience.map(job).join('\n\n'),
  education:()=>p.education.map(x=>`${x.degree}\n  ${x.school}\n  ${x.dates}, ${x.score}`).join('\n')+'\n\n'+p.certifications.join('\n'),
  contact:()=>[p.email,p.github,p.linkedin].join('\n'),
  theme:()=>{$('portfolio-theme-picker')?.shadowRoot?.querySelector('.launch')?.click();return 'Opening themes.';}
 };
 Object.assign(cmds,{projects:cmds.ls,about:cmds.whoami,career:cmds.experience});
 const run=raw=>{const [c,...a]=raw.toLowerCase().split(/\s+/);if(c==='clear'){log.replaceChildren();return;}say('$ '+raw);if(c)say(Object.hasOwn(cmds,c)?cmds[c](a.join(' ')):`${c}: command not found. Type help.`);};
 form.addEventListener('submit',ev=>{ev.preventDefault();const raw=input.value.trim();input.value='';if(raw){past.push(raw);at=past.length;}run(raw||'help');});
 input.addEventListener('keydown',ev=>{if(ev.key==='ArrowUp'||ev.key==='ArrowDown'){ev.preventDefault();at=Math.max(0,Math.min(past.length,at+(ev.key==='ArrowUp'?-1:1)));input.value=past[at]||'';}else if(ev.key==='Tab'&&input.value){const parts=input.value.split(' '),last=parts.pop(),hit=(parts.length?p.projects.map(x=>x.id):Object.keys(cmds)).find(x=>x.startsWith(last));if(hit&&hit!==last){ev.preventDefault();input.value=[...parts,hit].join(' ');}}});
 document.addEventListener('click',ev=>{const b=ev.target.closest('[data-run]');if(b){run(b.dataset.run);input.focus({preventScroll:true});}});
}

// Chalk drawing board.
const canvas=$('#chalk-canvas');
if(canvas){
 const ctx=canvas.getContext('2d');let last=null,colour='#f7f4e6';
 const point=ev=>{const r=canvas.getBoundingClientRect();return[(ev.clientX-r.left)*canvas.width/r.width,(ev.clientY-r.top)*canvas.height/r.height];};
 const stroke=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,d/1.5);ctx.fillStyle=colour;for(let i=0;i<=n;i++)for(let k=0;k<7;k++){ctx.globalAlpha=.25+Math.random()*.5;ctx.fillRect(a[0]+(b[0]-a[0])*i/n+(Math.random()-.5)*6,a[1]+(b[1]-a[1])*i/n+(Math.random()-.5)*6,1.6,1.6);}ctx.globalAlpha=1;};
 canvas.addEventListener('pointerdown',ev=>{last=point(ev);canvas.setPointerCapture(ev.pointerId);stroke(last,last);});
 canvas.addEventListener('pointermove',ev=>{if(!last)return;const q=point(ev);stroke(last,q);last=q;});
 for(const n of ['pointerup','pointercancel'])canvas.addEventListener(n,()=>last=null);
 actions.chalk=b=>{colour=b.dataset.color;press('[data-action=chalk]',x=>x===b);};
 actions['erase-chalk']=()=>ctx.clearRect(0,0,canvas.width,canvas.height);
}
})();
