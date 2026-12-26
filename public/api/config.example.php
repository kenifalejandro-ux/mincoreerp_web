<?php
// Plantilla de config.php: se crea solo en el servidor (api/config.php). No se sube a git.

return [
    'SMTP_HOST'        => 'mail.mincoreerp.com.pe',
    'SMTP_PORT'        => 465,
    'SMTP_USER'        => 'web@mincoreerp.com.pe',
    'SMTP_PASS'        => 'clave-del-buzon',
    'EMAIL_TO'         => 'destino@mincoreerp.com.pe',
    'RECAPTCHA_SECRET' => 'clave-secreta-de-recaptcha-v3',
];
