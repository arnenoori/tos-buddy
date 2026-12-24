/** The website behind what a person typed or pasted, such as `example.com/?next=https://a.b`. Throws when it is not one. */
export function parseWebAddress(typed: string): { host: string; origin: string } {
  const text = typed.trim()
  const { hostname, protocol } = new URL(/^[a-z][\d+.a-z-]*:\/\//i.test(text) ? text : `https://${text}`)
  const host = hostname.replace(/\.$/, '')
  if (!host || !['http:', 'https:'].includes(protocol)) {
    throw new TypeError('Not a web address')
  }

  return { host, origin: `${protocol}//${host}` }
}
