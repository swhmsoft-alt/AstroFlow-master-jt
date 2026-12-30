/**
 * inquiry-client.ts — submission logic shared by EVERY inquiry form on the site.
 *
 * Why one shared binder instead of per-component handlers:
 *   the site has seven form mount points (RFQ card, three part landings, the
 *   eco-iteration capability page, and their home/landing/translation wrappers).
 *   Seven copies of the submit logic is how the previous setup drifted into
 *   "plain-text inquiries never actually arrived". One module, one behaviour.
 *
 * Transport (decided by the endpoint, not by the page):
 *   no attachment  → POST application/json      → INQUIRY.endpoint
 *   with attachment→ POST multipart/form-data   → INQUIRY.uploadEndpoint
 *                    field name MUST be attachment[]
 *   endpoint === ''→ mailto: hand-off (no request is fired)
 *
 * Contract with submit-inquiry.php: response keys ok / msg / id / files / mailed.
 * `files` is the number of attachments the server actually stored — if it is
 * lower than what the visitor picked, the submission is NOT successful.
 */

interface InquiryConfig {
  endpoint: string;
  uploadEndpoint: string;
  maxMb: number;
  maxTotalMb: number;
  fallbackEmail: string;
  trapField: string;
  source: string;
  pageUrl: string;
  productName: string;
}

interface InquiryResponse {
  ok?: boolean;
  msg?: string;
  id?: string;
  files?: number;
  mailed?: boolean;
}

/**
 * Hidden context fields written in the browser (SSG pages cannot know the real
 * URL / title / campaign at build time). Every form that carries these inputs
 * gets them stamped on load and again right before the payload is built.
 */
const CONTEXT_FIELDS = [
  'source_page_url',
  'source_page_title',
  'utm_source',
  'utm_medium',
  'utm_campaign',
] as const;

export function stampInquiryContext(form: HTMLFormElement): void {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams(window.location.search);
  const values: Record<string, string> = {
    source_page_url: window.location.href,
    source_page_title: document.title,
    utm_source: params.get('utm_source') ?? '',
    utm_medium: params.get('utm_medium') ?? '',
    utm_campaign: params.get('utm_campaign') ?? '',
  };
  for (const name of CONTEXT_FIELDS) {
    const field = form.elements.namedItem(name);
    if (field instanceof HTMLInputElement) field.value = values[name] ?? '';
  }
}

/** Registration hook used by every form component. */
export function bindInquiryForms(): void {
  const forms = Array.from(document.querySelectorAll<HTMLFormElement>('form[data-inquiry-form]'));
  forms.forEach((form) => {
    if (form.dataset.inquiryBound === '1') return;
    form.dataset.inquiryBound = '1';
    stampInquiryContext(form);
    form.addEventListener('submit', (event) => {
      void handleSubmit(event, form);
    });
  });
}

function readConfig(form: HTMLFormElement): InquiryConfig {
  const d = form.dataset;
  return {
    endpoint: d.endpoint ?? '',
    uploadEndpoint: d.uploadEndpoint ?? '',
    maxMb: Number(d.maxMb ?? '') > 0 ? Number(d.maxMb) : 25,
    maxTotalMb: Number(d.maxTotalMb ?? '') > 0 ? Number(d.maxTotalMb) : 30,
    fallbackEmail: d.fallbackEmail ?? 'info@bozemetal.com',
    trapField: d.trapField ?? '',
    source: d.source ?? 'unknown',
    pageUrl: d.pageUrl ?? (typeof window === 'undefined' ? '' : window.location.href),
    productName: d.productName ?? '',
  };
}

/** First non-empty value among the accepted field names. */
function fieldValue(data: FormData, ...names: string[]): string {
  for (const name of names) {
    const value = data.get(name);
    if (typeof value === 'string' && value.trim() !== '') return value.trim();
  }
  return '';
}

/** Error box lookup: inside the form first, then its siblings, then the card. */
function errorBox(form: HTMLFormElement): HTMLElement | null {
  return (
    form.querySelector<HTMLElement>('[data-inquiry-error]') ??
    form.parentElement?.querySelector<HTMLElement>('[data-inquiry-error]') ??
    form.closest('[data-inquiry-card]')?.querySelector<HTMLElement>('[data-inquiry-error]') ??
    null
  );
}

function showError(form: HTMLFormElement, message: string): void {
  const box = errorBox(form);
  if (!box) {
    window.alert(message);
    return;
  }
  box.textContent = message;
  box.classList.remove('hidden');
  box.style.display = '';
}

function clearError(form: HTMLFormElement): void {
  const box = errorBox(form);
  if (!box) return;
  box.textContent = '';
  box.classList.add('hidden');
}

