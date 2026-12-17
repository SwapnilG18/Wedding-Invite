const openButton = document.querySelector('#openInvite');
const invitation = document.querySelector('#invitation');
const audio = document.querySelector('#weddingAudio');
const musicButton = document.querySelector('#musicButton');
let playing = false;
let fadeFrame = null;

function fadeTo(target, duration = 2600) {
  if (fadeFrame) cancelAnimationFrame(fadeFrame);
  const startVolume = audio.volume;
  const start = performance.now();
  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    audio.volume = startVolume + (target - startVolume) * progress;
    if (progress < 1) fadeFrame = requestAnimationFrame(tick);
    else fadeFrame = null;
  };
  fadeFrame = requestAnimationFrame(tick);
}

async function startMusic() {
  try {
    audio.volume = 0;
    await audio.play();
    playing = true;
    musicButton.classList.add('playing');
    musicButton.setAttribute('aria-label', 'Pause wedding music');
    fadeTo(0.55);
  } catch (error) {
    console.warn('Wedding music could not start. Add public/music/wedding-instrumental.mp3.', error);
    musicButton.classList.add('music-unavailable');
    musicButton.title = 'Add your licensed MP3 at public/music/wedding-instrumental.mp3';
  }
}

openButton.addEventListener('click', async () => {
  if (!invitation.classList.contains('unlocked')) {
    invitation.classList.remove('locked');
    invitation.classList.add('unlocked');
    openButton.classList.add('opened');
    openButton.innerHTML = 'Invitation Opened <span>♡</span>';
    document.querySelector('#scrollHint').textContent = 'Scroll down to explore our celebration';
    await startMusic(); // Starts directly from the guest's tap for mobile browser compatibility.
    setTimeout(() => invitation.scrollIntoView({ behavior: 'smooth' }), 450);
  } else {
    invitation.scrollIntoView({ behavior: 'smooth' });
  }
});

musicButton.addEventListener('click', async () => {
  if (!playing) {
    await startMusic();
  } else {
    if (fadeFrame) cancelAnimationFrame(fadeFrame);
    fadeTo(0, 700);
    setTimeout(() => {
      audio.pause();
      playing = false;
      musicButton.classList.remove('playing');
      musicButton.setAttribute('aria-label', 'Play wedding music');
    }, 720);
  }
});

const weddingTime = new Date('2026-12-28T11:10:00+05:30').getTime();
function updateCountdown() {
  let remaining = Math.max(0, weddingTime - Date.now());
  const d = Math.floor(remaining / 86400000); remaining %= 86400000;
  const h = Math.floor(remaining / 3600000); remaining %= 3600000;
  const m = Math.floor(remaining / 60000); remaining %= 60000;
  const s = Math.floor(remaining / 1000);
  document.querySelector('#days').textContent = String(d).padStart(3, '0');
  document.querySelector('#hours').textContent = String(h).padStart(2, '0');
  document.querySelector('#minutes').textContent = String(m).padStart(2, '0');
  document.querySelector('#seconds').textContent = String(s).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.event-card, .venue-card, .welcome, .countdown-section').forEach(el => observer.observe(el));

const petalLayer = document.querySelector('.petal-layer');
for (let i = 0; i < 16; i++) {
  const petal = document.createElement('span');
  petal.className = 'petal';
  petal.textContent = i % 2 ? '✿' : '❀';
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.animationDelay = `${Math.random() * 18}s`;
  petal.style.animationDuration = `${14 + Math.random() * 12}s`;
  petalLayer.appendChild(petal);
}
