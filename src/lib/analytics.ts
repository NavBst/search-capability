declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function sanitizeQueryForLog(rawQuery: string): string | null {
  const trimmed = rawQuery.trim();
  if (!trimmed) {
    return null;
  }
  if (trimmed.includes('@') || /\d{8,}/.test(trimmed)) {
    return null;
  }
  return trimmed.slice(0, 100);
}

export type AnalyticsEventName =
  | 'search_open'
  | 'search_query'
  | 'search_no_results'
  | 'search_result_click';

export function track(
  event: AnalyticsEventName,
  params: Record<string, unknown> = {}
): void {
  try {
    if (typeof window === 'undefined') {
      return;
    }

    const cleanParams: Record<string, unknown> = { ...params };
    if (typeof cleanParams.query === 'string') {
      const sanitized = sanitizeQueryForLog(cleanParams.query);
      if (sanitized === null) {
        return;
      }
      cleanParams.query = sanitized;
    }

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event,
      ...cleanParams,
    });
  } catch {
    // Analytics must never throw or disrupt the UI
  }
}
