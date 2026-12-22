// The front door at me.hire.rest: visitors choose which version of the site they want.
export function home({profile:p,themes,esc,routes}){
 const by=Object.fromEntries(themes.map(t=>[t.slug,t]));
 const cats=[...new Set(themes.map(t=>t.category))];
 return `<!doctype html>
<!-- Generated from scripts/home.mjs. -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${esc(`${p.name} — ${p.role}. ${p.summary}`)}"><meta name="theme-color" content="#ffc22e"><title>${esc(p.name)} | ${esc(p.role)}</title><link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="assets/css/home.css"><script>document.documentElement.classList.add('js')</script><script src="assets/js/home.js" defer></script></head><body><a class="skip" href="#all">Skip to all themes</a>
<header class="who"><img src="assets/img/krishna-thorat.jpg" alt="Krishna Thorat" width="1200" height="1200"><div><h1>${esc(p.name)}</h1><p>${esc(p.role)}, ${esc(p.location)}</p></div><nav aria-label="Contact"><a href="mailto:${p.email}">Email</a><a href="${p.github}">GitHub</a><a href="${p.linkedin}">LinkedIn</a><a href="resume.pdf" download="krishna-thorat-resume.pdf">Résumé</a></nav></header>
<main id="main"><section class="ask"><h2>Which one do you want to see?</h2><p>I built my portfolio ${themes.length} times. The work is the same in every one, so pick whichever suits you.</p><button type="button" class="lucky">Surprise me</button>
<ul class="routes">${routes.map(([slug,label,why])=>`<li><a href="${by[slug].file}"><img src="assets/previews/${slug}.webp" alt="" width="560" height="350"><strong>${esc(label)}</strong><span>${esc(why)}</span></a></li>`).join('')}</ul></section>
<section id="all"><div class="all-head"><h2>All ${themes.length}</h2><div class="filters" role="group" aria-label="Filter themes"><button type="button" aria-pressed="true" data-cat="">Everything</button>${cats.map(c=>`<button type="button" aria-pressed="false" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>
<ul class="grid">${themes.map(t=>`<li data-cat="${esc(t.category)}"><a href="${t.file}"><img src="assets/previews/${t.slug}.webp" alt="" loading="lazy" width="560" height="350"><strong>${esc(t.name)}</strong><span>${esc(t.description)}</span></a></li>`).join('')}</ul></section></main></body></html>`;
}
