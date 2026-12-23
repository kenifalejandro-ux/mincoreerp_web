<?php
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: https://TU-DOMINIO.com');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit(0); }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false]);
    exit;
}

// ── Credenciales (fuera de git, ver config.example.php) ──
$config           = require __DIR__ . '/config.php';
$SMTP_HOST        = $config['SMTP_HOST'];
$SMTP_PORT        = $config['SMTP_PORT']; // SSL directo (más compatible con hosting compartido)
$SMTP_USER        = $config['SMTP_USER'];
$SMTP_PASS        = $config['SMTP_PASS'];
$EMAIL_TO         = $config['EMAIL_TO'];
$RECAPTCHA_SECRET = $config['RECAPTCHA_SECRET'];
$RECAPTCHA_MIN    = 0.5; // score mínimo (0.0–1.0); bots suelen ser < 0.3

// ── Rate limiting por IP (máx 5 envíos / hora) ────────
$ip       = $_SERVER['HTTP_CF_CONNECTING_IP']   // Cloudflare
         ?? $_SERVER['HTTP_X_FORWARDED_FOR']
         ?? $_SERVER['REMOTE_ADDR']
         ?? 'unknown';
$ip       = preg_replace('/[^a-fA-F0-9.:,]/', '', $ip);
$ip       = explode(',', $ip)[0]; // primer IP en cadena proxy

$rateFile = sys_get_temp_dir() . '/contacto_rate_' . md5($ip) . '.json';
$now      = time();
$window   = 3600; // 1 hora
$maxHits  = 5;

$hits = [];
if (file_exists($rateFile)) {
    $hits = json_decode(file_get_contents($rateFile), true) ?: [];
}
$hits = array_filter($hits, fn($t) => $t > $now - $window);

if (count($hits) >= $maxHits) {
    http_response_code(429);
    echo json_encode(['ok' => false, 'error' => 'too_many_requests']);
    exit;
}

// ── Leer body ─────────────────────────────────────────
$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'invalid_body']);
    exit;
}

// ── Validar reCAPTCHA v3 ──────────────────────────────
$token = $data['recaptcha_token'] ?? '';
if (empty($token)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'missing_captcha']);
    exit;
}

$verify = file_get_contents(
    'https://www.google.com/recaptcha/api/siteverify?' .
    http_build_query(['secret' => $RECAPTCHA_SECRET, 'response' => $token, 'remoteip' => $ip])
);
$rc = json_decode($verify, true);

if (!($rc['success'] ?? false) || ($rc['score'] ?? 0) < $RECAPTCHA_MIN || ($rc['action'] ?? '') !== 'contacto') {
    http_response_code(403);
    echo json_encode([
        'ok'      => false,
        'error'   => 'captcha_failed',
        'success' => $rc['success'] ?? null,
        'score'   => $rc['score']   ?? null,
        'action'  => $rc['action']  ?? null,
        'errors'  => $rc['error-codes'] ?? [],
    ]);
    exit;
}

// ── Validación mínima de campos ───────────────────────
$nombre = trim($data['nombre'] ?? '');
$correo = trim($data['correo'] ?? '');
if ($nombre === '' || $correo === '' || !filter_var($correo, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'missing_fields']);
    exit;
}

// Registrar hit DESPUÉS de pasar todas las validaciones
$hits[] = $now;
file_put_contents($rateFile, json_encode(array_values($hits)));

// ── Construir HTML del email ──────────────────────────
function row(string $label, string $value): string {
    if ($value === '') return '';
    $v = nl2br(htmlspecialchars($value, ENT_QUOTES, 'UTF-8'));
    return "
    <tr>
      <td style='padding:10px 16px;font-size:12px;font-weight:600;color:#94a3b8;text-transform:uppercase;letter-spacing:1px;white-space:nowrap;border-bottom:1px solid #1e1b4b;width:200px;'>{$label}</td>
      <td style='padding:10px 16px;font-size:14px;color:#e2e8f0;border-bottom:1px solid #1e1b4b;'>{$v}</td>
    </tr>";
}

$tipo    = trim($data['tipo'] ?? '');
$replyTo = filter_var($correo, FILTER_VALIDATE_EMAIL) ? $correo : $SMTP_USER;
$fecha   = (new DateTime('now', new DateTimeZone('America/Lima')))->format('d/m/Y H:i');

$rows = row('Tipo',     $tipo)
      . row('Nombre',   $nombre)
      . row('Correo',   $correo)
      . row('Teléfono', $data['telefono'] ?? '')
      . row('Mensaje',  $data['mensaje']  ?? '');

