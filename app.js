'use strict';
const exercises = ['focus', 'errors', 'contrast'];
const lookup = id => document.getElementById(id);
function showExercise(moveFocus = false) {
  const requested = location.hash.slice(1);
  const current = exercises.includes(requested) ? requested : 'focus';
  for (const name of exercises) {
    lookup(name).hidden = name !== current;
    const link = document.querySelector('[data-target="' + name + '"]');
    if (name === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  if (moveFocus && exercises.includes(requested)) lookup(current + '-title').focus();
}
showExercise();
window.addEventListener('hashchange', () => showExercise(true));
for (const link of document.querySelectorAll('[data-target]')) {
  link.addEventListener('click', () => {
    if (location.hash === '#' + link.dataset.target) lookup(link.dataset.target + '-title').focus();
  });
}
const launcher = lookup('launcher'), modal = lookup('notes-dialog'), trace = lookup('focus-trace');
launcher.addEventListener('click', () => { modal.returnValue = ''; modal.showModal(); });
lookup('close-notes').addEventListener('click', () => modal.close());
lookup('save-notes').addEventListener('click', () => modal.close('finished'));
modal.addEventListener('close', () => {
  launcher.focus();
  trace.textContent = modal.returnValue === 'finished' ? 'Exercise finished · focus returned to the launcher.' : 'Dialog closed · focus returned to the launcher.';
});
modal.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const first = lookup('close-notes'), last = lookup('save-notes');
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});
const form = lookup('practice-form'), email = lookup('practice-email'), summary = lookup('error-summary'), errorLine = lookup('email-error'), errorLink = lookup('error-link'), formStatus = lookup('form-status');
function clearError() {
  summary.hidden = true;
  errorLine.hidden = true;
  email.removeAttribute('aria-invalid');
  email.setAttribute('aria-describedby', 'email-hint');
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const message = email.validity.valueMissing ? 'Enter an email address.' : email.validity.typeMismatch ? 'Enter an email address in the format demo@example.com.' : '';
  if (message) {
    errorLine.textContent = message;
    errorLink.textContent = message;
    summary.hidden = false;
    errorLine.hidden = false;
    email.setAttribute('aria-invalid', 'true');
    email.setAttribute('aria-describedby', 'email-error email-hint');
    formStatus.textContent = 'Form not complete.';
    summary.focus();
  } else {
    clearError();
    formStatus.textContent = 'Form is valid. Nothing was sent or stored.';
  }
});
errorLink.addEventListener('click', event => { event.preventDefault(); email.focus(); });
lookup('fill-example').addEventListener('click', () => { email.value = 'demo@example.com'; email.focus(); });
const fg = lookup('fg'), bg = lookup('bg'), faint = lookup('faint'), strong = lookup('strong'), ratio = lookup('ratio');
function paint() {
  const pair = [fg.value, bg.value];
  const swatch = lookup('swatch');
  swatch.style.color = pair[0]; swatch.style.backgroundColor = pair[1];
  const value = LabContrast.contrast(...pair);
  ratio.textContent = value.toFixed(2) + ':1 · ' + (LabContrast.passesNormalText(value) ? 'Meets' : 'Below') + ' the AA threshold for normal text.';
  faint.setAttribute('aria-pressed', String(pair[0] === '#a29c92' && pair[1] === '#f7f4ed'));
  strong.setAttribute('aria-pressed', String(pair[0] === '#202a4b' && pair[1] === '#f7f4ed'));
}
faint.addEventListener('click', () => { fg.value = '#a29c92'; bg.value = '#f7f4ed'; paint(); });
strong.addEventListener('click', () => { fg.value = '#202a4b'; bg.value = '#f7f4ed'; paint(); });
fg.addEventListener('input', paint); bg.addEventListener('input', paint); paint();