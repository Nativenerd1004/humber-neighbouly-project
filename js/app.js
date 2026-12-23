// Neighbourly events app
// v0.3 - last updated by contractor

// Issue 17: removed the newsletter API key; a real key belongs on a server, never in front-end code and since we have no server for this project, I deleted it.

var events = [];
var rsvps = [];

function loadEvents() {
  fetch('data/events.json')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      events = data;
      sortEvents();
      renderEvents(events);
      fillEventSelect();
      console.log('events', events);
    })
    // Issue 29: if events.json doesn't load, say so instead of "Loading events…" forever
    .catch(function () {
      var container = document.getElementById('events');
      container.classList.remove('events-loading');
      container.textContent = "Couldn't load the events. Please refresh the page.";
    });
}

// Issue 27: turn "12/5/2026" (month/day/year) into a real date, or null if it isn't a real date
function parseEventDate(text) {
  var parts = String(text).split('/');
  if (parts.length !== 3) return null;
  var month = Number(parts[0]);
  var day = Number(parts[1]);
  var year = Number(parts[2]);
  var date = new Date(year, month - 1, day);
  // new Date turns 2/30 into March 2, so check the day and month didn't change
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date;
}

// Issue 27: sort by real dates; comparing the text put 2027 first and "12/22" before "12/5"
function sortEvents() {
  events.sort(function (a, b) {
    var dateA = parseEventDate(a.date);
    var dateB = parseEventDate(b.date);
    // events with no real date go to the end
    if (!dateA) return 1;
    if (!dateB) return -1;
    return dateA - dateB;
  });
}

function renderEvents(list) {
  var container = document.getElementById('events');
  container.innerHTML = '';
  // Issue 29: the events are here, so the space held for loading isn't needed any more
  container.classList.remove('events-loading');

   // Issue 14: show a message when nothing matches, instead of a blank space
  if (list.length === 0) {
    container.textContent = "No events found. Try a different word.";
    return;
  }
  for (var i = 0; i < list.length; i++) {
    var ev = list[i];
    var status;

    // Issue 13: == compares the number; = was setting every event to 0 learnt from Session 9th Class with Faith to use ==. 
    if (ev.spotsLeft == 0) {
      status = 'Full';
    } else {
      status = ev.spotsLeft + ' spots left';
    }
    // Issue 21: RSVP is a <button> now (it was a div), so Tab can reach it
    container.innerHTML += `
      <div class="card">
        <h3>${ev.title}</h3>
        <div class="event-meta">${ev.date} &middot; ${ev.location} &middot; ${ev.category}</div>
        <p class="event-desc">${ev.description}</p>
        <div class="spots">${status}</div>
        <button type="button" class="rsvp-btn" onclick="goToRsvp(${ev.id})">RSVP</button>
      </div>
    `;
  }
}

function fillEventSelect() {
  var select = document.getElementById('event-select');
  for (var i = 0; i < events.length; i++) {
    select.innerHTML += '<option value="' + events[i].id + '">' + events[i].title + '</option>';
  }
}

function goToRsvp(id) {
  document.getElementById('event-select').value = id;
  location.href = '#rsvp';
  // Issue 21: move the keyboard to the name box, so keyboard users can type straight away
  document.getElementById('name').focus();
}

// Issue 26: remember the selected category, so search and filter can work together
var currentCategory = 'all';

// Issue 26: one function for both, an event shows only if it matches the search AND the category
function showEvents() {
  var term = document.getElementById('search').value;
  var results = [];
  for (var i = 0; i < events.length; i++) {
     // Issue 12: compare both in lowercase so "skate" finds "Skate"
    var matchesSearch = events[i].title.toLowerCase().includes(term.toLowerCase());
    var matchesCategory = currentCategory == 'all' || events[i].category == currentCategory;
    if (matchesSearch && matchesCategory) {
      results.push(events[i]);
    }
  }
  renderEvents(results);
}

// search
document.getElementById('search').addEventListener('input', showEvents);

