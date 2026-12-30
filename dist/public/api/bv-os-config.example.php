<?php
declare(strict_types=1);

return [
    // Configure only on the host, never commit live credentials.
    // VITE_CRM_WEBHOOK_KEY is also accepted by PHP as a server-side alias.
    'api_key' => '',
    // HTTPS CRM base URL. The /api suffix is added when it is not included.
    // VITE_CRM_API_URL is also accepted by PHP; it is not bundled into browser code.
    'api_base_url' => '',
    'replit_access_token' => '',
    // VITE_TELEMETRY_KEY is also accepted by PHP as a server-side alias.
    'telemetry_key' => '',
];
