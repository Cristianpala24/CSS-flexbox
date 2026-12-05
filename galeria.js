'use strict';
const galeria = document.querySelector('.gallery');
const visor = document.getElementById('visor');
galeria.addEventListener('click', (e) => {
  const img = e.target.closest('button')?.querySelector('img');
  if (!img) return;
  Object.assign(visor.querySelector('img'), { src: img.src, alt: img.alt });
  visor.showModal();
});
visor.addEventListener('click', (e) => { if (e.target === visor) visor.close(); });
document.querySelectorAll('[data-prop]').forEach((c) => c.addEventListener('input', () => {
  galeria.style[c.dataset.prop] = c.dataset.prop === 'gap' ? `${c.value}px` : c.value;
}));
