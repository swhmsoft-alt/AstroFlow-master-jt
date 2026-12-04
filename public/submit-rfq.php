<?php
/**
 * =============================================================================
 * submit-rfq.php — B2B RFQ handler for the Google Ads landing page
 * (/titanium-machining/).
 *
 * This file lives in /public so the Astro build copies it VERBATIM to the
 * deploy root (dist/submit-rfq.php) → upload that file to your cPanel
 * public_html folder alongside the compiled site.
 *
 * Flow:
 *   POST (multipart/form-data)
 *     → honeypot check (bots silently dropped)
 *     → sanitize + validate text fields (CR/LF stripped = header-injection safe)
 *     → whitelist file extension + size limit (25 MB max)
 *     → send email via native mail() with the 3D drawing attached
 *     → redirect to /thank-you/ (Google Ads conversion page)
 *
 * NOTE: if your host disables mail(), the script redirects back to
 * /titanium-machining/?rfq=error and the landing page shows a retry banner —
 * swap to PHPMailer/SMTP in that case.
 * =============================================================================
 */

// ─────────────────────────────────────────────────────────────────────────────
// 1. CONFIGURATION — RFQ emails are sent to this address
// ─────────────────────────────────────────────────────────────────────────────
$to          = 'info@bozemetal.com';
$fromName    = 'Titanium Machining RFQ';
// IMPORTANT: sender must use a domain whose SPF authorizes this server.
// bozemetal.com SPF includes the server IP (+ip4:40.160.1.205);
// cnc.bozemetal.com has NO SPF → NetEase (163 enterprise) drops the mail.
$fromEmail   = 'no-reply@bozemetal.com';
$maxFileSize = 25 * 1024 * 1024; // 25 MB
$allowedExt  = array('step', 'stp', 'igs', 'iges', 'pdf', 'zip');

// ─────────────────────────────────────────────────────────────────────────────
// 2. HONEYPOT — bots fill hidden fields; humans don't → silently drop
// ─────────────────────────────────────────────────────────────────────────────
if (!empty($_POST['bot-field'])) {
    http_response_code(200);
    exit;
}

// ─────────────────────────────────────────────────────────────────────────────
// 2b. RETURN PATH — where a validation error redirects the visitor
// ─────────────────────────────────────────────────────────────────────────────
// Same-origin return path. Only paths starting with '/' and NOT '//' are
// accepted (blocks protocol-relative / open redirect). The default keeps the
// historic Google Ads landing page behaviour for every pre-existing form.
$return_to = trim($_POST['return_to'] ?? '');
if ($return_to === '' || $return_to[0] !== '/' || substr($return_to, 0, 2) === '//' || strpos($return_to, "\n") !== false || strpos($return_to, "\r") !== false) {
    $return_to = '/titanium-machining/';
}
$error_url = $return_to . (strpos($return_to, '?') === false ? '?' : '&') . 'rfq=error';

// ─────────────────────────────────────────────────────────────────────────────
// 3. COLLECT + SANITIZE TEXT FIELDS (CR/LF stripped to prevent header injection)
// ─────────────────────────────────────────────────────────────────────────────
$name    = preg_replace('/[\r\n]+/', ' ', trim($_POST['name'] ?? ''));
$email   = preg_replace('/[\r\n]+/', '',  trim($_POST['email'] ?? ''));
$phone   = preg_replace('/[\r\n]+/', '',  trim($_POST['phone'] ?? ''));
$company = preg_replace('/[\r\n]+/', ' ', trim($_POST['company'] ?? ''));
$details = preg_replace('/[\r\n]+/', "\n", trim($_POST['details'] ?? ''));

if ($name === '' || $email === '' || $details === '') {
    header('Location: ' . $error_url);
    exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    header('Location: ' . $error_url);
    exit;
}
if (strlen($name) > 120 || strlen($phone) > 30 || strlen($details) > 5000) {
    header('Location: ' . $error_url);
    exit;
}