// category filter
var buttons = document.querySelectorAll('.filter-btn');
for (var b = 0; b < buttons.length; b++) {
  buttons[b].addEventListener('click', function (e) {
    // Issue 24: currentTarget is always the button; target was the <span> when you clicked the word
    var category = e.currentTarget.dataset.category;

    // Issue 25: unpress every button, then fill the one that was clicked
    for (var j = 0; j < buttons.length; j++) {
      buttons[j].classList.remove('active');
      buttons[j].setAttribute('aria-pressed', 'false');
    }
    e.currentTarget.classList.add('active');
    e.currentTarget.setAttribute('aria-pressed', 'true');

    // Issue 26: save the category, then show events that match it and the search box
    currentCategory = category;
    showEvents();
  });
}

// weather for the centre (Toronto)
function loadWeather() {
  // Issue 9: https so the secure site doesn't block the weather request
  fetch('https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m')

    .then(function (response) {
    // Issue 9: return the promise so the next .then waits for the data
      return response.json();
    })
    .then(function(data) {
      document.getElementById('weather').innerHTML =
        'Today at the centre: ' + data.current.temperature_2m + '&deg;C';
    })
    // Issue 28: if the request fails, say so instead of "Loading weather…" forever
    .catch(function () {
      document.getElementById('weather').textContent = "Weather isn't available right now.";
    });
}

// RSVP form
document.getElementById('rsvp-form').addEventListener('submit', function (e) {

   // Issue 16: stop the form reloading the page so the RSVP stays on screen
  e.preventDefault();

  var name = document.getElementById('name').value;
  var email = document.getElementById('email').value;
  var eventId = document.getElementById('event-select').value;

  // Issue 22: return stops the form here, so an RSVP with no name (or only spaces) is never saved
  if (name.trim() == '') {
    alert('Please enter your name');
    return;
  }

  var ev;
  for (var i = 0; i < events.length; i++) {
    if (events[i].id == eventId) ev = events[i];
  }

  rsvps.push({ name: name, email: email, event: ev.title });

  // Issue 16: JSON.stringify turns the RSVP list into text so it saves properly
  localStorage.setItem('rsvps', JSON.stringify(rsvps));

  // Issue 18: textContent shows the typed name as plain text, so typed code can't run
  document.getElementById('success').textContent = 'Thanks ' + name + ', see you there!';
  renderRecent();

  // Issue 15: add the event to My bookings
  saveBooking(ev);
  renderBookings();
});

// Issue 15: read the saved bookings; null means the saved data is broken
function getBookings() {
  try {
    var saved = JSON.parse(localStorage.getItem('bookings')) || [];
    if (Array.isArray(saved)) return saved;
    return null;
  } catch (error) {
    return null;
  }
}

// Issue 15: save the title, date and place of the booked event, once per event
function saveBooking(ev) {
  var bookings = getBookings() || [];
  for (var i = 0; i < bookings.length; i++) {
    if (bookings[i].id == ev.id) return;
  }
  bookings.push({ id: ev.id, title: ev.title, date: ev.date, location: ev.location });
  localStorage.setItem('bookings', JSON.stringify(bookings));
}

// Issue 15: show My bookings, with the empty and error messages
function renderBookings() {
  var status = document.getElementById('bookings-status');
  var list = document.getElementById('bookings-list');
  list.innerHTML = '';
  var bookings = getBookings();

  if (bookings === null) {
    status.textContent = "Couldn't load your bookings. Please refresh the page.";
    return;
  }
  if (bookings.length === 0) {
    status.textContent = 'No bookings yet. RSVP to an event to add it to your calendar.';
    return;
  }
  status.textContent = '';
  for (var i = 0; i < bookings.length; i++) {
    list.appendChild(makeBookingItem(bookings[i]));
  }
}

