<?php
// Recibe los formularios de la web y los envía por correo (SMTP de SiteGround).
header('Content-Type: application/json; charset=UTF-8');
header('X-Robots-Tag: noindex');

const RECAPTCHA_MIN = 0.5;   // puntaje mínimo (0.0 a 1.0)
const MAX_POR_HORA  = 5;     // envíos por IP

function responder(int $estado, array $cuerpo): never
{
    http_response_code($estado);
    echo json_encode($cuerpo);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') responder(405, ['ok' => false]);

$config = is_file(__DIR__ . '/config.php') ? require __DIR__ . '/config.php' : null;
if (!is_array($config)) {
    error_log('[contacto] falta api/config.php');
    responder(500, ['ok' => false]);
}

$data = json_decode(file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($data)) responder(400, ['ok' => false]);

// Solo texto, recortado.
function campo(array $data, string $nombre, int $max = 150): string
{
    $v = $data[$nombre] ?? '';
    if (!is_string($v)) return '';
    $v = trim($v);
    return function_exists('mb_substr') ? mb_substr($v, 0, $max) : substr($v, 0, $max);
}

// ── Límite por IP ─────────────────────────────────────
// Solo REMOTE_ADDR: las cabeceras X-Forwarded-For las puede inventar el visitante.
$ip       = $_SERVER['REMOTE_ADDR'] ?? 'desconocida';
$archivo  = sys_get_temp_dir() . '/contacto_' . md5($ip) . '.json';
$ahora    = time();
$envios   = is_file($archivo) ? (json_decode(file_get_contents($archivo), true) ?: []) : [];
$envios   = array_values(array_filter($envios, fn($t) => $t > $ahora - 3600));
if (count($envios) >= MAX_POR_HORA) responder(429, ['ok' => false]);

// ── reCAPTCHA v3 ──────────────────────────────────────
$token = campo($data, 'recaptcha_token', 4000);
if ($token === '') responder(400, ['ok' => false]);

$verify = @file_get_contents('https://www.google.com/recaptcha/api/siteverify', false, stream_context_create(['http' => [
    'method'  => 'POST',
    'header'  => 'Content-Type: application/x-www-form-urlencoded',
    'content' => http_build_query(['secret' => $config['RECAPTCHA_SECRET'], 'response' => $token, 'remoteip' => $ip]),
    'timeout' => 10,
]]));
$rc = json_decode((string) $verify, true);
if (!($rc['success'] ?? false) || ($rc['score'] ?? 0) < RECAPTCHA_MIN || ($rc['action'] ?? '') !== 'contacto') {
    error_log('[contacto] recaptcha rechazado: ' . (string) $verify);
    responder(403, ['ok' => false]);
}

// ── Campos ────────────────────────────────────────────
$nombre = trim(campo($data, 'nombre') . ' ' . campo($data, 'apellido'));
$correo = campo($data, 'correo');
if ($nombre === '' || !filter_var($correo, FILTER_VALIDATE_EMAIL)) responder(422, ['ok' => false]);

$envios[] = $ahora;
file_put_contents($archivo, json_encode($envios), LOCK_EX);

$filas = '';
foreach ([
    'Nombre'            => $nombre,
    'Correo'            => $correo,
    'Celular'           => campo($data, 'celular', 40),
    'Empresa'           => campo($data, 'empresa'),
    'Cargo'             => campo($data, 'cargo'),
    'Tipo de operación' => campo($data, 'operacion'),
    'Motivo'            => campo($data, 'motivo'),
    'Mensaje'           => campo($data, 'mensaje', 4000),
    'Página'            => campo($data, 'pagina', 200),
] as $etiqueta => $valor) {
    if ($valor === '') continue;
    $valor  = nl2br(htmlspecialchars($valor, ENT_QUOTES, 'UTF-8'));
    $filas .= "<tr><td style='padding:10px 16px;border-bottom:1px solid #e8ebe6;color:#54605a;font-size:12px;text-transform:uppercase;vertical-align:top;width:160px'>{$etiqueta}</td>"
            . "<td style='padding:10px 16px;border-bottom:1px solid #e8ebe6;color:#111;font-size:14px'>{$valor}</td></tr>";
}

$fecha = (new DateTime('now', new DateTimeZone('America/Lima')))->format('d/m/Y H:i');
$html  = '<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="margin:0;padding:24px;font-family:Arial,sans-serif;background:#f4f5f2">'
       . '<div style="max-width:640px;margin:0 auto;background:#fff">'
       . '<div style="background:#111;color:#fff;padding:20px 24px"><strong style="font-size:18px">Mincore ERP</strong><br>'
       . '<span style="font-size:13px">Mensaje desde la web · ' . $fecha . '</span></div>'
       . '<table style="width:100%;border-collapse:collapse">' . $filas . '</table></div></body></html>';

// ── Envío SMTP (SSL, puerto 465) ──────────────────────
function smtp_send(array $c, string $replyTo, string $asunto, string $html): ?string
{
    $sock = @stream_socket_client("ssl://{$c['SMTP_HOST']}:{$c['SMTP_PORT']}", $errno, $errstr, 15);
    if (!$sock) return "conexion: {$errstr} ({$errno})";
    stream_set_timeout($sock, 15);

    // Una respuesta puede traer varias líneas: la última lleva un espacio tras el código.
    $leer = function () use ($sock): string {
        do { $linea = (string) fgets($sock, 512); } while (strlen($linea) > 3 && $linea[3] === '-');
        return trim($linea);
    };
    $pasos = [
        [null, '220'],
        ['EHLO mincoreerp.com.pe', '250'],
        ['AUTH LOGIN', '334'],
        [base64_encode($c['SMTP_USER']), '334'],
        [base64_encode($c['SMTP_PASS']), '235'],
        ["MAIL FROM:<{$c['SMTP_USER']}>", '250'],
        ["RCPT TO:<{$c['EMAIL_TO']}>", '250'],
        ['DATA', '354'],
        [implode("\r\n", [
            'Date: ' . date(DATE_RFC2822),
            'Message-ID: <' . bin2hex(random_bytes(16)) . '@mincoreerp.com.pe>',
            "From: \"Web Mincore ERP\" <{$c['SMTP_USER']}>",
            "To: {$c['EMAIL_TO']}",
            "Reply-To: {$replyTo}",
            'Subject: =?UTF-8?B?' . base64_encode($asunto) . '?=',
            'MIME-Version: 1.0',
            'Content-Type: text/html; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
            '',
            chunk_split(base64_encode($html)) . '.',
        ]), '250'],
    ];
    foreach ($pasos as $i => [$orden, $esperado]) {
        if ($orden !== null) fwrite($sock, $orden . "\r\n");
        $respuesta = $leer();
        if (!str_starts_with($respuesta, $esperado)) {
            fclose($sock);
            return "paso {$i}: {$respuesta}";
        }
    }
    fwrite($sock, "QUIT\r\n");
    fclose($sock);
    return null;
}

$error = smtp_send($config, $correo, "Web: {$nombre}", $html);
if ($error !== null) {
    error_log("[contacto] smtp {$error}");
    responder(502, ['ok' => false]);
}
responder(200, ['ok' => true]);
