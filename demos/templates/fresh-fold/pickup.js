'use strict';
const form=document.querySelector('#form'), service=document.querySelector('#service'), day=document.querySelector('#day'), area=document.querySelector('#area'), out=document.querySelector('#result');
const now=new Date(), part=n=>String(n).padStart(2,'0');
day.min=[now.getFullYear(),part(now.getMonth()+1),part(now.getDate())].join('-');
document.querySelector('#submit').disabled=false;
const reset=()=>{out.hidden=true;out.textContent='';};
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{service.value=link.dataset.service;reset();}));
form.addEventListener('input',reset);
form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;out.hidden=false;out.textContent=service.value+' in '+area.value+' on '+day.value+'. Preview only; nothing was sent.';});
