import { sanitizeQueryForLog } from './analytics';
import type { SearchLogPayload } from './log-schema';

const SESSION_STORAGE_KEY = 'brightlane_search_session_id';
let fallbackSessionId: string | null = null;

function generateUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  // RFC 4122 v4 fallback
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const r = Math.floor(Math.random() * 16);
    const v = char === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function getSessionId(): string {
  if (fallbackSessionId) {
    return fallbackSessionId;
  }
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const existing = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (existing) {
        fallbackSessionId = existing;
        return existing;
      }
      const created = generateUuid();
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, created);
      fallbackSessionId = created;
      return created;
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
  fallbackSessionId = generateUuid();
  return fallbackSessionId;
}

export type ClientLogInput = Omit<SearchLogPayload, 'sessionId'>;

export function logSearchEvent(input: ClientLogInput): void {
  try {
    if (typeof window === 'undefined') {
      return;
    }

    const payload: SearchLogPayload = {
      ...input,
      sessionId: getSessionId(),
    };

    if (typeof payload.query === 'string') {
      const sanitized = sanitizeQueryForLog(payload.query);
      if (sanitized === null) {
        return;
      }
      payload.query = sanitized;
    }

    void fetch('/api/search-log', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {
      // Fire-and-forget: never disrupt the UI
    });
  } catch {
    // Fire-and-forget: never disrupt the UI
  }
}
