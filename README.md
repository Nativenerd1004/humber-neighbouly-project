# Neighbourly Events

Live site: https://nativenerd1004.github.io/humber-neighbouly-project/

Issues board: https://github.com/Nativenerd1004/humber-neighbouly-project/issues

## What the site is

Neighbourly is the events website for a local community centre. Members can see the upcoming workshops, socials and sports, search and filter them, RSVP for an event, and see the weather at the centre.

For this project I took over the site after the contractor left. The coordinator said people couldn't use it on their phones, a screen reader user couldn't sign up, the weather box was stuck on "Loading weather…", the spots left looked wrong, the events were in a strange order, RSVPs were disappearing, and a volunteer said the site "might not be safe".

I investigated it with DevTools and Lighthouse, wrote everything I found in [AUDIT.md](AUDIT.md), turned each finding into a GitHub Issue, and fixed them one at a time. Then I added my own feature (Add to Calendar) and my constraint card (dark mode).

## How to run it locally

1. Clone the repo: `git clone https://github.com/Nativenerd1004/humber-neighbouly-project.git`
2. Open the folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**.

Opening `index.html` straight from the folder won't load the events, because the browser blocks `fetch` on a `file://` page.

## Lighthouse scores

Live site, Incognito, no extensions.

| Category | Before (Desktop) | After (Desktop) | After (Mobile) |
|---|---|---|---|
| Performance | 100 | 100 | 100 |
| Accessibility | 56 | 100 | 100 |
| Best Practices | 73 | 100 | 100 |
| SEO | 82 | 100 | 100 |

I took my before scores on Desktop, so Desktop is the fair comparison. I added the Mobile after scores too.

When I ran Lighthouse again after Issues 21 to 28, Performance showed 80 because the RSVP form jumped down when the events loaded (layout shift 0.437). The starter code had the same shift, it just didn't show in my first run. I logged it as Issue 29 and fixed it, and Performance went back to 100.

## What I fixed

Every finding has its own Issue, and every fix is its own commit with `fixes #number`.

