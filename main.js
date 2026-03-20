/* ── Music & Splash ── */
const audio     = document.getElementById('bgMusic');
const btn       = document.getElementById('musicBtn');
const iconPlay  = document.getElementById('iconPlay');
const iconPause = document.getElementById('iconPause');

function setIcons(playing) {
  iconPlay.style.display  = playing ? 'none'  : 'block';
  iconPause.style.display = playing ? 'block' : 'none';
}

function enterSite() {
  /* start music on user gesture — guaranteed to work */
  audio.volume = 0.45;
  audio.play().then(() => setIcons(true)).catch(() => setIcons(false));
  /* hide splash with fade */
  document.getElementById('splash').classList.add('hidden');
  /* remove from DOM after transition */
  setTimeout(() => {
    const s = document.getElementById('splash');
    if (s) s.remove();
  }, 1000);
}

/* pause/play button in top-right corner */
btn.addEventListener('click', e => {
  e.stopPropagation();
  if (audio.paused) { audio.play().then(() => setIcons(true)); }
  else              { audio.pause(); setIcons(false); }
});

/* ── Countdown ── */
const weddingDate = new Date('2026-11-15T17:00:00');
function tick() {
  const diff = weddingDate - new Date();
  if (diff <= 0) {
    ['cd-d','cd-h','cd-m','cd-s'].forEach(id => document.getElementById(id).textContent = '00');
    return;
  }
  document.getElementById('cd-d').textContent = String(Math.floor(diff / 86400000)).padStart(2,'0');
  document.getElementById('cd-h').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2,'0');
  document.getElementById('cd-m').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2,'0');
  document.getElementById('cd-s').textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2,'0');
}
tick();
setInterval(tick, 1000);

/* ── Fade-in on scroll ── */
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));