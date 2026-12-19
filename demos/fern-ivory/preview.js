const root=document.documentElement;
const dialog=document.querySelector('#booking');
const visit=document.querySelector('#visit-type');
const time=document.querySelector('#visit-time');
const result=document.querySelector('#booking-result');
const setPalette=palette=>{
  root.dataset.palette=palette;
  document.querySelectorAll('[data-color]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.color===palette)));
};
try {const saved=localStorage.getItem('fern-preview-palette'); if(['cobalt','mulberry'].includes(saved)) setPalette(saved);} catch {}
for(const btn of document.querySelectorAll('[data-color]')) btn.addEventListener('click',()=>{
  setPalette(btn.dataset.color);
  try {localStorage.setItem('fern-preview-palette',btn.dataset.color)} catch {}
});
document.querySelectorAll('[data-book]').forEach(btn=>btn.addEventListener('click',()=>{
  visit.value=btn.dataset.visit||'Checkup & cleaning';
  time.selectedIndex=0;
  result.textContent='';
  result.hidden=true;
  dialog.showModal();
  visit.focus();
}));
document.querySelector('#booking-form').addEventListener('submit',e=>{
  e.preventDefault();
  result.textContent='Preview: '+visit.value+' · '+time.value+'. Nothing was sent or booked.';
  result.hidden=false;
  result.focus();
});

const newsletter=document.querySelector('#newsletter-form');
newsletter?.addEventListener('submit', event=>{
  event.preventDefault();
  const status=document.querySelector('#newsletter-status');
  status.textContent='That’s how signup would look. No email was sent or saved.';
  status.hidden=false;
  newsletter.reset();
});
