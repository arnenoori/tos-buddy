# Contributing

## Add or update a summary

1. Read the company's current terms and privacy policy, both in full.
2. Copy a file in `web/app/data/sites`, fill it in, and add it to the list in `web/app/lib/sites.ts`.
3. Every statement names the document and the exact heading it comes from. Write nothing the documents do not say, and
   keep the conditions ("in the US", "unless you opt out within 30 days").
4. Put the date you read them in `readOn`.
5. Have someone else check each sentence against the source.

## Before you open a pull request

Run these in `web/app`. The same checks run on every pull request.

```sh
bun run lint
bunx tsc --noEmit
bun run test
bun run build
```
