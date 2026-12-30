<?php
require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/_db.php';

if (!zaftys_rate_limit('contact')) {
    echo json_encode(['success' => true, 'message' => 'Message sent successfully']);
    exit;
}

$input = zaftys_json_input();
if ($input === null) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid request']);
    exit;
}

if (zaftys_honeypot($input)) {
    echo json_encode(['success' => true, 'message' => 'Message sent successfully']);
    exit;
}

$name = zaftys_clip((string) ($input['name'] ?? ''), 120);
$email = zaftys_clip((string) ($input['email'] ?? ''), 255);
$phone = zaftys_clip((string) ($input['phone'] ?? ''), 40);
$interest = zaftys_clip((string) ($input['interest'] ?? 'General Inquiry'), 80);
$city = zaftys_clip((string) ($input['city'] ?? ''), 80);
$pin = zaftys_clip((string) ($input['pin'] ?? ''), 16);
$pinDigits = preg_replace('/\D+/', '', $pin) ?? '';
if (strlen($pinDigits) >= 4 && strlen($pinDigits) <= 10) {
    $pin = $pinDigits;
}
$message = zaftys_clip((string) ($input['message'] ?? ''), 5000);

$hasValidEmail = $email !== '' && (bool) filter_var($email, FILTER_VALIDATE_EMAIL);
$hasPhone = strlen(preg_replace('/\D+/', '', $phone) ?? '') >= 7;

if ($name === '' || $message === '' || (!$hasValidEmail && !$hasPhone)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid fields']);
    exit;
}

// Route inquiries by intent:
// - Freight / RFQ leads -> bd@zaftys.com
// - Workspace access requests / TMS onboarding -> info@zaftys.com
$interestKey = strtolower(trim($interest));
if (
    $interestKey === 'quote' ||
    strpos($interestKey, 'freight') !== false ||
    strpos($interestKey, 'rfq') !== false ||
    strpos($interestKey, 'lane') !== false ||
    strpos($interestKey, 'contract') !== false ||
    strpos($interestKey, 'spot') !== false
) {
    $to = (string) zaftys_secret('mail_bd', 'bd@zaftys.com');
} elseif (
    $interestKey === 'access_request' ||
    $interestKey === 'request_access' ||
    $interestKey === 'tms_access' ||
    $interestKey === 'signup' ||
    $interestKey === 'demo' ||
    strpos($interestKey, 'access') !== false ||
    strpos($interestKey, 'tms') !== false ||
    strpos($interestKey, 'pov') !== false ||
    strpos($interestKey, 'api') !== false
) {
    $to = (string) zaftys_secret('mail_info', 'info@zaftys.com');
} else {
    $to = (string) zaftys_secret('mail_contact', 'info@zaftys.com');
}

$subject = 'New Website Inquiry: ' . $interest;
$body = "New message from the ZAFTYS website.\n\n";
$body .= "Name: {$name}\n";
if ($hasValidEmail) {
    $body .= "Email: {$email}\n";
}
if ($phone !== '') {
    $body .= "Phone: {$phone}\n";
}
$body .= "Interest: {$interest}\n";
if ($city !== '') {
    $body .= "City: {$city}\n";
}
if ($pin !== '') {
    $body .= "PIN: {$pin}\n";
}
$body .= "\nMessage:\n{$message}\n";
$body .= zaftys_email_client_meta();

$replyTo = $hasValidEmail ? $email : '';

if (zaftys_smtp_send($to, $subject, $body, $replyTo)) {
    echo json_encode(['success' => true, 'message' => 'Message sent successfully']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Failed to send email']);
}
