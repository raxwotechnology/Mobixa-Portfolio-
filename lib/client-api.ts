// Browser-side fetch helper for the admin panel.
export class ClientApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function api<T = unknown>(url: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, {
      method: init.method ?? (init.body !== undefined ? "POST" : "GET"),
      headers: init.body !== undefined ? { "Content-Type": "application/json" } : undefined,
      body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
      credentials: "same-origin",
    });
  } catch {
    throw new ClientApiError(0, "Network error. Check your connection and try again.");
  }
  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    /* empty body */
  }
  if (res.status === 401 && !url.startsWith("/api/auth/login")) {
    if (typeof window !== "undefined") window.location.href = "/admin/login";
    throw new ClientApiError(401, "Please sign in again");
  }
  if (!res.ok) {
    const msg = (data as { error?: string } | null)?.error ?? "Something went wrong. Please try again.";
    throw new ClientApiError(res.status, msg);
  }
  return data as T;
}

export const errMsg = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong");