// ── Optional fields (Phase E / /capabilities/eco-iteration/) ───────────
//   Forwarded verbatim into the archive log + email body so the
//   engineering team sees ECO / anodizing-tolerance / kitting flags
//   without forcing the buyer to spell them out in `details`.
$quantity          = preg_replace('/[\r\n]+/', ' ', trim($_POST['quantity'] ?? ''));
$material          = preg_replace('/[\r\n]+/', ' ', trim($_POST['material'] ?? ''));
$eco_control       = trim($_POST['eco_control'] ?? '');
$anodizing_tolerance = trim($_POST['anodizing_tolerance'] ?? '');
$kitting           = trim($_POST['kitting'] ?? '');

// ── B2B OEM/ODM filters (2026-12-04, titanium RC parts vertical) ─────
// Optional fields. Purely additive: when absent (every pre-existing form)
// they resolve to '' and the archive / email body prints "Not specified",
// so no existing landing page behaviour changes.
$business_type  = preg_replace('/[\r\n]+/', ' ', trim($_POST['business_type'] ?? ''));
$part_category  = preg_replace('/[\r\n]+/', ' ', trim($_POST['part_category'] ?? ''));

$flagYes = function (string $v): string { return $v === 'yes' ? 'Yes' : 'Not requested'; };

// ─────────────────────────────────────────────────────────────────────────────
// 3b. SERVER-SIDE ARCHIVE — every valid inquiry is appended to
//     /rfq-inquiries.log (web root) so RFQs are never lost even if email
//     delivery is unreliable. Retrieve via FTP/cPanel → download the file.
//     (Append-log to web root is used because subdir creation is not
//     reliably writable on this host, while a root-level log is proven to be.)
// ─────────────────────────────────────────────────────────────────────────────
$archiveLog = __DIR__ . '/rfq-inquiries.log';
$archiveTxt  = "[RFQ " . date('Y-m-d H:i:s T') . " | IP " . ($_SERVER['REMOTE_ADDR'] ?? '') . "]\n";
$archiveTxt .= "Name:    $name\n";
$archiveTxt .= "Email:   $email\n";
$archiveTxt .= "Phone:   " . ($phone !== '' ? $phone : 'Not provided') . "\n";
$archiveTxt .= "Company: " . ($company !== '' ? $company : 'Not provided') . "\n\n";
$archiveTxt .= "Project Details:\n$details\n";
$archiveTxt .= "Quantity: "          . ($quantity          !== '' ? $quantity          : 'Not specified') . "\n";
$archiveTxt .= "Material: "          . ($material          !== '' ? $material          : 'Not specified') . "\n";
$archiveTxt .= "ECO Control: "       . $flagYes($eco_control)       . "\n";
$archiveTxt .= "Anodizing Tolerance: " . $flagYes($anodizing_tolerance) . "\n";
$archiveTxt .= "Kitting / Sub-Assembly: " . $flagYes($kitting)   . "\n";
$archiveTxt .= "Business Type: "      . ($business_type !== '' ? $business_type : 'Not specified') . "\n";
$archiveTxt .= "Part Category: "      . ($part_category !== '' ? $part_category : 'Not specified') . "\n";
$archiveTxt .= str_repeat('-', 40) . "\n";
@file_put_contents($archiveLog, $archiveTxt, FILE_APPEND);

// ─────────────────────────────────────────────────────────────────────────────
// 4. FILE UPLOAD — strict extension whitelist + size limit (25 MB)
// ─────────────────────────────────────────────────────────────────────────────
$attachment     = null;
$attachmentName = null;
$storedName     = '';

