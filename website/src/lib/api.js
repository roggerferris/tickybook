const API_BASE = import.meta.env.VITE_API_BASE_URL || ''

async function parseOrThrow(res) {
  let body = null
  try {
    body = await res.json()
  } catch {
    // ignore — some error responses may not be JSON
  }
  if (!res.ok) {
    throw new Error(body?.error || `Request failed (${res.status})`)
  }
  return body
}

export async function apiLogin(username, password) {
  const res = await fetch(`${API_BASE}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })
  const body = await parseOrThrow(res)
  return body.token
}

export async function apiSaveJson(target, data, token) {
  const res = await fetch(`${API_BASE}/api/save-json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ target, data }),
  })
  return parseOrThrow(res)
}

export async function apiUploadImage(folder, filename, file, token) {
  const form = new FormData()
  form.append('folder', folder)
  form.append('filename', filename)
  form.append('file', file)

  const res = await fetch(`${API_BASE}/api/upload-image`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: form,
  })
  return parseOrThrow(res)
}
