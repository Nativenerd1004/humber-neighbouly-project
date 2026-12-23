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
});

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
  loadTheme();
}

init();