$html = '<!DOCTYPE html><html><head><meta charset="UTF-8"/></head>
<body style="margin:0;padding:0;background:#060510;font-family:Arial,sans-serif;">
<div style="max-width:700px;margin:0 auto;padding:40px 20px;">
  <div style="text-align:center;margin-bottom:40px;">
    <div style="display:inline-block;background:linear-gradient(135deg,#7c3aed,#ec4899);border-radius:14px;padding:14px 20px;margin-bottom:16px;">
      <span style="font-size:28px;font-weight:900;color:#fff;">Z</span>
    </div>
    <h1 style="color:#fff;font-size:26px;margin:0 0 6px;">Nuevo mensaje de Contacto</h1>
    <p style="color:#94a3b8;font-size:14px;margin:0;">Recibido el ' . $fecha . '</p>
  </div>
  <table style="width:100%;border-collapse:collapse;background:#0f0c24;border-radius:10px;overflow:hidden;">
    ' . $rows . '
  </table>
  <div style="text-align:center;margin-top:40px;padding:20px;border-top:1px solid #1e1b4b;">
    <p style="color:#475569;font-size:12px;margin:0;">TU EMPRESA · www.TU-DOMINIO.com</p>
  </div>
</div></body></html>';

// ── Envío SMTP (Gmail SSL puerto 465) ─────────────────
function smtp_send(string $host, int $port, string $user, string $pass,
                   string $from, string $to, string $replyTo,
                   string $subject, string $html): array
{
    $ctx  = stream_context_create(['ssl' => [
        'verify_peer'       => true,
        'verify_peer_name'  => true,
        'allow_self_signed' => false,
    ]]);
    $sock = @stream_socket_client("ssl://{$host}:{$port}", $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ctx);
    if (!$sock) return [false, "connect_failed: {$errstr} ({$errno})"];
    stream_set_timeout($sock, 15);

    $log  = [];
    $r    = function() use ($sock, &$log) {
        $line = fgets($sock, 512);
        $log[] = 'S: ' . trim($line);
        return $line;
    };
    $w    = function(string $cmd) use ($sock, &$log) {
        $log[] = 'C: ' . (str_starts_with($cmd, base64_encode('')) ? '***' : trim($cmd));
        fwrite($sock, $cmd . "\r\n");
    };

    $r(); // banner
    $w("EHLO TU-DOMINIO.com"); while (($line = $r()) && substr($line, 3, 1) === '-');
    $w("AUTH LOGIN"); $r();
    $w(base64_encode($user)); $r();
    $w(base64_encode($pass));
    $authResp = $r();
    if (!str_starts_with(trim($authResp), '235')) {
        fclose($sock);
        return [false, "auth_failed: " . trim($authResp)];
    }

    $w("MAIL FROM:<{$from}>"); $r();
    $w("RCPT TO:<{$to}>");
    $rcptResp = $r();
    if (!str_starts_with(trim($rcptResp), '250')) {
        fclose($sock);
        return [false, "rcpt_failed: " . trim($rcptResp)];
    }
    $w("DATA"); $r();

    $msg  = "From: \"Contacto TU EMPRESA\" <{$from}>\r\n";
    $msg .= "To: {$to}\r\n";
    $msg .= "Reply-To: {$replyTo}\r\n";
    $msg .= "Subject: =?UTF-8?B?" . base64_encode($subject) . "?=\r\n";
    $msg .= "MIME-Version: 1.0\r\n";
    $msg .= "Content-Type: text/html; charset=UTF-8\r\n";
    $msg .= "Content-Transfer-Encoding: base64\r\n\r\n";
    $msg .= chunk_split(base64_encode($html)) . "\r\n.\r\n";
    fwrite($sock, $msg);
    $dataResp = $r();
    $w("QUIT"); fclose($sock);

    if (!str_starts_with(trim($dataResp), '250')) {
        return [false, "data_failed: " . trim($dataResp)];
    }
    return [true, ''];
}

$subject = "✉️ Nuevo contacto — {$nombre}" . ($tipo !== '' ? " ({$tipo})" : '');
[$ok, $smtpErr] = smtp_send($SMTP_HOST, $SMTP_PORT, $SMTP_USER, $SMTP_PASS,
                             $SMTP_USER, $EMAIL_TO, $replyTo, $subject, $html);

if (!$ok) {
    error_log("[contacto] smtp_error: {$smtpErr}");
}

echo json_encode(['ok' => $ok]);
