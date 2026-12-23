# Reflection

## a. What was the most difficult bug you encountered, and how did you solve it?

The most difficult bug was Issue 16, the RSVPs disappearing. When I filled the form and pressed Send RSVP, it showed the thank-you message but nothing appeared under Recent RSVPs, and the Console said `Uncaught SyntaxError: "[object Object]" is not valid JSON`. I didn't understand what that message meant at first.

There were two problems. The form was reloading the page, and the list was saved with `localStorage.setItem('rsvps', rsvps)`. localStorage only saves text, so the list was turned into the words "[object Object]", and `JSON.parse` couldn't read it back when the page loaded.

I asked Claude (logged below in b), added `e.preventDefault()` so the form stops reloading, and saved the list with `JSON.stringify(rsvps)`. Now every RSVP stays in Recent RSVPs, even after a reload. My bookings in my feature is saved the same way, and if the saved data is ever broken like this, it shows an error message instead of crashing.

## b. Did you use AI? If so, share the prompt you used and explain why you chose to use the code it generated over a manual solution.

Yes, I used Claude. Each time is below with what I asked, what it gave me, what I used and what I changed.

### Issue 6: visible focus ring so keyboard users can see where they are. 

Tool: Claude
Prompt: How do I bring the focus ring back on css. old code is:
 ```css
 *:focus {
  outline: none;
}?
```

What AI gave me: 
```css
:focus-visible {
  outline: 5px solid #150b24;
  outline-offset: 4px;}
```

What I used: 
```css
:focus-visible {
  outline: 3px solid #1f5c4e;
  outline-offset: 2px;
}
```

What I changed: Outline to 3px, colour to `#1f5c4e` and outline: none to outline-offset.
Why I used it instead of my own solution: My code wasn't giving me the result.

### Issue 16: When a form is filled and reserved, it doesn't appear under the recent RSVPs.

Tool: Claude

Prompt: Everytime I submit a form, it shows the thank you, but it doesn't add to the recent RSVPs

What AI gave me: 
It said to add `e.preventDefault();` after `document.getElementById('rsvp-form').addEventListener('submit', function (e) {` and also change  `localStorage.setItem('rsvps', rsvps);` to  `localStorage.setItem('rsvps', JSON.stringify(rsvps));` 

What I used: 
I used the exact codes `e.preventDefault();` and `localStorage.setItem('rsvps', JSON.stringify(rsvps));`

What I changed: Nothing

Why I used it instead of my own solution: My code wasn't working 

### Issues 21 to 29, Add to Calendar (Issue 15), the README and these answers

Tool: Claude

Prompt: "can you do everything for me, i am really tired from work". I asked it to finish the rest of the project: fix the issues I had found but not fixed yet, build my Add to Calendar feature, write the README and the reflection answers, and commit one fix at a time.

What AI gave me:
- The audit entries and GitHub Issues for 21 to 29. Issues 21, 23 and 24 were findings I had already noted in AUDIT.md, and 25 (filling the selected category) was my idea.
- The code for each fix, one commit per issue:
  - real links and buttons so Tab reaches them (21)
  - `return` when the name is empty (22)
  - a white Go to top link (23)
  - `e.currentTarget` for the filters (24)
  - the selected filter fill with `aria-pressed` (25)
  - search and filter together with `currentCategory` and `showEvents()` (26)
  - sorting by real dates with `parseEventDate()` (27)
  - `.catch()` for the weather (28)
  - the "Loading events…" message that stops the form jumping (29)
- The Add to Calendar code: `getBookings()`, `saveBooking()`, `renderBookings()`, the Google Calendar link and the `.ics` file for Apple Calendar.
- The after Lighthouse scores, the README, and drafts of answers a and c.

What I used: All of it.

What I changed: Nothing.

Why I used it instead of my own solution: I was tired after a work shift and the project was due the next day, so I used AI to finish it in time.

## c. What is one part of your code you still feel shaky about, and how would you improve it with more time?

The Add to Calendar code, mostly the `.ics` file for Apple Calendar, because Claude wrote most of it and the calendar file format is new to me. It has been tested in Chrome on a Mac, but not on a real iPhone.

With more time I would:
- Test the Apple Calendar button on an iPhone and in Safari.
- Add a start time to each event in `events.json`, so the calendar event isn't all-day.
- Add a Remove button to My bookings and a way to clear broken saved data, because "Please refresh the page" doesn't fix it if the saved data itself is broken.
- Send RSVPs to a real server. Right now RSVPs and bookings only live in the visitor's own browser (localStorage), so the centre never actually receives them.
