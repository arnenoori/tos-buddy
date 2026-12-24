<p align="center">
  <img src="web/app/public/images/tosbuddy-logo.png" alt="TOS Buddy" width="160" height="160">
</p>

# TOS Buddy

Terms of service, made easy to understand. [tosbuddy.com](https://tosbuddy.com) turns the terms and privacy policy of
well-known websites into a short summary: the short answer first, then what is worth knowing, with the section each
point comes from. A Chrome extension shows the same summary for the site you are on.

The summaries are not legal advice.

## Where things are

| Folder                                       | What it is                                                            |
| -------------------------------------------- | --------------------------------------------------------------------- |
| [`web/app`](web/app)                         | The website: Next.js (Pages Router) and Tailwind CSS                  |
| [`web/app/data/sites`](web/app/data/sites)   | The summaries, one file per website. The site reads nothing else      |
| [`chrome_extension`](chrome_extension)       | The Chrome extension, plain JavaScript with no build step             |
| [`web/scripts/data`](web/scripts/data)       | A list of websites that could be summarized next                      |

## Run the website

You need [Bun](https://bun.sh). No keys or database are needed.

```sh
cd web/app
bun install
bun run dev
```

Then open http://localhost:3000.

"Add a website" is the one part that needs more. It crawls the site, asks Claude for a draft and stores the draft in
Supabase for someone to check; without settings the form says it cannot add websites. To turn it on, copy
`.env.local.example` to `.env.local` and fill it in, create the tables from [`supabase/schema.sql`](web/app/supabase/schema.sql),
add a storage bucket called `terms_of_service`, and allow the key you use to read and write both. The crawler also needs a
browser: `bunx playwright install chromium`.

## Run the extension

1. Open `chrome://extensions` and turn on Developer mode.
2. Click "Load unpacked" and pick the `chrome_extension` folder.

It asks tosbuddy.com. To use your own copy of the site, change `host_permissions` in `chrome_extension/manifest.json` to
`http://localhost:3000/*` and reload the extension. Do not commit that change.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT, see [LICENSE](LICENSE). The fonts in `web/app/fonts` have their own license files.

Made by [Arne Noori](https://twitter.com/arnenoori) and [Connor O'Brien](https://github.com/connorpobrien).
