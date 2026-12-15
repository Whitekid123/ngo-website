(() => {
  const form = document.getElementById('local-draft');
  const interest = form.elements.interest;
  const status = document.getElementById('enquiry-status');
  const requested = new URLSearchParams(location.search).get('interest');
  if ([...interest.options].some(option => option.value === requested)) interest.value = requested;

  function updateDraft() {
    const volunteer = interest.value === 'Volunteering';
    const partner = interest.value === 'Grants and partnerships';
    const kind = partner ? 'partnership' : volunteer ? 'volunteer' : 'general';
    for (const group of form.querySelectorAll('[data-kind]')) {
      group.hidden = group.disabled = group.dataset.kind !== kind;
    }
    document.getElementById('draft-title').textContent = partner ? 'Partner with us.' : volunteer ? 'Volunteer with us.' : 'Enquiry draft.';
    document.getElementById('name-label').textContent = partner ? 'Representative name' : 'Full name';
    document.getElementById('email-label').textContent = partner ? 'Work email' : 'Email';
    document.getElementById('draft-note').textContent = volunteer
      ? 'This is an expression of interest. Leave out identity documents, references and children’s details.'
      : partner ? 'A short outline is enough. Leave out private records and financial details.'
      : 'Please leave out identity numbers, medical details and children’s names.';
    status.textContent = '';
  }

  form.addEventListener('input', event => {
    status.textContent = '';
    event.target.setCustomValidity('');
  });
  interest.addEventListener('change', updateDraft);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const lines = ['Draft for Victoria Educational and Welfare Foundation', ''];
    for (const field of form.querySelectorAll('input,select,textarea')) {
      if (field.matches(':disabled')) continue;
      const value = field.value.trim();
      if (field.required && !value) {
        field.setCustomValidity('Please enter more than spaces.');
        field.reportValidity();
        return;
      }
      if (!value) continue;
      const label = field === interest ? 'Enquiry type' : field.labels[0].innerText.trim();
      lines.push(label, field.type === 'checkbox' ? 'Agreed' : value, '');
    }
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([lines.join('\n')], {type:'text/plain;charset=utf-8'}));
    link.download = 'VEWF-' + form.querySelector('[data-kind]:not([hidden])').dataset.kind + '-draft.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    status.textContent = 'Download requested. Check your downloads folder. Nothing has been sent to VEWF.';
  });
  updateDraft();
  document.getElementById('draft-fields').disabled = false;
  form.hidden = false;
})();
