(()=>{
'use strict';
const cards=[...document.querySelectorAll('.grid li')],buttons=[...document.querySelectorAll('.filters button')];
buttons.forEach(b=>b.addEventListener('click',()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));cards.forEach(c=>{c.hidden=!!b.dataset.cat&&c.dataset.cat!==b.dataset.cat;});}));
document.querySelector('.lucky').addEventListener('click',()=>{const open=cards.filter(c=>!c.hidden);location.href=open[Math.floor(Math.random()*open.length)].querySelector('a').href;});
// A theme can be opened, or its recipe copied. Ctrl, Cmd, Shift and middle clicks still open it directly.
const box=document.querySelector('.choice'),q=s=>box.querySelector(s),prompts=window.THEME_PROMPTS;
if(box.showModal&&prompts){
 let from=null;
 document.querySelectorAll('a[data-slug]').forEach(a=>{a.setAttribute('aria-haspopup','dialog');a.addEventListener('click',ev=>{
  if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey||ev.button)return;ev.preventDefault();from=a;
  const img=a.querySelector('img');q('img').src=img.currentSrc||img.src;q('h2').textContent=a.dataset.name;q('.about-it').textContent=document.querySelector(`.grid a[data-slug="${a.dataset.slug}"] span`).textContent;q('.open').href=a.getAttribute('href');q('textarea').value=prompts[a.dataset.slug];q('details').open=false;q('.said').textContent='';q('.copy').textContent='Copy the prompt';box.showModal();q('.open').focus();
 });});
 q('.close').addEventListener('click',()=>box.close());
 box.addEventListener('click',ev=>{if(ev.target===box)box.close();});
 box.addEventListener('close',()=>from?.focus());
 q('.copy').addEventListener('click',async()=>{
  const area=q('textarea');let ok=false;
  try{await navigator.clipboard.writeText(area.value);ok=true;}catch{q('details').open=true;area.focus();area.select();try{ok=document.execCommand('copy');}catch{}}
  q('.copy').textContent=ok?'Copied!':'Copy the prompt';q('.said').textContent=ok?'Now paste it into Claude or any AI.':'Your browser blocked copying. The prompt is selected below, so press Ctrl+C or Cmd+C.';
 });
}
})();
