<?php
declare(strict_types=1);

function checkLeadRateLimit(string $ip, ?int $now = null, ?string $storageDirectory = null): bool
{
    $now ??= time();
    $key = hash('sha256', $ip);

    if (
        $storageDirectory === null &&
        function_exists('apcu_enabled') &&
        apcu_enabled() &&
        function_exists('apcu_add') &&
        function_exists('apcu_fetch') &&
        function_exists('apcu_store') &&
        function_exists('apcu_delete')
    ) {
        $stateKey = 'developer-portfolio:lead-rate:' . $key;
        $lockKey = $stateKey . ':lock';
        if (!apcu_add($lockKey, 1, 3)) {
            return false;
        }

        try {
            $timestamps = apcu_fetch($stateKey);
            $timestamps = is_array($timestamps)
                ? array_values(array_filter($timestamps, static fn ($time): bool => is_int($time) && $time > $now - 600))
                : [];
            if (count($timestamps) >= 3) {
                return false;
            }
            $timestamps[] = $now;
            return apcu_store($stateKey, $timestamps, 600);
        } finally {
            apcu_delete($lockKey);
        }
    }

    $directory = $storageDirectory ?? sys_get_temp_dir();
    $file = rtrim($directory, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'developer-portfolio-contact-' . $key;
    $handle = @fopen($file, 'c+');
    if ($handle === false || !flock($handle, LOCK_EX)) {
        if (is_resource($handle)) {
            fclose($handle);
        }
        return false;
    }

    try {
        $stored = stream_get_contents($handle);
        $timestamps = json_decode($stored === false ? '' : $stored, true);
        $timestamps = is_array($timestamps)
            ? array_values(array_filter($timestamps, static fn ($time): bool => is_int($time) && $time > $now - 600))
            : [];
        if (count($timestamps) >= 3) {
            return false;
        }

        $timestamps[] = $now;
        rewind($handle);
        ftruncate($handle, 0);
        if (fwrite($handle, json_encode($timestamps)) === false) {
            return false;
        }
        fflush($handle);
        @chmod($file, 0600);
        return true;
    } finally {
        flock($handle, LOCK_UN);
        fclose($handle);
    }
}
