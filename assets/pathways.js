(() => {
  const local = document.querySelector('.local-time');
  if (local) {
    const clock = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    });
    const tick = () => {
      const time = clock.format(new Date());
      const [hour,minute] = time.split(':').map(Number);
      local.querySelector('time').textContent = time;
      local.style.setProperty('--hour', (hour * 30 + minute / 2) + 'deg');
      local.style.setProperty('--minute', minute * 6 + 'deg');
    };
    tick();
    local.hidden = false;
    setInterval(tick, 15000);
  }
  if (navigator.clipboard?.writeText) {
    for (const row of document.querySelectorAll('.channel')) {
      const anchor = row.querySelector('a');
      const label = anchor.querySelector('b').textContent;
      if (label === 'LinkedIn') continue;
      const copy = document.createElement('button');
      const reset = () => {
        copy.textContent = 'Copy';
        copy.setAttribute('aria-label', 'Copy ' + (label === 'Email' ? 'email address' : label === 'Call' ? 'phone number' : 'WhatsApp number'));
      };
      reset();
      copy.type = 'button';
      copy.setAttribute('aria-live', 'polite');
      let delay;
      copy.addEventListener('click', async () => {
        const value = anchor.querySelector('span');
        try {
          await navigator.clipboard.writeText(value.textContent);
          copy.textContent = 'Copied';
        } catch {
          const range = document.createRange();
          range.selectNodeContents(value);
          const selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
          copy.textContent = 'Selected';
        }
        copy.setAttribute('aria-label', copy.textContent);
        clearTimeout(delay);
        delay = setTimeout(reset, 2500);
      });
      row.append(copy);
    }
  }
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-seen');
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll('.path-frame,.approach li,.channel').forEach(item => observer.observe(item));
  }
})();
