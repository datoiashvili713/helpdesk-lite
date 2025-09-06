const BASE = 'https://jsonplaceholder.typicode.com'

async function http(path, { method='GET', body, headers={} } = {}) {
  const res = await fetch(BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...headers },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    const msg = await res.text()
    throw new Error(`HTTP ${res.status}: ${msg}`)
  }
  return res.json()
}

export const api = {
  get: (p) => http(p),
  post: (p, b) => http(p, { method: 'POST', body: b }),
  patch: (p, b) => http(p, { method: 'PATCH', body: b }),
  del: (p) => http(p, { method: 'DELETE' }),
}
