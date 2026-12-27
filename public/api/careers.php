<?php
require_once __DIR__ . '/_bootstrap.php';

if (!zaftys_rate_limit('careers')) {
    echo json_encode(['success' => true, 'message' => 'Application submitted']);
    exit;
}

$input = zaftys_json_input();
if ($input === null) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid request']);
    exit;
}

if (zaftys_honeypot($input)) {
    echo json_encode(['success' => true, 'message' => 'Application submitted']);
    exit;
}

$name = zaftys_clip((string) ($input['name'] ?? ''), 120);
$email = zaftys_clip((string) ($input['email'] ?? ''), 255);
$phone = zaftys_clip((string) ($input['phone'] ?? ''), 40);
$city = zaftys_clip((string) ($input['city'] ?? ''), 100);
$role = zaftys_clip((string) ($input['role'] ?? 'General Application'), 120);
$resumeUrl = zaftys_clip((string) ($input['resumeUrl'] ?? ''), 300);
$note = zaftys_clip((string) ($input['note'] ?? ''), 1500);
$resumeFileName = zaftys_clip((string) ($input['resumeFileName'] ?? ''), 200);

if ($name === '' || $email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Please enter your full name and a valid email address.']);
    exit;
}

$to = (string) zaftys_secret('mail_careers', 'careers@zaftys.com');
$subject = "New Careers Application ({$role})";
$body = "New careers application from the website.\n\n";
$body .= "Role: {$role}\nName: {$name}\nEmail: {$email}\n";
if ($phone !== '') {
    $body .= "Phone / WhatsApp: {$phone}\n";
}
if ($city !== '') {
    $body .= "City: {$city}\n";
}
if ($resumeUrl !== '') {
    $body .= "Resume / Portfolio URL: {$resumeUrl}\n";
}
if ($resumeFileName !== '') {
    $body .= "Resume file name (not attached): {$resumeFileName}\n";
}
if ($note !== '') {
    $body .= "\nCandidate Note:\n{$note}\n";
}
$body .= zaftys_email_client_meta();

if (zaftys_smtp_send($to, $subject, $body, $email)) {
    echo json_encode(['success' => true, 'message' => 'Application submitted']);
} else {
    error_log("zaftys careers.php email failed to {$to} for role {$role}");
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Could not send application right now. Please email careers@zaftys.com or WhatsApp us.']);
}
