(()=>{
'use strict';
const cards=[...document.querySelectorAll('.grid li')],buttons=[...document.querySelectorAll('.filters button')];
buttons.forEach(b=>b.addEventListener('click',()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));cards.forEach(c=>{c.hidden=!!b.dataset.cat&&c.dataset.cat!==b.dataset.cat;});}));
document.querySelector('.lucky').addEventListener('click',()=>{const open=cards.filter(c=>!c.hidden);location.href=open[Math.floor(Math.random()*open.length)].querySelector('a').href;});
})();
