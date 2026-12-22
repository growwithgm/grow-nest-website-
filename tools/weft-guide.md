Weft is a Shopify theme for fashion, hair and skin-care brands that sell to shoppers, to trade
buyers, or to both from one store. It has three presets:

| Preset | For | Type and shape |
|---|---|---|
| **Weft** | Fashion and clothing | Cormorant headings, Jost body, rounded buttons |
| **Tress** | Hair care, extensions and wigs | Archivo headings, Instrument Sans body, square corners |
| **Balm** | Skin care | Instrument Serif headings, Figtree body, soft rounded shapes |

Switching presets changes fonts, colors and shapes only. Your products, collections and content
stay where they are.

## 1. First steps

1. **Online Store › Themes › Customize.** Pick a preset under *Theme settings › Theme style*.
2. **Header and menus.** *Header* uses your *Main menu*. Add a second level to a link to get a
   dropdown, and a third level to get a mega menu with promo slots.
3. **Home page.** Every section ships with placeholder content. Pick collections in the *Featured
   collection* and *Collection list* sections and add images to the *Image banner* sections.
4. **Search & Discovery app.** Collection and search filters come from Shopify's free Search &
   Discovery app. Filtering is on by default in the collection template. Color filters can show
   swatches (*Theme settings › Swatches*).
5. **Cart.** *Theme settings › Cart › Cart type* (drawer or page) and *After adding to cart*.

## 2. Product pages

The product template is built from blocks you can reorder: vendor/SKU line, labels, title, price,
rating, variant picker, size guide, purchase options, buy buttons, description, specifications,
share and more.

- **Variant picker.** Buttons, dropdowns or swatches. Swatches use, in order: the variant image
  (when *Theme settings › Swatches › Swatch content* is *variant image*, the default), Shopify's
  own swatch for the option value, a color listed under *Swatches › Fallback colors*
  (`Name: #hex`, one per line), and otherwise the value's name as text.
- **Combined listings.** If your plan uses Shopify's Combined Listings app, choosing an option that
  belongs to another product switches to it without reloading the page.
- **Purchase options (subscriptions).** Appears automatically for products with selling plans,
  on the product page and in quick add. If a product *requires* a plan, the first plan is
  preselected.
- **Quick add / quick view.** Cards show *Add to cart* for single-variant products and *Choose
  options* (a drawer with the full picker) for the rest. On touch screens a bag icon opens the same
  drawer.
- **Sticky add to cart** appears whenever the main buy buttons are out of view.
- **Stock line** shows real inventory only. **Pickup availability** uses Shopify's local pickup.

### Size guide (fashion)

Add the *Size guide* block (`product-guide`) to the product template. It opens a modal (a bottom
sheet on phones) and can contain any of:

- an image, a page, or rich text, each of which can be bound to a metafield with the dynamic-source
  button;
- up to two label/value rows (for example *Fit* and *Best suited for*);
- **measurement tables built from product metafields.** Create these as *List of single line text*
  product metafields in the `custom` namespace, one value per size, in the same order as the
  product's Size option values:

| Garment | Metafield keys |
|---|---|
| General (dresses, tops, tunics, kaftans) | `custom.sc_<column>` |
| Jacket / coat / gilet | `custom.sc_jacket_<column>` |
| Kurti | `custom.sc_kurti_<column>` |
| Bottom wear | `custom.sc_pant_<column>` |
| Dupatta / stole (one size) | `custom.sc_dupatta_length`, `custom.sc_dupatta_width` |
| Blouse + skirt sets | `custom.sc_blouse_<column>`, `custom.sc_skirt_<column>` |
| Bags | `custom.sc_bag_length`, `_width`, `_side_width`, `_handle_length` |

`<column>` is one of: `shoulder_across`, `neck_width`, `armhole_around`, `bust_around`,
`bust_relaxed_around`, `bust_stretched_around`, `waist_around`, `waist_relaxed_around`,
`waist_stretched_around`, `hip_around`, `bottom_around`, `half_bottom_on_seam`, `sleeve_length`,
`sleeve_length_from_neck`, `total_length`.

