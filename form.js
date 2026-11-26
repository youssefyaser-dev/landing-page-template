// Client-side validation for the contact form. Hook up sending (email service, form backend) where marked.
function validate(values) {
  const errors = {};
  if (!values.name || !values.name.trim()) errors.name = 'Enter your name';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email || '')) errors.email = 'Enter a valid email';
  if (!values.message || values.message.trim().length < 10) errors.message = 'Message must be at least 10 characters';
  return errors;
}

if (typeof document !== 'undefined') {
  document.getElementById('form').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, values = Object.fromEntries(new FormData(f));
    const errors = validate(values);
    for (const el of f.elements) el.classList && el.classList.toggle('bad', !!errors[el.name]);
    const status = document.getElementById('status');
    if (Object.keys(errors).length) { status.textContent = Object.values(errors)[0]; return; }
    // Send `values` to your backend or form service here.
    status.textContent = 'Form is valid. Connect a backend to send it.';
  });
}
if (typeof module !== 'undefined') module.exports = { validate };
