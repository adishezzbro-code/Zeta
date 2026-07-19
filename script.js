const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const navLinks = [...document.querySelectorAll('.nav a')];
const sections = [...document.querySelectorAll('main[id], section[id]')];
const revealEls = [...document.querySelectorAll('.reveal')];
const pointerGlow = document.querySelector('.pointer-glow');
const magneticEls = document.querySelectorAll('.magnetic');
const copyBtn = document.getElementById('copy-ip');
const serverIp = document.getElementById('server-ip');
const toast = document.getElementById('toast');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12 });
revealEls.forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`;
  revealObserver.observe(el);
});

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  });
}, { rootMargin: '-32% 0px -52% 0px', threshold: 0 });
sections.forEach((section) => sectionObserver.observe(section));

let targetX = window.innerWidth / 2;
let targetY = window.innerHeight / 2;
let currentX = targetX;
let currentY = targetY;

window.addEventListener('pointermove', (event) => {
  targetX = event.clientX;
  targetY = event.clientY;
});

function animateGlow() {
  currentX += (targetX - currentX) * 0.14;
  currentY += (targetY - currentY) * 0.14;
  if (pointerGlow) {
    pointerGlow.style.transform = `translate(${currentX - 170}px, ${currentY - 170}px)`;
  }
  requestAnimationFrame(animateGlow);
}
animateGlow();

magneticEls.forEach((el) => {
  el.addEventListener('pointermove', (event) => {
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.09;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.09;
    el.style.transform = `translate(${x}px, ${y}px)`;
  });
  el.addEventListener('pointerleave', () => {
    el.style.transform = '';
  });
});

copyBtn?.addEventListener('click', async () => {
  const value = serverIp?.textContent?.trim() || 'zeta.mcserver.host';
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const range = document.createRange();
    range.selectNodeContents(serverIp);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    document.execCommand('copy');
    selection.removeAllRanges();
  }
  if (toast) {
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 1600);
  }
  if (copyBtn) {
    const old = copyBtn.textContent;
    copyBtn.textContent = 'Copied';
    setTimeout(() => { copyBtn.textContent = old; }, 1400);
  }
});
