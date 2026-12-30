// Dil düğmesi ve yalnız ekranda görünürken oynayan videolar.
const kok = document.documentElement;
document.getElementById('dil').addEventListener('click', () => {
  const d = kok.dataset.dil === 'tr' ? 'en' : 'tr';
  kok.lang = kok.dataset.dil = d;
  try { localStorage.dil = d; } catch {}
});

const videolar = document.querySelectorAll('video');
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  videolar.forEach((v) => { if (!v.closest('a')) v.controls = true; });
} else {
  const goz = new IntersectionObserver((l) => l.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) target.play().catch(() => {});
    else target.pause();
  }), { threshold: 0.35 });
  videolar.forEach((v) => goz.observe(v));
}
