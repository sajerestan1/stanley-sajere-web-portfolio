'use strict';
(() => {
  const controls = [...document.querySelectorAll('.palette button')];
  const allowed = new Set(controls.map(button => button.dataset.skin));
  const key = 'buildforge:fresh-fold:palette';
  const apply = skin => {
    if (!allowed.has(skin)) skin = 'metro';
    document.documentElement.dataset.skin = skin;
    controls.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.skin === skin)));
  };
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  apply(saved);
  controls.forEach(button => button.addEventListener('click', () => {
    apply(button.dataset.skin);
    try { localStorage.setItem(key, button.dataset.skin); } catch {}
  }));
})();