Column headings and measuring tips appear in the customer's language automatically. The unit
(cm/inch), the name used for bottoms and the note under the table are block settings, so you set
them once. Empty columns are hidden per product. A product that fills two garments (a suit:
kurti + pant) gets two titled tables, each with its own measuring diagram.

The guide link appears next to the option named in the variant picker's *Guide option* setting
(default `Size`).

### Hair (Tress)

- *Attribute chips* and *Specifications* blocks show length, texture, density, cap size, lace type,
  weight, origin, method and pack quantity from your own product metafields.
- *Before/after* slideshow and *Routine steps* sections. Use only your own photographs.
- The `product.hair-care` template includes purchase options and the hair blocks.

### Skin (Balm)

- *Ingredients* block and *Ingredient spotlight* section, *How to use*, *Routine steps*, and a
  period-after-opening icon. The `product.body-care` template is ready to assign.
- Weft never adds claims of its own. Any efficacy, certification or review statement shown on your
  store comes from content you enter.

## 3. Wholesale and B2B

Weft uses Shopify's native B2B objects. Prices, catalogs, quantity rules and volume pricing are
set in Shopify admin; the theme displays them and never stores or changes a price. Everything
below is shown only to signed-in B2B customers unless a setting says otherwise. Retail shoppers
get no extra HTML, CSS or JavaScript from these features.

To style trade blocks without a B2B login, turn on **Theme settings › Wholesale › Preview as a
wholesale buyer in the editor**. Inside the theme editor each trade block then shows a sample with
a "Sample" badge. Visitors never see it.

### 3.1 Choose a buying option per product (product templates)

Which buying option a product uses is decided only by the **product template** you assign to it.
No tags are needed.

1. Shopify admin → **Products** → open the product.
2. In the right column, **Theme template** → pick one of the templates below → **Save**.
3. To change a template's layout, open the theme editor, choose **Products** in the template
   picker at the top, then the template by name.

| Template | Trade buyer sees | Retail visitor sees |
|---|---|---|
| Default product | Price per unit, rule chips, variant picker, wholesale quantity, sample button | Normal page |
| `wholesale-volume-pricing` | Default + volume pricing table + "Add N more to pay X each" hints | Normal page |
| `wholesale-size-color-grid` | Order matrix (size × color grid) + volume table + sticky summary on phones | Normal page |
| `wholesale-variant-rows` | Order matrix as one row per variant, with the rules bar + volume table | Normal page |
| `wholesale-prepacks` | Prepack picker (ready-made size runs) + quantity box | Normal page |
| `wholesale-units-cases` | Quantity box with the Units / Cases switch (starts in cases) + volume table | Normal page |

Every wholesale template also holds the normal retail buy box, so retail shoppers always see the
normal price and page. A product with only one variant on the grid or rows template gets a single
row, so it can still be ordered. Retail price and Order a sample are in every
template and show only when their data exists. Remove them per template in the editor if you do
not want them.

### 3.2 Product page blocks (category *Wholesale* in the editor)

| Block | Settings | Needs |
|---|---|---|
| Wholesale terms (rule chips) | — | Quantity rules |
| Wholesale quantity | Units / cases switch, start in units or cases | Quantity rules; optional `custom.case_size` |
| Volume pricing | Show next-price hint; rows before "Show all" (Theme settings) | Volume pricing |
| Order matrix | Grid or rows layout, rules bar, sticky summary on phones | Variants; quantity rules optional |
| Retail price | Label, show margin | `custom.rrp` |
| Order a sample | Label, show to | `custom.sample_variant` |
| Prepacks | Heading, size option name, link to the size grid, label cart lines, show to | `custom.prepacks` |

- **Units / cases.** The switch shows when the case size (variant metafield `custom.case_size`,
  else the quantity increment) is a multiple of the increment and the minimum fits in whole
  cases. The cart always receives units.
- **Retail price and margin.** "Retail price €16.95 · your margin 53%". The margin is hidden when
  the RRP currency differs from the buyer's currency or the RRP is not above the price.
