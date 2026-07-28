# Design Brief — B Laban Jordan (بـ لبن الأردن)

Source: Instagram (`b.laban.jordan`), 586,000 followers, 1,198 posts. No Google Business data exists for
this business — no rating, reviews, hours, address, phone, or WhatsApp number were extracted. Everything
below is built from the 12 real feed photos and what is visibly written inside them.

---

## 0. Photo audit

All 12 feed photos + the profile image were opened and viewed pixel-by-pixel.

| File | What's actually in it | Verdict |
|---|---|---|
| post-01.jpg | Young staffer's face fills the frame in a car, holding an open gold takeaway box of mango/chocolate knafeh-style dessert toward camera. Product is visible but the face is the dominant subject. | SECTION-USABLE |
| post-02.jpg | Pure marketing graphic: giant "8" over a Petra/Jerash skyline collage, Jordan flag, headline "توقعو افتتاح فرعنا ال 8 وين بعمان" ("Guess where our 8th branch is opening in Amman"), dessert bowls pasted along the bottom. Entirely composited, not a real photo of the shop. | AVOID-FOR-FEATURE — full-frame graphic/text composition, would read as a stale promo if used as a design element |
| post-03.jpg | Staff member behind a bright retail counter, dozens of packaged dessert containers laid out, shop signage and drinks fridge visible in background. Real interior, real products, person present but not dominant. | SECTION-USABLE |
| post-04.jpg | Overhead mosaic of ~10 dessert containers (knafeh, chocolate-drizzle, mango, pistachio) filling the whole frame. Small text overlay top-left ("عروض الصيف خصم 40%") and logo top-right, both confined to corners. | SECTION-USABLE — text overlay is a time-bound discount claim, not safe for a permanent hero |
| post-05.jpg | Tight close-up: gloved hands scooping vanilla ice cream onto a chocolate-drizzled dessert, mango cup soft-focus behind. No text, no logo overlay, product is the entire subject. | HERO-WORTHY |
| post-06.jpg | Extreme macro of chocolate and pistachio-green sauce being piped over a pastry, glossy and appetizing, zero text. | HERO-WORTHY |
| post-07.jpg | Gloved hand placing a chocolate/ice-cream dessert into a display case next to strawberries and mango cups. Real shop context, no text overlay. | SECTION-USABLE |
| post-08.jpg | Staff torso (no face) holding a mango dessert cup; small "3.5 دينار" price tag overlaid; another chocolate-pistachio dessert visible below. | SECTION-USABLE — real visible price, but overlay + partial-person framing rules out hero use |
| post-09.jpg | Mango dessert cup with a price-comparison graphic ("5.83" struck through → "3.5" دينار) plus a second dessert corner-cropped. Overlay dominates the frame. | AVOID-FOR-FEATURE — promotional price-slash graphic, not a clean product shot |
| post-10.jpg | Smiling staffer holding two dessert cups toward camera, "3.5 دينار" overlaid, more product cups in foreground, shop fridges and logo sign behind. Person + logo signage clearly visible (brand blue). | SECTION-USABLE |
| post-11.jpg | Staffer outdoors near a van at dusk, looking at his phone, with a WhatsApp-message-style graphic pasted over the image reading "عروض الصيف وصلت — خصم 40%". No real product visible. | AVOID-FOR-FEATURE — dominant person with no product, plus a fake-UI graphic overlay that would break at any crop |
| post-12.jpg | Macro shot: white laban/cream being poured in a ribbon onto a knafeh base inside a cup printed with the real "B.LABAN" logo. No text overlay, dynamic pour action, product and brand mark both clearly legible. | HERO-WORTHY |
| profile.jpg | Tiny (91×91-ish) logo mark on a brown swirl background — the Instagram avatar, not a photo. | AVOID-FOR-FEATURE — logo asset, not usable as a photographic hero/feature/portrait image |

**Hero pick: post-12.jpg** — a clean, branded, text-free pour shot; the strongest hero-worthy asset in the set.

---

## 1. Archetype