/** Replace the form with a receipt card and fire the Ads conversion. */
function showReceipt(form: HTMLFormElement, reference: string, cfg: InquiryConfig): void {
  const host = form.parentElement ?? form;
  const previous = host.querySelector('[data-inquiry-receipt]');
  if (previous) previous.remove();

  const box = document.createElement('div');
  box.setAttribute('data-inquiry-receipt', '');
  box.setAttribute('role', 'status');
  box.className = 'rounded-xl border p-6';
  box.style.cssText =
    'border-color: color-mix(in srgb, var(--theme-primary) 30%, transparent);' +
    ' background: color-mix(in srgb, var(--theme-primary) 8%, var(--theme-bg));';

  const title = document.createElement('h3');
  title.className = 'text-lg font-bold';
  title.style.color = 'var(--theme-text)';
  title.textContent = 'Inquiry received';

  const body = document.createElement('p');
  body.className = 'mt-2 text-sm leading-relaxed';
  body.style.color = 'color-mix(in srgb, var(--theme-text) 70%, transparent)';
  body.textContent =
    'Thank you. Our engineering team will reply by e-mail within 24 hours.' +
    (reference ? ' Your reference: ' + reference + '.' : '');

  const help = document.createElement('p');
  help.className = 'mt-3 text-xs';
  help.style.color = 'color-mix(in srgb, var(--theme-text) 60%, transparent)';
  const link = document.createElement('a');
  link.href = 'mailto:' + cfg.fallbackEmail;
  link.className = 'font-semibold underline underline-offset-2';
  link.style.color = 'var(--theme-primary)';
  link.textContent = cfg.fallbackEmail;
  help.append('Need to add drawings? E-mail them to ', link);

  box.append(title, body, help);
  host.insertBefore(box, form);

  form.style.display = 'none';
  form.classList.add('hidden');
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  /* Google Ads conversion — same event the /thank-you/ page used to fire, but
   * now inline. BaseLayout exposes gtagReportConversion() site-wide (prod) and
   * it is consent-gated inside. */
  const w = window as unknown as { gtagReportConversion?: () => void };
  w.gtagReportConversion?.();
}

/** Files currently selected in the attachment input (current or legacy name). */
function collectFiles(form: HTMLFormElement): File[] {
  const current = form.querySelector<HTMLInputElement>('input[type="file"][name="attachment[]"]');
  if (current?.files && current.files.length > 0) return Array.from(current.files);
  const legacy = form.querySelector<HTMLInputElement>('input[type="file"][name="drawing_attachment"]');
  if (legacy?.files && legacy.files.length > 0) return Array.from(legacy.files);
  return [];
}

