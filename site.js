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

if (document.querySelector('.hero-art') && !matchMedia('(prefers-reduced-motion: reduce)').matches
    && !navigator.connection?.saveData) {
  import('./assets/threshold.js').catch(() => {});
}