| Issue | What was wrong | Severity |
|---|---|---|
| [#3](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/3) | RSVP form had no labels, so screen reader users couldn't sign up | High |
| [#4](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/4) | Event dates, spots left and the weather text failed contrast | High |
| [#5](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/5) | No `lang` on the page and no `<main>` | Medium |
| [#6](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/6) | No focus ring for keyboard users | High |
| [#7](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/7) | Logo had no alt text | Low |
| [#8](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/8) | Headings out of order (two h1, no h2) | Medium |
| [#9](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/9) | Weather stuck on "Loading weather…" (http request blocked) | Low |
| [#10](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/10) | Site didn't fit on phones | Medium |
| [#11](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/11) | No meta description | Low |
| [#12](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/12) | Search only worked if the capital letters matched | Medium |
| [#13](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/13) | Every event said "0 spots left" (`=` instead of `==`) | High |
| [#14](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/14) | Search with no match showed a blank space | Low |
| [#16](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/16) | RSVPs disappeared (saved as "[object Object]") | High |
| [#17](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/17) | Newsletter API key printed in the Console | High |
| [#18](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/18) | Typed names ran as HTML through `innerHTML` | High |
| [#19](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/19) | No tab icon, favicon.ico 404 | Low |
| [#21](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/21) | Tab skipped the header links and the card RSVP buttons | Medium |
| [#22](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/22) | An empty name still saved an RSVP | Medium |
| [#23](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/23) | Go to top link failed contrast | Low |
| [#24](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/24) | Clicking the word on a filter button showed "No events found" | High |
| [#25](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/25) | Filter buttons didn't show which category was selected | Low |
| [#26](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/26) | Search and the category filter didn't work together | Medium |
| [#27](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/27) | Events were sorted as text, so the order was strange | Medium |
| [#28](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/28) | Weather had no error message when it failed | Low |
| [#29](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/29) | The form jumped down when the events loaded | Medium |

### Not fixed, and why

[Issue 2](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/2) (Low) is only partly fixed. `events.json` now preloads from the `<head>`, but:
- GitHub Pages sets the 10-minute cache and gives no way to change it.
- `style.css` blocking the page is on purpose, so visitors don't see an unstyled page first, and the file is small.

## My feature: Add to Calendar ([Issue 15](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/15))

**Who it helps and why:** People RSVP days or weeks ahead and forget the date, so booked spots go unused. This helps members who live by their phone calendar, like busy parents and seniors signing up for "Intro to Coding for Seniors". I chose it because the site never reminds anyone about what they booked.

**How it works:**
- When you RSVP, the event (title, date and place) is saved in localStorage and shows under **My bookings**, so the list is still there when you come back.
- Each booking has an **Add to Google Calendar** button, which opens Google Calendar with the event filled in.
- It also has an **Add to Apple Calendar** button, which downloads a small `.ics` file. It opens in Apple Calendar (or Outlook) with a reminder at 9am the day before.
- The events have no start time in `events.json`, so they are saved as all-day events.

**Edge cases:**

| State | What you see |
|---|---|
| Loading | "Loading your bookings…" until the script reads localStorage |
| Empty | "No bookings yet. RSVP to an event to add it to your calendar." |
| Error (saved data is broken) | "Couldn't load your bookings. Please refresh the page." |
| Invalid input (event has no real date) | The calendar buttons are hidden and it says "This event has no date yet." |

**How to try it:** RSVP for any event, scroll down to My bookings, and click one of the calendar buttons. Reload the page and the booking is still there.

## My constraint card: dark mode ([Issue 20](https://github.com/Nativenerd1004/humber-neighbouly-project/issues/20))

The card: "Users can switch between light and dark themes. The choice is remembered, and the first visit follows the system setting."

How I met it:
- The **Dark mode / Light mode** button in the header switches the whole site.
- The choice is saved in localStorage, so the site opens in the same theme next time.
- On a first visit (nothing saved yet), it follows the phone or computer setting with `prefers-color-scheme`.
- It's a real `<button>`, so it works with Tab and Enter, and its words change to say what it will do.
- The colours are CSS variables in `:root`, and `body.dark-theme` swaps them, so every colour still passes contrast in dark mode.

How to check it: click the button, then reload. To see the first visit, clear localStorage in DevTools (Application > Local Storage) and set your computer to dark mode, or use DevTools > Rendering > Emulate prefers-color-scheme.

## Decision log

**1. The newsletter API key (Issue 17)**
- Options: hide it in a variable without the `console.log`, move it to a `.env` file, or delete it.
- Chose: delete it. Front-end code is downloaded into every visitor's browser, so the key can't be secret there even without the `console.log`. A `.env` file needs a server or a build step, and this project has neither.

**2. Showing the RSVP names (Issue 18)**
- Options: keep `innerHTML` and replace `<` and `>` myself, or use `textContent` with `createElement`.
- Chose: `textContent`. It always shows the name as plain text, so there's nothing for me to forget, and I used the same way later for My bookings.

**3. Dark mode colours (Issue 20)**
- Options: a second stylesheet for dark mode, overriding every selector inside `body.dark-theme`, or CSS variables.
- Chose: CSS variables. All the colours are in one place, and dark mode only swaps the values, so I don't have to repeat every rule.

**4. How Add to Calendar works (Issue 15)**
- Options: the Google Calendar API, a calendar library, or a Google Calendar link plus an `.ics` file.
- Chose: the link and the `.ics` file. The project rules say no libraries, the API needs sign-in and keys, and an `.ics` file works with Apple Calendar and Outlook too.

**5. Stopping the form from jumping (Issue 29)**
- Options: a fixed height on the events box, or a loading message that holds a full screen of space only while loading.
- Chose: the loading message. A fixed height would leave a big gap when a search shows fewer events. The `events-loading` class is removed as soon as the cards are drawn.

## Challenges & Solutions

**RSVPs disappearing (Issue 16)**
- Challenge: The Console said `"[object Object]" is not valid JSON` and Recent RSVPs stayed empty.
- Solution: localStorage only saves text, so I saved the list with `JSON.stringify`. I also added `e.preventDefault()` so the form stops reloading the page.

**Weather stuck on "Loading weather…" (Issue 9)**
- Challenge: It worked on the contractor's laptop but never on the live site.
- Solution: The live site is https and the request was http, so the browser blocked it. I changed it to https and returned `response.json()` so the next `.then` waits for the data.

**Filters showing "No events found" (Issue 24)**
- Challenge: The filters only worked when I clicked the edge of the button.
- Solution: The word is in a `<span>`, so `e.target` was the span. `e.currentTarget` is always the button the listener is on.

**Performance going down after my fixes (Issue 29)**
- Challenge: Lighthouse Performance went from 100 to 80 even though I hadn't touched anything slow.
- Solution: Lighthouse showed the RSVP form moving when the cards loaded. I tested the starter code, it had the same shift, so I held the space with a loading message.

## Files

- [AUDIT.md](AUDIT.md): every finding with where, evidence, who it affects, root cause and severity
- [REFLECTION.md](REFLECTION.md): my answers to the reflection questions and where I used AI