- **Prepacks.** Each pack is checked against stock and quantity rules. A pack that cannot be
  bought says why and cannot be chosen.

### 3.3 Ordering pages

- **Quick order list.** Create a page and assign the `page.quick-order` template. Filters: in
  stock, ordered before, lines with a quantity. Tabs "Browse list · Order by SKU · Upload CSV"
  (setting *Show tabs*). Quantities stay when the buyer changes page.
- **Order pad (order by SKU, paste, CSV upload).** Inside the quick order tabs, or alone: create a
  page with the `page.order-pad` template. Settings: rows, most lines per paste or file, paste
  box, CSV upload.
- **Buy again.** Create a page with the `page.buy-again` template (it is also below the quick
  order list). Settings: orders to read (1–5), most products shown, show to.
- **Collection table view.** Collection section settings: *Table view for wholesale buyers*,
  default view, variants shown inline.
- **Product cards.** Theme settings › Wholesale › *Ordering from product cards*: Off, In a drawer,
  or On the card (stepper + Add; "Choose sizes and quantities" for products with variants).

Then choose the pages in **Theme settings › Wholesale**: Wholesale sign-in page, Wholesale
application page, Quick order page and Buy again page. An empty setting hides its link in the
company menu.

### 3.4 Cart

| Setting | Where | What it does |
|---|---|---|
| Trade minimum order | Theme settings › Wholesale › Cart | Band "Add €280.00 more to reach the €1,000 trade minimum" with a progress bar; the theme's checkout buttons stay off and read "Checkout opens at €1,000". 0 = off. Hidden when the cart is in another currency than the shop's |
| Order details: show to, requested delivery date, earliest delivery (days from today) | Cart drawer and Cart page sections | The date is saved as the cart attribute *Requested delivery date* and shows on the order, next to the order note |
| Cart tools | Cart drawer and Cart page sections | Download order sheet (CSV), Clear cart (with a confirmation). Wholesale buyers, everyone, or off |

**Important:** the trade minimum stops the theme's checkout buttons only. A buyer who reaches
checkout another way (a checkout link, an app) is not stopped. For a hard stop at checkout,
install a checkout rules app from the Shopify App Store (custom Shopify Functions are Plus-only).
Shopify asks for PO numbers at checkout, so the cart has no PO field.

### 3.5 Header company menu

B2B buyers see a company · location chip. It opens a menu with the locations (the current one is
checked), store credit when there is a balance, and the links Quick order, Buy again, Orders,
Account and Sign out.

### 3.6 Trade-only products for guests

Tag a product with the **Wholesale-only tag** (Theme settings › Wholesale, default `b2b`). Then
choose *Trade-only products for guests*:

- **Hide them** (default): guests do not see the product in grids, search or recommendations.
- **Show with a sign-in link**: guests see the card with a "Trade only" badge and "Sign in for
  trade price", without a price or add button.

The theme never prints the price of a trade-only product for a guest (cards, product page,
structured data, social meta tags, quick add, search). Shopify's own analytics script may still
include it; the theme cannot change platform output.

### 3.7 Data each option needs

| Option | Store data | Where you set it |
|---|---|---|
| Rule chips, quantity, units/cases | Quantity rules (min, max, increment) in a B2B catalog | Catalogs → product → quantity rules |
| Volume table, next-price hints | Volume pricing (price breaks per variant) | Catalogs → product → volume pricing |
| Which buying option a product uses | Product template | Products → product → Theme template |
| Units/cases switch | Optional variant metafield `custom.case_size` (Integer) | Settings → Custom data → Variants |
| Retail price and margin | Variant (or product) metafield `custom.rrp` (Money) | Settings → Custom data |
| Order a sample | Product metafield `custom.sample_variant` (Product variant reference); that variant must be in the B2B catalog | Settings → Custom data |
| Prepacks | Product metafield `custom.prepacks` (JSON), format below | Settings → Custom data |
| Trade-only products | Product tag = the Wholesale-only tag (default `b2b`) | Products → tags |
| Minimum order | Theme setting; a checkout rules app for a hard stop | Theme settings › Wholesale |
| Company menu, payment terms | Companies, locations, payment terms | Customers → Companies |

