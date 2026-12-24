#!/usr/bin/env python3
"""Manual explicit-FTPS deployment to Beget shared hosting."""

from __future__ import annotations

import argparse
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path, PurePosixPath
from urllib.parse import quote


PROJECT_DIR = Path(__file__).resolve().parents[1]
PUBLIC_DIR = PROJECT_DIR / "dist" / "public"


def required_env(name: str) -> str:
    value = os.environ.get(name, "").strip()
    if not value:
        raise ValueError(f"Set {name} in Replit environment.")
    return value


def get_config(require_password: bool) -> tuple[str, str, str, int, str | None]:
    host = required_env("BEGET_FTP_HOST")
    user = required_env("BEGET_FTP_USER")
    remote_path = required_env("BEGET_FTP_REMOTE_PATH").rstrip("/") or "/"
    port_text = os.environ.get("BEGET_FTP_PORT", "21")
    password = os.environ.get("BEGET_FTP_PASSWORD") or os.environ.get("BEGET_SFTP_PASSWORD")

    if not re.fullmatch(r"[A-Za-z0-9.-]+", host):
        raise ValueError("BEGET_FTP_HOST contains unsupported characters.")
    if not re.fullmatch(r"[A-Za-z0-9._-]+", user):
        raise ValueError("BEGET_FTP_USER contains unsupported characters.")
    if not re.fullmatch(r"[A-Za-z0-9_./~-]+", remote_path) or ".." in PurePosixPath(remote_path).parts:
        raise ValueError("BEGET_FTP_REMOTE_PATH contains unsupported path segments.")
    if remote_path != "." and remote_path != "public_html" and not remote_path.endswith("/public_html"):
        raise ValueError("BEGET_FTP_REMOTE_PATH must be public_html, end in /public_html, or be . for a restricted account.")
    if not port_text.isdigit() or not 1 <= int(port_text) <= 65535:
        raise ValueError("BEGET_FTP_PORT must be between 1 and 65535.")
    if require_password and not password:
        raise ValueError("Add BEGET_FTP_PASSWORD to Replit Secrets before connecting.")

    return host, user, remote_path, int(port_text), password


def check_build_output() -> list[Path]:
    if not (PUBLIC_DIR / "index.html").is_file():
        raise ValueError("Build output is missing; run npm run build first.")
    if not (PUBLIC_DIR / ".htaccess").is_file():
        raise ValueError("Build output is missing .htaccess.")
    files = sorted(path for path in PUBLIC_DIR.rglob("*") if path.is_file())
    if not files:
        raise ValueError("Build output contains no files.")
    return files


def netrc_token(value: str) -> str:
    return '"' + value.replace("\\", "\\\\").replace('"', '\\"') + '"'


def write_netrc(host: str, user: str, password: str) -> str:
    descriptor, path = tempfile.mkstemp(prefix="beget-ftps-netrc-")
    os.fchmod(descriptor, 0o600)
    with os.fdopen(descriptor, "w", encoding="utf-8") as netrc_file:
        netrc_file.write(
            f"machine {host} login {netrc_token(user)} password {netrc_token(password)}\n"
        )
    return path


def php_string_literal(value: str) -> str:
    return "'" + value.replace("\\", "\\\\").replace("'", "\\'") + "'"


def write_telegram_config() -> str:
    token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
    chat_id = os.environ.get("TELEGRAM_CHAT_ID", "").strip()
    if not token or not chat_id:
        raise ValueError("Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID before uploading Telegram configuration.")

    contents = (
        "<?php\n"
        "declare(strict_types=1);\n\n"
        "return [\n"
        f"    'telegram_bot_token' => {php_string_literal(token)},\n"
        f"    'telegram_chat_id' => {php_string_literal(chat_id)},\n"
        "];\n"
    )
    descriptor, path = tempfile.mkstemp(prefix="beget-telegram-config-", suffix=".php")
    os.fchmod(descriptor, 0o600)
    with os.fdopen(descriptor, "w", encoding="utf-8") as config_file:
        config_file.write(contents)
    return path


def ftp_url(host: str, port: int, remote_path: str, relative_path: str = "") -> str:
    root_parts = [] if remote_path == "." else [part for part in remote_path.strip("/").split("/") if part]
    file_parts = [part for part in relative_path.split("/") if part]
    encoded_path = "/".join(quote(part, safe="") for part in root_parts + file_parts)
    trailing_slash = not relative_path
    url_path = f"/{encoded_path}"
    if trailing_slash and not url_path.endswith("/"):
        url_path += "/"
    return f"ftp://{host}:{port}{url_path}"


def run_curl(netrc_path: str, url: str, extra_args: list[str]) -> str:
    command = [
        "curl",
        "--fail",
        "--silent",
        "--show-error",
        "--ssl-reqd",
        "--ftp-pasv",
        "--netrc-file",
        netrc_path,
        "--connect-timeout",
        "20",
        "--max-time",
        "120",
        *extra_args,
        url,
    ]
    result = subprocess.run(command, capture_output=True, text=True, timeout=125)
    if result.returncode:
        message = result.stderr.strip() or f"curl exited with status {result.returncode}"
        raise RuntimeError(message)
    return result.stdout


def main() -> int:
    parser = argparse.ArgumentParser(description="Manually check or upload the static site over explicit FTPS.")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--dry-run", action="store_true", help="validate settings without connecting")
    mode.add_argument("--check-connection", action="store_true", help="verify FTPS and the target directory without uploading")
    mode.add_argument(
        "--telegram-config-only",
        action="store_true",
        help="securely upload Telegram settings to api/config.php without rebuilding or uploading the site",
    )
    args = parser.parse_args()

    netrc_path: str | None = None
    telegram_config_path: str | None = None
    try:
        host, user, remote_path, port, password = get_config(require_password=not args.dry_run)
        files = [] if args.telegram_config_only else check_build_output()
        print(f"Target: {user}@{host}:{remote_path} (explicit FTPS port {port})")

        if args.dry_run:
            print(f"Dry run only: {len(files)} files ready; no connection opened and no remote files changed.")
            return 0

        netrc_path = write_netrc(host, user, password or "")
        if args.telegram_config_only:
            telegram_config_path = write_telegram_config()
            run_curl(
                netrc_path,
                ftp_url(host, port, remote_path, "api/config.php"),
                ["--ftp-create-dirs", "--upload-file", telegram_config_path],
            )
            print("Telegram settings uploaded over explicit FTPS to the protected api/config.php.")
            return 0

        if args.check_connection:
            run_curl(netrc_path, ftp_url(host, port, remote_path), ["--list-only"])
            print("Explicit FTPS login and protected data channel verified.")
            print("No files were uploaded.")
            return 0

        for index, local_file in enumerate(files, start=1):
            relative_path = local_file.relative_to(PUBLIC_DIR).as_posix()
            run_curl(
                netrc_path,
                ftp_url(host, port, remote_path, relative_path),
                ["--ftp-create-dirs", "--upload-file", str(local_file)],
            )
            print(f"Uploaded {index}/{len(files)}: {relative_path}")

        print(f"Explicit FTPS upload completed: {len(files)} files. Existing remote files were not deleted.")
        return 0

    except (OSError, ValueError, subprocess.SubprocessError, RuntimeError) as error:
        print(f"Beget FTPS: {error}", file=sys.stderr)
        return 1
    finally:
        if netrc_path:
            try:
                os.unlink(netrc_path)
            except OSError:
                pass
        if telegram_config_path:
            try:
                os.unlink(telegram_config_path)
            except OSError:
                pass


if __name__ == "__main__":
    raise SystemExit(main())
