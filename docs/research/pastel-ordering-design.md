# Design guidance for a pastel food ordering site

Research for [#8](https://github.com/ArrayaWongsaita/dn_3_w_food/issues/8), read on 2026-12-24. It gives evidence for the theme ([#9](https://github.com/ArrayaWongsaita/dn_3_w_food/issues/9)) and page prototypes; it does not choose a theme. Terms follow `GLOSSARY.md`.

Each source is a page we opened unless it is listed under [Unconfirmed](#unconfirmed). "Measured" marks our own calculation or browser check. "Inference" marks our reading, not a source's statement.

## Status of the starting claims

| Claim | Status | What the source says |
| --- | --- | --- |
| Pastels need deeper tones to avoid looking washed out (Designmodo) | **Unconfirmed** | The [page](https://designmodo.com/pastel-colors/) returned HTTP 403. The contrast measurements below support dark text on pastels, but not the "washed out" wording. |
| Text 4.5:1, large text 3:1, non-text 3:1, target 24x24 CSS px | **Confirmed**, with exceptions | See [section 1](#1-readable-pastels). Not every button needs a visible edge, and targets under 24px can pass through spacing. |
| Looped Thai has a small reading advantage for paragraphs (ATypI) | **Corrected** | The cited [ATypI abstract](https://atypi.org/?p=34632) says reading performance "was not affected". The small advantage is in the [full study write-up](https://www.typotheque.com/research/effects-of-loops-in-thai). |
| People who cannot edit a cart item sometimes abandon (Baymard) | **Confirmed**, source corrected | Not on the [industry page](https://baymard.com/industries/food-delivery-and-takeout-ux). It is in a [2022 article](https://baymard.com/blog/food-delivery-takeout-launch), as test-participant quotes without a rate. |
| A status tracker alone can cause anxious rechecking (NN/g) | **Confirmed** | [NN/g](https://www.nngroup.com/articles/status-tracker-progress-update/): users "end up obsessively checking the tracker". The article is mostly about deliveries and long processes. |
| Staff screens use columns by status, elapsed time, large targets, saturated colours | **Corrected** | Neither page describes one column per status. Elapsed time is in both; large targets and saturated colours are only in the VP0 vendor article. See [section 5](#5-staff-order-screens). |

## 1. Readable pastels

- Normal text needs [4.5:1](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Large text (about 24px, or 18.5px bold) needs 3:1. Ratios are not rounded up. Inactive controls are exempt.
- Visual information needed to identify a control or its state needs [3:1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) against adjacent colours. A button does not need a visible boundary if its text or icon already identifies it. A border that is the only sign of a text input does need 3:1.
- Targets need [24x24 CSS px](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), with exceptions including spacing and inline links. The same page suggests the stricter 44x44 for important controls.
- [Colour cannot be the only carrier of information](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) (Level A).

Measured with the WCAG formula, for the candidates in #9:

| Candidate | Dark colour on its three pastels | Dark colour on white | Pastels on white |
| --- | --- | --- | --- |
| A, Thai sweets | 5.61 to 6.19 | 7.57 | 1.22 to 1.35 |
| B, fruit sorbet | 6.13 to 6.55 | 8.62 | 1.32 to 1.41 |
| C, seaside | 6.62 to 7.37 | 8.35 | 1.13 to 1.26 |

All three can carry normal text in the dark colour. Within each candidate the pastels differ from each other by only 1.03 to 1.11, so two pastels side by side cannot show a state by themselves.

## 2. Thai typography

**Looped or loopless.** Typotheque's [study](https://www.typotheque.com/research/effects-of-loops-in-thai) is the best evidence found, with limits: the publisher sells Thai fonts, the write-up gives no effect sizes, and the test used a 45-inch display, not a phone.

- Continuous reading (38 people): a "small significant difference" in favour of looped text; comprehension did not differ.
- Distance reading (41 people): younger readers did better with loopless text, older readers with looped.
- Attitudes (139 people): looped text felt more readable at all ages. Looped read as "classical" and "formal", loopless as "modern".

**Line height.** [Material Design](https://m2.material.io/design/typography/language-support.html) classes Thai as a "tall" script that needs extra line height, without giving a ratio. The W3C [Thai resources](https://www.w3.org/TR/thai-lreq/) and [gap analysis](https://www.w3.org/TR/thai-gap) give no line-height value either.

**Wrapping.** Thai [puts spaces between phrases, not words](https://www.w3.org/TR/thai-lreq/). The [gap analysis](https://www.w3.org/TR/thai-gap) records that browsers can wrongly wrap `ๆ` to the start of a line.

**Open-licence fonts.** Every font below has the SIL Open Font License 1.1 in its linked `google/fonts` folder and is in the `next/font/google` data of the installed Next.js. Loops were checked by rendering `บผนมดคอ`; most families' own descriptions also state it. Height is measured from the top of the tallest stacked mark to the bottom of the lowest one in a sample string, as a multiple of font size.

| Font | Form | Weights | Height | Browser default line height |
| --- | --- | --- | --- | --- |
| [Noto Sans Thai Looped](https://github.com/google/fonts/tree/main/ofl/notosansthailooped) | Looped | 100-900 | 1.54 | 1.62 |
| [IBM Plex Sans Thai Looped](https://github.com/google/fonts/tree/main/ofl/ibmplexsansthailooped) | Looped | 100-700 | 1.61 | 1.65 |
| [Sarabun](https://github.com/google/fonts/tree/main/ofl/sarabun) | Looped | 100-800 | 1.70 | 1.31 |
| [K2D](https://github.com/google/fonts/tree/main/ofl/k2d) | Looped, modern | 100-800 | 1.70 | 1.31 |
| [Mali](https://github.com/google/fonts/tree/main/ofl/mali) | Looped, handwritten | 200-700 | 1.85 | 1.31 |
| [Itim](https://github.com/google/fonts/tree/main/ofl/itim) | Looped, handwritten | 400 only | 1.38 | 1.23 |
| [Noto Sans Thai](https://github.com/google/fonts/tree/main/ofl/notosansthai) | Loopless | 100-900 | 1.44 | 1.54 |
| [Mitr](https://github.com/google/fonts/tree/main/ofl/mitr) | Loopless, rounded | 200-700 | 1.42 | 1.58 |
| [Prompt](https://github.com/google/fonts/tree/main/ofl/prompt) | Loopless | 100-900 | 1.33 | 1.50 |
| [Anuphan](https://github.com/google/fonts/tree/main/ofl/anuphan) | Loopless | 100-700 | 1.31 | 1.31 |

A line height below the "Height" value can let marks on neighbouring lines touch in the worst case.

## 3. Menu, cart and guest checkout on phones

- **Editing in the cart.** In [Baymard's 2022 testing](https://baymard.com/blog/food-delivery-takeout-launch) (90+ sessions on US sites), people without an edit option expected to delete the item and start again; one said "I might just abandon it and then go somewhere else". Chipotle's "Edit" link on each cart item was the good example.
- **Back button.** In the same testing, pressing Back at Domino's lost a participant's whole order. An app-install banner crowded Panera's mobile menu.
- **Speed.** In [Baymard's 2026 survey](https://baymard.com/research-articles/food-delivery-and-takeout-quantitative-ux-insights-2026) of 1,113 US shoppers, 55% ordered within 15 minutes of wanting food. It recommends easy cart editing and few pages.
- **Unexpected fees.** In that survey 54% said they would likely stop ordering because of them.
- **Few fields.** Baymard finds [the number of fields matters more than the number of steps](https://baymard.com/research-articles/checkout-flow-average-form-fields) and recommends one "Full Name" field.
- **Phone number.** Baymard reports that some users [give false numbers or leave](https://baymard.com/blog/explain-phone-number-field) when a required phone field is not explained.
- **Cart feedback.** WCAG's [status message](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) criterion (AA) uses a cart count update as an example: screen readers should be told without moving focus.

## 4. Order Status for Pickup

- [NN/g](https://www.nngroup.com/articles/status-tracker-progress-update/) separates trackers, which people must check ("pull"), from progress updates sent to them ("push"). It advises putting the latest update first, using plain language, keeping earlier updates visible, and showing accurate updates.
- Uber Eats' restaurant app [notifies the customer](https://merchants.ubereats.com/au/en/academy/orders) when staff confirm an order and when it is ready.
- Baymard found that many takeout sites [did not explain Pickup details or how to track an order](https://baymard.com/research-articles/food-delivery-takeout-launch).

No source tested a Pickup-only status page like ours.

## 5. Staff Order screens

| Product | Layout by status | Waiting time and urgency | Alerts |
| --- | --- | --- | --- |
| [Lightspeed](https://resto-support.lightspeedhq.com/hc/en-us/articles/360038229134-Navigating-the-Kitchen-display) | Status **filters** with counts. Columns only pack tickets, oldest at the left. | Time since the order was placed. Untouched new tickets can flash. | Sound not covered |
| [Uber Eats Orders](https://merchants.ubereats.com/au/en/academy/orders) | **Tabs**: New, In Progress, Ready for pick-up. Can switch to all orders at once. | Not covered | Sound plus flashing green light |
| [Square KDS](https://squareup.com/help/us/en/article/7944-get-started-with-square-kds-android) | 4 to 10 ticket columns | Yellow then red timer, minutes set by the restaurant | Sound on/off, choice of sound, volume; tickets can be recalled |
| [Square Orders](https://squareup.com/help/us/en/article/8322-set-up-order-manager-on-your-point-of-sale) | Not covered | Not covered | Full-screen alert, 3 seconds up to "Until dismissed"; sound plays once |

- Lightspeed uses grey for new, orange for preparing, green for done and red for voided.
- [VP0](https://vp0.com/blogs/restaurant-kitchen-display-system-kds-ui/), a vendor promoting its own templates, recommends whole-ticket touch areas, saturated state colours, fresh/warning/late ageing, and undo for mistakes. It never mentions status columns or sound. Treat it as opinion.

**Browser sound limits**

- Chrome allows sound [after the user has interacted with the domain](https://developer.chrome.com/blog/autoplay), or if the site is installed. A Web Audio context may need `resume()` after a gesture.
- WebKit says to [assume any audio needs a user gesture](https://webkit.org/blog/7734/auto-play-policy-changes-for-macos/), and that permission is granted per media element. Its [iOS post](https://webkit.org/blog/6784/new-video-policies-for-ios/) lists `touchend`, `click`, `doubleclick` and `keydown` handlers as gestures (written about video).
- `play()` returns a promise. [`NotAllowedError`](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay) means it was blocked, so the page can show a button.
- The [Screen Wake Lock API](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API) keeps the tablet awake. It needs HTTPS and must be requested again after the page was hidden.

## 6. Real sites opened

Opened in Chrome at 390x844 on 2026-12-24. Colours and ratios are measured from the live page; seasonal content will change.

| Site | What it does | Lesson |
| --- | --- | --- |
| [Butterbear](https://butterbear.co.th/) (Thailand) | Cream `#FEECC5` page, green `#205A41` text (6.9:1), yellow pill buttons with brown text (6.6:1), white rounded header, mascot art | Closest reference: soft, playful and still readable |
| [Van Leeuwen](https://vanleeuwenicecream.com/) | Cream, pink and mint blocks; black text; pink button with a black outline and thick lower edge (15.2:1) | An outline makes a pastel button look pressable |
| [Magnolia Bakery](https://www.magnoliabakery.com/) | Mint `#BAE8D4` and pink with near-black green `#00211A` (12.6:1); solid burgundy "Order now" | Pastel background, one dark solid main action |
| [Sprinkles](https://sprinkles.com/) | Off-white page, brown text (11.0:1), pink used as an accent and button colour (7.0:1) | Pastel can be the accent, not the whole page |
| [Peggy Porschen](https://www.peggyporschen.com/) | Pink text on white; white text on pink `#ED80A8` buttons (2.5:1) | Counter-example: fails text contrast |
| [EL&N London](https://elnlondon.com/) | Pale beige-pink header; white text on green buttons (2.0:1 and 2.9:1) | Counter-example: fails text contrast |

Milk Bar was also opened and rejected: its page is black, white and hot pink, not pastel. These are mostly bakery and shop sites; none is a Thai-language restaurant with Pickup ordering, and we did not go through their checkouts.

## Implications for the prototypes

These are inferences from the evidence above.

**Theme (#9)**

1. Use pastels as surfaces, with the candidate's dark colour for text, icons, input borders and focus rings. Do not use white text on a pastel.
2. Make the main action a solid dark button, or a pastel button with a dark outline. Try both.
3. Show selected and disabled states with a border, icon or label as well as a pastel change.
4. Compare a looped body font (Noto Sans Thai Looped, IBM Plex Sans Thai Looped or Sarabun) with a friendlier heading font (Mitr loopless, or Mali looped). The evidence favours looped for longer text only slightly, so short labels can be either.
5. Start body text at a line height of 1.7, and use about 1.9 if Mali runs over several lines. Tailwind's tight presets are risky for Thai. Test with `ก๋วยเตี๋ยว`, `น้ำ`, `กุ้ง` and `ที่`.
6. Contrast does not separate A, B and C: all pass. The choice can rest on the owner's taste.

**Customer pages**

7. Aim for 44px controls, above all quantity buttons and "add to cart".
8. Let the Customer change quantity and Item Note inside the cart. Keep the cart through Back and reload.
9. Go straight to checkout as a guest: one name field, one phone field with a numeric keypad, and a line saying why the phone is needed. There is no account choice to show.
10. Show the total early and state that payment happens at Pickup.
11. On the Order Status page, lead with the current status in plain Thai and the Order Number, then the steps, then the address and payment reminder. Since #10 proposes no push messages, show when the page last updated and say it refreshes by itself, to reduce rechecking.

**Staff pages**

12. Status columns are a layout to test, not an established standard. Compare them with tabs that show counts, and with one oldest-first list.
13. Show elapsed time on every Order and change its look at two thresholds, with text or an icon as well as colour.
14. Keep the pastel theme for surfaces, but use stronger colours for urgency and new Orders.
15. Start each shift with a button that enables sound and plays a test. Show a clear "sound is off" state if `play()` is refused, and test again after a reload.
16. Pair the sound with a visual alert that stays until staff act. Reuse one audio element, request the wake lock, and test on the real tablet.
17. Offer undo for status mistakes, if #10 allows moving an Order Status back.

## Unconfirmed

- **Designmodo's pastel advice**: the page returned HTTP 403, so its claim was not read.
- **Exact Thai line height**: no authoritative ratio was found. The 1.7 and 1.9 values come from our measurements.
- **Phone-size reading of looped Thai**: the study did not test phones, and we found no independent replication.
- **Cart abandonment rate**: Baymard gives quotes, not a percentage. All Baymard evidence here is from US or general e-commerce users, not Thai Customers.
- **Repeating new-Order sounds until accepted**: no product page we opened documents this. DoorDash's tablet help page returned HTTP 403.
- **Sound on the restaurant's tablet**: policies were read, not tested on a device. The WebKit posts are from 2016 and 2017.
- **Numeric keypad markup**: Baymard's [keyboard page](https://baymard.com/labs/touch-keyboard-types) returned HTTP 500. Implication 9 is ordinary practice, not a sourced finding.
