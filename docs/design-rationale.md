For teams; a learner working alone can delete this file.

# Design rationale

Written by: Leon

Why your site looks and behaves the way it does. It is read by whoever changes the design later, so
they know what each choice protects.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

## Sketches

<table width="100%"><tr></tr><tr><td>

**Guidance.** Show your first sketches of the main pages, at phone width and at laptop width, and
say in a few lines what you changed between them. Photos of paper sketches are fine.

Upload each picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Home page sketched at phone width](sketch-home-phone.jpg)`. Give the file
a name without spaces, and write that name with the same capitals. Keep faces and names out of the
photos.

**Example:** In the first sketch the reservation form was on a page of its own. In the second it is
on the event's page, under the seats left, so that the user sees both at once.

</td></tr></table>

- **Our sketches:** ![Service page sketched at phone width](sketch-service-phone.png) ![Home page sketched at phone width](57c73ee5-fce4-4681-99f5-6201acb55d3c.webp)
- **What we changed between them:** These two wireframes were drawn with AI after the page was built; we did not sketch before building. Between phone and laptop, the "At a glance" box with the price moves: on a phone it comes first, above "About this service", and on a laptop it stays on the right, next to the booking form.

## Palette and type

<table width="100%"><tr></tr><tr><td>

**Guidance.** Define each colour once, as a custom property (a CSS variable) in
`src/app/(site)/globals.css`, and write one row per colour. Then write one row per pair of text
colour and background colour, with the contrast ratio you measured. Normal text needs at least 4.5:1,
and large text at least 3:1. Add rows as you need them.

**Example:** Text `#1d3557` on the page background `#f8f5ee`: 11.35:1, measured with WebAIM's
Contrast Checker. We chose a warm background because the library's own posters use one.

</td></tr></table>

