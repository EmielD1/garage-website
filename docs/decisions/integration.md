# Decision: an integration

Whether the site connects to another service, and to which. Its reader comes later, with one
question: can I change this, and what happens if I do?

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

## The question

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write in one sentence what had to be decided. Add the need of your users behind it,
or the requirement it serves, and what forces a choice now.

**Example:** Do we show a map of the way to the library, and from which service? Users who reserve
a seat need to find the building (requirement R4).

</td></tr></table>

- **The question:** Do we show a map of our garage's location on the contact page, and from which service?
- **The need or requirement behind it:** Customers who book a service or workshop need to find our garage's physical location easily.

## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. No integration at all is an option too: it is the first row here. Choose your
integration from the course's suggested list (Integration Patterns: APIs and Webhooks, Your
integration project's candidates):
- a chat window (tawk.to);
- an e-mail service for confirmations (Resend);
- a booking calendar (Cal.com);
- a newsletter sign-up;
- a map (OpenStreetMap).

None of these has been tried with this starter, so check the one you choose yourself. The brief rules
out payments, so the list has no payment provider. Add a row for each further option.

**Example:** No integration: the address as text on the "Visit us" page. It costs nothing and sends
no data to anyone, but a user must look up the way in another app.

</td></tr></table>

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No integration | Only the garage's address as plain text on the Contact page, sending zero visitor data to external services. | Visitors have to copy the address and look up the route manually in an external maps app. |
| A map (OpenStreetMap) | An interactive embedded map with a location pin directly on the Contact page, plus a direct link to open the map full-screen. | Visitors' IP addresses are sent to OpenStreetMap when the map loads, and we must document this on our Privacy page. |
| A chat window (tawk.to) | Live text chat with visitors directly on the website. | Requires creating a third-party account, configuring a custom script loader, and actively staffing the chat. |

## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.
**Example:** We chose a map from OpenStreetMap on the "Visit us" page. Its code is in the page's
file, with the library's place in it. We opened the page on the live site, on a phone and on a
laptop: the map shows the marker on the library.

</td></tr></table>

- **We chose:** We chose an embedded map from OpenStreetMap on the Contact page (`/contact`).
- **What we installed, and where its settings are:** We added an OpenStreetMap HTML `<iframe>` embed and fallback link in `src/app/(site)/contact/page.tsx`, configured with the `bbox` and `marker` coordinates (`51.042913, 3.727257`) directly in the URL parameters.
- **How we checked that it does what you expected:** We opened `/contact` locally (and on the live preview) to verify that the map renders with the marker on our location and that the "Open the map on its own page" link opens the full map on `openstreetmap.org`.
- **Who took part in the decision:** Kobe Messiaen and Mathis Dequesne.

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** The map needs no account and no key: we read OpenStreetMap's page on embedding a map.
The events coordinator told us that people phone the library to ask the way. Her answer cannot tell
us how many users would look at a map.

</td></tr></table>

- **Why we chose it:** OpenStreetMap requires no account, no API key, and no payment (verified via OpenStreetMap's Share > HTML embed tool), and it provides a plain link fallback for users who cannot view the frame.
- **What this evidence cannot tell us:** It cannot tell us how many visitors will actually use the embedded map versus copying the text address into their own navigation app.

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** OpenStreetMap receives each user's internet address when the map loads, and our
privacy page says so. When the service is down, the page still shows the address as text.

</td></tr></table>

- **The accounts it needs, and its cost in money and in time:** No account is needed, it costs €0, and embedding it took only a few minutes.
- **Who maintains it:** The development team maintains the coordinates in `src/app/(site)/contact/page.tsx` if the garage ever relocates.
- **What we give up:** Turn-by-turn navigation inside our own site; visitors must click through to OpenStreetMap or use their own app for directions.
- **How we could leave the service later:** Remove the `<iframe>` and `<p>` link from `src/app/(site)/contact/page.tsx` and update the Privacy page; the text address from `site-facts` remains intact.
- **The personal data that leaves our site, and whether it needs a cookie banner:** OpenStreetMap receives the visitor's IP address when the iframe loads, which we disclose on our Privacy page; it does not set tracking cookies for a cookie banner.
- **What happens to our site when the service is down:** The Contact page still loads normally and displays the garage's e-mail and address as plain text, along with the external link.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** OpenStreetMap's page on embedding a map, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
| --- | --- | --- |
| OpenStreetMap (Share / HTML embed tool) | https://www.openstreetmap.org | 8 December 2026 |
| OpenStreetMap Foundation Privacy Policy | https://osmfoundation.org/wiki/Privacy_Policy | 8 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library moves, or when the map stops loading on the live site.

</td></tr></table>

We review this decision if our garage moves to a new address, or if the OpenStreetMap embed stops loading properly on the live site.
