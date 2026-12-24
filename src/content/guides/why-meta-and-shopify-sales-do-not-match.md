---
title: Why Meta and Shopify do not show the same sales
description: What each platform counts, which differences are normal and how to spot a pixel or Conversions API error.
date: 2026-12-24
service: meta
translation: por-que-meta-y-shopify-no-muestran-las-mismas-ventas
---

Meta and Shopify almost never show the same number, and it is not always a mistake. Each one answers a different question. Shopify tells you how many orders you received. Meta tells you how many it believes its ads influenced.

What matters is knowing which difference is normal and which one means something is set up wrong.

## What each one counts

**Shopify** records every order and, in its marketing reports, usually credits it to the visit that brought the customer. If someone saw your ad, left, and came back two days later by searching for your brand on Google, the order may appear as search.

**Meta** counts a purchase if that person saw or tapped an ad within a set period. With the usual settings that is seven days from the click, one day from other interactions with the ad and one day from a view. In the example above, Meta claims the sale too.

Both reports are correct by their own rules.

<figure class="fig"><svg viewBox="0 0 400 282" role="img" aria-labelledby="fechas-t fechas-d"><title id="fechas-t">One order, two different reports</title><desc id="fechas-d">Someone taps the ad on Monday, searches for the brand on Google on Wednesday and buys. Meta records the sale on Monday and Shopify on Wednesday.</desc><path d="M20 34H380" stroke="#0C2430" stroke-width="4"/><circle cx="90" cy="34" r="11" fill="#E2543E"/><text x="90" y="14" font-size="16" font-weight="800" fill="#0C2430" text-anchor="middle">Monday</text><text x="90" y="68" font-size="15" font-weight="500" fill="#0C2430" text-anchor="middle">Taps the ad</text><text x="90" y="88" font-size="15" font-weight="500" fill="#0C2430" text-anchor="middle">and leaves</text><circle cx="310" cy="34" r="11" fill="#E2543E"/><text x="310" y="14" font-size="16" font-weight="800" fill="#0C2430" text-anchor="middle">Wednesday</text><text x="310" y="68" font-size="15" font-weight="500" fill="#0C2430" text-anchor="middle">Searches your brand</text><text x="310" y="88" font-size="15" font-weight="500" fill="#0C2430" text-anchor="middle">on Google and buys</text><rect x="0" y="112" width="400" height="78" fill="#0B5D7E"/><path d="M79 113l11-12 11 12Z" fill="#0B5D7E"/><text x="16" y="137" font-size="18" font-weight="800" fill="#fff" text-anchor="start">Meta: 1 purchase, on Monday</text><text x="16" y="159" font-size="15" font-weight="500" fill="#fff" text-anchor="start">Credited to the ad because the click</text><text x="16" y="179" font-size="15" font-weight="500" fill="#fff" text-anchor="start">was less than seven days ago</text><rect x="0" y="204" width="400" height="78" fill="#2FB35B"/><path d="M299 205l11-12 11 12Z" fill="#2FB35B"/><text x="16" y="229" font-size="18" font-weight="800" fill="#06281A" text-anchor="start">Shopify: 1 order, on Wednesday</text><text x="16" y="251" font-size="15" font-weight="500" fill="#06281A" text-anchor="start">It may show up as search, because</text><text x="16" y="271" font-size="15" font-weight="500" fill="#06281A" text-anchor="start">the last visit came from there</text></svg><figcaption>A single order, counted correctly by both, on different days and channels. Example with the seven-day click window.</figcaption></figure>

## What changed in 2026

If you are comparing with last year, bear in mind that Meta has changed how it counts:

- Since March 2026, click attribution only includes link clicks. Other taps on the ad used to count as well.
- The old engaged-view category became engage-through attribution and now includes those other actions.
- In January, the seven-day and 28-day view windows [stopped being available in the API](https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/), so some third-party reports show fewer sales than before.

This [analysis of Meta Ads attribution](https://www.jonloomer.com/meta-ads-attribution-2026/) covers the details.

## Normal differences

- **The date.** Meta usually assigns the sale to the day the ad was seen or tapped. Shopify uses the day of the order.
- **The time zone.** If the ad account and the store use different ones, the days will not match.
- **Cancellations and returns.** Shopify takes them off net sales. Meta normally keeps the original purchase.
- **Consent.** If a visitor does not accept cookies, Meta may never receive that purchase. This matters in the European Union and the United Kingdom, where you need permission for advertising cookies.
- **Tax and shipping.** You may be sending Meta the order total while looking at net sales in Shopify.

## Signs that something is wrong

Suspect the setup when you see any of these:

1. Meta shows more purchases than the total orders in your store.
2. The number of purchases in Meta is almost exactly double.
3. Shopify has orders every day and Meta has gone several days without recording any.
4. The purchase value is zero or in another currency.

## How to check

### Place a test order

Buy from a phone, accept cookies and look for the order in Events Manager. You should see one purchase event with the right value and currency.

### Check deduplication

Many stores send the purchase twice on purpose: once from the browser, with the pixel, and once from the server, with the Conversions API. Meta joins them if both carry the same event name and the same event ID. If they do not match, it counts two sales.

### Look for repeated pixels

It is common to find the pixel installed in the official app, in the theme code and in an old app. Keep a single installation.

### Compare the same period

Use the same dates, time zone and currency. In Meta you can also compare attribution settings and see how much comes from clicks and how much from views.

## Which number to use for decisions

To know how the business is doing, use Shopify: those are the real orders. To compare one ad with another, use Meta, because it applies the same rule to all of them.

Once a week, look at the whole picture: total store sales against total ad spend. If you spend more and total sales do not move, it does not matter how good the Meta dashboard looks.
