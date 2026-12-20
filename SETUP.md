# КАНТ · Website and calendar

## Preview
From the kant-barber directory run `python3 -m http.server 41839 --bind 127.0.0.1` and open http://127.0.0.1:41839/. Use HTTP so the browser can load the photo modules. Use `npm test` to check the booking logic, Google API fakes and browser client. No build is needed for the page.

In demo mode each browser has its own diary. Use invented details. The demo keeps the phone, service, barber, appointment times and ID in browser storage under kant.demo.bookings. It sends nothing. Download the calendar file for a copy of the cancellation link. Demo cancellation only works in the same browser and origin.

## Connect a real shop
1. Confirm the business name, street, hours, prices, barbers, policies and rights to use the footage. The current details are fictional. Replace the footer email, mobile prices shortcut if a call action is wanted, demo credit and privacy text in index.html and assets/js/booking-ui.js. Check the footer schedule against assets/js/config.js.
2. Set the public site URL including any subdirectory in assets/js/config.js. The URL is used in invitations. Keep private calendar IDs and owner email out of all public assets. Run `npm run build:gs` after changing shared rules. Any edits to generated Code.gs will be replaced by this command.
3. In the owner's Google account create a standalone Apps Script project. Copy apps-script/Code.gs into the editor. Show the manifest in project settings and copy apps-script/appsscript.json into it. Confirm the Calendar advanced service is enabled. If using a standard Cloud project, enable the Google Calendar API there too.
4. Only in the private script, set ownerEmail if desired and one distinct calendar ID per barber. Leave IDs blank to create separate calendars. Personal events on unrelated calendars do not block these diaries. Run setup() once, review the requested permissions and authorize. It also installs a 15-minute trigger for declined invites.
5. Deploy a new web app running as the owner with access for anyone. This exposes busy intervals publicly and lets anonymous visitors create appointments. Before accepting customers, review privacy, quotas and abuse protection. The phone limit does not verify identities. Use dedicated calendars and a low-privilege account.
6. Put the deployment URL ending /exec in the booking-endpoint meta tag in index.html. Publish only index.html and assets/ to HTTPS. Do not upload the server source, logs or tests. Updates require a new version of the deployment. Keep the same script properties to preserve cancellation tokens.
7. Test a blocked time, two simultaneous requests for one barber, email delivery, cancellation via the invitation, and calendar removal with a controlled account. Without an email the customer must keep the cancellation link or calendar download. Clear the endpoint to return to demo mode.

## Design and assets
The user supplied the barber clip used for the posters, stills and scroll sequence. Sofia Sans and Sofia Sans Extra Condensed are bundled under the licence in assets/OFL.txt. The site uses the Taste motion and photo modules. The style guide is text only until the shop provides matching haircut photos. No invented staff portraits, reviews or real contact numbers are included. The map link opens the street. Replace it with the verified business location before launch.

## Before a real site goes live
- Delete the `robots` noindex line in index.html, and put the full address (https://…/assets/img/share.jpg) in `og:image`.
- Run `npm test` after any change to the booking logic and `npm run build:gs` after any change to assets/js/booking-core.js, config.js or apps-script/src, then paste the new Code.gs into the script project and deploy a new version.
- `STILLS_ONLY=1 bash scripts/make-frames.sh` remakes the page pictures without touching the scroll frames.

## Преди истински клиент

- Снимките на бръснарите, прическите и стъпките са от Pexels, списъкът е в [docs/photos.md](docs/photos.md). Смени трите портрета с истинския екип (`assets/img/barber-<id>.webp`, 800×898).
- Картата във футъра и адресът се сменят в `index.html`. Картата е от Google и се зарежда чак когато посетителят стигне до нея.
- Видеото в началото се нарязва наново с `scripts/make-frames.sh видео.mp4`. Колко бързо тръгва до следващата точка: `duration` в `assets/js/site.js`.
