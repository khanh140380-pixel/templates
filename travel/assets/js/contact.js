(() => {
  const year = document.getElementById('currentYear');
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById('contactForm');
  if (!form) return;
  const controls = {
    name: {input: document.getElementById('contactName'), error: document.getElementById('contactNameError')},
    email: {input: document.getElementById('contactEmail'), error: document.getElementById('contactEmailError')},
    message: {input: document.getElementById('contactMessage'), error: document.getElementById('contactMessageError')},
    consent: {input: document.getElementById('contactConsent'), error: document.getElementById('contactConsentError')}
  };
  const status = document.getElementById('formStatus');
  const clearError = control => { control.error.textContent = ''; control.input.removeAttribute('aria-invalid'); };
  const setError = (control, message) => { control.error.textContent = message; control.input.setAttribute('aria-invalid', 'true'); };
  Object.values(controls).forEach(control => control.input.addEventListener('input', () => clearError(control)));

  form.addEventListener('submit', event => {
    event.preventDefault();
    Object.values(controls).forEach(clearError);
    status.textContent = '';
    const problems = [];
    if (!controls.name.input.value.trim()) { setError(controls.name, 'Enter your name.'); problems.push(controls.name.input); }
    const email = controls.email.input.value.trim();
    if (!email) { setError(controls.email, 'Enter your email address.'); problems.push(controls.email.input); }
    else if (!controls.email.input.checkValidity()) { setError(controls.email, 'Enter a valid email address.'); problems.push(controls.email.input); }
    if (!controls.message.input.value.trim()) { setError(controls.message, 'Write a message for our team.'); problems.push(controls.message.input); }
    if (!controls.consent.input.checked) { setError(controls.consent, 'Please agree so the team can respond to your enquiry.'); problems.push(controls.consent.input); }
    if (problems.length) { problems[0].focus(); return; }
    status.textContent = 'Your details are complete. This static page does not send or store your message.';
  });
})();
