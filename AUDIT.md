# Issues

## Issues 1

### lighthouse Score
(Desktop, Incognito, no extensions)

Performance 100
Accessibility 56
Best Practice 73
Search Engine Optimization (SEO) 82

#### After fixes (22 Dec, live site, Incognito, no extensions)
Desktop: Performance 100, Accessibility 100, Best Practice 100, SEO 100
Mobile: Performance 100, Accessibility 100, Best Practice 100, SEO 100

Performance went down to 80 when I ran it again after Issues 21 to 28, because of a layout shift that was in the starter code too. I logged it as Issue 29, fixed it, and it went back to 100.



## Issues 2

### What
Lighthouse Performance shows three loading warnings: files are cached for 10 minutes, style.css blocks the page from showing, and events.json waits for app.js.

### Where
In index.html, you will find app.js, style.css and logo.svg, while for  events.json, you will find in js/app.js

### Evidence
Lighthouse: "Network dependency tree" (647 ms chain), "Use efficient cache lifetimes" (10 min, est. savings 3 KiB), "Render-blocking requests" (style.css)

### Who it affects

Visitors on slow mobile data, especially people who come back to use the website

### Root cause

GitHub Pages caches files for only 10 minutes; the style.css must load before the page shows; the fetch for events.json waits for app.js

### Severity
Low (the site still loads; these are small warnings users barely notice)

#### Fixed
Events.json now preloads from the `<head>`, so it downloads at the same time as app.js instead of after it.

#### Not fixed because
- GitHub Pages sets the 10-minute cache and gives no way to change it.
- A longer cache would also keep visitors on old files after updates.
- style.css blocking the page is on purpose, so visitors don't see an unstyled page first, 
and the file is only about 3 KB.


## Issues 3

### What
The RSVP form has no labels; the boxes only show placeholder text that disappears when you type, and the event dropdown has no name.

### Where
In index.html, you will find the form inputs have no labels.

### Evidence
Lighthouse: Select elements do not have associated label elements. Searching the index.html for labels brings 0 result. 

### Who it affects
Screen readers users using on-screen tools and people with visual disability, they won't be able to sign-up.

### Root Cause
The fields use placeholders only as opposed to labels and placeholders.

### Severity
High (screen reader users cannot sign up)

## Issues 4

### What
Some text is too light to read against its background: the event date and place, the "spots left" text, and the weather bar.

### Where
In the style.css file. 

### Evidence
Lighthouse: Background and foreground colors do not have a sufficient contrast ratio, which would make it difficult for people to read. DevTools contrast ratios: date 1.84, spots 2.86, weather 4.40

### Who it affects
It affects people with low vision or color blindness, older visitors, and anyone reading on a phone in under sunlight. 

### Root Cause
light text colours were chosen for looks without checking contrast (light grey and pink on a near-white card)

