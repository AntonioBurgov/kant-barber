# КАНТ: barbershop demo site, design

Status: draft for Antonio's approval · 2026-12-20

## 1. Intent

A demo site for Elunex pitches. It shows a Bulgarian barbershop owner what a modern site does for
them:

- A client sees the prices, picks a barber and books a **real free slot** in about 30 seconds.
- The booking lands straight in the owner's Google Calendar.
- There is no Booksy or Fresha commission and no request form that someone has to call back.

The shop is made up: **Бръснарница КАНТ**, in Капана, Plovdiv. "Кант" is the clean edge a barber
finishes a cut with. Two web searches found no barbershop by that name in Bulgaria (the only hit was
in Russia). All copy is in Bulgarian, with prices in EUR.

Antonio's choices (2026-12-20):
- **Build tool:** the Taste skill builds the page, then Emil's review-animations and mobile-native
  do a polish pass.
- **Header video:** his new clip, `Header sections/Barber_cutting_hair_in_shop_2a9faede_1080p.mp4`.
  The camera starts outside the glass shop front at dusk, pushes through the door and ends on a
  barber cutting a client's hair. It is 8 s, 192 frames at 1920×1080, and moves with the scroll.
- **Booking:** the site's own booking calendar, connected to the owner's Google Calendar through a
  Google Apps Script.

## 2. Goals, non-goals, anti-goals

**Goals**
1. Combine the best practices of the Framer barber templates (section 3) into one page.
2. The hero video plays forward or backward as the visitor scrolls: the visitor "walks into the shop".
3. Live booking:
   - Free slots are read from Google Calendar.
   - Each booking is written into it, and the client gets an email invite.
   - Until the owner connects the script, a demo mode makes the whole flow clickable with no setup.
4. Mobile first: one-thumb booking, and a bottom bar with "Обади се" and "Запази час".
5. Fast: the first frame shows at once, and the other frames load in the background.

**Non-goals:** payments or deposits, client accounts, an admin panel (Google Calendar *is* the admin),
a CMS, an English version, several locations.

**Anti-goals** (each of these would make it a failure even if it "works"):
- **Fake proof:**
  - No invented star ratings, review counts or testimonials.
  - On a made-up shop, those would be fabricated reviews.
  - A slot stays ready for the real Google reviews of a real client.
- **Double bookings, or leaking the calendar.** The public endpoint returns free times only, never
  event titles or names.
- **Fake urgency** such as "only 1 slot left!".
- **A hero that stutters, or a page that downloads 20 MB** before anyone can book.

## 3. Research: 11 Framer barber templates (studied in Chrome, 2026-12-20)

Studied: Standfast, CUTBOOK, Razor ($39), Crown & Comb ($59), Onyx ($49), Tallow Lane ($39),
Lather & Co ($29), TRMMR Pro ($29), Fadeline ($39), Atelier, Strop.
The full list of 32 is at framer.com/marketplace/search/?q=barber.