if (isset($_FILES['drawing_attachment']) && is_array($_FILES['drawing_attachment'])) {
    $file = $_FILES['drawing_attachment'];

    if ($file['error'] === UPLOAD_ERR_NO_FILE) {
        // input is marked required on the page; stay defensive if missing
    } elseif ($file['error'] !== UPLOAD_ERR_OK) {
        header('Location: ' . $error_url);
        exit;
    } else {
        if ($file['size'] <= 0 || $file['size'] > $maxFileSize) {
            header('Location: ' . $error_url);
            exit;
        }

        $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        if (!in_array($ext, $allowedExt, true)) {
            header('Location: ' . $error_url);
            exit;
        }

        // Use a known/registered MIME type for the attachment instead of the
        // generic application/octet-stream — enterprise mail gateways often
        // strip unknown-typed attachments.
        $mimeByExt = array(
            'step' => 'application/step',
            'stp'  => 'application/step',
            'igs'  => 'application/iges',
            'iges' => 'application/iges',
            'pdf'  => 'application/pdf',
            'zip'  => 'application/zip',
        );
        $attachMime = $mimeByExt[$ext] ?? 'application/octet-stream';

        // Reject executable / web-shell MIME types masquerading as CAD files
        $mime = '';
        if (function_exists('finfo_open')) {
            $fi   = finfo_open(FILEINFO_MIME_TYPE);
            $mime = $fi ? (finfo_file($fi, $file['tmp_name']) ?: '') : '';
            if ($fi) { finfo_close($fi); }
        } else {
            $mime = isset($file['type']) ? (string)$file['type'] : '';
        }
        $blockedMime = array(
            'application/x-php', 'text/x-php', 'application/x-httpd-php',
            'text/html', 'application/x-sh', 'text/x-shellscript',
            'application/x-executable', 'application/x-msdownload',
        );
        if (in_array($mime, $blockedMime, true)) {
            header('Location: ' . $error_url);
            exit;
        }

        $content = file_get_contents($file['tmp_name']);
        if ($content === false) {
            header('Location: ' . $error_url);
            exit;
        }
        $attachment     = $content;
        $attachmentName = basename($file['name']);

        // Save a server-side copy so the drawing is never lost even if the
        // mail gateway strips attachments (common on enterprise mail systems).
        $rfqDir = __DIR__ . '/rfq-files';
        if (!is_dir($rfqDir)) {
            @mkdir($rfqDir, 0755, true);
        }
        // Protect the folder from direct web access (self-bootstrap on first run)
        if (!file_exists($rfqDir . '/.htaccess')) {
            @file_put_contents(
                $rfqDir . '/.htaccess',
                "# deny web access\r\n<FilesMatch \".*\">\r\n  Require all denied\r\n</FilesMatch>\r\n"
            );
        }
        if (is_writable($rfqDir)) {
            $storedName = 'rfq_' . date('Ymd_His') . '_' . bin2hex(random_bytes(6)) . '.' . $ext;
            if (!@move_uploaded_file($file['tmp_name'], $rfqDir . '/' . $storedName)) {
                if (!@copy($file['tmp_name'], $rfqDir . '/' . $storedName)) {
                    $storedName = '';
                }
            }
        } // end file validation & storage
    }
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. BUILD EMAIL — text/plain when no attachment (reliable delivery); multipart only with attachment
// ─────────────────────────────────────────────────────────────────────────────
$subject = 'Titanium Machining RFQ — ' . $name . ($company !== '' ? ' / ' . $company : '');

if ($attachment === null || $attachmentName === null) {
    // ── No attachment → simple text/plain. This format is RELIABLY delivered
    //    by the enterprise mail gateway, while multipart/mixed messages from
    //    external senders are silently dropped (verified on this host). ──
    $body  = "New RFQ from the Precision Titanium CNC Machining landing page\r\n\r\n";
    $body .= "Name:    $name\r\n";
    $body .= "Email:   $email\r\n";
    $body .= "Phone:   " . ($phone !== '' ? $phone : 'Not provided') . "\r\n";
    $body .= "Company: " . ($company !== '' ? $company : 'Not provided') . "\r\n\r\n";
    $body .= "Project Details:\r\n$details\r\n\r\n";
    $body .= "--- Program Flags ---\r\n";
    $body .= "Quantity: "              . ($quantity          !== '' ? $quantity          : 'Not specified') . "\r\n";
    $body .= "Material: "              . ($material          !== '' ? $material          : 'Not specified') . "\r\n";
    $body .= "ECO Control: "           . $flagYes($eco_control)       . "\r\n";
    $body .= "Anodizing Tolerance: "   . $flagYes($anodizing_tolerance) . "\r\n";
    $body .= "Kitting / Sub-Assembly: " . $flagYes($kitting)           . "\r\n";
    $body .= "Business Type: "      . ($business_type !== '' ? $business_type : 'Not specified') . "\r\n";
    $body .= "Part Category: "      . ($part_category !== '' ? $part_category : 'Not specified') . "\r\n\r\n";
    $headers  = "From: $fromName <$fromEmail>\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $headers .= "Content-Transfer-Encoding: 8bit\r\n";
} else {
    // ── With attachment → multipart/mixed (best effort; may be dropped) ──
    $boundary = 'b1_' . md5(uniqid((string)mt_rand(), true));
    $body  = "--$boundary\r\n";
    $body .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $body .= "New RFQ from the Precision Titanium CNC Machining landing page\r\n\r\n";
    $body .= "Name:    $name\r\n";
    $body .= "Email:   $email\r\n";
    $body .= "Phone:   " . ($phone !== '' ? $phone : 'Not provided') . "\r\n";
    $body .= "Company: " . ($company !== '' ? $company : 'Not provided') . "\r\n";
    $body .= "Drawing: " . ($attachmentName ? $attachmentName : 'None') . "\r\n\r\n";
    $body .= "Project Details:\r\n$details\r\n\r\n";
    $body .= "--- Program Flags ---\r\n";
    $body .= "Quantity: "              . ($quantity          !== '' ? $quantity          : 'Not specified') . "\r\n";
    $body .= "Material: "              . ($material          !== '' ? $material          : 'Not specified') . "\r\n";
    $body .= "ECO Control: "           . $flagYes($eco_control)       . "\r\n";
    $body .= "Anodizing Tolerance: "   . $flagYes($anodizing_tolerance) . "\r\n";
    $body .= "Kitting / Sub-Assembly: " . $flagYes($kitting)           . "\r\n";
    $body .= "Business Type: "      . ($business_type !== '' ? $business_type : 'Not specified') . "\r\n";
    $body .= "Part Category: "      . ($part_category !== '' ? $part_category : 'Not specified') . "\r\n\r\n";
    if ($storedName !== '') {
        $body .= "Server copy: /rfq-files/$storedName (if the email attachment is missing, download this file via FTP/cPanel)\r\n\r\n";
    }
    $body .= "--$boundary\r\n";
    $body .= "Content-Type: $attachMime; name=\"$attachmentName\"\r\n";
    $body .= "Content-Transfer-Encoding: base64\r\n";
    $body .= "Content-Disposition: attachment; filename=\"$attachmentName\"\r\n\r\n";
    $body .= chunk_split(base64_encode($attachment));
    $body .= "\r\n";
    $body .= "--$boundary--\r\n";
    $headers  = "From: $fromName <$fromEmail>\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: multipart/mixed; boundary=\"$boundary\"\r\n";
    $headers .= "Content-Transfer-Encoding: 8bit\r\n";
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. SEND + REDIRECT
// ─────────────────────────────────────────────────────────────────────────────
$sent = @mail($to, $subject, $body, $headers, '-f ' . $fromEmail);
if (!$sent) {
    $sent = @mail($to, $subject, $body, $headers);
}

if ($sent) {
    header('Location: /thank-you/');
} else {
    header('Location: ' . $error_url);
}
exit;
