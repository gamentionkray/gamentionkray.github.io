import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {createWorlds} from './worlds.mjs';
import {home} from './home.mjs';
import {prompt} from './prompts.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const profile=JSON.parse(fs.readFileSync(path.join(root,'data/profile.json')));
const themes=JSON.parse(fs.readFileSync(path.join(root,'data/themes.json')));
const worlds=createWorlds(profile);
// Text is hashed without Windows line endings, so every computer builds the same addresses.
const version=f=>{const b=fs.readFileSync(path.join(root,f));return createHash('sha1').update(/\.(css|js|svg)$/.test(f)?b.toString().replace(/\r\n/g,'\n'):b).digest('hex').slice(0,8);};
// Any changed file gets a new address, so browsers never mix old and new copies.
const stamp=html=>html.replace(/(?<=["'(, ])assets\/[^\s"'?(),]+\.\w+(?=["'), ])/g,f=>`${f}?v=${version(f)}`);
// Pictures named inside stylesheets and scripts get the same treatment, in the files themselves.
for(const [dir,re,pre] of [['assets/css/themes',/(\.\.\/\.\.\/)(art\/[\w/.-]+?\.\w+)(\?v=\w+)?(?=['")])/g,'assets/'],['assets/js/themes',/()(assets\/art\/[\w/.-]+?\.\w+)(\?v=\w+)?(?=['"`])/g,'']])for(const f of fs.readdirSync(path.join(root,dir))){
 const at=path.join(root,dir,f),old=fs.readFileSync(at,'utf8'),now=old.replace(re,(_,up,file)=>`${up}${file}?v=${version(pre+file)}`);
 if(now!==old)fs.writeFileSync(at,now);
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
fs.writeFileSync(path.join(root,'assets/js/themes.js'),`window.PORTFOLIO_THEMES=${JSON.stringify(themes.map(t=>({...t,preview:`assets/previews/${t.slug}.webp?v=${version(`assets/previews/${t.slug}.webp`)}`})))};\n`);
fs.writeFileSync(path.join(root,'assets/js/profile.js'),`window.PORTFOLIO_PROFILE=${JSON.stringify(profile)};\n`);
fs.writeFileSync(path.join(root,'assets/js/prompts.js'),`window.THEME_PROMPTS=${JSON.stringify(Object.fromEntries(themes.map(t=>[t.slug,prompt(t,root)])))};\n`);
// One arrow set for every theme; base.css changes its weight and corners to suit each style.
const arrow=Object.fromEntries([['↓','M12 3v13M6 10.5l6 6 6-6M5 21h14'],['↗','M6 18L18 6M8.5 6H18v9.5']].map(([c,d])=>[c,`<svg class="arw" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`]));
for(const t of themes){
 const body=worlds.render(t).replace(/ ([↓↗])(?=<\/a>)/g,(_,c)=>` ${arrow[c]}`);
 const html=`<!doctype html>\n<!-- Generated from scripts/worlds and data/profile.json. -->\n<html lang="en" data-theme="${t.slug}" style="--bg:${t.bg};--fg:${t.fg};--accent:${t.accent}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${esc(profile.name+' — '+profile.role+'. '+profile.summary)}"><meta name="theme-color" content="${t.bg}"><title>${esc(profile.name)} | ${esc(t.name)}</title><link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><meta property="og:type" content="website"><meta property="og:site_name" content="Krishna Thorat"><meta property="og:title" content="${esc(profile.name)} | ${esc(t.name)}"><meta property="og:description" content="${esc(profile.summary)}"><meta property="og:url" content="https://me.hire.rest/${t.file}"><meta property="og:image" content="https://me.hire.rest/assets/img/share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Krishna Thorat beside a wall of his portfolio themes"><meta name="twitter:card" content="summary_large_image"><link rel="stylesheet" href="assets/css/base.css"><link rel="stylesheet" href="assets/css/themes/${t.slug}.css"><script>document.documentElement.classList.add('js')</script><script src="assets/js/themes.js" defer></script><script src="assets/js/profile.js" defer></script><script src="assets/js/template-switcher.js" defer></script><script src="assets/js/worlds.js" defer></script>${body.includes('class="scene')?'<script src="assets/js/scene.js" defer></script>':''}${fs.existsSync(path.join(root,`assets/js/themes/${t.slug}.js`))?`<script src="assets/js/themes/${t.slug}.js" defer></script>`:''}</head><body class="theme-${t.slug}"><a class="skip-link" href="#main">Skip to content</a>${body}<portfolio-theme-picker></portfolio-theme-picker></body></html>`;
 fs.writeFileSync(path.join(root,t.file),stamp(html));
}
// [theme, label, reason] shown first on the home page.
const routes=[['minimal','The quick version','Everything on one calm page.'],['corporate','The hiring version','Roles, skills and results, easy to scan.'],['terminal','The engineer’s version','A shell. Type help and look around.'],['handwritten','The personal version','My notebook, in my own handwriting.']];
fs.writeFileSync(path.join(root,'index.html'),stamp(home({profile,themes,esc,routes})));
// Old address of the theme directory.
fs.writeFileSync(path.join(root,'themes.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Krishna Thorat</title><meta http-equiv="refresh" content="0;url=index.html#all"><link rel="canonical" href="https://me.hire.rest/"></head><body><a href="index.html#all">All themes</a></body></html>\n');
console.log(`Built ${themes.length} independent theme worlds.`);