**Dessert / sweets kiosk — product-led lookbook**, closer to the café/restaurant archetype than generic
retail: the entire feed is built around one hero product category (laban-based knafeh cups with
mango/chocolate/pistachio toppings), sold as grab-and-go individual servings across multiple Amman
locations (post-02 references an "8th branch" — this is a multi-location, high-volume dessert brand, not a
single boutique storefront). Food-photography hero + a bento/mosaic offering section fits far better than a
services-and-booking layout.

Layout geometry devices:
- **Bento mosaic offering grid** — irregular-sized tiles (some 2×1, some 1×1) built from the SECTION-USABLE
  and HERO-WORTHY product photos, echoing the literal overhead-mosaic composition already visible in
  post-04. This is the natural shape for this business's own photography, not an imposed template.
- **Scroll-scrubbed Instagram feed marquee** — a horizontally-scrubbing strip of the real feed thumbnails
  (all 12, unretouched) tied to scroll position, ending in a "Follow on Instagram" CTA. Justified by having
  a full 12-photo feed and zero review/rating data to fill that section with instead.

Hero photo: **post-12.jpg** (HERO-WORTHY, confirmed above).

---

## 2. Palette

| Token | Hex | Source |
|---|---|---|
| Background | `#FAF6EF` | warm porcelain/counter-white visible behind the products in post-03 and post-07 |
| Surface | `#EFEAE0` | slightly deeper warm neutral, for cards atop the background |
| Text | `#221F1A` | near-black warm ink, high contrast on the warm background |
| Accent | `#1C4E86` | the brand cobalt blue — sampled directly from the "B.LABAN" logo cup in post-12 and the staff caps/aprons repeated in post-01, post-03, post-10 |
| Accent-2 | `#E68A2E` | the mango-orange topping color — sampled from the mango cubes in post-05, post-07, post-09 |

Reasoning: the brand's own blue is already doing the branding work across nearly every photo (logo, cups,
uniforms) — using it as the site accent instead of inventing a "dessert shop" cliché palette (no
pastel-pink/mint bakery look) keeps the site visually tied to what this specific business actually looks
like. Orange comes directly from the mango topping that recurs in half the feed, not from a generic
"citrus dessert" assumption.

Contrast check: text `#221F1A` on background `#FAF6EF` is ~15.5:1 (well past AA). Accent `#1C4E86` on
background `#FAF6EF` is ~7.7:1 — passes AA for both normal and large text, so it's safe for accent body
copy too, not just headlines/buttons. **Body text pair: `#221F1A` on `#FAF6EF`.**

---

## 3. Type pair

- **Arabic display/body: Cairo** (Google Fonts / self-hostable) — rounded, confident, bold weights read well
  at large sizes; matches the brand's playful, youth-skewed voice (staff filming casual clips in a car, a
  branch-opening teaser with a Jordan flag) better than a stiffer editorial Arabic face.
- **Latin: Plus Jakarta Sans** for display, **Inter** for body — both geometric/rounded sans with similar
  x-height and warmth to Cairo, so the bilingual toggle doesn't feel like two unrelated typesetting systems
  stitched together.

Hero typographic decision: an oversized bold Cairo headline word (the business name) sits beside a
thin-weight Plus Jakarta Sans companion line (a short English tagline), with a small, wide-tracked
uppercase eyebrow label ("AMMAN · EST. ON INSTAGRAM" or similar honest framing) above both.

---

## 4. Offering / services content

`menuOrServices` is empty (0 items) — no named dishes exist in facts.json. One real price appears baked
into three separate photos (post-08, post-09, post-10), consistently "٣.٥ دينار" / 3.5 JD for an individual
dessert cup — this is a directly-observed visual fact, not an invented one, and may be used verbatim.

**[REAL] — sourced directly from photo pixels:**
- Individual dessert cup — **3.5 JD**

**[GENERIC] — category-typical for a Jordanian modern knafeh/laban dessert kiosk, NOT verified per-item facts, no prices beyond the one above:**
- Laban-Based Knafeh Cups
- Chocolate Drizzle Dessert Cups
- Pistachio & Chocolate Combo Cups
- Fresh Mango Topping Cups
- Ice Cream Add-On Scoops
- Seasonal Fruit Toppings
- Take-Away Dessert Boxes (party/event sizes)

