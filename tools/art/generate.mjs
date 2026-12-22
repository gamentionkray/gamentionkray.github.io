// Makes pictures with Gemini Nano Banana 3 and logs what they cost. The website never calls this.
// node tools/art/generate.mjs <theme> [--jobs=file.json] [--only=a,b] [--again]
// Jobs live in art/<theme>/jobs.json: [{"name","prompt","size":"2K","ratio":"16:9","clear":true,"refs":["raw/anchor-1.jpg"],"think":"high","plain":true}]
// A job that already has a picture is skipped unless --again is given. "plain" leaves out the theme's style text.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2), theme = args.find(a => !a.startsWith('--'));
const opt = (k, d) => { const a = args.find(a => a.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const key = process.env.GEMINI_API_KEY, PRICE = {'1K': .0336, '2K': .0504, '4K': .113}, TOKEN = {in: 1.5e-6, text: 7.5e-6}; // official prices, December 2026
const stop = m => { console.error(m); process.exit(1); };
if (!key) stop('GEMINI_API_KEY is not set. Set it in your own terminal.');
if (!/^[a-z0-9-]+$/.test(theme || '')) stop('Usage: generate.mjs <theme> [--only=a,b] [--again]');
const home = path.join(root, 'art', theme), raw = path.join(home, 'raw'), log = path.join(root, 'art/log.csv');
fs.mkdirSync(raw, {recursive: true});
if (!fs.existsSync(log)) fs.writeFileSync(log, 'theme,picture,size,date,estimated cost USD,result\n');
const style = path.join(home, 'STYLE.md'), only = opt('only', '').split(',').filter(Boolean);
const look = fs.existsSync(style) ? fs.readFileSync(style, 'utf8').replace(/\r/g, '').split('## Prompt\n')[1]?.split('\n## ')[0].trim() || '' : '';
const mime = f => ({'.png': 'image/png', '.webp': 'image/webp'})[path.extname(f).toLowerCase()] || 'image/jpeg';
const versions = n => fs.readdirSync(raw).filter(f => new RegExp(`^${n}-\\d+\\.`).test(f));
const locate = f => [path.join(home, f), path.join(root, f)].find(x => fs.existsSync(x)) || (() => { throw Error('Missing reference ' + f); })();
async function make(j) {
  const size = j.size || '1K', clear = !!j.clear;
  const text = [j.prompt, !j.plain && look, 'No text, no letters, no numbers, no logos, no watermark, no border.', clear && 'Transparent background. Every object complete and uncropped, no ground, no cast shadow.'].filter(Boolean).join('\n');
  const refs = (j.refs || []).map(locate).map(f => ({type: 'image', mime_type: mime(f), data: fs.readFileSync(f).toString('base64')}));
  const body = {model: 'gemini-nano-banana-3', input: [{type: 'text', text}, ...refs], response_format: {type: 'image', aspect_ratio: j.ratio || '1:1', image_size: size, background: clear ? 'transparent' : 'opaque', mime_type: clear ? 'image/png' : 'image/jpeg'}, ...(j.think ? {generation_config: {thinking_level: j.think}} : {})};
  let res, out;
  for (let k = 0; k < 4; k++) {
    res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {method: 'POST', headers: {'Content-Type': 'application/json', 'x-goog-api-key': key, 'Api-Revision': '2026-05-20'}, body: JSON.stringify(body), signal: AbortSignal.timeout(300000)});
    out = await res.json().catch(() => ({}));
    if (res.status !== 429 && res.status < 500) break;
    await new Promise(r => setTimeout(r, 8000 * 2 ** k));
  }
  if (!res.ok) throw Error(`${res.status}: ${out.error?.message || 'request refused'}`);
  const found = []; // The picture can sit at any depth of the reply; the last one is the final version.
  (function walk(v) { if (v && typeof v === 'object') { if (typeof v.data === 'string' && /^image\//.test(v.mime_type || '')) found.push(v); else Object.values(v).forEach(walk); } })(out);
  const u = out.usage || {}, cost = (found.length ? PRICE[size] : 0) + (u.total_input_tokens || 0) * TOKEN.in + (u.total_thought_tokens || 0) * TOKEN.text;
  const n = Math.max(0, ...versions(j.name).map(f => +f.match(/-(\d+)\./)[1])) + 1, saved = `${j.name}-${n}.${clear ? 'png' : 'jpg'}`;
  if (found.length) fs.writeFileSync(path.join(raw, saved), Buffer.from(found.at(-1).data, 'base64'));
  fs.appendFileSync(log, `${theme},${saved},${size},${new Date().toISOString().slice(0, 16)},${cost.toFixed(4)},${found.length ? 'to review' : 'no picture'}\n`);
  if (!found.length) throw Error('no picture came back');
  return `${saved} $${cost.toFixed(3)}`;
}
const jobs = JSON.parse(fs.readFileSync(opt('jobs') || path.join(home, 'jobs.json'))).filter(j => only.length ? only.includes(j.name) : true).filter(j => args.includes('--again') || !versions(j.name).length);
let failed = 0;
// A job waits until every picture it refers to has been made.
const ready = j => (j.refs || []).every(f => fs.existsSync(path.join(home, f)) || fs.existsSync(path.join(root, f)));
while (jobs.some(ready)) {
  const wave = jobs.filter(ready); for (const j of wave) jobs.splice(jobs.indexOf(j), 1);
  await Promise.all(Array.from({length: +opt('at-once', 10)}, async () => { while (wave.length) { const j = wave.shift(); try { console.log(theme, await make(j)); } catch (e) { failed++; console.log(`FAILED ${theme} ${j.name}: ${e.message}`); } } }));
}
for (const j of jobs) { failed++; console.log(`FAILED ${theme} ${j.name}: waits for ${j.refs}`); }
const total = fs.readFileSync(log, 'utf8').trim().split('\n').slice(1).reduce((a, l) => a + +l.split(',')[4], 0);
console.log(`Total so far $${total.toFixed(2)}`);
process.exitCode = failed ? 1 : 0;
