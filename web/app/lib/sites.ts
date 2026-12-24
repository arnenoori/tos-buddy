import { discord } from '~/data/sites/discord'
import { github } from '~/data/sites/github'
import { google } from '~/data/sites/google'
import { linkedin } from '~/data/sites/linkedin'
import { netflix } from '~/data/sites/netflix'
import { pinterest } from '~/data/sites/pinterest'
import { snapchat } from '~/data/sites/snapchat'
import { spotify } from '~/data/sites/spotify'
import { tiktok } from '~/data/sites/tiktok'
import { twitch } from '~/data/sites/twitch'
import type { Site } from '~/data/sites/types'
import { wikipedia } from '~/data/sites/wikipedia'
import { zoom } from '~/data/sites/zoom'

/** Every site we have a summary for, by name. The pages and the API read from here and nowhere else. */
export const sites: ReadonlyArray<Site> = [
  discord,
  github,
  google,
  linkedin,
  netflix,
  pinterest,
  snapchat,
  spotify,
  tiktok,
  twitch,
  wikipedia,
  zoom,
]

/** What a list needs, so the full summaries are not sent to pages that do not show them. */
export type SiteCard = Pick<Site, 'category' | 'description' | 'name' | 'readOn' | 'slug'>

export function toCard({ category, description, name, readOn, slug }: Site): SiteCard {
  return { category, description, name, readOn, slug }
}

/** Finds the site behind any address on it: `https://open.spotify.com/x` is Spotify. */
export function findSiteByUrl(address: string): Site | undefined {
  const typed = address.trim()
  const host = new URL(/^[a-z][\d+.a-z-]*:\/\//i.test(typed) ? typed : `https://${typed}`).hostname.replace(/\.$/, '')
  return sites.find((site) =>
    [new URL(site.url).hostname.replace(/^www\./, ''), ...(site.otherHosts ?? [])].some(
      (known) => host === known || host.endsWith(`.${known}`),
    ),
  )
}
