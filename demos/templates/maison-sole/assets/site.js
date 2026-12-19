'use strict';
(()=>{
const d=document, q=(s,r=d)=>r.querySelector(s), a=(s,r=d)=>Array.from(r.querySelectorAll(s)), cfg=window.MAISON_SETTINGS||{};
const palettes=['mauve','petal','olive'];
function theme(v){ v=palettes.includes(v)?v:palettes[0]; d.documentElement.dataset.palette=v; a('[data-theme]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.theme===v))); }
try { theme(localStorage.getItem('maison-sole-theme')); } catch { theme(); }
a('[data-theme]').forEach(el=>el.addEventListener('click',()=>{theme(el.dataset.theme);try{localStorage.setItem('maison-sole-theme',el.dataset.theme)}catch{}}));
a('[data-brand]').forEach(el=>{if(cfg.brand)el.textContent=cfg.brand});
for(const name of ['social','maps']) if(typeof cfg[name]==='string' && /^https:\/\//i.test(cfg[name])) a('[data-link="'+name+'"]').forEach(el=>{el.href=cfg[name];el.hidden=false;});
const menu=q('.menu-toggle'),nav=q('#nav');
if(menu&&nav){ const hide=()=>{menu.setAttribute('aria-expanded','false');nav.dataset.open='false';}; menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.dataset.open=String(open)});d.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){hide();menu.focus()}});a('a',nav).forEach(x=>x.addEventListener('click',hide));}
const boxes=a('[data-category]'), filters=a('[data-filter]'), filterStatus=q('#gallery-status'), popup=q('#photo-dialog');
filters.forEach(el=>el.addEventListener('click',()=>{const k=el.dataset.filter;filters.forEach(b=>b.setAttribute('aria-pressed',String(b===el)));boxes.forEach(x=>x.hidden=k!=='all'&&x.dataset.category!==k);if(filterStatus)filterStatus.textContent=boxes.filter(x=>!x.hidden).length+' styles shown.';}));
let previous=null;
if(popup){
a('[data-photo]').forEach(el=>el.addEventListener('click',()=>{previous=el;const img=q('img',el), big=q('img',popup);big.src=img.currentSrc||img.src;big.alt=img.alt;q('figcaption',popup).textContent=el.dataset.photo;popup.showModal();q('button',popup).focus();}));
q('button',popup).addEventListener('click',()=>popup.close());popup.addEventListener('click',e=>{if(e.target===popup)popup.close()});popup.addEventListener('close',()=>previous?.focus());
}
a('img[data-fallback]').forEach(el=>{function fallback(){if(!el.dataset.fallback)return;const src=el.dataset.fallback;delete el.dataset.fallback;el.src=src;}el.addEventListener('error',fallback);if(el.complete&&!el.naturalWidth)fallback();});
const f=q('#request-form');if(!f)return;
const result=q('#request-result'), requestText=q('#request-text'), send=q('#send-request'), copy=q('#copy-request'), date=f.elements.date, svc=f.elements.service, notice=q('#request-mode'), number=/^[1-9][0-9]{7,14}$/.test(cfg.whatsapp||'')?cfg.whatsapp:'';
const now=new Date(); date.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
q('button[type=submit]',f).disabled=false;
const requested=new URLSearchParams(location.search).get('service');if(a('option',svc).some(o=>o.value===requested))svc.value=requested;
if(number)notice.textContent='Preview your message first, then choose whether to open WhatsApp. A request is not a confirmed appointment.';
f.addEventListener('input',()=>{result.hidden=true;send.hidden=true;send.removeAttribute('href');copy.textContent='Copy request';});
f.addEventListener('submit',e=>{e.preventDefault();const n=f.elements.name.value.trim();if(!n){f.elements.name.setCustomValidity('Enter your first name.');f.reportValidity();f.elements.name.setCustomValidity('');return;}const brand=cfg.brand||'Maison Solé', time=f.elements.time.value, label=svc.options[svc.selectedIndex].text;const words='Hello '+brand+', I’m '+n+'. I’d like to request '+label+' on '+date.value+(time?' ('+time+')':'')+'. Please let me know if there’s a slot available.';requestText.textContent=words;if(number){send.href='https://wa.me/'+number+'?text='+encodeURIComponent(words);send.hidden=false;}result.hidden=false;result.focus();});
copy.addEventListener('click',async()=>{try {await navigator.clipboard.writeText(requestText.textContent);copy.textContent='Copied';}catch{const r=d.createRange();r.selectNodeContents(requestText);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);copy.textContent='Text selected';}});
})();
