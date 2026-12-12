# Hilltop Restaurant Website — V25

Complete Astro static website for Hilltop Restaurant. Built from the V4 baseline, with carefully integrated V5 content changes.

## Changes
- Removed announcement strip.
- Homepage retains Warm White header and standard logo.
- Interior pages have Espresso header, cream navigation and ordering placeholder, and official reversed logo.
- Our Story moved after Contact in desktop and mobile navigation.
- Contact page includes Ellington Pizza and Beni's logos, addresses and phone numbers, Hilltop hours, and note on extended bar hours.
- Food Menu hero title reduced and vertical spacing tightened.
- Latest food menu PDF and banquet PDF retained.

## Deploy
Upload the **contents** of this folder to the root of the existing `ktena23/HilltopWebsite` GitHub repository (do not upload the ZIP itself). Commit to main; Cloudflare Git integration should redeploy.

## Configuration
Cloudflare Worker name: `hilltopwebsite`; build command `npm run build`; deploy command `npx wrangler deploy`. Wrangler config serves `./dist`.

## Pending
- Add correct Hilltop SpotOn ordering URL in `src/data/site.js` and wire button after approval.
- Professional restaurant photography.
- Drinks content.
- Banquet form backend (currently mailto-based).

## Verification
Source and ZIP integrity checked. Production Astro build could not be completed in this environment because npm dependency installation timed out. Check Cloudflare build logs before treating V7 as validated.


## V8 changes
- Increased desktop navigation type to 15px (responsive adjustments at narrower widths).
- Reduced interior page hero headline size and vertical whitespace; homepage hero unchanged.
- Pulled interior content sections closer to their introductions.
- Reduced footer padding and link spacing without removing content.
- SpotOn ordering URL remains pending.


