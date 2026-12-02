const KEY = "ski-device-id";

/**
 * Stable per-browser id. Null when storage is blocked (private mode), so callers
 * can treat the visitor as unknown rather than inventing a new id each render.
 */
export function getDeviceId(): string | null {
  try {
    let id = localStorage.getItem(KEY);
    if (!id) {
      id =
        globalThis.crypto?.randomUUID?.() ??
        `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(KEY, id);
    }
    return id;
  } catch {
    return null;
  }
}
