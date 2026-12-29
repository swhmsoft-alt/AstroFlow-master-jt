/**
 * inquiry.ts — single source of truth for the inquiry (RFQ) module.
 *
 * The HTML forms read these values through their own `data-*` attributes, which
 * each mounting component spreads from this object — so there is exactly one
 * place to change the endpoint / limits / fallback mailbox.
 *
 * `endpoint === ''` is a LEGAL state: the client then degrades to a mailto:
 * hand-off instead of firing a request, so a page can ship before the backend.
 * Never substitute a placeholder URL for an empty endpoint.
 *
 * The server side mirrors these numbers:
 *   maxAttachmentMb ↔ submit-inquiry.php  MAX_FILE_BYTES   (25 MB)
 *   maxTotalMb      ↔ submit-inquiry.php  MAX_TOTAL_BYTES  (30 MB)
 *   post_max_size   ↔ public/.htaccess    php_value post_max_size 32M
 * Changing one without the others makes large uploads fail silently.
 */
export const INQUIRY = {
  /** Same-origin endpoint for plain-text submissions (application/json). */
  endpoint: '/api/submit-inquiry.php',
  /** Same endpoint for attachment submissions (multipart/form-data). */
  uploadEndpoint: '/api/submit-inquiry.php',
  /** Single attachment ceiling in MB. */
  maxAttachmentMb: 25,
  /** Cumulative ceiling for one submission in MB. */
  maxTotalMb: 30,
  /** Fallback mailbox shown in errors, the attachment note and mailto links. */
  fallbackEmail: 'info@bozemetal.com',
  /** Honeypot field name — humans never fill it. Must match the server check. */
  trapField: 'website',
  /** `accept` attribute for the file input — mirrors ALLOWED_EXT in the endpoint. */
  accept:
    '.pdf,.csv,.txt,.xls,.xlsx,.ods,.step,.stp,.iges,.igs,.dwg,.dxf,.zip,.jpg,.jpeg,.png',
} as const;
