#!/usr/bin/env python3
"""Print the private chat ID for a username after they send /start to the bot."""

from __future__ import annotations

import json
import os
import sys
from urllib.error import URLError
from urllib.request import urlopen


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: python3 scripts/get-telegram-chat-id.py <telegram-username>", file=sys.stderr)
        return 2

    token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
    target_username = sys.argv[1].lstrip("@").casefold()
    if not token:
        print("TELEGRAM_BOT_TOKEN is not configured in Replit Secrets.", file=sys.stderr)
        return 1
    if not target_username:
        print("A Telegram username is required.", file=sys.stderr)
        return 2

    url = f"https://api.telegram.org/bot{token}/getUpdates?limit=100&timeout=0"
    try:
        with urlopen(url, timeout=20) as response:
            payload = json.load(response)
    except (OSError, TimeoutError, URLError, json.JSONDecodeError):
        print("Could not securely read Telegram updates. Check the bot token and try again.", file=sys.stderr)
        return 1

    if not isinstance(payload, dict) or payload.get("ok") is not True:
        print("Telegram did not return updates. Check the bot token and try again.", file=sys.stderr)
        return 1

    chat_ids: set[str] = set()
    for update in payload.get("result", []):
        message = update.get("message") if isinstance(update, dict) else None
        if not isinstance(message, dict):
            continue
        sender = message.get("from")
        chat = message.get("chat")
        if not isinstance(sender, dict) or not isinstance(chat, dict):
            continue
        username = str(sender.get("username", "")).lstrip("@").casefold()
        if username == target_username and chat.get("type") == "private":
            chat_ids.add(str(chat.get("id", "")))

    chat_ids.discard("")
    if len(chat_ids) != 1:
        print(
            "No unique private chat was found. Start the bot from the target account with /start, then retry.",
            file=sys.stderr,
        )
        return 1

    print(next(iter(chat_ids)))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
