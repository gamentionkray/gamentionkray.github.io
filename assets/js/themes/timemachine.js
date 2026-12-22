/* Time Machine: one page, eight designs. The year picks the era; CSS does the rest. */
(()=>{
'use strict';
const main=document.querySelector('.timemachine'),p=window.PORTFOLIO_PROFILE;if(!main||!p)return;
const $=s=>main.querySelector(s),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const range=$('#tm-range'),play=$('.tm-play'),html=document.documentElement;
const eras=[
 [1995,'web1','The home page',['My projects','My jobs','Things I know','My schools','Send me an e-mail']],
 [2000,'flash','The splash screen',['Portfolio','Experience','Systems','Training','Transmit']],
 [2005,'web2','Glossy and in beta',['Stuff I have made','Where I have worked','Tag cloud','Where I learned','Drop me a line!']],
 [2010,'skeuo','Everything looks like a thing',['My apps','My journal','My toolbox','My diplomas','Write me a letter']],
 [2013,'flat','Everything goes flat',['Work','Career','Skills','Education','Contact']],
 [2017,'startup','We are a landing page now',['Products people use','A track record that scales','The stack behind it','Built on solid foundations','Ready to get started?']],
 [2022,'now','Dark mode, small boxes',['Shipped','Timeline','Stack','Education','Let’s talk']],
 [2027,'future','Imagined',['Things that exist','Places I have been','What I think with','Where I began','Say something']]
];
const web={1995:'JavaScript appears for the first time.',1996:'CSS becomes an official standard.',1997:'HTML 4 arrives.',1998:'Google is founded.',1999:'RSS feeds appear.',2000:'The dot-com bubble peaks, then bursts.',2001:'Wikipedia opens.',2002:'The browser later called Firefox has its first release.',2003:'WordPress is released.',2004:'Gmail launches.',2005:'The word “Ajax” is coined and pages stop reloading.',2006:'jQuery is released.',2007:'The first iPhone goes on sale.',2008:'Chrome and GitHub both launch.',2009:'Node.js is shown to the world.',2010:'“Responsive web design” gets its name.',2011:'Bootstrap is released.',2012:'TypeScript is announced.',2013:'React becomes open source.',2014:'HTML5 becomes an official standard.',2015:'JavaScript gets its biggest update, ES6.',2016:'Next.js has its first release.',2017:'CSS Grid lands in the major browsers.',2018:'GDPR takes effect, and cookie banners are everywhere.',2019:'WebAssembly becomes an official standard.',2020:'Flash reaches its end on 31 December.',2021:'WebRTC becomes an official standard.',2022:'ChatGPT is released.',2023:'Container queries work in every major browser.',2024:'React 19 is released.',2025:'View transitions, the effect this page uses, reach Firefox.',2026:'You are here.'};
const eraOf=y=>eras.reduce((a,x)=>y>=x[0]?x:a);
// What Krishna was doing that year, read from the same dates as the rest of the page.
const span=d=>{const y=d.match(/\d{4}/g).map(Number);return [y[0],/Present/.test(d)?2026:y[1]??y[0]];};
function me(y){
 if(y>2026)return 'Nobody knows yet. This design is a guess.';
 const on=x=>{const [a,b]=span(x.dates);return y>=a&&y<=b;};
 const jobs=p.experience.filter(on).map(j=>`${j.role} at ${j.company}`),study=p.education.filter(on).map(x=>x.degree);
 const s=[jobs.length?'Me: '+jobs.reverse().join(', then ')+'.':'',study.length?(jobs.length?'Studying: ':'Me: studying ')+study.reverse().join(', then ')+'.':''].filter(Boolean).join(' ').replace(/\.\./g,'.');
 return s||'My part of the story starts in 2017.';
}
let year=1995,era='',vt=null;
const heads=['#projects','#experience','#skills','#education','#contact'].map(s=>$(s+'>h2'));
function paint(){
 const x=eraOf(year);
 // Keep the reader on the same section, even though every height changes.
 const blocks=[$('.mast'),...heads],top=$('.dial').offsetHeight+20,at=blocks.filter(b=>b.getBoundingClientRect().top<=innerHeight*.45).pop(),before=at&&at!==blocks[0]?at.getBoundingClientRect().top:null;
 main.dataset.era=x[1];html.dataset.era=x[1];$('.tm-era').textContent=x[2];heads.forEach((h,i)=>h.textContent=x[3][i]);
 if(before!==null)scrollTo({top:scrollY+at.getBoundingClientRect().top-Math.min(top,Math.max(before,0)),behavior:'instant'});
}
function go(y,instant){
 const forward=y>=year;year=y;range.value=y;range.setAttribute('aria-valuetext',`${y}, ${eraOf(y)[2]}`);$('.tm-year').textContent=y;range.style.setProperty('--at',(y-1995)/40);
 $('[data-ty-year]').textContent=y;$('[data-ty-web]').textContent=web[y]??'Not written yet.';$('[data-ty-me]').textContent=me(y);
 const next=eraOf(y)[1];if(next===era)return;era=next;
 if(vt){vt.skipTransition();vt=null;}
 if(instant||reduced||!document.startViewTransition){paint();return;}
 html.dataset.travel=forward?'forward':'back';
 const t=vt=document.startViewTransition(paint);t.finished.catch(()=>{}).finally(()=>{if(vt===t)vt=null;});t.ready.catch(()=>{});
}
let timer=0;
const stop=()=>{clearInterval(timer);timer=0;play.textContent='Play';play.setAttribute('aria-pressed','false');};
play.addEventListener('click',()=>{
 if(timer){stop();return;}
 if(year>=2035)go(1995);
 play.textContent='Stop';play.setAttribute('aria-pressed','true');
 timer=setInterval(()=>{if(year>=2035){stop();return;}go(year+1);},reduced?1200:420);
});
range.addEventListener('input',()=>{stop();go(+range.value);});
// Floating panes in the imagined future lean towards the pointer.
if(!reduced)addEventListener('pointermove',ev=>{if(era!=='future')return;main.style.setProperty('--mx',(ev.clientX/innerWidth-.5).toFixed(3));main.style.setProperty('--my',(ev.clientY/innerHeight-.5).toFixed(3));},{passive:true});
let visits=1;try{visits=(+localStorage.getItem('kt-visits')||0)+1;localStorage.setItem('kt-visits',visits);}catch{}
$('[data-visits]').textContent=visits;
$('.ask').addEventListener('submit',ev=>{
 ev.preventDefault();const q=$('#tm-ask').value.trim(),out=$('.ask-answer');if(!q){out.textContent='Type a technology first.';return;}
 const words=q.toLowerCase().split(/[^a-z0-9.+#]+/).filter(w=>w.length>1),hit=a=>a.some(s=>words.some(w=>s.toLowerCase().split(/[ /]/).includes(w)||s.toLowerCase()===q.toLowerCase()));
 const pr=p.projects.filter(x=>hit(x.stack)).map(x=>x.name),jb=[...new Set(p.experience.filter(x=>hit(x.stack)).map(x=>x.company))],known=Object.values(p.skills).some(hit);
 out.textContent=pr.length||jb.length?[pr.length?`Projects: ${pr.join(', ')}.`:'',jb.length?`Jobs: ${jb.join(', ')}.`:''].filter(Boolean).join(' ').replace(/\.\./g,'.'):known?'It is in my toolkit, but no project on this page lists it.':'Nothing on this page mentions that.';
});
const asked=+new URLSearchParams(location.search).get('year');
go(asked>=1995&&asked<=2035?Math.round(asked):1995,true);
})();
