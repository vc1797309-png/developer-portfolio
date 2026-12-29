<?php
declare(strict_types=1);

require_once __DIR__ . '/../public/api/lead-rate-limit.php';

$directory = sys_get_temp_dir() . '/developer-portfolio-rate-test-' . bin2hex(random_bytes(5));
if (!mkdir($directory, 0700) && !is_dir($directory)) {
    fwrite(STDERR, "Could not create temporary rate-limit test directory.\n");
    exit(1);
}

try {
    $ip = '203.0.113.55';
    $start = 1_800_000_000;
    $results = [
        checkLeadRateLimit($ip, $start, $directory),
        checkLeadRateLimit($ip, $start + 1, $directory),
        checkLeadRateLimit($ip, $start + 2, $directory),
        checkLeadRateLimit($ip, $start + 3, $directory),
    ];
    if ($results !== [true, true, true, false]) {
        throw new RuntimeException('The limiter must allow three requests and reject the fourth.');
    }
    if (!checkLeadRateLimit($ip, $start + 601, $directory)) {
        throw new RuntimeException('The limiter must allow a request after the rolling 10-minute window expires.');
    }
    if (!checkLeadRateLimit('203.0.113.56', $start + 3, $directory)) {
        throw new RuntimeException('A different IP must have its own request window.');
    }
    echo "PASS lead rate limit: 3 requests / 10 minutes per IP.\n";
} finally {
    foreach (glob($directory . '/*') ?: [] as $file) {
        @unlink($file);
    }
    @rmdir($directory);
}
