---
title: Clicks on Meta Ads but no sales
description: Seven checks, in order, to find out whether the ad, the page, the checkout or the tracking is failing before you touch the budget.
date: 2026-12-24
service: audit
translation: clics-pero-no-ventas
---

If people click and nobody buys, the problem can be in four places: who sees the ad, what it promises, what they find in your store, or how you measure the sale. Changing the campaign before you know which one is failing usually makes things worse.

Run these checks in order. The first ones are quick and rule out the most serious faults.

## 1. Buy from your own store on a phone

Open your ad on a phone, not a computer, and complete a real order. Notice how long the page takes, whether the price matches the ad and whether every payment method appears.

Look closely at:

- Shipping costs. If they only appear at the last step, many people leave there.
- Payment methods. They change by country: many shoppers expect iDEAL in the Netherlands, Bancontact in Belgium or Bizum in Spain. Check that the ones you offer work.
- Any discount codes you advertise.
- The buy button on sold-out variants.

If the order cannot be completed, pause the campaign and fix that first.

## 2. Check that the sale is recorded

Open Events Manager in Meta and look for the order you just placed. There should be one purchase event, with its value and currency, and only one.

If it is missing, you may be selling without Meta knowing. If it appears twice, the pixel and the Conversions API are sending the same purchase without a shared identifier. We explain this in the guide on [why Meta and Shopify do not show the same sales](/en/guides/why-meta-and-shopify-sales-do-not-match/).

## 3. Look at the campaign objective

A traffic campaign looks for people who click. A sales campaign looks for people who buy. If you chose traffic, Meta is doing exactly what you asked.

In a sales campaign, check the event chosen in the ad set too. If it is optimising for "view content" or "add to cart", it will bring you people who do that.

## 4. Separate link clicks from the rest

The "Clicks (all)" column includes taps on the photo, the profile or "see more". The one you want is **link clicks**, and better still, **landing page views**.

Many link clicks with few landing page views means the page is too slow or people are tapping by accident.

## 5. Find the step where they leave

In Shopify or GA4, see how many people reach each step:

| Where it breaks | What is usually wrong |
|---|---|
| They view the product but do not add it to the cart | Price, photos, sizing or trust are not convincing |
| They add to the cart but do not start checkout | Shipping costs or delivery times appear too late |
| They start checkout but do not finish | Their payment method is missing, there is an error, or you ask for too much |
| They never look at the product | The ad promises something different from what they see on arrival |

Now you know which page needs fixing.

<figure class="fig"><svg viewBox="0 0 400 400" role="img" aria-labelledby="embudo-t embudo-d"><title id="embudo-t">Where the sale is lost</title><desc id="embudo-d">Six steps from the click to the purchase recorded in Meta, and what to check if the path breaks at each one.</desc><rect x="0" y="0" width="400" height="38" fill="#0B5D7E"/><text x="14" y="25" font-size="17" font-weight="800" fill="#fff" text-anchor="start">1. Link click</text><path d="M14 38v30" stroke="#E2543E" stroke-width="3" stroke-dasharray="5 4"/><text x="26" y="58" font-size="15" font-weight="500" fill="#0C2430" text-anchor="start">Breaks here: the page loads slowly</text><rect x="0" y="72" width="372" height="38" fill="#0B5D7E"/><text x="14" y="97" font-size="17" font-weight="800" fill="#fff" text-anchor="start">2. Sees the product</text><path d="M14 110v30" stroke="#E2543E" stroke-width="3" stroke-dasharray="5 4"/><text x="26" y="130" font-size="15" font-weight="500" fill="#0C2430" text-anchor="start">Breaks here: price, photos or trust</text><rect x="0" y="144" width="344" height="38" fill="#0B5D7E"/><text x="14" y="169" font-size="17" font-weight="800" fill="#fff" text-anchor="start">3. Adds to cart</text><path d="M14 182v30" stroke="#E2543E" stroke-width="3" stroke-dasharray="5 4"/><text x="26" y="202" font-size="15" font-weight="500" fill="#0C2430" text-anchor="start">Breaks here: surprise shipping or delivery</text><rect x="0" y="216" width="316" height="38" fill="#0B5D7E"/><text x="14" y="241" font-size="17" font-weight="800" fill="#fff" text-anchor="start">4. Starts checkout</text><path d="M14 254v30" stroke="#E2543E" stroke-width="3" stroke-dasharray="5 4"/><text x="26" y="274" font-size="15" font-weight="500" fill="#0C2430" text-anchor="start">Breaks here: no suitable payment method</text><rect x="0" y="288" width="288" height="38" fill="#0B5D7E"/><text x="14" y="313" font-size="17" font-weight="800" fill="#fff" text-anchor="start">5. Order placed</text><path d="M14 326v30" stroke="#E2543E" stroke-width="3" stroke-dasharray="5 4"/><text x="26" y="346" font-size="15" font-weight="500" fill="#0C2430" text-anchor="start">Breaks here: tracking is failing</text><rect x="0" y="360" width="260" height="38" fill="#2FB35B"/><text x="14" y="385" font-size="17" font-weight="800" fill="#06281A" text-anchor="start">6. Purchase in Meta</text></svg><figcaption>The path of a sale. Find the first step where the numbers drop and start there.</figcaption></figure>

## 6. Compare the ad with the page

Put the ad and the product page side by side. It should be the same product, the same price and the same offer, visible without scrolling.

A common mistake is advertising a dress and sending people to the home page. Whoever clicked wanted that dress and will not go looking for it.

If you sell in several countries, check the language and currency as well. An ad in English that lands on a page in Spanish loses people straight away.

## 7. Give it enough data before deciding

With few visits, having no sales can be chance. Before you switch off an ad, see how many visits your store needs for one sale from your other channels, and compare.

Avoid changing the budget, the audience and the ad on the same day. If things improve, you will not know why.

## Where to start

Start with checkout, move on to tracking and leave the campaign for last. A page that does not convince people will not start convincing them because the budget is higher.
