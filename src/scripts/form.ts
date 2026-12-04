/**
 * Contact form. With PUBLIC_FORM_ENDPOINT set it POSTs JSON there and shows success
 * only on a 2xx response. Without it, it opens the visitor's email app with the
 * message prefilled and says so plainly. It never reports a send that did not happen.
 */
type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const messages: Record<string, (el: Field) => string | null> = {
  name: (el) => (el.value.trim() ? null : 'Enter your name.'),
  email: (el) => {
    const v = el.value.trim();
    if (!v) return 'Enter your work email.';
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? null : 'Enter an email address like name@company.com.';
  },
  company: (el) => (el.value.trim() ? null : 'Enter your company or organization.'),
  inquiry: (el) => (el.value ? null : 'Choose what your message is about.'),
  message: (el) => {
    const n = el.value.trim().length;
    if (!n) return 'Write a message.';
    return n < 20 ? `Add a little more detail: at least 20 characters (${n} so far).` : null;
  },
  consent: (el) => ((el as HTMLInputElement).checked ? null : 'Tick the box so we can reply to you.'),
};

export function initContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;
  const endpoint = form.dataset.endpoint ?? '';
  const email = form.dataset.email ?? '';
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const label = form.querySelector<HTMLElement>('[data-submit-label]')!;
  const fields = Object.keys(messages).map((n) => form.elements.namedItem(n) as Field);

  // Prefill the inquiry type from ?inquiry=... (product pages link here with it).
  const pre = new URLSearchParams(location.search).get('inquiry');
  const select = form.elements.namedItem('inquiry') as HTMLSelectElement;
  if (pre && [...select.options].some((o) => o.value === pre)) select.value = pre;

  const check = (el: Field) => {
    const msg = messages[el.name](el);
    const err = document.getElementById(`${el.id}-err`);
    if (err) err.textContent = msg ?? '';
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  };
  fields.forEach((el) => {
    el.addEventListener('blur', () => { if (el.getAttribute('aria-invalid') !== null || el.value) check(el); });
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); });
    el.addEventListener('change', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); });
  });

  const show = (kind: 'success' | 'error' | 'info', html: string) => {
    status.hidden = false;
    status.dataset.kind = kind;
    status.innerHTML = html;
  };
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const results = fields.map(check);
    if (results.includes(false)) {
      fields[results.indexOf(false)].focus();
      return;
    }
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.website) return; // honeypot filled: silently drop
    delete data.website;
    const inquiryLabel = select.selectedOptions[0]?.textContent ?? data.inquiry;

    if (!endpoint) {
      const subject = `${inquiryLabel}: inquiry from ${data.company}`;
      const body = `${data.message}\n\n${data.name}\n${data.company}\n${data.email}`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      show('info', `<strong>Your email app should now open with the message filled in.</strong>It is not sent until you press send there. If nothing opened, write to <a href="mailto:${esc(email)}">${esc(email)}</a>.`);
      return;
    }

    submit.setAttribute('aria-busy', 'true');
    submit.disabled = true;
    const original = label.textContent;
    label.textContent = 'Sending…';
    status.hidden = true;
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, inquiry: inquiryLabel, consent: true }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      fields.forEach((el) => el.removeAttribute('aria-invalid'));
      show('success', `<strong>Thank you, your message has been sent.</strong>We will reply to ${esc(data.email)}.`);
    } catch {
      show('error', `<strong>Your message could not be sent.</strong>Nothing was lost: your text is still in the form. Try again, or write to <a href="mailto:${esc(email)}">${esc(email)}</a>.`);
    } finally {
      submit.removeAttribute('aria-busy');
      submit.disabled = false;
      label.textContent = original;
    }
  });
}