Do not surface the "40% off" figure visible in post-04/post-09/post-11 as permanent site copy — it is a
time-bound promotional claim from a specific past campaign, not a standing price or offer, and would go
stale immediately on a static site.

---

## 5. Trust / why-choose-us

No `rating`/`reviewCount` exist (Instagram has neither). The real trust signal here is scale:

- **Stat block: 586,000+ Instagram followers**, framed honestly — "580K+ following us on Instagram," never
  restyled as a star rating.
- Secondary real signal: post-02's own graphic announces an **8th branch opening in Amman** — a genuine
  growth/expansion claim visible in the business's own marketing (flag: it's a teaser ("guess where"), not a
  confirmed address, so phrase it as "expanding to an 8th Amman location" without naming or pinning a spot).
- 2-3 generic craft-pride lines to round out the block: made-to-order toppings, generous portions, fresh
  daily prep — standard, uncontroversial claims for this category, not specific unverifiable stats.

---

## 6. Signature moment(s)

**Primary: scroll-scrubbed bento mosaic of the real Instagram feed.** With 12 usable real photos and zero
review/rating depth, the photo set is this build's strongest data asset — the mosaic should feel like it's
built directly from post-04's own overhead-tile composition, tiles enlarging/settling into place as the user
scrolls.

Supporting beats:
1. **Animated follower counter** — the 586,000 figure counts up on scroll-into-view in the trust section;
   justified by having a genuinely large, real, single headline number and nothing else quantitative to show.
2. **Magnetic/tilt CTA cluster** on the "Follow on Instagram" button — a light hover-tilt + magnetic pull,
   since Instagram is the ONLY functioning contact channel here (see section 7) and deserves outsized
   interactive weight rather than sitting as a plain link.

---

## 7. Section list

1. **Hero** — post-12.jpg background, bilingual name/tagline, eyebrow label. Fields: `name`, `nameAr`.
2. **About / story** — no `bio`/`bioAr` exists (both null), so kept short and grounded in category + the
   real branch-expansion signal from post-02 (flagged above as a teaser, not a confirmed address). No
   invented founding date or years-in-business claim.
3. **Offering** — bento mosaic built from section 4's real price + generic category items, using
   post-05/post-06/post-07 (HERO-WORTHY/SECTION-USABLE) as the tile imagery.
4. **Trust / why-choose-us** — section 5's follower stat block + craft-pride lines + branch-expansion note.
5. **Instagram feed gallery** — MANDATORY on this build. Scroll-scrubbed marquee of all 12 real photos
   (including the AVOID-FOR-FEATURE ones, shown plainly and uncropped — never shaped or shrunk into a
   silhouette). Prominent "Follow on Instagram" CTA linking to `instagram`.
6. **Contact** — Instagram-only. `phoneLocal`, `phoneIntl`, `whatsappNumber`, `email`, and `address` are all
   null, so this section cannot offer call/WhatsApp/email CTAs — flag this explicitly: the single working
   contact path is "Message us on Instagram" via `instagram`. Do not fabricate a phone or WhatsApp button.
7. **Footer** — logo, Instagram link repeated, no hours table (no `hoursRaw` data), no address line.

No location section: `address`/`lat`/`lng` are all null, so per the Instagram-source override this section
is omitted outright rather than built with a placeholder map. No social-proof/review-quote section exists
for the same reason (`reviews` is empty) — it collapses fully into the trust/why-choose-us stat block above.

---

## 8. Tone of voice

Arabic copy should read like an actual young Ammani dessert-brand social media voice — casual, warm,
a little playful and teasing (the "guess where our 8th branch is" post is the register to match), not
formal or corporate. English copy should mirror that same casual energy rather than stiffly translating the
Arabic. Since `bioAr`/`bio` are both null, use a natural Arabic transliteration of the real name — "بي لبن
جوردن" already exists as the account's own styling (`B.Labanjordan- بـ لبن الأردن`) — and standard Arabic
dessert-category terms (كنافة، لبن، حلويات) rather than inventing new branding language.

Example headline:
- Arabic: **"لبن طازة، فوقها كل يوم إبداع"**
- English equivalent: **"Fresh laban, topped different every day"**

(Not a literal translation — matches the same casual, ingredient-forward brag in both languages.)
