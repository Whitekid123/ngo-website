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