## V9 changes (built on V8; shared CSS kept, new rules appended at the end of Layout.astro)
**Fixes**
- Phone header: the Order button and menu icon now sit side by side (V8 stacked them, making the header twice as tall). Menu icon is a proper 44px tap target that turns into an X; Esc closes it.
- Interior pages: the current page is now underlined in the Espresso header (V8's active colour was nearly invisible).
- Order button: no longer sends people to the Contact page. While `orderUrl` in `src/data/site.js` is empty it reads **Call to Order** and dials 860-477-1054; paste the Hilltop SpotOn link there and it becomes **Order Online** everywhere.
- Menu: "demi-glaze" typo fixed (2 items); GF marks and * consumer-advisory marks added to match the printed PDF; multi-price items (wings) no longer squeeze the name on phones.

**Brand**
- Logos, H badge, favicon set (ico, Apple touch icon, Android icons, web manifest) and link-preview image now come straight from the official Hilltop Brand Kit.
- Gloock and Instrument Sans are self-hosted from the supplied font files (`public/fonts`, SIL Open Font License) instead of loading from Google.
- Eyebrow labels use Espresso instead of Walnut (brand guide: Walnut is for rules and icons, never small text).

**Content and layout**
- All address, phone, hours, email and family-restaurant details live in `src/data/site.js` and feed every page.
- Homepage "Find us" section shows phone and hours. Footer shows phone, full address and hours.
- Food Menu: tighter section spacing, smaller section headings, repeated "HILLTOP RESTAURANT" labels removed, category bar highlights the section you are reading.
- Drinks page: removed the internal note about unpublished drink names; replaced with guest-facing copy.
- Our Story: new "Part of a family of restaurants" band linking to Ellington Pizza and Beni's.
- Contact: "Visit website" links appear automatically once `website` is filled in for each family restaurant.
- Banquet inquiry email now checks required fields first and puts the date and name in the subject line.

**SEO and hosting**
- Full Google restaurant data (phone, ZIP, hours, menu link, cuisine). Absolute link-preview image so texts and Facebook show the logo card.
- New branded 404 page; `wrangler.jsonc` tells Cloudflare to use it.
- `robots.txt`, `sitemap.xml`, and `_headers` (security headers, font caching, and noindex on the workers.dev test address only).

## Still pending before launch
- Hilltop SpotOn URL → `orderUrl` in `src/data/site.js`.

## V9 verification
Dependencies could not be installed in the build environment (no network), so `astro build` was not run. Every page was instead compiled through a TypeScript/JSX check of the Astro templates (no syntax errors), rendered, and screenshotted at desktop and phone widths; the mobile menu, menu category highlight, banquet email and internal links were tested in a browser. **Check the Cloudflare build log after committing.**

## V10 changes (built on V9)
- Homepage hero now uses the chicken bacon ranch pizza photo (`public/photos/home-hero-*`), in three sizes so phones download a smaller file. On desktop it's cropped so the old "restaurant & bar" menu cover doesn't show behind the headline. A dark fade keeps the text readable.
- Removed the "Professional Hilltop photography coming soon" note from the hero.
- Next: drinks and banquet photos go in the remaining photo spots.

## V11 changes (built on V10)
- Homepage: Bar & Patio section uses the Jack & Coke photo; the "Bring everyone together" banquet band now has the banquet room photo behind it.
- Drinks page: blood orange martini beside the intro, plus a three-photo strip (Collins cocktail, blood orange martini, Jack & Coke).
- Banquets page: new photo gallery under the intro (room with windows, room set for an event, buffet counter).
- Photos are in `public/photos/` as WebP in two sizes. The supplied drink and banquet photos were about 1024px wide; swap in full-size originals with the same file names for sharper images.
- Not used: the shot with the photographer's light stand and the near-duplicate room angles.
- Still placeholders: homepage food photo, homepage exterior ("Find us"), Our Story.

## V12 changes (built on V11)
- Homepage food section: the placeholder is replaced by a carousel of 8 dishes (Scallops Risotto, Red Bliss Pizza, Baja Fish Tacos, Fried Calamari, Red Fox Salad, Asian Tuna Salad, French Toast, Chicken Bacon Ranch Pizza), with arrows, dots and dish names. It changes every 5 seconds, pauses on hover or tap, supports arrow keys, and stays still for visitors who turn off motion. Photos are in `public/photos/food-*`.
- "Your place, whatever the occasion" section: less padding, smaller heading and shorter cards.
- Banquet band ("Bring everyone together") moved above the bar section.
- "One more round" section: less padding, smaller heading, and a shorter landscape photo.
- Homepage is about 550px shorter on desktop.
- Still placeholders: homepage exterior ("Find us") and Our Story.

## V13 changes (built on V12)
- Homepage "Find us in Willington": the placeholder is replaced by a carousel of the fall exterior, patio, bar, dining room and bar seating. It works like the food carousel; both use the shared `.photo-carousel` styles and script.
- Our Story: the placeholder is replaced by the dining room photo.
- Not used: the sign close-up (it shows the older "restaurant & bar" sign as the subject) and a near-duplicate bar-room angle.
- No photo placeholders remain on the site.

## V14 changes (built on V13)
- New homepage order: Hero → Food → Banquets → Bar & Patio → Your place (with H crest divider) → Find us. Background colors now alternate, so neighboring sections no longer blend together.
- "One more round, one more story" is now a carousel: Jack & Coke, the bar, blood orange martini, bar seating and a cocktail.
- "Find us" carousel trimmed to exterior, patio and dining room, so the bar photos aren't shown twice.

## V15 changes (built on V14)
- Food Menu: narrower 980px column (intro, category bar and items line up), category headings centered between thin rules, tighter spacing and smaller headings. The page is about 18% shorter on desktop (6,705 → 5,519px) and phone (10,745 → 8,853px). Menu content unchanged.
- Drinks: new `src/data/drinks.js` holds the cocktails, without prices.
  - Signature Cocktails (year-round, from the Drink Book) plus a House classics line.
  - Seasonal box, currently "Holiday Pours" from the holiday table tent. To change seasons, edit `seasonal.title`, `note` and `items` in `drinks.js`.
- Drinks: every photo is labeled. New "Pull up a seat" gallery with the bar, bar seating and patio alongside the drink photos. A "See Our Cocktails" button jumps to the lists.
- Not added from the Drink Book: wine, beer, mocktails, after-dinner martinis, desserts and the happy hour / brunch details.
- The pink Collins-glass drink is labeled "House Cocktail" because the photo filename doesn't name it.

## V16 changes (built on V15)
- Food Menu tightened further: removed the extra line under each category (the centered heading's rules already separate sections), much less space around categories and items, and smaller category headings, item names and intro. Desktop height: 6,705px (V14) → 5,519px (V15) → 4,449px (V16). Menu content unchanged.
- Drinks page made smaller and tighter: compact intro header, shorter landscape martini photo, smaller headings, tighter cocktail lists, shorter gallery rows. Desktop height 3,732px → 2,864px.

## V17 changes (built on V16)
- `public/menus/hilltop-banquet-packet.pdf` replaced with the updated 6-page packet. Same file name, so the "Download Banquet Packet" button serves the new one.
- Banquets page header: title is now "Banquets & Events" (replaces "Gather. Celebrate. Make it memorable."). The header is smaller and the buttons sit properly below the intro text. The intro uses the packet's wording.
- Synced with the new packet: package renamed "Plated Dinner", "Vegetarian option" added to its choices, buffet sides list includes gluten-free pasta (upcharge), "Up to 4 options" on the Appetizer Banquet, updated included-items wording, and the $150 fee note now covers regular-menu orders too.

## V18 changes (built on V17)
- Site-wide compact spacing set in ONE place, the "V18" block at the end of the global styles in `src/layouts/Layout.astro`: section padding, page headers, h2 sizes, section headings, cards, and the banner. Adjust spacing there.
- Each page now has a single `<style>` block (menu, drinks and banquets had 3–4 stacked blocks overriding each other).
- Banquets page tightened: smaller gallery, tighter platter rows and cards, smaller headings. Desktop height 4,693px → 3,782px.
- Other pages shrink with the site-wide change (Our Story 2,186 → 1,773px, homepage 3,715 → 3,450px). The Food Menu keeps the V16 compact layout (4,448px) with no line between categories.
- `<meta name="hilltop-version" content="v18">` in every page's source. To confirm what's live, open a page, press Ctrl+U, and search for "hilltop-version".

## Deploy check
If the live Food Menu still shows a thin line between categories, or large category headings, the latest `src/pages/menu.astro` didn't reach GitHub. Open it on GitHub and check it contains "V18 final menu spacing"; if not, upload that file again.

## V19 changes (built on V18)
- Food Menu: "Download Food Menu PDF" is now a rectangular outlined button with no arrow. It fills Espresso with white text on hover.
- Banquets inquiry section: new "Contact our banquet team" card with labeled Email and Phone rows, properly spaced. The intro text no longer mentions the form being temporary.
- Version tag is now v19.

## V20 changes (built on V19)
- New photos `public/photos/wood-fired-oven-*`, `chef-juan-*` and `bread-*`.
- Homepage food carousel adds "Wood Fired Oven" and "Fresh Homemade Bread" (10 slides).
- Homepage "Find us" carousel adds "Chef Juan", "Wood Fired Oven" and "Fresh Homemade Bread" (6 slides).
- Family websites added in `src/data/site.js`: Ellington Pizza (ellingtonpizzarestaurant.com) and Beni's (benisct.com). "Visit website" buttons now show on Our Story and Contact.
- Our Story "family" section redesigned: three restaurants side by side (Willington, Ellington, Vernon) joined by dotted lines, with still, freestanding logos (no boxes, soft shadow for depth). Each shows town, address, phone and a website button, with "You are here" on Hilltop. A faint H crest sits behind the heading. Stacks vertically on phones.

## V21 changes (built on V20)
- Header stays fixed at the top while scrolling, on every page, with a soft shadow once you scroll. The phone menu opens directly under it from anywhere on the page. A small script in Layout.astro measures the header height (`--header-h`) so jump links (menu categories, "See Our Cocktails", "Inquire About an Event") land just below it.
- Food Menu: the category bar sticks directly under the header.
- Our Story: removed the "We look forward to seeing you." banner and its Visit Hilltop button.
- Homepage "Your place" cards: the Food Menu / Explore Drinks / Private Events links are now small outlined buttons with no arrows, matching the Download Food Menu PDF button. Shared `.button-sm` style; outlined buttons fill Espresso on hover site-wide.

## V22 changes (built on V21)
- Contact: removed the top banner ("Visit us / Come see us in Willington"). "Find us / Hilltop Restaurant" now starts right under the header and is the page's main heading.
- Contact: the "Also in our family" column (now on Our Story) is replaced by "Follow us on social media", with Facebook and Instagram tiles, a line saying that's where to find daily and weekend specials and live music updates on Fridays and Saturdays, and three small tags.
- Social links live in `site.social` in `src/data/site.js`. (Facebook updated and Instagram confirmed in V23.)
- "Get Directions" button arrow removed.

## V23 changes (built on V22)
- Facebook link is now https://www.facebook.com/hilltopbarandrestaurant (tile reads "Hilltop Bar & Restaurant"). Instagram @hilltopwillington confirmed.
- "Since 2013" on Our Story confirmed by owner; no change needed.
- `public/menus/hilltop-food-menu.pdf`: the banquet banner on page 2 now reads "up to **90** guests" (was 95), matching the banquet packet and website. The digits were redrawn in Gloock over the menu image, and the PDF's hidden searchable text was corrected too. **Update the original design file as well**, so the next exported menu doesn't bring back 95.

## V24 changes (built on V23)
- New `public/_redirects`: permanent (301) redirects from the old Hibu site's page addresses to the new pages, so old Google results and bookmarks still work. /about → /our-story/, /menus/... → /menu/, /breakfast → /menu/, /banquet → /banquets/, /gallery and /reviews → home, /locations → /our-story/, /contact-us → /contact/. Add a line to that file for any other old address that turns up.

## V25 fix
- Removed the `/menus/*` redirect added in V24. It also caught the PDF downloads (`/menus/hilltop-banquet-packet.pdf`, `/menus/hilltop-food-menu.pdf`) and sent them to the Food Menu page. Only plain `/menus` and `/menus/` redirect now; both PDFs download normally.
