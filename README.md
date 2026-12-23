# grownest.pro

Website of Grow Nest. Built with [Astro](https://astro.build), hosted on Vercel, Spanish first with English under `/en/`.

## Publishing

Every push to `main` goes live on www.grownest.pro by itself. Every push to another branch gets a Vercel preview link.

## Add a guide (blog post)

1. Create one file: `src/content/guias/my-address.md` (Spanish) or `src/content/guides/my-address.md` (English). The file name is the address: `/guias/my-address/`.
2. Start it with:

   ```
   ---
   title: Up to about 60 characters
   description: One or two sentences, up to 160 characters
   date: 2027-01-05
   service: meta
   ---
   ```

   `service` is one of `meta`, `google`, `shopify`, `b2b`, `audit`, `whatsapp`, `email`, `envios`, `marketplaces`, `apps`.
   Optional: `updated: 2027-02-01` when the text changes, `translation: file-name` for the same guide in the other language (set it in both files), `draft: true` to keep it hidden.
3. Write the text in Markdown. Use `##` for headings; the title is added for you.
4. Push. The guides list, home page, service page, sitemap and structured data update on their own.

The English guides page appears once the first English guide exists.

## Where things are

| What | Where |
|---|---|
| Home page text | `src/data/home.json` |
| Service pages text | `src/data/services.json` |
| About, contact, privacy | `src/data/pages.json` |
| Addresses, menus, form labels, structured data | `src/lib/site.ts` |
| Weftora theme documentation | `src/content/weftora-guide.md` |
| Styles | `src/styles/site.css` |
| Form sending (Resend) | `api/contact.js` |

When you change the text of a page, change its `updated` date too: the sitemap uses it.

Both forms post to `/api/contact/`. The key is the `RESEND_API_KEY` variable in Vercel, Production only, so previews answer 503 "setup". Never put the key in this repository.

## Run it locally

```
npm install
npm run dev
npm run build
```
