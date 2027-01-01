# MBL Dubai: website, member wallet and team app

Notes for Claude Code. This project is PUBLIC and everything here is also served on mbldubai.com. Never add phone numbers, emails, member names, PINs, wallet keys, API keys or links to the Google Sheets.

## The owner
Payal is not a developer. Explain in short, simple English, with tables or pictures. Do the work, test it, publish it, then say what changed.

## How it fits together
| Part | Where |
|---|---|
| Website (home, Mastery booking, workshops) | HTML files here |
| `wallet.html` | A member's own cards: buys a card, books dates, taps the gold tile when she arrives |
| `team.html` | Team app with a personal PIN: Sessions, Payments, Members, Our team |
| `mastery-dates.js` | Fills in the next 4 weeks on the four Mastery booking pages |
| `cards-config.js` | Address of the Google script that the wallet and team app talk to |
| Google script "MBL Cards" | Saves everything. Lives in Payal's Google account, attached to her private MBL Cards sheet. NOT in this project, because the project is public. Payal has a copy with its tests: "MBL script and tests.zip". Ask her to attach it when the script must change. |

## Publishing
- Pushing to `main` publishes mbldubai.com in about a minute (GitHub Pages). There is no build step.
- After changing `team.html` or `wallet.html`: raise the number in `version.txt` and the same `VER` number in BOTH pages. Phones use it to load the new version.
- Script changes: paste into the Apps Script editor, save, then Deploy > Manage deployments > pencil > New version > Deploy. Never make a new deployment, because the address must stay the same.
- When both change, publish the script first.

## Rules that Payal decided
- Cards (online / cash AED): Weekday Meetup 206.40/200 for 11 sessions; Saturday Meetup 258/250 for 11; Mastery Tue and Thu 154.80/150 for 12, members only; Mastery yearly membership 283.80/275. Prices, links and weeks are in the "Card types" tab of the MBL Cards sheet, not in the code.
- Wednesday Mastery starts 13 January 2027 (Tiles Board Games Cafe, JLT, 11:30 AM to 2 PM). Single 25.80/25 member (`mastery-tiles-book.html`) and 41.28/40 guest (`mastery-guest.html`), open for booking since 31 December 2026. The card is 258/250 for 12 sessions, on sale in the wallet since 1 January 2027. It is a separate card from the Tuesday and Thursday one.
- Cards: valid 11 or 12 weeks, 2 free cancellations, at least 24 hours before.
- No tiles before the money is confirmed (Payal, 1 January 2027). Online: she pays, taps "I have paid", and the card waits until Payal or Nina tap Received. Cash: the same. This is also true for the yearly membership. "Not received" sends her back to the payment step. A line "Online cards open at once" = "yes" in Settings would open online cards immediately again.
- Only Payal and Nina see amounts and confirm payments. The rest of the team sees the result only.
- Rollovers: 2 for a single session; card holders use their free cancellations. Payal and Nina can always move someone.
- Meetup lists show first names to card members. Mastery lists are never shown to members. Never tell members how many people are missing for a table.
- No booking page and no payment tracking for single Meetups. Names come from WhatsApp and are pasted in the team app.
- The team app shows today onward, plus the last session of the month before, one for each type.
- To cancel one session: add a line in the "No sessions" tab (code `wd`, `sat`, `tt` or `wm`, then the date like 2027-01-14).
- Minimum spend per person, paid at the restaurant and separate from the session price: Dishtrict 35, Otantik 25, Occo 50, Tiles Board Games Cafe 40 AED. It is written in `wallet.html` (MIN) and `mastery-dates.js` (MIN).
- No extra Nomod services: Payal does not want higher fees.

## Take care
- The MBL Bookings sheet belongs to another account and is filled by an older script. Only write in its tabs "Card bookings" and "Card payments". The dates sent by the Mastery pages ("Thursday 7th January") must keep that exact form, because the team app matches on it.
- Always test at 390 px wide, and on dates in the next month and the next year.
- Never type a PIN or password for anyone, and never open real payment pages to test.
- Change things from one place at a time. Pull before you start.
