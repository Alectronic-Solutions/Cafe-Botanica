/* Checks a form on send and writes what is wrong under each field, in words that stay put, can be
   zoomed and are read out with the field. Browser pop-up messages do none of that. */
type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function problem(el: Control): string {
  const v = el.validity;
  if (v.valueMissing) return el instanceof HTMLSelectElement ? 'Please choose one.' : 'Please fill this in.';
  if (v.typeMismatch) return 'That is not a full email address. It should look like name@example.com.';
  if (el instanceof HTMLInputElement && (v.rangeUnderflow || v.rangeOverflow || v.stepMismatch)) return `Please enter a whole number from ${el.min} to ${el.max}.`;
  return v.valid ? '' : 'Please check this.';
}

function mark(el: Control): boolean {
  const text = problem(el);
  const id = `${el.id}-error`;
  let note = document.getElementById(id);
  const said = (el.getAttribute('aria-describedby') ?? '').split(' ').filter((x) => x && x !== id);
  if (text) {
    if (!note) {
      note = document.createElement('p');
      note.id = id;
      note.className = 'field-error';
      el.after(note);
      el.addEventListener('input', () => mark(el));
    }
    note.textContent = text;
    el.setAttribute('aria-invalid', 'true');
    el.setAttribute('aria-describedby', [id, ...said].join(' '));
  } else {
    if (note) note.textContent = '';
    el.removeAttribute('aria-invalid');
    if (said.length) el.setAttribute('aria-describedby', said.join(' '));
    else el.removeAttribute('aria-describedby');
  }
  return !text;
}

/** True when every field is fine. Otherwise the focus goes to the first one that needs work. */
export function checkFields(form: HTMLFormElement): boolean {
  const fields = [...form.elements].filter((el): el is Control => /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) && Boolean(el.id));
  const wrong = fields.filter((el) => !mark(el));
  wrong[0]?.focus();
  return wrong.length === 0;
}