Prepacks JSON (one entry per pack; the sizes are values of the *Size* option):

```json
[{"name": "Core run", "sizes": {"S": 1, "M": 2, "L": 2, "XL": 1}},
 {"name": "Big sizes", "sizes": {"L": 2, "XL": 2}}]
```

When data is missing, the block shows nothing.

### 3.8 Shopify plans

On Basic, Grow and Advanced: quantity rules, volume pricing, the quick order list, net payment
terms, checkout to draft order, reorders and PO numbers all work. Catalogs can be assigned only
through B2B markets (up to 3). Catalogs assigned to a single company and deposits need Shopify
Plus. Weft does not depend on any Plus-only feature.

## 4. Markets, languages and right-to-left

- Country/currency and language selectors appear in the header, the mobile menu and the footer when
  your store has more than one market or language.
- Storefront translations: English, French, German, Italian, Spanish, Dutch, Portuguese (Portugal),
  Japanese and Arabic. Editor translations: the same minus Arabic.
- Arabic (and other right-to-left languages) switch the layout to right-to-left automatically.

## 5. Customer accounts

Weft supports Shopify's customer accounts. With *classic* accounts, the login page shows *Sign in
with Shop* above the email form when Shop sign-in is available on your store (setting on the login
section). With *new* customer accounts, Shopify hosts sign-in, including Shop.

## 6. Accessibility and performance

- Keyboard support for menus, drawers, dialogs, the size guide and quick add; focus returns to the
  button that opened a drawer; visible focus rings; reduced-motion support.
- Section CSS loads only on pages that use the section; menus, drawers and the lightbox load their
  CSS and JavaScript on demand.
- Keep alt text on your images and pick color-scheme combinations with enough contrast. The
  shipped schemes pass WCAG AA.

## 7. Privacy

Weft does not ship analytics, tracking pixels or third-party scripts. Add tracking through Shopify's
*Customer events* (pixels) so it respects customer privacy settings. For your own code, use the *Custom Liquid* section or block.

## 8. Installing and updating

1. **Install.** From the Theme Store, *Add theme* puts Weft in your theme library unpublished.
   Choose the preset (Weft, Tress or Balm) when you add it, or later under *Theme settings*.
2. **Preview before publishing.** *Customize* → check the home page, a product, a collection and
   the cart on desktop and mobile → *Publish*.
3. **Updates.** When a new version is released, Shopify offers it in your theme library. Updating
   adds a new copy of the theme with your settings carried over; your published theme is not
   changed until you publish the new copy. Check the release notes for anything that needs a
   setting reviewed.
4. **Custom code.** Edits to theme files are not carried into updates. Prefer the *Custom Liquid*
   section and block, which live in your templates and survive updates.

## 9. Navigation and collections

- **Main menu.** *Online Store › Navigation*. One level = links; two levels = dropdown; three
  levels = mega menu. Promo tiles are added as blocks in the *Header* section.
- **Footer menu.** The footer *Menu* blocks default to the *Footer* menu.
- **Collections.** The collection template shows the collection image, title and description in
  the *Collection banner*, then the product grid with filters and sorting.
- **Pagination.** *Theme settings › Layout and design › Pagination*: page numbers, a *Load more*
  button, or infinite scroll. Infinite scroll keeps a normal link as fallback, so every page
  stays reachable with JavaScript off and by keyboard.
- **Product cards.** *Theme settings › Product cards*: image ratio, hover image, swatches, sizes,
  rating, vendor and quick add.

## 10. Selling to shoppers (D2C)

- **Quick add** on cards (*Theme settings › Product cards › Quick add*) opens a drawer with the
  variant picker, selling plans and buy buttons.
- **Product recommendations.** The *Product recommendations* section uses Shopify's automatic
  related products. The *Complementary products* block (in the product information column) shows
  the products you pick in the Search & Discovery app; it stays hidden until you set some.