| Pattern | Seen in | We take it as |
|---|---|---|
| Huge condensed headline, 2 CTAs ("Book a chair" + "See prices") | Standfast, Crown & Comb, Tallow Lane, Fadeline, Strop | Hero copy over the video |
| Practical strip right under the hero: address, today's hours, phone, walk-in wait | Razor, Fadeline, Tallow Lane, Atelier, Strop | The visit block on screen two |
| Price board: service, duration, price, and a **Book** button on every row that pre-selects the service | Standfast, Crown & Comb, TRMMR (`/book?service=`) | Price board with deep links into the booking flow |
| Opening hours with **today highlighted**, plus a walk-in policy | Standfast, Lather | An open-now/closed badge and today's hours |
| **Live status**: "Walk-in wait ~15 min, 1 chair free", "Next chair / check times" | Lather, TRMMR, Strop | **Next free slot, read live from Google Calendar** (real, not decoration) |
| Barbers: photo, speciality, working days, "Book with Ray" | Standfast, Fadeline, Onyx, Lather | Three barbers, each with a "Запази при …" button |
| Style glossary or lookbook: "Know the words before the chair", "Find your shape" | Lather, CUTBOOK, Onyx | "Кажи го с думи": 5 styles named in Bulgarian, with photos |
| Process: "45 minutes, start to finish" | Strop | The chair, step by step |
| FAQ: do I need to book, how to pay, kids, running late, cancelling | Lather, CUTBOOK | "Добре е да знаеш" |
| Loyalty: "Every 10th cut is on us" | Lather | One line under the price board |
| Booking page, three kinds: a request form with "we'll text you within the hour" (Standfast, Crown & Comb); an embedded Cal.com calendar (CUTBOOK); an on-brand 5-step flow with a summary card (TRMMR, a mock handing off to Calendly) | | TRMMR's on-brand flow, but **actually live** and instant, with no hand-off |
| Look: near-black + one loud accent (5 of 11), or warm paper + ink (6 of 11); condensed display + grotesk body + mono labels; numbered section labels | all | Taste deals the palette and type (section 6) |

**What none of them do:** a scroll-driven video hero (only Razor has any video), and real booking
on the page. This build does both.

## 4. Approaches

**4.1 Hero video technique.**
- **(a) Picked: a frame sequence on a canvas.** The 192 frames are cut to WebP and drawn on a canvas
  by scroll progress. Two neighbouring frames are blended, so it stays smooth even with half the
  frames on phones. This is how Apple's product pages do it, and it is the same in every browser.
- **(b) The video re-encoded with every frame as a keyframe, scrubbed through its time position.**
  One file, but seeking is choppy on iPhone Safari, and the file gets about as big as the frames.
- **(c) Plain autoplay.** Not tied to the scroll, so it doesn't do what Antonio asked for.

The clip has **one keyframe in 8 s**, so scrubbing the original file directly would stutter badly.
That rules out using it as it is.

**4.2 Booking** (Antonio picked this):
- **(a) Picked: the site's own booking flow, with a Google Apps Script in the owner's account.**
- (b) Google's own appointment-schedule embed.
- (c) Cal.com.

**4.3 Where booking lives.**
- **(a) Picked: a section on the page.** Every "Запази" button opens it with that service or
  barber already chosen.
- (b) A separate `/book` page. An extra load, and weaker for a one-link demo.
- (c) A modal drawer. It fights the pinned hero and traps focus awkwardly on phones.

**4.4 Stack.** Vanilla static HTML, CSS and JS on Taste's system, with no build step and ready for
GitHub Pages. This matches his other demos (Яснота, Nails Club).

## 5. The page, in order

0. **Nav**
   - The КАНТ wordmark.
   - Links: Цени · Бръснари · Посещение · Въпроси.
   - A "Запази час" button.
   - A chip: **"Свободен час: днес 15:30"** (live).
1. **Hero: scroll video**, pinned for about 3 screens. It is the page's dealt moment. Three copy beats
   follow the camera:
   - **Outside at dusk:** "Бръснарница в Капана, Пловдив" / **„Чист кант. Без бързане.“**
   - **The door opens:** one line on the place.
   - **At the chair:** "Запази час" with the next free slot, plus "Виж цените".
   - People who turn motion off get a still frame (the barber at work), with no pinning.
2. **Visit** (screen two):
   - The street and district only, no house number (Taste rule).
   - An open-now/closed badge, the week's hours with today highlighted, and the walk-in policy.
   - A still map and a "Как да стигнеш" link.
3. **Price board, "Цените на стената":** 8 services, each with minutes, € price and a "Запази" link.
   The loyalty line sits under it.
4. **Barbers:** 3 barbers, each with a photo, speciality, days and a "Запази при …" button.
5. **"Кажи го с думи":** 5 styles (скин фейд, тейпър, текстурен кроп, помпадур, оформена брада),
   each with a photo and one line on what to ask for.
