/* The Kins products menu, copied from Kinsmusic (kinsppl/music: kins-switcher.tsx, bottom-sheet.tsx, glass.ts).
   The Kinshop logo sits in the dark glass pill, top left, with a chevron.
   Phones: a dark glass sheet from the bottom. 768px and wider: a dropdown under the pill.
   Every Kins site leaves itself out: Kinsmusic shows Kinshop, Kinshop shows Kinsmusic in its place. */
{
const PRODUCTS = [
  { name: 'Kinsppl', href: 'https://kinsppl.com/' },
  { name: 'Kinsmusic', href: 'https://music.kinsppl.com/' },
  { name: 'Kinsocial', href: 'https://social.kinsppl.com/' },
  { name: 'Kinspuzzle', href: 'https://puzzle.kinsppl.com/' },
  { name: 'Kinscoin', href: 'https://coin.kinsppl.com/' },
];
/* Stand-in shapes until the real 3D logos arrive: the same set as Kinsmusic and Kinspuzzle. */
const ball = (id, cx, cy, r, a, b) => `<defs><radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id})"/>`;
const grad = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
const SHAPES = {
  Kinsppl: ball('kp-a', 22, 24, 11, '#8fb2ff', '#1d3f9a') + ball('kp-b', 40, 27, 9, '#c3d4ff', '#3b62c4') + grad('kp-c', '#4f77e0', '#14307e') + '<path d="M6 54c0-10 7.5-17 16-17s16 7 16 17z" fill="url(#kp-c)"/><path d="M30 54c1-8 5.5-13.5 10-13.5S53 46 54 54z" fill="#5b80dc" opacity=".9"/>',
  Kinsocial: grad('ko-a', '#7fe0be', '#0f6e56') + '<path d="M30 8c13.8 0 24 8.7 24 20s-10.2 20-24 20c-2.6 0-5-.3-7.3-.9L12 53l2.6-10.2C9.4 39.2 6 34 6 28 6 16.7 16.2 8 30 8z" fill="url(#ko-a)"/><circle cx="20" cy="28" r="3.2" fill="#fff"/><circle cx="30" cy="28" r="3.2" fill="#fff"/><circle cx="40" cy="28" r="3.2" fill="#fff"/><ellipse cx="24" cy="16" rx="9" ry="3.5" fill="#fff" opacity=".35"/>',
  Kinspuzzle: grad('kz-a', '#b3adff', '#4a40b0') + '<path d="M10 18h12a6 6 0 1 1 12 0h12v12a6 6 0 1 1 0 12v12H10z" fill="url(#kz-a)" stroke="#3c3489" stroke-width="1" stroke-linejoin="round"/><path d="M14 22h8" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".45"/>',
  Kinscoin: grad('kc-a', '#b8730e', '#7a4806') + '<ellipse cx="30" cy="33" rx="23" ry="23" fill="url(#kc-a)"/>' + ball('kc-b', 30, 30, 23, '#ffe39a', '#d99a1e') + '<circle cx="30" cy="30" r="16.5" fill="none" stroke="#b9800f" stroke-width="2" opacity=".7"/><text x="30" y="37" text-anchor="middle" font-size="20" font-weight="700" fill="#a46a08" font-family="Georgia, serif">k</text>',
  Kinsmusic: grad('km-a', '#ffb48f', '#c93f17') + '<path d="M21 13.5a4 4 0 0 1 3.1-3.9l22-5A4 4 0 0 1 51 8.5V40h-7V20.5l-16 3.7V47h-7z" fill="url(#km-a)"/><path d="M26 14l19-4.3" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>' + ball('km-b', 18.5, 46, 9.5, '#ffc3a4', '#c93f17') + ball('km-c', 41.5, 39.5, 9.5, '#ffc3a4', '#c93f17'),
};
const ko = () => document.documentElement.lang !== 'en';
const grid = () => `<nav class="kins" aria-label="${ko() ? 'Kins 제품' : 'Kins products'}">${PRODUCTS.map(p => `<a href="${p.href}"><svg viewBox="0 0 60 60" aria-hidden="true">${SHAPES[p.name]}</svg><span>${p.name}</span></a>`).join('')}</nav>`;

const pill = document.getElementById('brand'), sheet = document.getElementById('kinsSheet'), drop = document.getElementById('kinsDrop'), wide = matchMedia('(min-width: 768px)');
const calmly = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const closeDrop = () => { drop.hidden = true; drop.innerHTML = ''; pill.setAttribute('aria-expanded', 'false') };
const closeSheet = () => sheet.open && sheet.close();
pill.addEventListener('click', e => {
  if (wide.matches) { if (!drop.hidden) return closeDrop(); const r = pill.getBoundingClientRect(); drop.style.top = r.bottom + 10 + 'px'; drop.style.left = r.left + 'px'; drop.innerHTML = grid(); drop.hidden = false; pill.setAttribute('aria-expanded', 'true'); return }
  sheet.querySelector('.kinsBody').innerHTML = grid();
  sheet.querySelector('.kinsEnd button').textContent = ko() ? '닫기' : 'Close';
  sheet.querySelector('.kinsTop button').ariaLabel = ko() ? '닫기' : 'Close';
  sheet.showModal(); sheet.focus({ preventScroll: true }); pill.setAttribute('aria-expanded', 'true');
  if (!calmly()) sheet.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }], { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
});
sheet.addEventListener('close', () => { sheet.querySelector('.kinsBody').innerHTML = ''; pill.setAttribute('aria-expanded', 'false') });
sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('[data-close]')) closeSheet() });
document.addEventListener('pointerdown', e => { if (!drop.hidden && !drop.contains(e.target) && !pill.contains(e.target)) closeDrop() });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !drop.hidden) closeDrop() });
wide.addEventListener('change', () => { closeDrop(); closeSheet() });

/* Drag the top of the sheet down to close it, like Kinsmusic. */
const top = sheet.querySelector('.kinsTop'); let drag = null;
const settle = (to, done) => { sheet.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)'; sheet.style.transform = to; setTimeout(() => { sheet.style.transition = ''; done && done(); sheet.style.transform = '' }, 230) };
top.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; drag = { y: e.clientY, t: performance.now(), dy: 0 }; try { top.setPointerCapture(e.pointerId) } catch {} });
top.addEventListener('pointermove', e => { if (!drag) return; drag.dy = Math.max(0, e.clientY - drag.y); sheet.style.transition = 'none'; sheet.style.transform = `translateY(${drag.dy}px)` });
top.addEventListener('pointerup', () => { if (!drag) return; const fast = drag.dy / Math.max(1, performance.now() - drag.t) > 0.5; const far = drag.dy > sheet.offsetHeight * 0.25; drag = null; if (fast || far) settle('translateY(100%)', closeSheet); else settle('translateY(0)') });
top.addEventListener('pointercancel', () => { drag = null; settle('translateY(0)') });
}
