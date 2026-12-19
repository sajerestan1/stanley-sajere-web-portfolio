'use strict';
(() => {
  const doc = document.documentElement;
  const query = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const key = 'buildforge-iron-grain-palette-v1';
  const themeButtons = all('[data-theme]');
  const applyTheme = theme => {
    const match = themeButtons.find(b => b.dataset.theme === theme);
    if (!match) return;
    doc.dataset.palette = theme;
    themeButtons.forEach(b => b.setAttribute('aria-pressed', String(b === match)));
  };
  try { applyTheme(localStorage.getItem(key) || 'moss'); } catch { applyTheme('moss'); }
  themeButtons.forEach(b => b.addEventListener('click', () => {
    applyTheme(b.dataset.theme); try { localStorage.setItem(key, b.dataset.theme); } catch {}
  }));
  query('.themes').hidden = false;
  const toggle = query('#nav-toggle'), nav = query('#nav');
  toggle.hidden = false;
  const openNav = state => { toggle.setAttribute('aria-expanded', String(state)); nav.dataset.open = String(state); };
  toggle.addEventListener('click', () => openNav(toggle.getAttribute('aria-expanded') === 'false'));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { openNav(false); toggle.focus(); }
  });
  const filters = query('.filters');
  if (filters) {
    const status = query('#gallery-status'), buttons = all('[data-filter]'), items = all('[data-category]');
    filters.hidden = false;
    const filter = (value, announce) => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === value)));
      let count = 0;
      items.forEach(item => { item.hidden = value !== 'all' && item.dataset.category !== value; if (!item.hidden) count++; });
      status.textContent = announce ? count + (count === 1 ? ' image shown' : ' images shown') : '';
    };
    buttons.forEach(b => b.addEventListener('click', () => filter(b.dataset.filter, true)));
    const lightbox = query('#lightbox');
    let opener;
    all('.gallery-open').forEach(a => a.addEventListener('click', e => {
      if (typeof lightbox.showModal !== 'function' || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); opener = a;
      query('#lightbox-title').textContent = a.dataset.title;
      const image = query('#lightbox-image');
      image.src = a.getAttribute('href');
      image.alt = a.querySelector('img').alt;
      lightbox.showModal();
    }));
    lightbox.addEventListener('close', () => opener?.focus());
  }
  const form = query('#booking-form');
  if (!form) return;
  const numberValue = window.IRON_SETTINGS?.whatsapp ?? '';
  const number = /^[1-9][0-9]{7,14}$/.test(numberValue) ? numberValue : '';
  const service = query('#service'), name = query('#customer'), day = query('#day');
  const result = query('#result'), send = query('#whatsapp');
  const preset = new URLSearchParams(location.search).get('service');
  if ([...service.options].some(option => option.value && option.value === preset)) service.value = preset;
  const now = new Date();
  day.min = [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
  query('#booking-button').disabled = false;
  if (number) query('#mode').textContent = 'WHATSAPP · REVIEW BEFORE SENDING';
  const reset = () => { name.setCustomValidity(''); result.hidden = true; send.hidden = true; send.removeAttribute('href'); };
  form.addEventListener('input',reset); form.addEventListener('change',reset);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const customer = name.value.trim();
    if (!customer) { name.setCustomValidity('Please enter your first name.'); }
    if (!form.reportValidity()) return;
    const selection = service.options[service.selectedIndex].text;
    const time = query('#time').value, note = query('#note').value.trim();
    const message = 'Hello, I’m ' + customer + '. I’d like to request ' + selection + ' on ' + day.value + (time ? ' (' + time + ')' : '') + '.' + (note ? ' Note: ' + note : '');
    query('#result-copy').textContent = message + (number ? ' Review this message before sending it in WhatsApp.' : ' Demo only. Nothing was sent or booked.');
    if (number) { send.href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(message); send.hidden = false; }
    result.hidden = false;
  });
})();