| Colour (its name and value) | What it is used for |
| --- | --- |
| Garage orange, `--color-mint: #ff8a00` (tint `#ffd199`, wash `#fff3e5`; the variable keeps the starter's name) | The signature colour: offsets behind framed items, the current menu item, the light orange box at the top of the home page |
| wash, '--color-mint-wash: #fff3e5' | mint wash |
| tint, '--color-mint-tint: #ffd199' | mint tint |
| Navy, `--color-ink: #001c54` | All text, frames and the main buttons |
| Grey blue, `--color-ink-soft: #46597a` | Hints such as "(optional)" |
| Link blue, `--color-link: #0d51d7` | Links and the keyboard focus ring |
| White, `--color-canvas: #ffffff` | The page background |
| '--color-brand' verwijst naar '--color-mint' |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| Navy #001c54 | White #ffffff | 16.23:1 | The WCAG 2 contrast formula |
| Grey blue #46597a | White #ffffff | 7.07:1 | The WCAG 2 contrast formula |
| Link blue #0d51d7 | White #ffffff | 6.61:1 | The WCAG 2 contrast formula |
| Navy #001c54 | Light orange #fff3e5 | 14.84:1 | The WCAG 2 contrast formula |
| Grey blue #46597a | Light orange #fff3e5 | 6.47:1 | The WCAG 2 contrast formula |

- **Our fonts and sizes:** Hanken Grotesk for headings and body text: large bold headings for page titles, and normal-size text for the forms and the service details.
- **Why these colours and fonts fit our users:** Orange is the colour of warning lights on a dashboard and of workshop signs, so car owners link it to car service. Navy on white keeps every text easy to read, also for older car owners. Hanken Grotesk is a plain, clear font that reads well on a phone.

## Layout at phone and laptop width

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per main page: how it is laid out at each width. The starter's checks
look at both widths.

**Example:** On a phone, the events are one column of cards and the filters open from a button. On a
laptop, the cards are three in a row and the filters stay visible on the left.

</td></tr></table>

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| A service's page | One column: the title, then "At a glance" with the price, then "About this service" with the car types, then the booking form. | "About this service" and the booking form on the left; "At a glance" with the price stays on the right. |
| A car type's page | One column: the title, the description and the list of services. | The same single column, with more space on the left and right. |
| Home | The page shows an introduction, a main image, a featured service and additional information, arranged vertically. | The same sections are displayed with more horizontal space. |
| Services | The introduction, car type filter and service list are arranged vertically. | The filter and service list use the wider page layout. |
| Opening hours | The opening hours and additional information are displayed in a single vertical column. | The information is displayed in a wider layout. |
| FAQ | The questions and answers are displayed one below another. | The questions and answers are displayed in a wider layout. |
## The principles we applied

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name three to five design principles, each with the place on your site where it shows.
Four principles to start from:
- **Visibility of system status** (Nielsen's first heuristic): the site shows what is happening.
- **Error prevention** (also one of Nielsen's ten heuristics): the design stops the most common
  mistake before a user makes it.
- **Fitts's Law:** a large target close to the finger or the pointer is easy to hit.
- **Signifiers:** a button looks like a button, and colour is never the only signal.

The course's module on user experience teaches more: visual perception, the other heuristics of
Nielsen's ten, and UX patterns with their trade-offs.

**Example:** Visibility of system status: each event says how many seats are left. It shows on the
events list and on each event's page.

</td></tr></table>

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status | The button says "Saving your booking…" while the booking is sent, and each time shows how many places are left. | The booking form on each service's page |
| Error prevention | Only times that have not started yet can be chosen, and the kilometres field only takes a whole number from 0 to 1000000. | The booking form on each service's page |
| Signifiers | Buttons are navy blocks with white text, links are underlined, and every error is written in words, never shown by colour alone. | Every page, and the booking form |

## Forms and feedback

<table width="100%"><tr></tr><tr><td>

**Guidance.** For each form, write what the user sees in each of the seven states. Where a state
cannot happen on a form, say so. Copy the two parts below for each further form. The states:
- **Empty:** what is required and what is optional.
- **Pending:** the request is on its way.
- **Invalid:** an answer is missing or wrong.
- **Full:** a rule refused the request, for example because the last seat was taken.
- **Failed:** the request did not get through, or no answer came back.
- **Repeated:** the same request was sent twice.
- **Saved:** the confirmation, which says honestly what happened.

**Example:** Full: the last seat was taken while the user was typing. The message says that the
event is full, the event now shows "Full", and the name and e-mail address stay in the form.

</td></tr></table>

**Form:** The booking form, on each service's page (/services/<slug>)

| State | What the user sees |
| --- | --- |
| Empty | Name and e-mail address are marked "(required)", the kilometres and the note "(optional)". The times to choose from are listed under "Choose a time". |
| Pending | The button says "Saving your booking…" and cannot be pressed again until the answer is back. |
| Invalid | "Your booking was not saved. Check the field marked below." Each wrong field shows its own message, for example "Enter your e-mail address.", and what the user typed stays in the form. |
| Full | "This slot is full. Choose another time." What the user typed stays in the form. |
| Failed | "We could not reach the server, so we cannot say whether your booking was saved.", with the advice to press "Book this slot" again: the user will not be booked twice. |
| Repeated | The same form cannot save twice: "This form already saved a booking. Reload the page to make another booking." |
| Saved | The page "Booking saved" shows "Your booking", with the service and the time. |

## What makes it our own

<table width="100%"><tr></tr><tr><td>

**Guidance.** Say what differs from the starter beyond its colours: layout, fonts, images, words.
For a choice you kept from the starter, say why it fits your users.

**Example:** Every event card starts with its date in large type, because users look for a day
first. We kept the starter's form layout, because most of our users reserve on a phone.
</td></tr></table>

- **What differs from the starter:** The signature colour is garage orange (#ff8a00) instead of the starter's mint, so the top of the home page, the offsets behind framed items and the current menu item are orange. The header shows a car instead of a bicycle. All words speak of a garage, services and cars, and each service shows its price and the car types it is for.
- **What we kept from the starter, and why it fits our users:** We kept the font Hanken Grotesk, navy text on white, and the order of the service page: first what the service is, then the booking form. The text stays easy to read (16.23:1), and car owners often book quickly on a phone, so a short form in one column fits them.
