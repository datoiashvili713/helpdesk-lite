const BASE = "https://jsonplaceholder.typicode.com";

async function http(
  path,
  { method = "GET", body, headers = {}, signal, timeoutMs = 10000 } = {}
) {
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(new Error("Request timeout")),
    timeoutMs
  );

  // If caller passed a signal, abort our controller when theirs aborts
  if (signal) {
    signal.addEventListener("abort", () => controller.abort(signal.reason), {
      once: true,
    });
  }

  try {
    const res = await fetch(BASE + path, {
      method,
      headers: { "Content-Type": "application/json", ...headers },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    if (!res.ok) {
      let message = "Request failed";
      try {
        const text = await res.text();
        message = text || res.statusText;
      } catch {}
      const error = new Error(message);
      error.status = res.status;
      error.code = "HTTP_ERROR";
      throw error;
    }

    const contentLength = res.headers.get("content-length");
    if (res.status === 204 || contentLength === "0" || contentLength === null) {
      return null;
    }
    try {
      return await res.json();
    } catch {
      return null;
    }
  } finally {
    clearTimeout(timeoutId);
  }
}

export const api = {
  get: (p, opts) => http(p, opts),
  post: (p, b, opts) => http(p, { method: "POST", body: b, ...opts }),
  patch: (p, b, opts) => http(p, { method: "PATCH", body: b, ...opts }),
  del: (p, opts) => http(p, { method: "DELETE", ...opts }),
};
