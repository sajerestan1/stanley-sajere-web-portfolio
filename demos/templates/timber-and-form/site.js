'use strict';
const form = document.querySelector('#brief');
const summary = document.querySelector('#summary');
const piece = document.querySelector('#piece');
document.querySelector('#preview').disabled = false;
document.querySelectorAll('[data-piece]').forEach(link => link.addEventListener('click', () => { piece.value = link.dataset.piece; summary.hidden = true; }));
form.addEventListener('input', () => { summary.hidden = true; });
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const size = form.elements.size.value.trim();
  if (!size) { summary.textContent = 'Enter approximate dimensions to preview the request.'; }
  else {
    const details = form.elements.extra.value.trim();
    summary.textContent = 'Preview only. Project: ' + piece.value + '. Approximate dimensions: ' + size + (details ? '. Details: ' + details + '.' : '.') + ' Nothing was sent.';
  }
  summary.hidden = false;
});
const presets = [...document.querySelectorAll('[data-theme]')];
const paletteKey = 'buildforge:timber-form:palette';
function selectPalette(palette) {
  if (!presets.some(button => button.dataset.theme === palette)) return;
  document.documentElement.dataset.palette = palette;
  presets.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.theme === palette)));
}
try { selectPalette(localStorage.getItem(paletteKey) || 'walnut'); } catch { selectPalette('walnut'); }
presets.forEach(button => button.addEventListener('click', () => {
  selectPalette(button.dataset.theme);
  try { localStorage.setItem(paletteKey, button.dataset.theme); } catch {}
}));
