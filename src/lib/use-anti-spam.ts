import { useCallback, useEffect, useRef, useState } from 'react';

const COOLDOWN_STORAGE_KEY = 'developer-portfolio-lead-cooldown-until';
const COOLDOWN_EVENT = 'developer-portfolio:lead-cooldown';
const MINIMUM_FORM_TIME_MS = 2500;
const COOLDOWN_MS = 30_000;

let inMemoryCooldownUntil = 0;

export type AntiSpamBlockReason = 'too-fast' | 'no-interaction' | 'cooldown';
export type AntiSpamCheck =
  | { allowed: true }
  | { allowed: false; reason: 'honeypot' }
  | { allowed: false; reason: AntiSpamBlockReason };

function readCooldownUntil(): number {
  let storedUntil = 0;
  if (typeof window !== 'undefined') {
    try {
      storedUntil = Number(window.localStorage.getItem(COOLDOWN_STORAGE_KEY)) || 0;
    } catch {
      // The in-memory fallback still protects forms in this page.
    }
  }
  inMemoryCooldownUntil = Math.max(inMemoryCooldownUntil, storedUntil);
  return inMemoryCooldownUntil;
}

function remainingCooldownSeconds(): number {
  return Math.max(0, Math.ceil((readCooldownUntil() - Date.now()) / 1000));
}

export function useAntiSpam(language: 'ru' | 'en') {
  const startedAt = useRef(Date.now());
  const hasHumanInteraction = useRef(false);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const [cooldownSeconds, setCooldownSeconds] = useState(remainingCooldownSeconds);

  const refreshCooldown = useCallback(() => {
    const seconds = remainingCooldownSeconds();
    if (seconds === 0 && typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(COOLDOWN_STORAGE_KEY);
        if (inMemoryCooldownUntil <= Date.now()) inMemoryCooldownUntil = 0;
      } catch {
        // Expired cooldowns are ignored even if browser storage is unavailable.
      }
    }
    setCooldownSeconds(seconds);
  }, []);

  useEffect(() => {
    refreshCooldown();
    const timer = window.setInterval(refreshCooldown, 1000);
    const handleStorage = (event: StorageEvent) => {
      if (event.key === COOLDOWN_STORAGE_KEY || event.key === null) refreshCooldown();
    };
    window.addEventListener('storage', handleStorage);
    window.addEventListener(COOLDOWN_EVENT, refreshCooldown);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(COOLDOWN_EVENT, refreshCooldown);
    };
  }, [refreshCooldown]);

  const markHumanInteraction = useCallback(() => {
    hasHumanInteraction.current = true;
  }, []);

  const checkBeforeSubmit = useCallback((): AntiSpamCheck => {
    if (honeypotRef.current?.value.trim()) return { allowed: false, reason: 'honeypot' };
    if (remainingCooldownSeconds() > 0) {
      refreshCooldown();
      return { allowed: false, reason: 'cooldown' };
    }
    if (!hasHumanInteraction.current) return { allowed: false, reason: 'no-interaction' };
    if (Date.now() - startedAt.current < MINIMUM_FORM_TIME_MS) {
      return { allowed: false, reason: 'too-fast' };
    }
    return { allowed: true };
  }, [refreshCooldown]);

  const startCooldown = useCallback(() => {
    const until = Date.now() + COOLDOWN_MS;
    inMemoryCooldownUntil = until;
    try {
      window.localStorage.setItem(COOLDOWN_STORAGE_KEY, String(until));
    } catch {
      // The in-memory cooldown still applies for this open page.
    }
    setCooldownSeconds(Math.ceil(COOLDOWN_MS / 1000));
    window.dispatchEvent(new CustomEvent(COOLDOWN_EVENT));
  }, []);

  const getBlockMessage = useCallback((reason: AntiSpamBlockReason) => {
    if (reason === 'cooldown') {
      const seconds = remainingCooldownSeconds() || cooldownSeconds;
      return language === 'ru'
        ? `Повторная отправка будет доступна через ${seconds} сек.`
        : `You can send another request in ${seconds} sec.`;
    }
    if (reason === 'no-interaction') {
      return language === 'ru'
        ? 'Заполните форму вручную и попробуйте отправить заявку ещё раз.'
        : 'Please complete the form manually and try submitting it again.';
    }
    return language === 'ru'
      ? 'Подождите несколько секунд и отправьте заявку ещё раз.'
      : 'Please wait a few seconds, then submit the request again.';
  }, [cooldownSeconds, language]);

  const cooldownMessage = language === 'ru'
    ? `Повторная отправка доступна через ${cooldownSeconds} сек.`
    : `Another request is available in ${cooldownSeconds} sec.`;

  return {
    cooldownMessage,
    cooldownSeconds,
    getBlockMessage,
    getHoneypotValue: () => honeypotRef.current?.value.trim() ?? '',
    honeypotRef,
    markHumanInteraction,
    checkBeforeSubmit,
    startCooldown,
    formInteractionProps: {
      onKeyDown: markHumanInteraction,
      onPointerDown: markHumanInteraction,
      onTouchStart: markHumanInteraction,
    },
  };
}