### Severity
High (it's an accessibility issue, and the event dates people need to choose an event are the hardest text to read)


## Issues 5

### What
The page doesn't say which language it is in, and it has no main area marking the main content.

### Where
In index.html: the opening `<html>` tag has no lang, and the main content sits in a `<div class="container">` instead of `<main>`

### Evidence
Lighthouse: "`<html>` element does not have a `[lang]` attribute"

### Who it affects
Screen reader users, who may hear the wrong pronunciation and can't jump to the main content, and non-English speakers who need the browser to translate the page.

### Root Cause
lang was never added to the `<html>` tag.

### Severity
Medium (it's an accessibility issue, but people can still read the page and reach the form)

## Issues 6

### What
When you press Tab or click a box, nothing shows which element is selected. No focus ring.

### Where
In style.css. outline: says none. 

### Evidence
Website: Pressing Tab through the page shows no outline on the search box, filter buttons or form boxes.

### Who it affects
People who use keyboard to navigate, people who can't use a mouse.

### Root Cause
The focus ring was removed from every element with `outline: none`.

### Severity
High (it's an accessibility issue, and keyboard users can't tell which box or button they are on)

## Issues 7

### What
The logo image has no alt text, so nothing describes it for screen readers users.

### Where
In index.html, in the logo `<img>` tag in the header.

### Evidence
Lighthouse: Image elements do not have [alt] attributes (img.logo).

### Who it affects
Screen reader users, who may hear the file name instead of a description, and people whose image doesn't load.

### Root Cause
The `alt` attribute was left out of the logo's `<img>` tag.

### Severity
Low (it's an accessibility issue, but the site name is already written in text next to the logo, so it doesn't stop anyone from taking any action)

## Issues 8

### What
The headings skipped a level (h1 to h3, with no h2), and the page has two h1 titles.

### Where
In index.html and in js/app.js.

### Evidence
Lighthouse: "Heading elements are not in a sequentially-descending order". index.html has h1 and h4 but no h2 or h3. 

### Who it affects
Screen reader users, who navigate between headings to find their way around the page to understand the hierarchy. 

### Root Cause
The heading levels don't follow the principles of hierarchy and page structure: section titles use h1 or h4 when they should be h2.

### Severity
Medium (it's an accessibility issue that makes the page harder to navigate, but all the content can still be reached)

## Issues 9

### What
The weather box stays on "Loading weather…" and never shows the weather. The request for it uses http instead of https, so the browser blocks it.

### Where
In js/app.js function loadWeather() the fetch uses http as opposed to https.

### Evidence
Lighthouse: "Does not use HTTPS" (1 insecure request found). Live site Console: The page at 'https://nativenerd1004.github.io/humber-neighbouly-project/' was loaded over HTTPS, but requested an insecure resource 'http://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m'. This request has been blocked; the content must be served over HTTPS.

### Who it affects
Every website visitor, because the weather box at the top of the page always shows that it is stuck.

### Root Cause
The request uses http:// on an https site, so the browser blocks it. The code also uses the data before response.json() has finished.

### Severity
Low (the weather is extra information, and people can still find and join events without it)

## Issues 10

### What
The site doesn't fit on phones: the text is tiny, and you have to zoom in and scroll sideways to read it.

### Where
In index.html (There is no viewport tag in the `<head>`) and in style.css (fixed widths as opposed to flexible on `.container`, `.about-text`, `#search` and the form boxes).

### Evidence
Lighthouse (Mobile): "Optimize viewport for mobile". Searching index.html for `viewport` finds 0 results.

### Who it affects
Anyone using a phone, especially people with low vision, because the text is tiny and they have to scroll sideways and zoom.

### Root Cause
There is no viewport tag, so phones show a shrunken desktop page. The layout also uses fixed pixels and has no @media rules for small screens.

### Severity
Medium (the site still works on a phone, but people have to zoom and scroll sideways to use it)

## Issues 11

### What
The page has no meta description, so search engines have no summary of the site to show.

### Where
In index.html, inside the `<head>`.

### Evidence
Lighthouse SEO: "Document does not have a meta description". Searching index.html for `description` finds 0 results.

### Who it affects
People using search engines will not see a summary description of the search result which will affect the organic click through rate.

### Root Cause
The `<meta name="description">` tag was not included in the `<head>`.

### Severity
Low (the site works without it; it only affects how the page looks in search results and CTR)

## Issues 12

### What
Searching "skate", "pottery", "resume" etc, shows no events, but "Skate", "Pottery", "Resume" finds "Learn to Skate", "Resume Clinic" and "Intro to Pottery". The search only works if the capital letters match.

### Where
In js/app.js, inside the search box's input listener

### Evidence
Typing "skate", "pottery", "resume" shows 0 events and "Skate", "Pottery", "Resume" shows the events. 

### Who it affects
Everyone who searches in lowercase, which is most people. They may think the event doesn't exist.

### Root Cause
The code doesn't convert the title and the search text to lowercase before comparing them.

### Severity
Medium (the search works, but only if the capital letters match, so most searches find nothing)

## Issues 13

### What
Every event card says "0 spots left", even events that still have spots. The full event never shows "Full".

### Where
In js/app.js, in the `renderEvents` function, on the `if (ev.spotsLeft = 0)` line. It should be ==.

### Evidence
All 8 cards show "0 spots left", but data/events.json has other numbers (Pottery 4, Board Game Night 15).

### Who it affects
Every user. They may think all events are full and not sign up, so the centre loses sign-ups.

### Root Cause
The code uses `=` (set) instead of `==` (compare)

### Severity
High (every event shows the wrong number, so people may not sign up for events that have space)

## Issues 14

### What
Searching for something that doesn't exist, like "xyz", leaves the page blank with no message saying no events were found.

### Where
In js/app.js, in the `renderEvents` function, which draws the event cards.

### Evidence
Typing "xyz" in the search box removes all the cards and shows a blank space with no message.

### Who it affects
Anyone whose search has no match or a typo. They can't tell if there are no events or if the site is broken.

### Root Cause
The `renderEvents` function never checks if the list is empty, so there is no "No events found" message.

### Severity
Low (the search still works; it just doesn't tell people that nothing was found)

## Issues 15
Feature pitch (Add to Calendar): see GitHub Issue 15.

## Issues 16

### What
When a form is filled and reserved, it doesn't appear under the recent RSVPs.

### Where
In js/app.js

### Evidence
In console it says Uncaught SyntaxError: "[object Object]" is not valid JSON.


### Who it affects
Every visitor who makes a reservation won't see their recent reservations. 


### Root Cause
The code saves the RSVPs with `localStorage.setItem('rsvps', rsvps)`, which is missing the `JSON.stringify` and also the `e.preventDefault();` that stops the reload. 

### Severity
High (every visitor who sends an RSVP can't see what they already submitted or reserved for)

## Issues 17

### What
The site shows its newsletter API key in the browser Console, so any visitor can see it.

### Where
In js/app.js.


### Evidence
When the page loads, the console prints, newsletter key loaded DEMO-KEY-not-real-123.


### Who it affects
The Neighbourly Community Centre, which owns the newsletter platform, and its subscribers. 
Someone with malicious intent who copies the key could send emails as Neighbourly or use up the account.


### Root Cause
The key is written straight into the front-end code, so the key can't stay secret even without the console.log because it 
is downloaded into every visitors browser.


### Severity
High (Because it is a security issue. It doesn't stop anyone using the site, but anyone can copy the key and misuse the centre's newsletter account)

## Issues 18

### What
Whatever a visitor types as their name is treated as code: 
typing `<b>hi</b>` shows "hi" in bold in the thank-you message and Recent RSVPs.


### Where
In js/app.js.


### Evidence
Typing `<b>hi</b>` as the RSVP name and sending it shows "hi" in bold, with no tags, in the thank-you message and in Recent RSVPs.


### Who it affects
Anyone who uses the same browser after someone typed harmful code as a name, such as a shared computer at the centre.

### Root Cause
The code puts the typed name straight into innerHTML, which reads it as HTML. 
It doesn't use textContent, which would show the name as plain text.

### Severity
High (Security Issue, however, it doesn't stop anyone using the site, but harmful code typed as a name can steal visitors' details)


## Issues 19

### What
The site has no tab icon, so the browser shows a plain globe in the tab and the console shows a `GET https://nativenerd1004.github.io/favicon.ico 404 (Not Found)`.

### Where
In index.html.

### Evidence
DevTools > Network: the request for favicon.ico has status 404 on every page load, and the browser tab shows a grey globe instead of a logo.

### Who it affects
Every visitor: the tab and bookmarks show a grey globe instead of the Neighbourly logo, so the site is harder to spot among open tabs.

### Root Cause
The `<head>` in index.html has no `<link rel="icon">`, so the browser asks for favicon.ico, which doesn't exist.

### Severity
Low (nothing breaks for visitors; it's a missing tab icon and one Console error on every load)


## Issues 20

Constraint card (dark mode): see GitHub Issue 20.



## Issues 21

### What
Pressing Tab skips the header links (Events, RSVP, About) and the RSVP button on every event card, so keyboard users can't use them.

### Where
In index.html (the header links) and in js/app.js (the card RSVP button is made in `renderEvents`).

### Evidence
Website: pressing Tab from the top goes from the Dark mode button straight to the search box, and from the filter buttons straight to the form. It never stops on Events, RSVP, About or the RSVP buttons on the cards. I found this while fixing the focus ring in Issue 6.

### Who it affects
People who use a keyboard to navigate, and screen reader users, because a `<div>` is not announced as a link or a button.

### Root Cause
They were made with `<div onclick>` as opposed to `<a>` and `<button>`, and a `<div>` can't get keyboard focus.

### Severity
Medium (keyboard users can still Tab down to the form, but the menu and the RSVP shortcut on each card don't work for them)

## Issues 22

### What
Sending the RSVP form with an empty name shows the "Please enter your name" alert, but it still saves the RSVP with no name.

### Where
In js/app.js, in the RSVP form's submit listener.

### Evidence
Website: leaving the name empty and pressing Send RSVP shows the alert, then after OK the page still says "Thanks , see you there!" and Recent RSVPs shows " is going to Learn to Skate". localStorage has `{"name":"","email":"","event":"Learn to Skate"}`.

### Who it affects
The centre, who gets RSVPs with no name, and visitors who think they are booked even though the centre can't tell who they are.

### Root Cause
The code shows the alert but doesn't `return`, so the rest of the function still runs and saves the RSVP.

### Severity
Medium (the form works for people who type their name, but empty RSVPs still get saved and shown)

## Issues 23

### What
The "Go to top" link in the footer is the browser's default link colour on the green footer, so it is hard to read.

### Where
In style.css (no colour is set for links in `#footer`).

### Evidence
DevTools contrast ratio: 1.91 in light mode and 2.06 in dark mode. The minimum for normal text is 4.5.

### Who it affects
People with low vision or colour blindness, and anyone reading on a phone under sunlight.

### Root Cause
When I added the Go to top link, I didn't give it a colour, so it uses the default link colour, which was never checked against the green.

### Severity
Low (it's an accessibility issue, but people can still scroll back up without the link)

## Issues 24

### What
Clicking the word on a filter button (All, Workshops, Social, Sports) shows "No events found". It only works if you click the edge of the button, outside the word.

### Where
In js/app.js, in the category filter click listener.

### Evidence
Website: clicking the word "Sports" shows "No events found. Try a different word." Clicking the word "All" does the same, so the events don't come back. Clicking the edge of the Sports button shows Learn to Skate and Pickup Basketball.

### Who it affects
Everyone who uses the filters, because most people click on the word.

### Root Cause
The word sits in a `<span>` inside the button. The code reads `e.target.dataset.category`, and when you click the word, `e.target` is the span, which has no data-category, so the category is undefined.

### Severity
High (the filters look broken for most clicks, and even "All" stops bringing the events back)

## Issues 25

### What
The filter buttons don't show which category is selected. A button only fills while the mouse is over it.

### Where
In index.html (the filter buttons), style.css and js/app.js.

### Evidence
Website: after clicking Social, all four buttons look the same once the mouse moves away. DevTools Elements: the buttons get no class and no aria-pressed when clicked.

### Who it affects
Everyone using the filters, who can't tell which category they are looking at, and screen reader users, who aren't told which button is on.

### Root Cause
There is no style for a selected button, and the code never marks the clicked button as selected.

### Severity
Low (the filter still works, people just can't see which one is on)

## Issues 26

### What
Search ignores the selected category, and choosing a category ignores the search. They don't work together.

### Where
In js/app.js, in the search input listener and the category filter listener.

### Evidence
Website: clicking Sports and then typing "pottery" shows Intro to Pottery, which is a Workshop. Typing "night" and then clicking Social shows Winter Potluck, Holiday Lights Walk and Board Game Night, as opposed to only Board Game Night.

### Who it affects
Anyone who filters and searches at the same time, especially people looking for one kind of event.

### Root Cause
Each listener starts again from the full events list, and nothing remembers the selected category or the search text.

### Severity
Medium (each one works on its own, but together they show the wrong events)

## Issues 27

### What
The events are in a strange order: the January 2027 events come first, and Intro to Pottery (5 December) comes after Holiday Lights Walk (22 December).

### Where
In js/app.js, in the `sortEvents` function.

### Evidence
Website: the cards show Learn to Skate (1/16/2027), Resume Clinic (1/9/2027), Intro to Coding for Seniors (12/10/2026), Pickup Basketball (12/12/2026), Winter Potluck (12/19/2026), Holiday Lights Walk (12/22/2026), Intro to Pottery (12/5/2026), Board Game Night (12/8/2026). The coordinator also said "the events seem to be in a strange order".

### Who it affects
Every visitor, because the next event coming up is not at the top and people can miss it.

### Root Cause
The dates are compared as text, not as dates. Text is compared one character at a time like words in a dictionary, so "1/16/2027" comes before "12/10/2026", and "12/22" comes before "12/5".

### Severity
Medium (all the events still show, but in the wrong order)

## Issues 28

### What
If the weather can't load, the box stays on "Loading weather…" forever and never says that something went wrong.

### Where
In js/app.js, in the `loadWeather` function.

### Evidence
DevTools: with Network set to Offline, running `loadWeather()` leaves the box on "Loading weather…" and the Console shows "Uncaught (in promise) TypeError: Failed to fetch".

### Who it affects
Every visitor when the weather service is down or their internet drops, because the box looks stuck, which is what the coordinator complained about.

### Root Cause
The fetch has no `.catch()`, so nothing happens when the request fails.

### Severity
Low (the weather is extra information, and people can still find and join events without it)

## Issues 29

### What
When the events load, the RSVP form and everything under it jumps down the page. There is also no message while the events are loading, and no message if they fail to load.

### Where
In index.html (the empty `<div id="events">`) and in js/app.js (`loadEvents` and `renderEvents`).

### Evidence
Lighthouse (Desktop) on the live site after Issues 21 to 28: Performance 80, Cumulative Layout Shift 0.437, and the element that moves is `form#rsvp-form`. Lighthouse on the starter code (run locally) shows the same shift (0.388), so it was there from the start.

### Who it affects
Every visitor, especially on slow internet: if they start reading or clicking near the form, it moves away from under their finger.

### Root Cause
The events box starts empty and the cards are only added after events.json loads, so everything below gets pushed down. Nothing holds the space while loading, and `loadEvents` has no `.catch()`.

### Severity
Medium (nothing breaks, but the page jumps and people can click the wrong thing)