async function handleSubmit(event: SubmitEvent, form: HTMLFormElement): Promise<void> {
  event.preventDefault();
  if (form.dataset.inquirySending === '1') return;
  form.dataset.inquirySending = '1';
  clearError(form);

  const cfg = readConfig(form);
  /* Re-stamp so a URL / title change (or a client-side route) is never stale. */
  stampInquiryContext(form);
  const data = new FormData(form);
  const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const originalLabel = submitBtn ? submitBtn.textContent ?? '' : '';

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
  }

  try {
    /* Honeypot: behave like a success, but send nothing. Bots learn nothing. */
    if (cfg.trapField) {
      const trap = data.get(cfg.trapField);
      if (typeof trap === 'string' && trap.trim() !== '') {
        showReceipt(form, '', cfg);
        return;
      }
    }

    const email = fieldValue(data, 'email');
    const requirement = fieldValue(data, 'requirement', 'details');

    if (email === '') {
      showError(form, 'Please enter a work e-mail address so we can reply.');
      form.querySelector<HTMLInputElement>('input[name="email"]')?.focus();
      return;
    }
    if (requirement === '') {
      showError(form, 'Please describe the part, quantity and tolerance you need.');
      form.querySelector<HTMLTextAreaElement>('textarea')?.focus();
      return;
    }

    /* Every field the markup marks `required` must be filled. The forms carry
     * novalidate (so the browser's native bubble is replaced by a real message),
     * which makes this the only client-side gate for it. */
    const missing = Array.from(form.querySelectorAll<HTMLElement>('[required]')).find((field) => {
      if (field instanceof HTMLInputElement) {
        return field.type !== 'file' && field.value.trim() === '';
      }
      if (field instanceof HTMLTextAreaElement || field instanceof HTMLSelectElement) {
        return field.value.trim() === '';
      }
      return false;
    });
    if (missing) {
      showError(form, 'Please complete every required field before sending.');
      missing.focus();
      return;
    }

    const picked = collectFiles(form);
    const maxBytes = cfg.maxMb * 1024 * 1024;
    const maxTotalBytes = cfg.maxTotalMb * 1024 * 1024;

    /* Gate 1 — one file over the single-file ceiling. */
    const oversized = picked.find((file) => file.size > maxBytes);
    if (oversized) {
      showError(
        form,
        oversized.name + ' is larger than ' + cfg.maxMb + ' MB. Please send a smaller file or e-mail it to ' +
          cfg.fallbackEmail + '.',
      );
      return;
    }

    /* Gate 2 — cumulative size. post_max_size caps the whole POST body, and PHP
     * drops $_POST/$_FILES entirely when it is exceeded. */
    const totalBytes = picked.reduce((sum, file) => sum + file.size, 0);
    if (picked.length > 1 && totalBytes > maxTotalBytes) {
      showError(
        form,
        'The selected attachments total ' + (totalBytes / 1024 / 1024).toFixed(1) + ' MB, which exceeds the ' +
          cfg.maxTotalMb + ' MB limit for one submission. Please attach fewer files or e-mail them to ' +
          cfg.fallbackEmail + '.',
      );
      return;
    }

    /* Gate 3 — attachments picked but no storage endpoint configured. */
    if (picked.length > 0 && cfg.uploadEndpoint === '') {
      showError(
        form,
        'File upload is not available on this form. Please e-mail the attachment to ' + cfg.fallbackEmail + '.',
      );
      return;
    }

    const payload = {
      source: cfg.source,
      product: { name: cfg.productName, pageUrl: cfg.pageUrl },
      contact: {
        name: fieldValue(data, 'name'),
        email,
        company: fieldValue(data, 'company'),
        country: fieldValue(data, 'country'),
        phone: fieldValue(data, 'phone'),
      },
      requirement,
      quantity: fieldValue(data, 'quantity'),
      intent: fieldValue(data, 'intent'),
      material: fieldValue(data, 'material'),
      business_type: fieldValue(data, 'business_type'),
      part_category: fieldValue(data, 'part_category'),
      eco_control: fieldValue(data, 'eco_control'),
      anodizing_tolerance: fieldValue(data, 'anodizing_tolerance'),
      kitting: fieldValue(data, 'kitting'),
      pageUrl: cfg.pageUrl,
      source_page_url: fieldValue(data, 'source_page_url'),
      source_page_title: fieldValue(data, 'source_page_title'),
      utm_source: fieldValue(data, 'utm_source'),
      utm_medium: fieldValue(data, 'utm_medium'),
      utm_campaign: fieldValue(data, 'utm_campaign'),
    };

    /* ── Branch A: attachments → multipart ─────────────────────────────── */
    if (picked.length > 0) {
      const fd = new FormData();
      fd.append('source', payload.source);
      fd.append('name', payload.contact.name);
      fd.append('email', payload.contact.email);
      fd.append('phone', payload.contact.phone);
      fd.append('company', payload.contact.company);
      fd.append('country', payload.contact.country);
      fd.append('quantity', payload.quantity);
      fd.append('intent', payload.intent);
      fd.append('material', payload.material);
      fd.append('business_type', payload.business_type);
      fd.append('part_category', payload.part_category);
      fd.append('eco_control', payload.eco_control);
      fd.append('anodizing_tolerance', payload.anodizing_tolerance);
      fd.append('kitting', payload.kitting);
      fd.append('requirement', payload.requirement);
      fd.append('pageUrl', payload.pageUrl);
      fd.append('source_page_url', payload.source_page_url);
      fd.append('source_page_title', payload.source_page_title);
      fd.append('utm_source', payload.utm_source);
      fd.append('utm_medium', payload.utm_medium);
      fd.append('utm_campaign', payload.utm_campaign);
      fd.append('product', JSON.stringify(payload.product));
      if (cfg.trapField) fd.append(cfg.trapField, '');
      /* Field name MUST carry the brackets — PHP keeps only the last file otherwise. */
      picked.forEach((file) => fd.append('attachment[]', file));

      const res = await fetch(cfg.uploadEndpoint, { method: 'POST', body: fd });
      const body = (await res.json().catch(() => null)) as InquiryResponse | null;
      if (!res.ok) {
        throw new Error(String(body?.msg ?? 'HTTP ' + res.status));
      }

      const stored = typeof body?.files === 'number' ? body.files : picked.length;
      if (stored < picked.length) {
        throw new Error(
          'We received your message, but only ' + stored + ' of ' + picked.length +
            ' attachment(s) were stored. Please e-mail the remaining file to ' + cfg.fallbackEmail + '.',
        );
      }

      showReceipt(form, String(body?.id ?? ''), cfg);
      return;
    }

    /* ── Branch B: no endpoint configured → mailto hand-off ───────────── */
    if (cfg.endpoint === '') {
      const lines = [
        'Name: ' + payload.contact.name,
        'Company: ' + payload.contact.company,
        'E-mail: ' + payload.contact.email,
        'Phone: ' + payload.contact.phone,
        'Country: ' + payload.contact.country,
        'Quantity: ' + payload.quantity,
        'Page: ' + payload.pageUrl,
        '',
        payload.requirement,
      ].filter(Boolean);
      window.location.href =
        'mailto:' + cfg.fallbackEmail +
        '?subject=' + encodeURIComponent('Inquiry — ' + (cfg.productName || cfg.source)) +
        '&body=' + encodeURIComponent(lines.join('\n'));
      return;
    }

    /* ── Branch C: no attachments → JSON ──────────────────────────────── */
    const res = await fetch(cfg.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = (await res.json().catch(() => null)) as InquiryResponse | null;
    if (!res.ok) {
      throw new Error(String(body?.msg ?? 'HTTP ' + res.status));
    }
    showReceipt(form, String(body?.id ?? ''), cfg);
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'Network error';
    showError(form, 'Submission failed (' + detail + '). Please e-mail ' + cfg.fallbackEmail + ' instead.');
  } finally {
    delete form.dataset.inquirySending;
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  }
}


