# ToS Buddy audit, 24 December 2026

The live site is an empty shell. Its database address no longer exists, so tosbuddy.com shows "Websites Analyzed 0", an empty list and no summaries, and it still runs the build from 11 March 2025. The code installs, builds and passes lint and types, but adding a website fails on every path, the extension only talks to `localhost:3000`, and the AI model it calls was retired in April. Getting real summaries back on screen matters most; after that, one consistent design and an extension that works.

## Ranked table

| # | area | what is wrong, with evidence | the fix | what the user gets | size | risk | files touched | needs |
|---|---|---|---|---|---|---|---|---|
| 1 | Data | Live database host does not resolve (public DNS answers "no such domain"). `/websites` is served with `"websites":[]`; the home page says 0 (`live-home-desktop.png`). With no rows at build time, no summary page exists either. | Put a small set of real summaries in the repo as JSON and read pages from it through one data module. Each entry is written from the company's own terms, with the link and the date read. Start with about 20 well-known sites from `populate_initial_sites.txt`. A database can still be plugged in later. | A site that shows what the product does, and cannot go empty again | L | medium: summaries describe real companies, so each one must match its source | new `web/app/data/`, `web/app/lib/`, `pages/index.tsx`, `pages/websites`, `pages/[slug].tsx`, `api/search.ts`, `api/summaryTos.ts` | – |
| 2 | Forms | The home form posts to `/api/addWebsite`, which does not exist (`Newsletter.tsx:39`): 404, and nothing appears on screen. On `/add-a-website` a server error also shows nothing (`AddAWebsite.tsx:49-53`, `add-failed-desktop.png`), and the fake timer reaches "Now live" while still waiting (`:25-30`, `add-loading-desktop.png`). `findTos.ts:32` answers 200 even when no terms were found, so failures read "Sent". | One shared form that calls `/api/findTos`, with a label, inline error and retry, and an honest waiting state. The endpoint reports "no terms found" as a failure. | You know whether your website was added | M | low | `Newsletter.tsx`, `AddAWebsite.tsx`, `multi-step-loader.tsx`, `api/findTos.ts`, `api/crawl.ts` | – |
| 3 | Extension | Address hardcoded to `http://localhost:3000` (`background.js:12`), so it fails for everyone but a developer. "Add website" sends nothing and says "Website sent for processing" (`popup.js:52-57`; 0 requests seen). After one result, an unknown site still shows the previous site's name (`extension-unknown.png`). Text from the server goes in through `innerHTML` (`popup.js:84-91`). An empty script is injected into every http page. | Call tosbuddy.com, make "Add website" real, reset the title, write text with `textContent`, drop the content script and the `tabs` and localhost permissions. | An extension that works when installed, and asks for less access | M | medium: needs row 1 live to return anything | `chrome_extension/*` | 1 |
| 4 | Safety | `/api/findTos` and `/api/crawl` are open to anyone: no login, rate limit or address check. They fetch any URL given, private addresses included (`crawl.ts:76`), and each crawl can spend AI credit. Page logos are raw database SVG put straight into the page (`WebsiteTileGrid.tsx:37`). | Allow public http(s) addresses only, checked again after redirects; add a rate limit and timeouts; make `/api/crawl` internal; show logos as images. | No surprise bill, and no way into private addresses | M | medium | `api/crawl.ts`, `api/findTos.ts`, `WebsiteTileGrid.tsx` | – |
| 5 | Summaries | `claude-3-haiku-20240307` was retired on 20 April 2026, so calls fail (`summarization.ts:37`). The error is swallowed and `"{}"` is saved as the summary (`:145`). The OpenAI fallback checks `error.response.status`, not the SDK's `error.status`, so it never runs (`:141`). Replies are cut at 500 tokens. The crawler parses the reply without removing its `json` prefix, so a prefixed reply never reaches the website update (`crawl.ts:263`). | Current small Claude model, structured output, enough tokens, errors that surface, and one parser shared by crawler, page and extension. | New websites get a real summary | M | medium: cannot be proven here without a key | `lib/summarization.ts`, `api/crawl.ts`, `pages/[slug].tsx`, `package.json` | – |
| 6 | Interface | Fonts load only on the home page (`pages/layout.tsx` is used only by `index.tsx`). Every other page's headings fall back to Times (`websites-desktop.png`, `detail-desktop.png`). `/add-a-website` is a black page from another design with an unreadable label (`add-a-website-desktop.png`). | Load fonts and page shell once in `_app.tsx`; bring all screens onto the light blue and teal brand with one button, one input and one spacing scale. | It looks like one finished product | L | medium | `_app.tsx`, `pages/*`, `components/*`, `globals.css` | – |
| 7 | Interface | The summary page is the product, and is the weakest screen: broken logo image (SVG markup used as an address, `[slug].tsx:58`), the verdict comes last, a site without a summary says "Loading content..." for ever (`:114`, `detail-no-summary-desktop.png`), and "Last Time TOS Updated" is really the date we read it. | Verdict first, then the risks, then the four sections; honest date; link to the original; a proper "no summary yet" state. | The answer in the first few seconds | M | low | `pages/[slug].tsx` | 6 |
| 8 | Interface | Phone header wraps to two rows with an 80 px button (`home-mobile.png`). Opening search pushes the page to 492 px on a 390 px screen (`header-search-mobile.png`). "Get Started" links to `#` (`Hero.tsx:33`). | One-row header, search that fits, and a main button that opens the website list. | A phone site that works | S | low | `Header.tsx`, `Hero.tsx` | 6 |
| 9 | Interface | Website list: searching from page 3 shows 0 results although matches exist (page number is not reset, `websites/index.tsx:147`); no "nothing found" message (`websites-no-results-desktop.png`); "Go to Summary" appears only on hover but leaves a blank gap on phones (`WebsiteTileGrid.tsx:50`). | Filter the loaded list in the browser, reset the page, add an empty state that offers "Add it", quieter rows without the hover button (the whole card is already a link). | Search that finds things | M | low | `pages/websites/index.tsx`, `WebsiteTileGrid.tsx` | 6 |
| 10 | Interface | "Recently Added Websites" is sorted by name, not date (`FeaturedSites.tsx:14`), and its links leave for the company's site instead of opening our summary (`:46`). The count and list appear after load, from the browser. | Sort by date, link to the summary, render both at build time. | The home page leads into the product | S | low | `FeaturedSites.tsx`, `Hero.tsx`, `index.tsx`, `supabase_count.ts` | 1 |
| 11 | Links | Unknown addresses show the bare default 404 (`404-desktop.png`); the designed one sits at `/not-found`, where Next's Pages Router does not look. `/layout` and `/not-found` are public pages by accident. Summary URLs use names with spaces and capitals, and `fallback: false` means a newly added site has no page until the next deploy (`[slug].tsx:159`). Two sites with one name break `.single()` (`:176`). Home and `/add-a-website` have no title or description, and no page sets `lang`. | `404.tsx`, move shells to `components/`, stable lowercase slugs with redirects from old ones, `fallback: 'blocking'`, titles, `_document.tsx`. | Shared links and search results that work | M | medium: URLs change, redirects needed | `pages/*` | 1 |
| 12 | Speed | Home: largest paint 3.8 s, layout shift 0.138, 359 KB of images. The two background JPEGs (145 and 120 KB) skip Next's image optimiser (`unoptimized`). The logo is a 1024 px PNG inside an SVG: 141 KB on disk, 99 KB sent on every page. Its `height="auto"` (`Logo.tsx:9`) reserves no height; every page shifts by at least 0.08. | Size and compress the backgrounds; redraw the logo as a small file with fixed size, same look. | Home settles sooner and stops jumping | S | low | `BackgroundImage.tsx`, `Newsletter.tsx`, `Logo.tsx`, `images/` | – |
| 13 | Speed | `/websites` ships 181 KB of JavaScript and `/add-a-website` 210 KB, against 118 KB for a summary page. Causes: the database client and `@supabase/ui` on simple pages, and `framer-motion` for 50 beams that animate for ever. The list also selects whole rows, logos included. | Drop `@supabase/ui` and the beams with row 6, keep the database client on the server, select only shown fields. | Faster first visit on a phone | M | low | `Header.tsx`, `AddAWebsite.tsx`, `components/ui/*`, `package.json` | 1, 6 |
| 14 | Code and packages | `bun audit`: 23 advisories (5 high), mostly under `crawlee`, which is on a beta tag. No use found for `anthropic` (not the SDK), `@tabler/icons-react`, `marked`, `next-plausible`, `next-themes`, `playwright-aws-lambda`, `punycode`, `sass`. Dead: `DarkModeToggle`, `DiamondIcon`, `lib/theme`, `lib/favicon`, `lib/metadata` (another product's text), batch summaries, 14 `CustomFont` files whose family is never used. | Delete what nothing uses, move `crawlee` to a stable release and `axios` past its advisories. | Smaller, safer install that is easier to change | M | low | `package.json`, `bun.lockb`, `components/`, `lib/`, `public/` | – |
| 15 | Docs, scripts, CI | See the contradictions below. No workflow exists on `main`, so nothing runs lint, types or a build on a pull request. Three of the scripts cannot work, and `populate_database.py:21-23` prints the keys to the terminal. | Short README with only true steps; delete CONTRIBUTING's outdated schema and the copied Google article; fix or delete dead scripts; one small check for lint, types and build. | Someone can run it from the README | M | low | `README.md`, `CONTRIBUTING.md`, `web/scripts/*`, `chrome_publishing.md`, `.github/workflows/` | – |

Suggested order: 12, 14, 2, 6, then 7 to 9 stacked on 6; row 1 alongside, then 10, 11, 3. Rows 4 and 5 are independent.

**For Arne, not a code change:** the last production deployment GitHub knows of is 11 March 2025 and the live JavaScript reports Next.js 15.2.1. `main` has 15.5.29, so none of the later security updates are live. I do not know why merges stopped deploying; the Vercel project needs a look. Until that is fixed, merging any row changes nothing on tosbuddy.com.

## Speed, measured

Local production build, 200 made-up websites, median of 5 cold loads, 390 px wide, 1.6 Mbps, 150 ms delay, CPU slowed 4 times. Google Analytics was blocked, so real pages are heavier. Script: `audit-tools/perf.mjs`.

| page | first byte | first paint | largest paint | layout shift | JavaScript | images | fonts |
|---|---|---|---|---|---|---|---|
| `/` | 152 ms | 884 ms | 3,756 ms | 0.138 | 240 KB | 359 KB | 84 KB |
| `/websites` | 152 ms | 696 ms | 696 ms | 0.080 | 181 KB | 99 KB | 0 |
| `/[slug]` | 152 ms | 680 ms | 680 ms | 0.080 | 118 KB | 101 KB | 0 |
| `/add-a-website` | 152 ms | 688 ms | 2,124 ms | 0.080 | 210 KB | 99 KB | 0 |

First byte is almost all simulated delay. JavaScript includes what Next preloads for linked pages. Live, single requests from this machine returned a first byte in 0.33 s (`/`), 0.48 s (`/websites`) and 0.15 s (`/add-a-website`).

## Endpoints and data

- `summaryTos.ts`: a website we do not have answers 500, not 404 (`.single()` errors at `:72`). A website without terms also answers 500 (`tosData[0]` of an empty list, `:95`). Both reproduced. The two queries could be one join.
- `[slug].tsx`: two queries in a row per page; the build logs every row (294 KB of log for 200 sites).
- `crawl.ts:171-184` updates columns that are not in `schema.sql` (`slug`, `website`, `normalized_url`, `tos_url`, `simplified_overview`, `docs`, `logo`), and ignores the error.
- `schema.sql` lacks `logo_svg`, which pages read and `populate_database.py` writes. It turns on row security with no policies, so a fresh self-hosted copy would return no rows to the public key. It has no index on `websites.url`, `websites.site_name` or `terms_of_service.website_id`.
- `search.ts` selects whole rows to show five names. The header sends a request on every keystroke with no debounce, so an older answer can replace a newer one.

## CI

- GitHub holds 3 runs in total, all "PR text" from the branch of #8: two failed, one was cancelled. Cause: that job calls the private action `arnenoori/pr-text`, which a public repo cannot resolve. The workflow was left out of the merge, so nothing is red now.
- Nothing slow to fix, because nothing runs. `bun install` took under 1 s here with a warm cache.
- One of my production builds failed in the Google Fonts step and the same code passed on the next try, so builds depend on that service. Self-hosted font files with row 6 would remove that.

## Docs that contradict the code

| says | actually |
|---|---|
| README: the extension "keeps track of what personal information users share with websites" (also in the manifest and `package.json`) | No code does this |
| README: "The extension will use the environment variables you set in the .env.local file" | It has a fixed address, `background.js:12` |
| README: create a bucket named "terms_of_service_files" | Code uploads to `terms_of_service` (`crawl.ts:16`) |
| README: `web/app/supabse/schema.sql`, `LICENSE.txt` | `web/app/supabase/schema.sql`, `LICENSE` |
| README: "View Demo" | Links to this repo, not tosbuddy.com |
| README: "We have made a 4 scripts" | There are 6 |
| README and `.env.local.example`: Claude Haiku | The Haiku version used is retired |
| `.env.local.example`: `GOOGLE_SEARCH_API_KEY` | Code reads `GOOGLE_API_KEY` and `GOOGLE_SEARCH_ENGINE_ID` (`crawl.ts:205-206`) |
| CONTRIBUTING: `websites` has `normalized_url`, `tos_url`, `favicon_url`, `simplified_overview`; `terms_of_service` has `content` | `schema.sql` has none of them |
| CONTRIBUTING: "sign-off of two other developers" | One-person project |
| Scripts README: run `check_and_update_tos.py`, `update_tos_prompt.py` | Both call `/api/summarization`, which is not in the code (live it answers 500) |
| Scripts README: logos are saved in `logo_svgs.csv` | `get_svgs.py` writes `logo_svg.csv`; `populate_database.py` reads `logo_svgs.csv`, which is not in the repo, so it stops there |
| README: `docker-compose up --build` | From reading: needs an outside network called `my_network`, and mounting the folder over `/app` hides the built app. Not run |

## Already good

- Install, lint and types pass on `main`; Next.js and React are on patched versions there.
- Pages are prerendered and first paint is under 0.9 s even throttled.
- Name, face logo, blue and teal colours, and the home page's soft background work; keep them.
- The Dockerfile keeps secrets out of the image. No committed key turned up in a pattern search of the current files (history not searched).
- No open pull requests to collide with.

## Could not check

- A real crawl and summary: needs an AI key and a database. Whether crawling can run on Vercel at all is also unknown.
- What data the old database held, and whether a backup exists.
- Vercel settings and logs, Google Analytics, and whether the extension is in the Chrome Web Store.
- Docker, and running the Python scripts: read only.
- The product has no working dark mode, so only light was captured.

## Before pictures

In `pr-shots/before/`, at 390 and 1440 wide. All names and summaries in them are made up, except `live-home-desktop.png`, which is the real site. To repeat: start `audit-tools/mock.mjs` with `PORT=54999`, build with `NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54999` and placeholder keys, start on port 3000, then run `shoot.mjs`, `states.mjs`, `ext.mjs` or `perf.mjs`.
