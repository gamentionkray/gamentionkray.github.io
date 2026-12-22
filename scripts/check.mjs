import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const themes=JSON.parse(fs.readFileSync(path.join(root,'data/themes.json')));
const worlds=new Set();
const profile=JSON.parse(fs.readFileSync(path.join(root,'data/profile.json')));
for(const t of themes){
 const html=fs.readFileSync(path.join(root,t.file),'utf8');
 assert(html.includes('Prescient Technologies Pvt. Ltd.'),`${t.file}: current employer missing`);
 assert(!html.includes('Ergabite'),`${t.file}: outdated employer spelling`);
 assert.equal((html.match(/<h1[ >]/g)||[]).length,1,`${t.file}: heading hierarchy`);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(ids.length,new Set(ids).size,`${t.file}: duplicate IDs`);
 for(let [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(url.startsWith('assets/')){assert(/\?v=[0-9a-f]{8}$/.test(url),`${t.file}: unversioned ${url}`);url=url.split('?')[0];}
  if(url.startsWith('#'))assert(ids.includes(url.slice(1)),`${t.file}: broken anchor ${url}`);
  else if(!/^[a-z]+:/i.test(url))assert(fs.existsSync(path.join(root,url)),`${t.file}: missing local asset ${url}`);
 }
 for(const [,set] of html.matchAll(/srcset="([^"]+)"/g))for(const x of set.split(/,\s+/)){const url=x.split(' ')[0];assert(/\?v=[0-9a-f]{8}$/.test(url)&&fs.existsSync(path.join(root,url.split('?')[0])),`${t.file}: bad srcset ${url}`);}
 for(const [img] of html.matchAll(/<img [^>]*assets\/art\/[^>]*>/g))assert(/ alt="/.test(img)&&/ width="\d+" height="\d+"/.test(img),`${t.file}: picture without alt or size`);
 const world=html.match(/<main id="main" class="([^"]+)"/);
 assert(world,`${t.file}: missing independently named world`);
 worlds.add(world[1]);
 for(const project of profile.projects)assert(html.includes(project.name),`${t.file}: project missing ${project.name}`);
 assert(fs.existsSync(path.join(root,`assets/previews/${t.slug}.webp`)),`${t.file}: preview missing`);
 assert(html.includes('assets/js/worlds.js'),`${t.file}: world runtime missing`);
 assert(html.includes('portfolio-theme-picker'),`${t.file}: missing picker`);
}
// The Handwritten theme claims to show Krishna's own writing, so it must never ship without his font.
assert(fs.existsSync(path.join(root,'assets/fonts/KrishnaHand-Regular.woff2')),'Add assets/fonts/KrishnaHand-Regular.woff2 before publishing handwritten.html');
assert.equal(worlds.size,themes.length,'Every route must own its complete main structure');
assert.equal(new Set(themes.map(t=>t.layout)).size,themes.length,'Each route must have its own opening composition');
const facts=[profile.email,profile.about,...profile.projects.flatMap(x=>[x.name,x.subtitle,x.description,x.detail,...x.stack]),...profile.experience.flatMap(j=>[j.company,j.role,j.dates,j.context,...j.points]),...Object.values(profile.skills).flat(),...profile.education.flatMap(x=>[x.degree,x.school,x.dates,x.score]),...profile.certifications];
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for(const t of themes){
 const html=fs.readFileSync(path.join(root,t.file),'utf8');
 const text=html.replace(/<\/?(b|strong|em|i|span)\b[^>]*>/g,'');
 for(const f of facts)assert(text.includes(esc(f)),`${t.file}: missing "${f}"`);
 const css=path.join(root,`assets/css/themes/${t.slug}.css`);assert(fs.existsSync(css),`${t.file}: stylesheet missing`);
 for(const [,u] of fs.readFileSync(css,'utf8').matchAll(/url\(['"]?(\.\.[^'")]+)/g))assert(fs.existsSync(path.join(path.dirname(css),u.split('?')[0])),`${t.slug}.css: missing ${u}`);
}
// Home page: a choice of every theme, never a theme itself.
const front=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const t of themes)assert(front.includes(`href="${t.file}"`),`index.html: missing ${t.file}`);
const prompts=JSON.parse(fs.readFileSync(path.join(root,'assets/js/prompts.js'),'utf8').replace(/^window\.THEME_PROMPTS=|;\s*$/g,''));
for(const t of themes)assert(prompts[t.slug]?.includes(t.name)&&prompts[t.slug].length>2500&&!prompts[t.slug].includes('undefined'),`${t.slug}: prompt missing or thin`);
assert.equal(new Set(themes.map(t=>prompts[t.slug].split('THE LOOK')[1].split('COLOURS')[0])).size,themes.length,'Every prompt needs its own look');
assert(!themes.some(t=>t.file==='index.html'),'index.html must stay the chooser');
for(const f of fs.readdirSync(root).filter(f=>f.endsWith('.html')))assert(!/pulse-widget|pulse\.hire\.rest/.test(fs.readFileSync(path.join(root,f),'utf8')),`${f}: Pulse widget must stay removed`);
const picker=fs.readFileSync(path.join(root,'assets/js/template-switcher.js'),'utf8');
assert(picker.includes('attachShadow'),'Picker styles must stay isolated');
assert(!picker.includes('iframe'),'Picker must not recursively load whole themed pages');
assert(!picker.includes('window.location.href ='),'Theme picker must not force device redirects');
console.log(`Verified ${themes.length} routes, distinct opening compositions, local links, anchors and current profile coverage.`);