6. **The chair, step by step:** "45 минути от вратата до огледалото", in 5 steps, illustrated with
   stills from his video. Working heading: **„Критика на чистия кант“**, a wink at Kant.
7. **Booking, "Запази час":**
   - Steps: услуга → бръснар ("Който е свободен" or a name) → ден → час → име и телефон (email
     optional, for the invite).
   - A summary card stays in view.
   - Confirmation is instant, with an "Добави в календара" .ics download.
8. **"Добре е да знаеш" (FAQ):**
   - Трябва ли да запазя?
   - Как се плаща?
   - Деца?
   - Закъснявам.
   - Как да откажа?
9. **Footer:**
   - Hours, the street, `.example` contacts (a Taste rule; real ones go in by hand).
   - A privacy link.
   - "Демо · Elunex".
   - Photo credits in one line.

**Phones:** a bottom bar with "Обади се" and "Запази час".

## 6. Look (Taste deals the details within these lines)

- **Page type `place`, per Taste.**
  - The page is a warm light paper ground with ink.
  - The dark video hero carries the mood.
  - Taste keeps dark pages for tech sites, and 6 of the 11 templates are light too.
  - The accent is taken from the warm LED glow of the mirrors in the video.
- **Type:**
  - A condensed display face, the barber norm, but it **must have Bulgarian Cyrillic**. Proposal:
    Sofia Sans Extra Condensed, Bulgarian-made, with Bulgarian letterforms.
  - A grotesk with Cyrillic for the body text.
- **Photographs** (Taste wants 12–20 on a place page):
  - Stills cut from his video: the shop front at dusk, the interior, the round mirrors, the barber at
    work.
  - Licensed stand-in photos from Taste's search for the barbers, styles and details, credited in
    the footer.

## 7. Booking system

**Owner's side.** The owner already has a Google Calendar and keeps using it:
- One calendar per barber, either the primary calendar or a secondary one.
- Any event on a calendar blocks that time: lunch, a doctor's visit, an all-day event for a day off.
- Each booking appears as **"КАНТ · Фейд · Петър Иванов"**, with the phone and note in the
  description and a colour per service.

**Script** (`apps-script/Code.gs`), deployed as a web app that runs as the owner and is open to
anyone:
- `GET ?action=busy&from=YYYY-MM-DD&days=14`
  → `{ now, tz, config, busy: { barberId: [[startMs, endMs], …] } }`
  - It returns busy intervals only: no titles, no names, no calendar ids.
  - Busy times come from **one Freebusy query for all barbers** (advanced Calendar service).
  - The browser cuts free slots from them with the shared slot logic, against the opening hours
    and each barber's working days.
  - Rules: slots every 15 min, at least 2 h ahead, up to 21 days ahead.
  - One request covers 14 days, so switching service or barber is instant.
  - It uses the server's clock, not the visitor's.
  - *(Changed while planning: the endpoint was `availability`, returning finished slots. Busy
    intervals give the same privacy with fewer requests.)*
- `POST {action:"book", service, barber, date, time, name, phone, email?, note?, hp}`
  - The request is sent as `text/plain`, so there's no CORS preflight.
  - Under a script lock it re-checks the slot and assigns a free barber when the client chose "any".
  - It creates the event and invites the client's email, if one was given.
  - It returns `{ok, booking}` or `{ok:false, code: taken|invalid|closed|limit}`.
- **Guards:**
  - A hidden honeypot field.
  - Validation of the phone, the time and the service.
  - No more than 2 future bookings per phone number.
  - The lock prevents double bookings.
- **Single source of truth:** durations, hours and barbers live in one `CONFIG` block in the
  script. Prices and descriptions live on the page. The site warns in the console if the service ids
  differ.
- **Owner gets told:**
  - An email for each booking, if `CONFIG.ownerEmail` is set. It counts against the daily
    MailApp quota (100 for a personal account).
  - A pop-up reminder 15 min before each event.
