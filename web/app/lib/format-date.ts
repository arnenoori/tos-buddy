/** `2026-12-24` as `December 24, 2026`, the same on the server and in every browser. */
export function formatDate(day: string) {
  return new Date(`${day}T00:00:00Z`).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' })
}
