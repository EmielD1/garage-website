For teams; a learner working alone can delete this file.

# Content and structure

Written by: Leon

What content your site holds and how it is organised. It is read by everyone who adds a page or a
field, so the site keeps one structure.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

The collection your transactional task saves into is also named in `src/course-check.config.ts`,
with the text field that names a record: the course's checks read them there. Fill it in when your
own task replaces the booking example.

## Content inventory

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per piece of content the site needs, and add a row for each further
piece. Start with the content each user task needs. The columns:
- **Content:** the piece of content, with anything you do not know about it yet.
- **User question:** what the user needs to decide or do.
- **Source:** the evidence you can check the content against.
- **Kept up to date by:** the role you propose for it.
- **Pages:** the pages that show it.
- **Status:** to write, written or checked.

**Example:** Event dates, times and seats. User question: when is it, and is there room? Source: the
library's events calendar. Kept up to date by: the events coordinator, in `/admin`. Pages: the events
list and each event's page. Status: checked.

</td></tr></table>

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Services: name, price, day and hours, summary | Which services does the garage offer, and what do they cost? | The garage's price list | The garage owner, in /admin | Services, each service's page, each car type's page | written |
| Time slots and places left | When can I bring my car? | The garage's planning | The garage owner, in /admin | Each service's page | written |
| Car types | Which services are for my car? | The services the garage offers per type of engine | The garage owner, in /admin | Each service's page, each car type's page | written |

## Content model

<table width="100%"><tr></tr><tr><td>

**Guidance.** Draw the model before you build it. Then write here:
- each collection with its fields. Your model has at least four collections of your own topic;
  users, media and pages do not count;
- each relation between two collections: one-to-many or many-to-many;
- your one many-to-many relation, and the page that shows it from each side;
- a picture of your drawing. A photo of a paper drawing is fine.

Upload the picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Our content model](content-model.jpg)`. Give the file a name without
spaces, and write that name with the same capitals. Keep faces and names out of the photo.

**Example:** Events: title, date, start time, seats, age group. Speakers: name, short biography.
Rooms: name, floor. Reservations: name, e-mail address. Each event takes place in one room, and
each reservation is for one event (both one-to-many). Events and speakers are many-to-many: each
event's page lists its speakers, and each speaker's page lists their events.

</td></tr></table>

| Collection | Its fields |
| --- | --- |
| Services | name, slug, day, start time, end time, summary, price from, car types |
| Time slots | service, starts at, places, label |
| Bookings | time slot, name, e-mail address, note, mileage |
| Car types | name, slug, description |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Services and time slots | one-to-many: each time slot belongs to one service |
| Time slots and bookings | one-to-many: each booking is for one time slot |
| Services and car types | many-to-many |

- **Our many-to-many:** Services and car types. A service's page (/services/oil-change) lists its car types, and each car type's page (/car-types/petrol) lists its services.
- **Our drawing:** ![Our content model](content-model.png)

## Sitemap

<table width="100%"><tr></tr><tr><td>

**Guidance.** List your 6 to 9 pages in the first table, one row each. A page counts when a user can
reach it from the home page through links. A page that shows one record, such as each event's own
page, counts once. The three pages in the second table do not count towards the 6 to 9: give their
addresses.

**Example:** Events (`/events`): the list of coming events, with its filters. It leads to each
event's page (`/events/<slug>`), which shows the seats left and the reservation form.

</td></tr></table>

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home              | /                 | Introduces the garage and leads to the services     | Services, About, Contact                    |
| Services          | /services         | Lists every service with a link to book it          | Each service's page                         |
| A service's page  | /services/<slug>  | Shows the price, the car types and the booking form | Each car type's page, the confirmation page |
| A car type's page | /car-types/<slug> | Lists every service for that car type               | Each service's page                         |
| Opening hours     | /opening-hours    | Shows the garage's opening hours                    | Contact                                     |
| About             | /about            | Tells who runs the garage                           | Home                                        |
| Contact           | /contact          | Tells how to reach the garage                       | Home                                        |
| FAQ               | /faq              | Answers frequently asked questions                  | Services, Contact                           |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | /services/<slug>/booked |
| The privacy page | /privacy |
| The not-found page | Any address that does not exist, for example /clinics: "We could not find that page", with links to the home page and to our services. |

## Navigation labels

<table width="100%"><tr></tr><tr><td>

**Guidance.** List the words in your main menu, in the order they appear. Choose the words your
users use, and give your reason where a choice was not obvious.

**Example:** "Home", "What's on", "Speakers", "Visit us", "About". We chose "What's on" over
"Events" because users ask the library's desk "what's on this week?".

</td></tr></table>

- **The words in our main menu:** "Home", "Services", "Opening hours", "About", "Contact", "FAQ".
- **Why users will understand these words:** Car owners know these words from other garage websites. We chose "Services" because customers look for what the garage can do for their car. "Opening hours" and "FAQ" clearly describe the information visitors can find on these pages.
## Each user task, step by step

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a numbered list per task, and add a line for each step. Each step names the
page, what the user does and what they see next. The last step is the outcome of the task. Use the
words your buttons and links show: someone who has never seen your site must be able to follow the
steps on the live site without asking you.

**Example:** Task 1: reserve a seat.
1. On the home page, the user chooses "What's on" in the menu.
2. The events list shows the coming events. The user opens "Meet the author".
3. The event's page shows "12 seats left" and the reservation form.
4. The user fills in a name and an e-mail address, and chooses **Reserve my seat**.
5. The confirmation says: "Your seat is reserved. This is a practice project: use made-up details."

</td></tr></table>

**Task 1:** A customer books an appointment to have their car serviced.

1. On the home page, the user chooses "Services" in the menu.
2. The Services page lists every service. Under "Oil change", the user chooses "Book a time slot".
3. The service's page shows the price, the car types and the form "Book a time slot". Under "Choose a time", the user chooses a time.
4. The user fills in a name, an e-mail address and, if they want, how many kilometres their car has driven, and chooses **Book this slot**.
5. The page "Booking saved" shows "Your booking", with the service and the time.

**Task 2:** A customer finds out which services the garage offers for their car.

1. On the home page, the user chooses "Services" in the menu.
2. The Services page lists every service. The user opens "Oil change".
3. The service's page shows "Price from €60" and, under "Car types", the car types it is for. The user chooses their own car type, for example "Petrol".
4. The car type's page shows "Services for Petrol", with every service for petrol cars. The user now knows which services the garage offers for their car.
