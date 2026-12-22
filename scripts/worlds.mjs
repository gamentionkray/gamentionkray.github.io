// Shared factual atoms. Page structure lives in scripts/worlds/*.mjs, one renderer per theme.
import modern from './worlds/modern.mjs';
import bold from './worlds/bold.mjs';
import light from './worlds/light.mjs';
import vintage from './worlds/vintage.mjs';
import play from './worlds/play.mjs';
import places from './worlds/places.mjs';
import pune from './worlds/pune.mjs';
import wonders from './worlds/wonders.mjs';
import sections from './worlds/sections.mjs';

export function createWorlds(p){
 const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const all=(a,f=x=>x)=>a.map(f).join('');
 const pad=n=>String(n).padStart(2,'0');
 const button=(text,action,extra='')=>`<button type="button" data-action="${action}" ${extra}>${text}</button>`;
 const toggle=(text,action,extra='')=>button(text,action,`aria-pressed="false" ${extra}`);
 const image=(cl='')=>`<img class="portrait ${cl}" src="assets/img/krishna-thorat.jpg" alt="Krishna Thorat" width="600" height="800">`;
 const name=(html=e(p.name))=>`<h1>${html}</h1>`;
 const intro=()=>`<p class="role">${e(p.role)}</p><p class="intro">${e(p.summary)}</p>`;
 const about=()=>`<p class="about">${e(p.about)}</p>`;
 const resume=(text='Download résumé ↓')=>`<a class="link resume" href="resume.pdf" download="krishna-thorat-resume.pdf">${text}</a>`;
 const links=(l=['Work','Career','Toolkit','Contact'])=>all(['projects','experience','skills','contact'],(id,i)=>`<a href="#${id}">${l[i]}</a>`);
 const bar=(brand,extra='',l)=>`<nav class="world-nav" aria-label="Portfolio navigation"><a class="brand" href="#main">${brand}</a><div>${links(l)}</div>${extra}<a class="theme-fallback" href="index.html">Themes</a></nav>`;
 const stack=a=>`<ul class="stack">${all(a,s=>`<li>${e(s)}</li>`)}</ul>`;
 const visit=x=>x.url?`<a class="link visit" href="${x.url}" target="_blank" rel="noopener">Visit ${e(x.name)} ↗</a>`:'';
 const facts=x=>`<p class="desc">${e(x.description)}</p><p class="detail">${e(x.detail)}</p>${stack(x.stack)}${visit(x)}`;
 const project=(x,i,cl='',pre='',post='')=>`<article class="work ${cl}" id="project-${x.id}" data-category="${e(x.category)}" style="--i:${i}">${pre}<p class="work-meta">${e(x.category)}</p><h3>${e(x.name)}</h3><p class="subtitle">${e(x.subtitle)}</p>${facts(x)}${post}</article>`;
 const works=(heading='Selected work',cl='',pre=()=>'',post=()=>'')=>`<section id="projects" class="works"><h2>${heading}</h2><div class="collection">${all(p.projects,(x,i)=>project(x,i,cl,pre(x,i),post(x,i)))}</div></section>`;
 const reader=(attr='id="projects"')=>`<div class="project-reader" ${attr} data-reader aria-live="polite">${all(p.projects,(x,i)=>project(x,i,i?'':'active'))}</div>`;
 const select=(label=x=>e(x.name))=>`<div class="selector" role="group" aria-label="Select a project">${all(p.projects,(x,i)=>button(label(x,i),'select',`data-project="${x.id}" aria-pressed="${i===0}" style="--i:${i}"`))}</div>`;
 const career=(heading='Career',pre=()=>'')=>`<section id="experience" class="career"><h2>${heading}</h2><div class="jobs">${all(p.experience,(j,i)=>`<article class="job" style="--i:${i}">${pre(j,i)}<p class="dates">${e(j.dates)}</p><div class="job-body"><h3>${e(j.company)}</h3><p class="role">${e(j.role)}</p><p class="context">${e(j.context)}</p><ul class="points">${all(j.points,s=>`<li>${e(s)}</li>`)}</ul>${stack(j.stack)}</div></article>`)}</div></section>`;
 const skills=(heading='Toolkit',pre=()=>'')=>`<section id="skills" class="skills"><h2>${heading}</h2><div class="skill-groups">${all(Object.entries(p.skills),([k,v],i)=>`<div class="skill-group" style="--i:${i}">${pre(k,i)}<h3>${e(k)}</h3>${stack(v)}</div>`)}</div></section>`;
 const learning=(heading='Education',certs='Certifications')=>`<section id="education" class="learning"><h2>${heading}</h2><div class="degrees">${all(p.education,x=>`<div class="degree"><h3>${e(x.degree)}</h3><p>${e(x.school)}</p><p class="dates">${e(x.dates)} · ${e(x.score)}</p></div>`)}</div><div class="certs"><h3>${certs}</h3><ul>${all(p.certifications,s=>`<li>${e(s)}</li>`)}</ul></div></section>`;
 const contact=(heading='Have something in mind?')=>`<footer id="contact"><h2>${heading}</h2><a class="email" href="mailto:${p.email}">${p.email}</a><div class="footer-links"><a href="${p.github}">GitHub ↗</a><a href="${p.linkedin}">LinkedIn ↗</a>${resume()}</div><p class="place">${e(p.name)} · ${e(p.location)}</p></footer>`;
 const slider=(label,action,min=0,max=100,value=50)=>`<label class="range-label">${label}<input type="range" min="${min}" max="${max}" value="${value}" data-range="${action}"></label>`;
 const win=(title,body,cl='')=>`<section class="desk-window ${cl}"><header class="window-handle"><span>${title}</span><span class="window-buttons" aria-hidden="true"><i></i><i></i><i></i></span></header><div class="window-content">${body}</div></section>`;
 const h={p,e,all,pad,button,toggle,image,name,intro,about,resume,links,bar,stack,visit,facts,project,works,reader,select,career,skills,learning,contact,slider,win};
 h.sections=sections(h);
 const themes=Object.assign({handwritten:h.sections.handwritten},...[modern,bold,light,vintage,play,places,wonders,pune].map(f=>f(h)));
 return {render:t=>{if(!themes[t.slug])throw Error('Missing world '+t.slug);return themes[t.slug]();}};
}
