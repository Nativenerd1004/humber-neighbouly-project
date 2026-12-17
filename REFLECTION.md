# AI USAGE

## Issue 6: visible focus ring so keyboard users can see where they are. 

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

## Issue 16: When a form is filled and reserved, it doesn't appear under the recent RSVPs.

Tool: Claude

Prompt: Everytime I submit a form, it shows the thank you, but it doesn't add to the recent RSVPs

What AI gave me: 
It said to add `e.preventDefault();` after `document.getElementById('rsvp-form').addEventListener('submit', function (e) {` and also change  `localStorage.setItem('rsvps', rsvps);` to  `localStorage.setItem('rsvps', JSON.stringify(rsvps));` 

What I used: 
I used the exact codes `e.preventDefault();` and `localStorage.setItem('rsvps', JSON.stringify(rsvps));`

What I changed: Nothing

Why I used it instead of my own solution: My code wasn't working 
