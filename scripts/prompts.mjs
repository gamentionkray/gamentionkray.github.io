import fs from 'node:fs';
import path from 'node:path';
import recipes from './recipes.mjs';
// Builds the copyable prompt for a theme from its brief plus the fonts and colours its stylesheet really uses.
export function prompt(t,root){
 const r=recipes[t.slug];if(!r)throw Error('Missing recipe for '+t.slug);
 const css=fs.readFileSync(path.join(root,`assets/css/themes/${t.slug}.css`),'utf8');
 const fonts=[...new Set([...css.matchAll(/@font-face\s*\{[^}]*font-family:\s*['"]?([^'";]+)/g)].map(m=>m[1]))].map(f=>f==='krishna-hand'||/krishna/i.test(f)?'a font made from your own handwriting (or Patrick Hand)':f.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ').replace(/^Ibm/,'IBM').replace(/^Eb/,'EB').replace(/^Dm/,'DM').replace(/^Vt/,'VT').replace(/^Im /,'IM ').replace(/^Stix/,'STIX').replace('Unifrakturcook','UnifrakturCook').replace('Press Start 2p','Press Start 2P'));
 const count={};for(const [c] of css.replace(/url\([^)]*\)/g,'').matchAll(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi)){const k=(c.length===4?'#'+[...c.slice(1)].map(x=>x+x).join(''):c).toLowerCase();count[k]=(count[k]||0)+1;}
 const colours=[...new Set([t.bg,t.fg,t.accent,...Object.entries(count).sort((a,b)=>b[1]-a[1]).map(x=>x[0])].map(c=>c.toLowerCase()))].filter(c=>c.length===7).slice(0,8);
 return `Build me a personal portfolio website in the style of “${t.name}”: ${t.description}

FIRST, ASK ME
Before you design anything, ask me in one message for: my name, role and city; a two-sentence introduction; 3 to 8 projects (name, one-line description, what it does, technologies, link); my work history (company, role, dates, 2 or 3 results each); skills in groups; education and certificates; email and profile links; and a photo. If I have a résumé, offer to read it instead. Never invent facts, numbers, clients, reviews or skill percentages. If something is missing, leave it out.

THE LOOK
${r[0]}

COLOURS AND TYPE
Start from these colours: ${colours.join(', ')} (page background ${t.bg}, main text ${t.fg}, accent ${t.accent}).
${fonts.length?`Fonts: ${fonts.join(', ')}. The named ones are free on Google Fonts, so download the files and serve them with the site.`:'Fonts: use one clean grotesque sans in a few sizes and weights.'}
Use one clear type scale, and make headings unmistakably part of this theme.

THE LAYOUT
${r[1]}

THE SIGNATURE IDEA
${r[2]}
This is what people will remember, so spend the most effort here. It must work with mouse, touch and keyboard.

THE REST OF THE PAGE
${r[3]}
Every section must feel designed for this theme. Do not fall back to the same row of cards for everything.

HOW TO BUILD IT
- Plain HTML, CSS and JavaScript in one folder, with no framework unless the signature idea truly needs a library.
- Put all the content in the HTML so it can be read, searched and used without JavaScript.
- Draw the artwork yourself with CSS, SVG or canvas. Do not use stock images, logos or artwork that belongs to someone else.
- Make it work from 320px phones to wide desktops, with no sideways scrolling and nothing overlapping.
- Text contrast of at least 4.5 to 1, visible keyboard focus, real headings, and alt text on images.
- Respect “reduce motion” settings, and let people pause anything that keeps moving.
- Keep it fast: compress images and animate only transform and opacity where possible.

BEFORE YOU SHOW ME
Open it at phone and desktop sizes and look at it. Fix overlaps, cut-off words, weak contrast and any section that looks generic. Then tell me how to edit my content and how to publish it free on GitHub Pages.

For reference, the original is at https://me.hire.rest/${t.file} by Krishna Thorat. Take inspiration from the idea, but make mine my own: use my content, my photo and your own artwork.`;
}
