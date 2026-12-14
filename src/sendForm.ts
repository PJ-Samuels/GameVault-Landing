import { FORM_ENDPOINT } from './config'

/**
 * Sends a form to the Google Apps Script at FORM_ENDPOINT, which emails it to us.
 *
 * The body goes as plain text (no Content-Type header), so the browser makes a
 * "simple" request: Apps Script can't answer the extra CORS check that a JSON
 * Content-Type would trigger.
 */
export async function sendForm(type: 'contact' | 'discord', data: Record<string, string>) {
  const res = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    body: JSON.stringify({ type, ...data }),
  })
  const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null
  if (!res.ok || !json?.ok) throw new Error(json?.error ?? String(res.status))
}
