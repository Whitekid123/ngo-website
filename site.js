const menuButton = document.querySelector('.menu-toggle');
const navigation = document.getElementById('site-nav');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
}

menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    setMenu(false);
    menuButton.focus();
  }
});

const enquiry = document.getElementById('enquiry-form');
if (enquiry) {
  const interest = enquiry.elements.interest;
  const requested = new URLSearchParams(location.search).get('interest');
  if (Array.from(interest.options).some((option) => option.value === requested)) {
    interest.value = requested;
  }

  enquiry.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = new FormData(enquiry);
    const text = [
      'Enquiry for Victoria Educational and Welfare Foundation', '',
      'Contact: ' + values.get('contact').trim(),
      'Email: ' + values.get('email').trim(),
      'Interest: ' + values.get('interest'), '',
      values.get('message').trim(), '',
    ].join('\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'VEWF-enquiry.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    document.getElementById('enquiry-status').textContent = 'Draft downloaded to your device.';
  });
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('scene-enter');
        observer.unobserve(entry.target);
      }
    }, { threshold: .23 });
    for (const title of document.querySelectorAll('.section-intro h2, .split-head h2, .get-home h2')) {
      observer.observe(title);
    }
  }
}

const sculpture = document.querySelector('.hero-art');
if (sculpture && !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
  const loadSculpture = () => import('./assets/threshold.js').catch(() => {});
  if ('IntersectionObserver' in window) {
    const nearViewport = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      nearViewport.disconnect();
      loadSculpture();
    }, { rootMargin: '220px' });
    nearViewport.observe(sculpture);
  } else {
    loadSculpture();
  }
}

const chapterControls = document.querySelector('.chapter-controls');
if (chapterControls) {
  const buttons = Array.from(chapterControls.querySelectorAll('[data-chapter-button]'));
  const photos = Array.from(document.querySelectorAll('[data-chapter-photo]'));
  const stories = Array.from(document.querySelectorAll('[data-chapter-story]'));
  let chapter = 'education';
  let request = 0;

  async function showChapter(next) {
    const requested = ++request;
    if (next === chapter) return;
    const incoming = photos.find((photo) => photo.dataset.chapterPhoto === next);
    const image = incoming.querySelector('img');
    image.loading = 'eager';
    try {
      await image.decode();
    } catch {
      // The selected story remains available if its photo cannot be decoded.
    }
    if (requested !== request) return;

    chapter = next;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.chapterButton === next));
    }
    for (const photo of photos) {
      const active = photo === incoming;
      photo.hidden = !active;
      photo.classList.toggle('chapter-enter', active);
    }
    for (const story of stories) {
      const active = story.dataset.chapterStory === next;
      story.hidden = !active;
      story.classList.toggle('chapter-enter', active);
    }
  }

  const cover = chapterControls.closest('.cinema');
  let start;
  cover.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  cover.addEventListener('touchend', e => {
    if (!start) return;
    const end = e.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(48, Math.abs(end.clientY - start.clientY) * 1.6)) {
      const index = buttons.findIndex(b => b.dataset.chapterButton === chapter);
      showChapter(buttons[(index - Math.sign(dx) + buttons.length) % buttons.length].dataset.chapterButton);
    }
    start = null;
  }, {passive:true});
  chapterControls.hidden = false;
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => showChapter(button.dataset.chapterButton));
    button.addEventListener('keydown', (event) => {
      const offset = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      if (!offset) return;
      event.preventDefault();
      const next = buttons[(index + offset + buttons.length) % buttons.length];
      next.focus();
      showChapter(next.dataset.chapterButton);
    });
  });
}