- **Client can cancel online.**
  - The confirmation screen and the invite carry an "Откажи часа" link: `site#cancel` with the event
    id and an HMAC token. The site calls `action=cancel`, and the event is deleted at once.
  - If the client declines the Google invite instead, a 15-minute trigger frees that slot.
  - The trigger and the secret are created by a one-time `setup()` the owner runs during deployment.
- **Phone numbers:** Bulgarian formats (`08…`, `+359…`, spaces or dashes) are cleaned to
  `+359…` before validation and the per-phone limit.
- **Time zone:** Europe/Sofia, with correct summer and winter time.

**Site side.** `BOOKING_URL` is set to the deployed script.
- When it is empty, **demo mode** runs the same slot logic in the browser:
  - It fakes the busy times and keeps bookings in localStorage.
  - The booking step says "Демо: часът не се изпраща".
- **Errors:**
  - Slot just taken: a message and fresh slots.
  - Network error: retry, with the phone number as a fallback.

The slot logic is **one shared file**, used by the script and by demo mode, so they can't drift.

## 8. Hero video pipeline

- **ffmpeg:**
  - Desktop: 192 frames at 1440 px wide, WebP.
  - Phones: 96 frames at 720 px wide.
  - Target: desktop frames ≤ ~6 MB in total, phone frames ≤ ~2 MB, measured after encoding.
  - The audio is dropped.
- **Loading:**
  - Frame 1 is the page's first image, eager-loaded.
  - The rest load coarse to fine: every 16th frame, then every 8th, then every 4th, and so on.
  - The nearest loaded frame is drawn, so scrolling never waits.
- **Animation:**
  - Driven by `requestAnimationFrame` with slight smoothing.
  - The canvas is sized to the device pixel ratio and cropped like `object-fit: cover`.
  - A dark gradient behind the text keeps it readable.

## 9. Testing

- **Booking logic:** Node tests with fake Google services. They cover:
  - opening hours, overlapping busy times, the 2-hour lead time and the horizon
  - assigning a barber on "any"
  - two clients racing for one slot (the second gets "taken")
  - validation, the honeypot and the per-phone limit
  - summer/winter time edges (25 Oct 2026, 28 Mar 2027)
- **Page:** in the built-in browser at 1440, 1024, 768 and 390.
  - The hero scrubs forward and back.
  - Reduced motion works.
  - The full demo booking, deep links and the keyboard path all work.
  - There are no console errors.
  - Then Taste's checker and finish gate, and Emil's review-animations and mobile-native.

## 10. Deliverables

`~/Desktop/CODING/kant-barber/` contains:
- `index.html` and `assets/` (css, js, frames, photos)
- `apps-script/` (`Code.gs`, `appsscript.json`)
- `SETUP.md`: deploying the script, in English for Antonio, about 5 minutes
- `tests/` and this doc

There will also be a private preview link that runs in demo mode.

**Not without asking:** a GitHub repo or Pages, or deploying the script to any real Google account.
The demo carries `noindex`, so a made-up shop never shows up in Google.

## 11. Calls I made (change any)

- **Name and place:** КАНТ, Капана, Plovdiv.
- **Look:** a light page with a dark video hero.
- **No fake reviews or ratings.**
- **Barbers:** Иво (fades and texture, Tue–Sat), Мартин (classic cuts and beard, Mon–Fri), Деси
  (scissors, longer hair, kids, Wed–Sat).
- **Hours:** Mon–Fri 9:00–20:00, Sat 9:00–17:00, Sun closed.
- **Prices (EUR):**

| Service | Minutes | Price |
|---|---|---|
| Подстригване | 40 | €18 |
| Скин фейд | 45 | €20 |
| Подстригване + брада | 60 | €28 |
| Брада с гореща кърпа | 25 | €12 |
| Класическо бръснене | 35 | €16 |
| Машинка на едно | 20 | €10 |
| Детско (до 12 г.) | 30 | €12 |
| Баща и син | 70 | €28 |