- **Recently viewed** section on the product template.
- **Product compare** (*Theme settings › Product compare*, off by default).
- **Stock messages** (*Theme settings › Product inventory*) use your real inventory counts only.
- **Subscriptions.** Products with selling plans show *Purchase options*; the chosen plan is shown
  on the cart line.
- **Shop Pay Installments** appear under the price when your store is eligible (*Show Shop Pay
  Installments* on the *Price* block, on by default).
- **Gift cards.** Gift card products show *Send as a gift* with recipient email, name, message and
  send date (a *Buy buttons* block setting, on in the default product template).

## 11. Performance recommendations

- Upload images at least 2000 px wide; Weft serves smaller sizes automatically.
- Keep the first section on each page light: one hero image, not a video, gives the fastest first
  paint.
- Every app adds scripts. Remove apps you no longer use.
- Use one or two font families; each extra weight is another download.

## 12. Troubleshooting

| Symptom | Check |
|---|---|
| No filters on collections | Install Shopify's Search & Discovery app and add filters there. |
| No accelerated checkout buttons in the cart | Enable Shop Pay, Apple Pay, Google Pay or PayPal in *Settings › Payments*; the buttons appear only for eligible wallets. |
| No Shop Pay Installments banner | Installments need Shop Pay and an eligible store currency and country. |
| No *Follow on Shop* button | Needs Shop Pay; turn it on in the footer's social block. |
| Wholesale prices not shown | The customer must be logged in as a B2B company contact; prices come from the company's catalog. |
| Size guide link missing | The size guide shows when the block has an image, page, text or size-chart metafields for that product. |
| Arabic layout not right-to-left | Publish Arabic in *Settings › Languages*; the layout follows the visitor's language. |

## 13. Frequently asked questions

- **Can I use Weft for retail only?** Yes. Wholesale blocks show nothing to shoppers who are not
  B2B contacts.
- **Do I need apps?** No app is required. Filters use Shopify's free Search & Discovery app; reviews
  appear when a reviews app writes Shopify's standard rating metafield.
- **Can buyers request a quote?** Quotes need an app from the Shopify App Store. Weft works with
  any app that adds an app block to the product page: add the block in the theme editor.
- **Will switching preset delete my content?** No. Presets change design settings only.
- **Which Shopify plan do I need for B2B?** Basic, Grow and Advanced support quantity rules, volume
  pricing, the quick order list, payment terms and checkout to draft. Catalogs assigned to a
  single company and deposits need Shopify Plus (see 3.8).
- **How do I give one product the size and color grid?** Products › open the product › **Theme
  template** › `wholesale-size-color-grid`. Each buying option is its own product template (3.1).
- **Why is the retail price line missing?** It needs the `custom.rrp` money metafield on the
  variant or product, in the same currency as the cart (3.7).
- **Does the trade minimum stop checkout?** It disables the theme's checkout buttons. A hard stop
  at checkout needs a checkout rules app (3.4).
- **How do I update Weft?** Online Store › Themes › Weft › the update notice. Updates keep your
  settings; code you edited yourself is not carried over (see 15).

## 14. Support

**Contact:** the [support form](/weft/support/). Include your store URL (`your-store.myshopify.com`), the theme
version (Online Store › Themes › Weft › … › Edit theme info) and the steps that show the problem.

**Response time:** a first reply within **two business days** (Monday to Friday).

**Included:** help with Weft's own features, sections, blocks and settings; how Weft works with
Shopify features (B2B, Markets, Search & Discovery, selling plans, customer accounts); fixes for
defects in Weft's code, delivered in a theme update.

**Not included:** design changes beyond the theme settings, custom sections or code changes,
third-party app setup or app conflicts caused by an app, store content, product data, imagery and
migration.

See the [support page](/weft/support/) for the full policy.

## 15. Editing theme code

**Duplicate the theme before you edit any code** (Online Store › Themes › … › Duplicate) and make
your changes in the copy. Code edits are not covered by support and are not carried over when you
update Weft. For custom work, hire a Shopify Partner (https://www.shopify.com/partners/directory).