// Issue 15: one booking in the list, built with textContent like Issue 18
function makeBookingItem(booking) {
  var li = document.createElement('li');
  li.className = 'booking';

  var title = document.createElement('h3');
  title.textContent = booking.title;
  li.appendChild(title);

  var info = document.createElement('p');
  li.appendChild(info);

  // Issue 15: invalid input, no real date means no calendar buttons
  var date = parseEventDate(booking.date);
  if (!date) {
    info.textContent = 'This event has no date yet.';
    return li;
  }
  info.textContent = booking.date + ' · ' + booking.location;

  var google = document.createElement('a');
  google.className = 'calendar-btn';
  google.href = googleCalendarLink(booking, date);
  google.target = '_blank';
  google.rel = 'noopener';
  google.textContent = 'Add to Google Calendar';
  li.appendChild(google);

  var apple = document.createElement('button');
  apple.type = 'button';
  apple.className = 'calendar-btn';
  apple.textContent = 'Add to Apple Calendar';
  apple.addEventListener('click', function () {
    downloadCalendarFile(booking, date);
  });
  li.appendChild(apple);

  return li;
}

// Issue 15: calendars want the date written like 20261205
function calendarDate(date) {
  var month = String(date.getMonth() + 1).padStart(2, '0');
  var day = String(date.getDate()).padStart(2, '0');
  return date.getFullYear() + month + day;
}

// Issue 15: the events have no start time, so they are all-day events that end the next day
function nextDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
}

// Issue 15: Google Calendar opens with the event filled in from this link
function googleCalendarLink(booking, date) {
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    '&text=' + encodeURIComponent(booking.title) +
    '&dates=' + calendarDate(date) + '/' + calendarDate(nextDay(date)) +
    '&location=' + encodeURIComponent(booking.location + ' at Neighbourly Community Centre') +
    '&details=' + encodeURIComponent('Booked on Neighbourly Events.');
}

// Issue 15: Apple Calendar opens a .ics file; the alarm reminds them at 9am the day before
function downloadCalendarFile(booking, date) {
  var lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Neighbourly//Events//EN',
    'BEGIN:VEVENT',
    'UID:neighbourly-event-' + booking.id + '@neighbourly',
    'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z',
    'DTSTART;VALUE=DATE:' + calendarDate(date),
    'DTEND;VALUE=DATE:' + calendarDate(nextDay(date)),
    'SUMMARY:' + calendarText(booking.title),
    'LOCATION:' + calendarText(booking.location + ' at Neighbourly Community Centre'),
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:' + calendarText(booking.title + ' is tomorrow'),
    'TRIGGER:-PT15H',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ];
  var file = new Blob([lines.join('\r\n')], { type: 'text/calendar' });
  var link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = booking.title + '.ics';
  link.click();
}

// Issue 15: commas and semicolons have a meaning inside .ics files, so they need a \ in front
function calendarText(text) {
  return String(text).replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;');
}

function renderRecent() {
  rsvps = JSON.parse(localStorage.getItem('rsvps')) || [];
  var list = document.getElementById('recent-list');
  list.innerHTML = '';
  for (var i = 0; i < rsvps.length; i++) {
   
     // Issue 18: build each <li> and fill it with textContent, so names can't run as code
    var li = document.createElement('li');
    li.textContent = rsvps[i].name + ' is going to ' + rsvps[i].event;
    list.appendChild(li);
  }
}

// Issue 20: dark mode toggle
const toggleButton = document.querySelector('#theme-toggle');
const theBody = document.querySelector('body');

// Issue 20: put the chosen theme on the page and change the button words
function applyTheme(theme) {
  if (theme === 'dark') {
    theBody.classList.add('dark-theme');
    toggleButton.textContent = 'Light mode';
  } else {
    theBody.classList.remove('dark-theme');
    toggleButton.textContent = 'Dark mode';
  }

}

// Issue 20: on click, switch to the other theme and remember the choice
toggleButton.addEventListener('click', () => {
  let newTheme = 'dark';
  if(theBody.classList.contains('dark-theme')) {
    newTheme = 'light';
  }
  applyTheme(newTheme);
  localStorage.setItem('theme', newTheme);
} );

// Issue 20: on page load, use the saved choice; on a first visit, follow the computer's setting
function loadTheme () {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    applyTheme(savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  } else {
    applyTheme('light');
  }
}


function init() {
  loadEvents();
  loadWeather();
  renderRecent();
  renderBookings();
  loadTheme();
}

init();