const orbit = document.querySelector('.orbit');
const reduceOrbitMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (orbit && !reduceOrbitMotion.matches) {
  const stage = orbit.querySelector('.orbit-stage');
  const sticky = orbit.querySelector('.orbit-sticky');
  const controls = orbit.querySelector('.orbit-switch');
  const links = Array.from(orbit.querySelectorAll('[data-orbit-choice]'));
  const action = orbit.querySelector('.orbit-open');
  const actionLabel = action.firstChild;
  let active = -1;
  let frame = 0;

  function measure() {
    const top = orbit.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(1, orbit.offsetHeight - sticky.offsetHeight);
    return { top, travel };
  }

  function renderOrbit() {
    frame = 0;
    const { top, travel } = measure();
    const percent = Math.min(1, Math.max(0, (window.scrollY - top) / travel));
    const position = percent * (links.length - 1);
    stage.style.setProperty('--orbit-rotation', -360 * position / links.length + 'deg');

    const selected = Math.round(position);
    if (selected !== active) {
      active = selected;
      const colour = getComputedStyle(stage.children[active]).getPropertyValue('--theme');
      orbit.style.setProperty('--chapter-ink', colour);
      const link = links[active];
      for (const item of links) {
        if (item === link) item.setAttribute('aria-current', 'true');
        else item.removeAttribute('aria-current');
      }
      action.href = link.href;
      actionLabel.textContent = 'Open ' + link.textContent;
      controls.querySelector('[data-orbit-step="-1"]').disabled = active === 0;
      controls.querySelector('[data-orbit-step="1"]').disabled = active === links.length - 1;
    }
  }

  function scheduleOrbit() {
    if (!frame) frame = requestAnimationFrame(renderOrbit);
  }

  function advance(direction) {
    const index = Math.max(0, Math.min(links.length - 1, active + direction));
    const { top, travel } = measure();
    window.scrollTo({ top: top + travel * index / (links.length - 1), behavior: 'smooth' });
  }

  orbit.classList.add('is-animated');
  action.hidden = false;
  controls.hidden = false;
  controls.addEventListener('click', (event) => {
    const button = event.target.closest('[data-orbit-step]');
    if (button) advance(Number(button.dataset.orbitStep));
  });
  window.addEventListener('scroll', scheduleOrbit, { passive: true });
  window.addEventListener('resize', scheduleOrbit);
  reduceOrbitMotion.addEventListener('change', (event) => {
    orbit.classList.toggle('is-animated', !event.matches);
    action.hidden = controls.hidden = event.matches;
    scheduleOrbit();
  });
  scheduleOrbit();
}

const cinema = document.querySelector('.cinema-image');
if (cinema && !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.preload = 'none';
  video.src = './assets/cinematic/courtyard.mp4';
  video.addEventListener('playing', () => cinema.classList.add('has-motion'), { once: true });
  video.addEventListener('ended', () => {
    cinema.classList.remove('has-motion');
    video.remove();
  }, { once: true });
  cinema.append(video);
  video.play().catch(() => video.remove());
}

// Reveal each spread once, keeping the document readable without scripting.
if (!reduceOrbitMotion.matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.add('in-view');
      reveal.unobserve(target);
    }
  }, {rootMargin:'0px 0px -4% 0px'});
  document.querySelectorAll('.project-photo, .project-text, .foundation-inner>div:first-child, .participate-grid>div, .catalogue-card, .related-card, .mission-grid section, .pilot-grid>div, .plan-core>div, .resource-entry, .involvement-grid article, .orbit-head h2').forEach(item=>reveal.observe(item));
}

const filterBar = document.querySelector('.directory-filter');
if (filterBar) {
  const grid = document.querySelector('.catalogue-grid');
  filterBar.hidden = false;
  filterBar.addEventListener('click', event => {
    const choice = event.target.closest('button');
    if (!choice) return;
    const focus = choice.dataset.focus;
    for (const button of filterBar.children) {
      button.setAttribute('aria-pressed', String(choice === button));
    }
    grid.classList.toggle('filtered', Boolean(focus));
    for (const card of grid.children) {
      card.hidden = Boolean(focus) && !card.dataset.focuses.split(' ').includes(focus);
    }
  });
}
