// Time Machine and Living Ink. Each has its own runtime in assets/js/themes/<slug>.js.
export default h=>{
 const {p,e,all,bar,image,name,intro,about,resume,works,career,skills,learning,contact,facts,stack}=h;
 return {
 timemachine:()=>`<main id="main" class="timemachine" data-era="web1">
<div class="dial" role="group" aria-label="Time machine"><button type="button" class="tm-play" aria-pressed="false">Play</button><output class="tm-year" for="tm-range">1995</output><div class="tm-track"><input id="tm-range" type="range" min="1995" max="2035" step="1" value="1995" aria-label="Year"><div class="tm-ticks" aria-hidden="true">${all([1995,2000,2005,2010,2015,2020,2025,2030,2035],y=>`<span>${y}</span>`)}</div></div><p class="tm-era">The home page</p></div>
<div class="frame"><div class="chrome" aria-hidden="true"><span class="chrome-title">Krishna Thorat</span><span class="chrome-buttons"><i></i><i></i><i></i></span><span class="chrome-menu"><b>File</b><b>Edit</b><b>View</b><b>Go</b><b>Help</b></span><span class="chrome-address">http://me.hire.rest/</span></div>
<div class="site">${bar('Krishna Thorat')}
<header class="mast"><p class="only only-web1 ticker" aria-hidden="true"><span>*** Welcome to my home page *** Best viewed with your eyes open *** Drag the year at the top to see what happens ***</span></p><div class="who">${name()}${intro()}<p class="cta">${resume()}</p><p class="only only-web1 counter">You have opened this page <b data-visits>1</b> time(s)</p><form class="only only-future ask"><label for="tm-ask">Ask this page about a technology</label><div><input id="tm-ask" autocomplete="off" placeholder="React"><button>Ask</button></div><p class="ask-answer" role="status">Try React, Python or PostgreSQL.</p></form></div><div class="pic">${image()}<b class="only only-web2 burst" aria-hidden="true">BETA!</b></div></header>
<aside class="thatyear"><p class="ty-year" data-ty-year>1995</p><div aria-live="polite"><p data-ty-web>JavaScript appears for the first time.</p><p data-ty-me></p></div></aside>
<div class="aboutbox">${about()}</div>
${works('My projects')}${career('My jobs')}${skills('Things I know')}${learning('My schools')}${contact('Send me an e-mail')}</div></div></main>`,

 '3d':()=>{
  const stop=(k,body,i,cl='',id='')=>`<article class="stop ${cl}" data-stop="${k}" data-side="${i%2?'left':'right'}"${id?` id="${id}"`:''}><div class="slab">${body}</div></article>`;let n=0;
  return `<canvas class="run-canvas" data-counts="${Object.values(p.skills).map(v=>v.length)}" aria-hidden="true"></canvas>${bar('Krishna Thorat','<span class="run-tools"><button type="button" data-run="roll" aria-pressed="false">Roll for me</button><button type="button" data-run="paint">Repaint</button></span>')}<main id="main" class="marble-run">
<header class="stop first" data-stop="name" data-side="right"><div class="slab">${name()}${intro()}${resume()}<p class="hint">Scroll to roll the ball. Drag a toy to spin it.</p>${image()}</div></header>
<section id="projects"><h2 class="sr">Projects</h2>${all(p.projects,x=>stop(x.id,`<p class="work-meta">${e(x.category)}</p><h3>${e(x.name)}</h3><p class="subtitle">${e(x.subtitle)}</p>${facts(x)}`,++n,'work','project-'+x.id))}</section>
<section id="experience"><h2 class="sr">Career</h2>${all(p.experience,j=>stop('year'+j.dates.match(/\d{4}/)[0],`<p class="dates">${e(j.dates)}</p><h3>${e(j.company)}</h3><p class="subtitle">${e(j.role)}</p><p>${e(j.context)}</p><ul class="points">${all(j.points,s=>`<li>${e(s)}</li>`)}</ul>${stack(j.stack)}`,++n,'job'))}</section>
<section id="skills" class="stop" data-stop="tray" data-side="${++n%2?'left':'right'}"><div class="slab"><h2>One marble for each technology</h2><div class="skill-groups">${all(Object.entries(p.skills),([k,v],i)=>`<div class="skill-group" style="--i:${i}"><h3>${e(k)}</h3>${stack(v)}</div>`)}</div></div></section>
<section id="education" class="stop" data-stop="cap" data-side="${++n%2?'left':'right'}"><div class="slab"><p class="about">${e(p.about)}</p><h2>Studied</h2>${all(p.education,x=>`<div class="degree"><h3>${e(x.degree)}</h3><p>${e(x.school)}</p><p class="dates">${e(x.dates)} · ${e(x.score)}</p></div>`)}<h3>Certifications</h3><ul>${all(p.certifications,s=>`<li>${e(s)}</li>`)}</ul></div></section>
<div class="stop" data-stop="cup" data-side="${++n%2?'left':'right'}"><div class="slab">${contact('That is the bottom. Say hello!')}</div></div></main>`;},

 livingink:()=>{
  const slot=(id,cl='')=>`<div class="slot ${cl}" data-ink="${id}" aria-hidden="true"></div>`;
  return `<canvas class="ink-canvas" data-face="assets/img/krishna-ink.webp" aria-hidden="true"></canvas>${bar('Krishna Thorat',`<span class="ink-tools"><button type="button" data-ink-act="night" aria-pressed="false">Night</button><button type="button" data-ink-act="spill">Spill it</button><button type="button" data-ink-act="still" aria-pressed="false">Hold still</button></span>`)}<main id="main" class="livingink">
<header class="ink-hero scene" data-scene="hero">${slot('hero','cover')}<div class="ink-name"><h1><span>Krishna</span> <span>Thorat</span></h1>${intro()}<p>${resume()}</p></div>${image()}</header>
<p class="about scene-text">${e(p.about)}</p>
<section id="projects"><h2>Seven things I made</h2>${all(p.projects,(x,i)=>`<article class="work scene ${i%2?'flip':''}" id="project-${x.id}" data-scene="${x.id}">${slot(x.id)}<div class="ink-copy"><p class="work-meta">${e(x.category)}</p><h3>${e(x.name)}</h3><p class="subtitle">${e(x.subtitle)}</p>${facts(x)}</div></article>`)}</section>
<section id="experience"><h2>Years, in ink</h2><div class="ink-years"><div class="ink-pin">${slot('years')}</div><div class="jobs">${all(p.experience,(j,i)=>`<article class="job scene" data-scene="year" data-year="${j.dates.match(/\d{4}/)[0]}"><p class="dates">${e(j.dates)}</p><h3>${e(j.company)}</h3><p class="role">${e(j.role)}</p><p class="context">${e(j.context)}</p><ul class="points">${all(j.points,s=>`<li>${e(s)}</li>`)}</ul>${stack(j.stack)}</article>`)}</div></div></section>
<section id="skills" class="scene" data-scene="word"><h2>Tap a word and the ink writes it</h2>${slot('word','wide')}<div class="skill-groups">${all(Object.entries(p.skills),([k,v])=>`<div class="skill-group"><h3>${e(k)}</h3><ul class="stack">${all(v,s=>`<li><button type="button" data-ink-word="${e(s)}">${e(s)}</button></li>`)}</ul></div>`)}</div></section>
<section id="education" class="scene ink-school" data-scene="cap">${slot('cap')}<div class="ink-copy"><h2>Studied</h2>${all(p.education,x=>`<div class="degree"><h3>${e(x.degree)}</h3><p>${e(x.school)}</p><p class="dates">${e(x.dates)} · ${e(x.score)}</p></div>`)}<h3>Certifications</h3><ul class="certs">${all(p.certifications,s=>`<li>${e(s)}</li>`)}</ul></div></section>
<div class="scene ink-sign" data-scene="sign">${slot('sign','wide')}${contact('Write to me')}</div></main>`;}
 };
};
