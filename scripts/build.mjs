import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {createWorlds} from './worlds.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const profile=JSON.parse(fs.readFileSync(path.join(root,'data/profile.json')));
const themes=JSON.parse(fs.readFileSync(path.join(root,'data/themes.json')));
const worlds=createWorlds(profile);
const version=f=>createHash('sha1').update(fs.readFileSync(path.join(root,f))).digest('hex').slice(0,8);
// Any changed file gets a new address, so browsers never mix old and new copies.
const stamp=html=>html.replace(/((?:href|src)=")(assets\/[^"?]+)"/g,(_,a,f)=>`${a}${f}?v=${version(f)}"`);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
fs.writeFileSync(path.join(root,'assets/js/themes.js'),`window.PORTFOLIO_THEMES=${JSON.stringify(themes.map(t=>({...t,preview:`assets/previews/${t.slug}.webp?v=${version(`assets/previews/${t.slug}.webp`)}`})))};\n`);
fs.writeFileSync(path.join(root,'assets/js/profile.js'),`window.PORTFOLIO_PROFILE=${JSON.stringify(profile)};\n`);
for(const t of themes){
 const body=worlds.render(t);
 const html=`<!doctype html>\n<!-- Generated from scripts/worlds and data/profile.json. -->\n<html lang="en" data-theme="${t.slug}" style="--bg:${t.bg};--fg:${t.fg};--accent:${t.accent}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${esc(profile.name+' — '+profile.role+'. '+profile.summary)}"><meta name="theme-color" content="${t.bg}"><title>${esc(profile.name)} | ${esc(t.name)}</title><link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="assets/css/base.css"><link rel="stylesheet" href="assets/css/themes/${t.slug}.css"><script>document.documentElement.classList.add('js')</script><script src="assets/js/themes.js" defer></script><script src="assets/js/profile.js" defer></script><script src="assets/js/template-switcher.js" defer></script><script src="assets/js/worlds.js" defer></script><script src="https://pulse.hire.rest/sdk/pulse.js" defer></script></head><body class="theme-${t.slug}"><a class="skip-link" href="#main">Skip to content</a>${body}<portfolio-theme-picker></portfolio-theme-picker><pulse-widget api-key="pk_aee27c01041e0c153f18483fc7c815c34cd7d814bd7fd5f8" endpoint="wss://pulse.hire.rest" position="bottom-left"></pulse-widget></body></html>`;
 fs.writeFileSync(path.join(root,t.file),stamp(html));
}
fs.writeFileSync(path.join(root,'themes.html'),stamp(`<!doctype html><html lang="en" style="--bg:#f7f7f2;--fg:#202822;--accent:#326348"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${themes.length} theme worlds | Krishna Thorat</title><link rel="stylesheet" href="assets/css/base.css"><script src="https://pulse.hire.rest/sdk/pulse.js" defer></script></head><body><nav class="world-nav"><a href="index.html">← Krishna Thorat</a></nav><main id="main"><h1>Pick a world.</h1><p>One developer. ${themes.length} completely different places to explore the work.</p><nav class="theme-directory" aria-label="All portfolio themes">${themes.map(t=>`<a href="${t.file}"><img src="assets/previews/${t.slug}.webp" alt="" loading="lazy" width="560" height="350"><strong>${esc(t.name)}</strong><span>${esc(t.description)}</span></a>`).join('')}</nav></main><pulse-widget api-key="pk_aee27c01041e0c153f18483fc7c815c34cd7d814bd7fd5f8" endpoint="wss://pulse.hire.rest" position="bottom-left"></pulse-widget></body></html>`));
console.log(`Built ${themes.length} independent theme worlds.`);
