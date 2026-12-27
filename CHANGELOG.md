# Changelog

## December 27, 2026

### Leader access: /leaders

- **People & access:** add a leader by name and email, then tick **Edit** and **Notify** for each section. They are
  emailed a link to choose a password. Unticking a box or removing someone takes effect right away.
- **My sections:** leaders see only what they were given. Young Men, Young Women, Relief Society and Priesthood
  can now edit their app pages (news, activities, Sunday lessons, leaders, welcome message, room).
- `/admin`, `/classrooms-admin`, `/teaching-admin` and `/camera` use the same sign-in. The shared admin password is
  gone, and Primary presidency members need to be added under People & access.
- **Database rules now enforce access.** Before, anyone could change anything. Teacher Sunday sign-ups stay open.
- **Notify** lets a leader send a message right away, have a new post or activity alert followers, and set activity
  reminders. Without it, posts are silent. Nothing is sent from 9 PM to 7 AM. Needs the matching app release
  (`aw-2026-12-27-32`, `api/notify.js`).
- Saving events, temple or missionaries no longer counts as a program update.

## December 13, 2026

### Camera Controls page: /camera

New admin-only page `camera.html` (opened from Admin → Site Settings → **Open Camera Controls**)
that drives the chapel PTZ camera straight from a phone on the church Wi-Fi. It does not need the
chapel camera PC or Bitfocus Companion to be running.

- **Move:** hold-to-move arrows (up, down, left, right) and zoom in/out; the camera stops on release,
  and the stop command is sent twice in case one is lost on Wi-Fi. Arrow keys and +/- work on a
  computer. Speed: Slow / Medium / Fast (remembered per device, Slow by default).
- **Presets:** tap a preset to go there. **Edit presets** lets you save the current shot as a new
  named preset, replace a preset with the current shot, rename or delete. Presets are stored in camera
  slots **60-79 only**, so they can never overwrite the chapel PC's Stream Deck presets. Names live at
  `siteSettings/cameraPresets` (keys `p60`…`p79`).
- **How it connects:** the browser calls the camera's HTTPS control address
  (`https://192.168.111.245/cgi-bin/ptzctrl.cgi`), which allows cross-site calls and needs no login
  for movement. The camera's certificate is self-signed, so each phone must open the camera address
  once and accept the warning; the page shows a **Trust the camera** button and steps when it can't
  connect.

The old Companion emulator link stays in Site Settings as **Stream Deck buttons (chapel PC)**.

## December 6, 2026 (part 5)

### Party page: tap-to-color pictures

`/grinch` gains a **Tap to color!** section with six original line drawings (Christmas tree,
snowman, present, gingerbread house, stocking, hot cocoa), drawn as inline SVG. Each tap on a part
cycles it through ten colors; a meter and "3 of 12 colored" show progress. When every part has a
color the picture gets a ✓ on its tab, confetti falls and **Next picture** jumps to the next
unfinished one. Colors are remembered while switching pictures (not between visits). No character
artwork: the pictures are generic Christmas objects.

## December 6, 2026 (part 4)

### Christmas party page: /grinch

New page `grinch.html` (served at `aspenward.com/grinch`) for the Grinch-tastic ward Christmas party,
Saturday December 19, 6:00 PM, Fruita Building. Made for families who scan the QR code in the printed
program: falling snow, a live countdown, date/time/place, Add to my calendar (.ics) and Send to a
friend, a tap-to-grow heart game, dress-up ideas and a random "grinch mood" button. No character
artwork is used, only colours and wording in the spirit of the flyer. Self-contained (no Firebase),
so it keeps working on its own; after the party the countdown says thanks.

The program points to it through an announcement whose link is `https://aspenward.com/grinch`
(the QR prints from that link) and the "Ward Christmas Party" event links to it too.

## December 6, 2026 (part 3)

### Program Cover: upload a picture for one week

The Introduction section of the admin has a new **Upload a picture for this week** button, above the
cover pictures.

- Pick any photo or picture. The browser shrinks it to print size (1100 px) and turns it black and white.
- It appears as a **This week's upload** tile and is selected for you. Click **Save Changes** to use it.
- There is one upload at a time; a new one replaces the old one. **Remove the upload** deletes it and
  falls back to the Church logo if it was the chosen cover.
- To stop using it the next week, pick any other cover and save. The upload stays until replaced or removed.
- The picture is stored in the database at `siteSettings/coverUpload` as a JPEG data URL, kept out of
  `sundayProgram` so the home page does not download it. The home page now reads only
  `siteSettings/showClassroomsNav`.
- The print page shows it when the cover choice is `upload`, and falls back to the Church logo if the
  upload is missing. Both pages accept only JPEG data URLs from that path.

## December 6, 2026 (part 2)

### Program Cover: seasonal pictures

The cover picker is now grouped by season first, and gains 27 pictures (51 to 78 options).

- **Christmas (11):** The Birth of Jesus (Bloch), The First Christmas, Mary and Baby Jesus, Shepherds Kneel
  before Jesus, The Angel Appears to the Shepherds, Riding into Bethlehem, Mary Mother of Jesus, Wise Men
  Traveling, The Annunciation, Isaiah Writes of Christ's Birth, and the Star of Bethlehem emblem.
- **Easter (8):** The Resurrection (Bloch), The Resurrected Christ, Mary Encounters Christ at the Tomb, Angels
  Rolling the Stone Away, The Garden Tomb, The Resurrected Savior, Jesus Shows His Wounds, Triumphal Entry.
- **Pioneer Day (3):** Handcart Pioneers, Rescue at the Sweetwater, Mary Fielding Smith Crossing the Plains.
- **Sundays & ward occasions (10):** Blessing and Passing the Sacrament, Girl and Boy Being Baptized,
  Missionaries (Elders, Sisters), Christ with Children (Primary), Mother and Daughter (Mother's Day),
  Father and Son (Father's Day), Family Togetherness.
- **Also new:** The Christus, Feed My Sheep, The Lord Appears in the Kirtland Temple.
- **Faster picker:** the admin grid now loads small copies from `public/assets/covers/thumbs/` (about
  11 KB each) instead of the full-size files. The print page still uses the full-size pictures.
  When adding a cover, add a thumbnail of the same name too.

The new pictures come from the Church's media library (Gospel Media). Only items the library marks as
free to download (rights code `CODE_0`) were used; "Do Not Copy", "Church Use Only" and unmarked items
were left out. Still missing: a Thanksgiving picture and a General Conference picture (nothing suitable
was free to use).

## December 6, 2026

### Program Cover: better pictures

The cover picker had several weak scans (etchings with grey mats, a tilted film slide, crop marks).
Those are replaced or cleaned up, and the library grows from 33 to 51 options.

- **Replaced:** The Nativity etching is now Carl Bloch's painting *The Birth of Jesus*. Doubting Thomas is
  now Harry Anderson's *Behold My Hands and Feet* ("Jesus Shows His Wounds"). The Tissot baptism is now
  Harry Anderson's *John Baptizing Jesus*. The Boy Jesus in the Temple is a brighter scan. Jesus Walks on
  the Sea is a larger scan with the grey border trimmed. The keys are unchanged, so a saved choice still works.
- **Cleaned up:** borders, crop marks and the slide frame are trimmed from The First Vision, The First Vision
  (Sacred Grove), Peter Whitmer Farm (also straightened), The Book of Mormon Plates and The Prophet in Jail.
- **New — Life of Christ:** The Annunciation, The Angel Appears to the Shepherds, Calling of the Fishermen,
  Jesus Raising Jairus's Daughter, Healing at Bethesda (Bloch), Triumphal Entry, The Last Supper, Jesus
  Praying in Gethsemane, The Ascension, Jesus at the Door, The Second Coming.
- **New — Book of Mormon:** Jesus Christ Visits the Americas, Enos Praying, Captain Moroni and the Title of
  Liberty, Moroni Burying the Plates.
- **New — Church history:** Moroni Appears to Joseph Smith, Restoration of the Aaronic Priesthood, Mary
  Fielding Smith Crossing the Plains.

The new pictures come from the Church's Gospel Art Book on churchofjesuschrist.org. Only Church-owned
pieces (credited "© IRI" or "courtesy Church History Museum") and public-domain paintings were used;
pieces owned by the artist or marked "do not copy" were left out. Each is stored locally in grayscale at
1200 px on the long side, and the darker paintings are lightened so they photocopy cleanly.

## October 30, 2026

### Teaching Calendar: smoke-test fixes

Four people-in-a-browser test runs (older teacher, team of three on a phone, presidency admin, visitor).

- **Fixed: "Take this Sunday" and covering a whole-class sub request failed for every teacher** (a variable
  hid the helper that finds your class). Both work now.
- **List starts at the coming Sunday.** A **Show last Sunday** button reveals the one just finished,
  faded and with no buttons. Same in My class. Month view still shows it.
- **Green "✓ Saved" stays on the line you changed** (teacher rows, the usual-Sundays button, and admin
  rows for usual Sundays, groups, class names, notes, subs, swaps, resets). No save button to hunt for.
- **Plain words:** "sub" everywhere (no "swap"). Buttons: Only I can't come / None of us can come / I can't come.
  Labels: Sub needed for Kim / for the whole class. Taken by another team. You are covering.
- **Sign-in help:** a full name as username explains the one-word username; a wrong password reminds
  people the password is first name + last initial. Boxes clear on sign-out. Visitor hint to sign in.
- **Give up needs a second tap.** Save errors show a banner, not a popup that freezes the page.
- **Phone Month view:** classes are small round dots; the whole Sunday cell opens the popup.
- **Outside subs can sign themselves up.** On any class line with a sub request, anyone (no login) can tap
  **I can sub**, type first and last name, and tap Sign me up. A request for one teacher needs one sub
  ("Jane covering for Kim"); a whole-team request needs one sub per teacher and shows
  "Sub 1 of 2 signed up, 1 more needed" until it is full, then turns mint ("Jane Smith & Tom Lee (sub)").
  First tap wins; the same name can't sign up twice. Admin sees the subs in Change a Sunday and choosing a
  swap option there clears them.
- **Every class wants 2 or more teachers.** A Sunday taken by a one-person team shows "Needs 1 more teacher"
  with an **I can sub** button, even with no sub request. Whole-team sub requests need 2 subs (not 3 for a team of 3).
- Sub names are capitalised; the month pop-up refreshes right after a sign-up; Month view opens on the
  upcoming month; clearer wording on duplicate sign-ups and "needs 2 subs".
- **This week stands out:** the upcoming Sunday has a thick green border, a shadow and a "This week's teaching assignments" label (list, month pop-up, and My class).
- **Open Sundays** are bold and darker, not pale italics.
- **Admin:** banner pinned to the bottom after Add teacher / Reset password (readable credentials);
  reset password, remove from class, and duplicate names ask first; duplicate class names refused;
  "No classes" Sundays are greyed in Change a Sunday.

## October 29, 2026

### Teaching Calendar

New `/teaching` page where teachers sign up for the Sundays they teach, and
everyone else sees who is teaching each class each week.

- **Public view:** one card per Sunday listing every class and its teachers
  ("Open" when nobody has signed up). Sundays needing a swap are highlighted.
- **Teacher sign in:** username is first initial + last name (`kgalloway`), plus a
  simple password: first name + last initial (`kitrickg`), capitals ignored. A signed-in teacher sees only their own class: tap a Sunday to
  take it, **Need a swap** to flag it, **Give up** to release it. Someone else in
  the class can tap **I'll cover it** on a flagged Sunday. Teams with a set
  pattern (1st & 2nd Sundays, every week, etc.) get a **Sign up my usual
  Sundays** button.
- **Admin:** `/teaching-admin` (uses the existing admin sign-in) resets
  passwords, adds/removes teachers, and assigns or clears any Sunday.
- **Passwords are stored as SHA-256 hashes**, not plain text. Like the rest of the database, writes are open.
- `scripts/seed-teaching.mjs` loads the 6 class groups and 22 teachers once and
  writes logins to `../teacher-logins.csv` (outside the repo).
- **Primary presidency:** a person can be marked Presidency (admin). They sign in
  to `/teaching-admin` with their own login (no ward admin password), can also
  teach, add people and subs, reset passwords, and assign any team, or a typed-in
  sub's name, to any Sunday. A presidency member with no class is listed under **Presidency members**.
- **Colours:** open classes are white, filled ones green, ones covered after a
  swap (or by a sub) a slightly different green, and a swap request stays orange
  until someone fills it.
- **Month view:** on the Everyone view, a **List | Month** switch (List stays the
  default). Month is a full calendar grid with a colour chip per class on each
  Sunday (tap one for the full detail), prev/next month buttons, and US holidays
  plus Easter labelled on their day.
- **Sunday holidays** (Easter, Mother's Day, Father's Day, Christmas...) get a small tag on
  that Sunday's card in the list, too.
- **5th Sundays** carry a small "5th Sunday" tag and a blue top edge.
- **Partial or full subs:** on a pair, either teacher can tap **I need a sub** (just
  them; shows "Needs 1 sub (Brian)") or **We both need a sub**. A classmate on another
  team can cover just that teacher ("Kitrick covering for Brian", the pair keeps
  teaching) or take a full swap. The admin can set either kind on any Sunday.
- **Classes and teams** can be edited in the admin: rename classes, reorder them, add or
  delete classes and teams, rename a team, and set its usual Sundays. People can be
  moved between teams from the People list (**Move to**).
- **Sign up my usual Sundays** only fills the next 3 months (not the whole year); press it again later for the months after. It never touches past Sundays.
- **Add a teacher** form (renamed). A new teacher starts as a group of one.
- **Several classes per person:** someone who teaches Nursery one Sunday and CTR another is
  ticked for both classes in **Add a teacher** (or **+ Also teaches in…** on their row). They are
  listed under each class with a separate **Teaches with** group in each; **Leave this class**
  drops one. On `/teaching` they get a class menu in **My class**.
- **Teaches with** (People list): each person's row has a menu of the others in their class.
  Tick someone to group them (3 at most; Sundays and sign-ups join the bigger group); untick
  to separate. The group's name is first name + last initial of each ("Kitrick G., Jordan T.
  & Brian L.") and updates for everyone in it. Removing someone updates their group's name.
- **Remove from this class** (red button on a person's row) now removes them from that class
  only; their other classes and groups are untouched. If it is their only class, it asks before
  also deleting their login. People with no class (Presidency members) get **Delete login**.
- **One place for people and classes:** the separate Classes and teams section is gone. Open a
  class in **People and classes** to rename it, reorder it (↑ ↓), delete it, or see its groups, each
  with its **Usual Sundays**; **Add class** sits under the list.
- **Admin lists collapse:** People by class (with a head count); **Notes for a Sunday**
  and **Change a Sunday or add a sub** start closed and open one month at a time.
- **Sunday notes:** the admin can put a note on any Sunday (shown on the public
  calendar and in teachers' lists) and tick **No classes** (stake conference, etc.)
  to grey the day out so nobody can sign up for it.
- `/admin` has a new **Primary** section linking to the teaching admin and the public calendar.
- Database rules gained a `teaching` path; `index.html` nav gained a Teaching link.

## October 18, 2026

### Camera Controls Link in Site Settings

Admin → Site Settings now has an **Open Camera Controls** button. It opens the
Bitfocus Companion button emulator on the chapel camera PC
(`192.168.109.110:8000`) in a new tab. It only works on the church Wi-Fi, since
Companion lives on the private network over plain HTTP — which is also why it
opens in a tab instead of being embedded in the (HTTPS) admin page.

## September 6, 2026 (part 22)

### Announcements Collapse to Titles

The admin announcement editor was a wall of open fields — every announcement
showing its label, details, link, QR options, and online-only box at once. Each
announcement now collapses to just its title with an **Edit** button; clicking it
opens the fields (and a **Done** button to close them again). A newly added
announcement opens straight to its fields. The collapsed title mirrors the label
as it is typed, and the × still removes an announcement without opening it. The
list is readable at a glance now.

## September 6, 2026 (part 21)

### QR Codes Get a Show/Hide Checkbox

Every QR the printed program can show now has a checkbox in the admin to turn it
on or off.

- **Each announcement** gained a "Show QR code on the printed program" checkbox
  (on by default), so a link or online-only announcement can print with or
  without its code.
- **The temple** gained a checkbox for its schedule QR, and the code\'s caption
  changed from "Scan for schedule" to "Make a temple appointment" — the temple
  link now points at the reservations page. The code sits inline to the right of
  the "Temple" title.

Stored as `showQr` on an announcement and `scheduleQr` on the temple; both
default to on, so nothing disappears unless it is unchecked.

## September 6, 2026 (part 20)

### A QR to the Temple Schedule

The printed Temple section now shows a small QR code under the temple name that
takes people to the temple's schedule. It appears only when a schedule link is
set in the admin (Temple → Official schedule link).

To keep the code as small as possible, it does not encode the long
ChurchofJesusChrist.org address directly — a long URL forces a bigger code.
Instead it points at a short ward link, `aspenward.com/t`, which forwards to
whatever schedule link is set in the admin (falling back to the ward site's
temple section). Short link, small code, and it stays current without reprinting.

## September 6, 2026 (part 19)

### Bringing Today\'s Additions Into the System

A pass over everything added today, measured against the same processing-fluency
idea the program was already built on: a page feels good in proportion to how
effortlessly it reads, and consistency is most of that ease. Three things had
drifted out of the system and were pulled back in.

- **Temple closures were red (`#7a1f1f`); they are now the darkest warm ink,
  bold.** The program prints in greyscale, where colour cannot carry emphasis —
  a red simply becomes an indistinct grey, so it failed as an alert *and* broke
  the one-warm-ink-palette rule. Closures now lean on darkness, weight, and the
  word "Closed:", the same tools the rest of the sheet uses. They read calmer and
  stand out more.
- **The temple type sizes were a muddle** — rows at 11.5pt, sub-headings and
  closures at 11pt, a 4-5% spread that the type-scale rule exists to prevent
  ("no two sizes within 5% of each other in the same place"). They are now one
  size, 12pt — which also matches the announcement body directly above them, so
  the whole inside-left panel reads as a single column of type.
- **The fine-art cover frame used a neutral grey (`#999`)**; it is now the warm
  `--ink-faint`, so the hairline around a painting belongs to the same ink family
  as everything else.

Considered and left alone: the website\'s temple closures keep their soft red —
that page is viewed in colour, where red is a fair, gentle alert; the greyscale
argument is specific to print. The uppercase program-section labels (OPENING,
SACRAMENT) also stay: the small-caps case was made for the long cover line, where
full capitals cost real reading speed, not for short single-word labels.

## September 6, 2026 (part 18)

### Cover Picker Folded into Introduction

The Program Cover picker moved into the Introduction section, since both are the
front of the program. The Introduction card now holds the welcome message and the
cover thumbnail grid together, saved by one button. Under the hood the section
writes two fields (introduction and coverImage) as a single deep-path update, so
the rest of the program is untouched.

## September 6, 2026 (part 17)

### A Visual Cover Picker, and Latter-day Saint Images

The cover picker is now a grid of thumbnails instead of a plain dropdown, so the
right image is easy to see and choose. It is built from the same option list, so
there is still one source of truth.

Twelve ward-supplied Latter-day Saint images were added to the library: the First
Vision (a painting, plus two Warren Luch relief prints), Carthage Jail, the
Prophet in jail, Joseph Smith and the Nauvoo Temple, the Peter Whitmer farm, the
Salt Lake Temple, the Book of Mormon plates, the Garden of Eden, and the Light of
the World. The cover library now holds 33 options.

## September 6, 2026 (part 16)

### Fine-Art Covers

The Program Cover picker gained a library of fine-art covers: ten paintings by
Carl Bloch — The Consolator, Sermon on the Mount, Christ and the Children, Woman
at the Well, the Wedding at Cana, the Transfiguration, Gethsemane, the
Resurrection, Doubting Thomas, and the Nativity. Bloch died in 1890, so the works
are public domain; they are stored locally, converted to grayscale, and print
beautifully in black and white, framed on the cover. The line-art emblems remain
as simpler options (the three-crosses Easter emblem was dropped, since Latter-day
Saints do not use the cross and the Resurrection painting covers Easter).

## September 6, 2026 (part 15)

### A Cover Image Picker

The front of the printed program can now use a themed image instead of only the
Church logo. A new "Program Cover" dropdown in the admin picks from the Church
logo (default) plus black-and-white line-art emblems — Temple, Scriptures,
Christmas (Star of Bethlehem), Easter, and Chapel — so a holiday or season can
have its own cover. The emblems are original SVG art under
`/public/assets/covers/` (no third-party imagery), and print crisp in black and
white. Stored as `sundayProgram.coverImage`.

## September 6, 2026 (part 14)

### The Program Fills the Page

The fit pass only ever shrank content to fit; on a light week that left small
text stranded on a half-empty page. It now also **grows** the text to fill each
region (up to 1.4×, kept where the body stays under the fixed section headers),
so the program, announcements, and temple use the whole panel instead of
floating at the top. Combined with the tighter spacing from part 13, a normal
week now reads noticeably larger.

## September 6, 2026 (part 13)

### Tighter Printed Program

Squeezed vertical space out of the printed program so the fit pass can set the
body text larger.

- A recommend-interview block with no set schedule (the ward's "by appointment")
  now prints its heading and detail on one line — "Ward Recommend Interviews: By
  scheduling with the executive secretary" — instead of two.
- Header, title, and separator spacing was cut across every fitted region
  (announcements, program, temple, events, missionaries): the big section rules
  lost about half their margins, and line spacing was reduced in the program
  rows and announcement text. The cover is unchanged.

## September 6, 2026 (part 12)

### A Nudge to Shorten Links

The announcement editor now carries a tip next to the QR label: a shorter link
prints a smaller QR code, with a link to tinyurl.com to shorten a long one. Admin
only.

## September 6, 2026 (part 11)

### Smaller QR Codes

The printed QR codes are now sized by their own data instead of a fixed box:
each square (module) prints at a safe fixed size (0.5mm — the floor for scanning
a laser print at arm's length), so a code is exactly as small as its content
allows. A short link prints tiny; a long one grows just enough to stay scannable.

To let the common "scan for the rest" code shrink, its link was shortened from
`/#announcements` to a new `/a` path (a redirect to the announcements section) —
fewer characters, fewer modules, a smaller code. The read-more code is now about
0.57" (down from the old 0.62" floor); a typical order link lands near 0.73",
a long tracked link near 0.81", each staying scannable.

## September 6, 2026 (part 10)

### A Label for the QR

Announcements gained an optional **QR label** — the caption printed under the
code — defaulting to **"Scan for more info."** Set it to "Scan to order," "Scan
to RSVP," "Scan to donate," or anything else per announcement. The same label
also names the link on the website (falling back to "Open details" there when
unset). Stored as an optional `linkLabel` field, absent unless used.

## September 6, 2026 (part 9)

### QR Codes and Split Announcements

Two ways to keep the printed program short without losing anything.

- **A link becomes a QR.** Give an announcement a link and the printed program
  prints a QR code beside it ("Scan to open") — the Empty Bowls fundraiser's
  "order online," a sign-up form, an event page. On the website the same link is
  just tappable, so the QR is print-only.
- **An "online only" box.** Each announcement now has a second text box that does
  not print. The program prints the first box plus a "Scan for the rest" QR that
  goes to the website's announcements section (which shows every announcement in
  full); the website shows both boxes together. So a long announcement — the ward
  history call for photos, say — prints as a short, clean teaser while the full
  text stays a scan away. An important announcement with nothing in the second
  box prints in full, as before.

The QR codes are generated on the page from a small library vendored into
`js/qrcode.js` (MIT), rendered as inline SVG — no third-party QR service, in
keeping with the assets-stay-local rule. Each code has a size floor so it stays
scannable even when the fit pass shrinks the surrounding type.

Data: an announcement item gains an optional `moreOnline` field (absent unless
used, so other program sections are untouched). The website carries it through
the existing rows conversion as a fifth field and shows it after the printed
text.

Seeded the Empty Bowls announcement and split the ward-history announcement into
a printed teaser plus its online remainder.

## September 6, 2026 (part 8)

### Stake and Ward Recommend Interviews, Separately

Recommend interviews come from two places — the stake (a scheduled time and
place) and the ward (usually by appointment) — and one combined list could not
say which was which. The interviews section is now two labeled blocks, **Stake**
and **Ward**, each with its own day/time rows plus a location, a note, and a
contact line. A block appears only when it has something in it.

- A new **2nd–5th** cadence was added for the common "every Sunday except fast
  Sunday" pattern, so the stake's Sunday interviews read "2nd–5th Sunday" rather
  than needing four separate rows.
- The **location** line covers cases like the stake interviews being held at the
  Fruita Building Stake office rather than the meetinghouse.
- The **note** line carries the by-appointment case ("By scheduling with the
  executive secretary") for a block with no fixed time, and the **contact** line
  gives a place for a name or number.

The `temple.interviews` field changed from a flat list to
`{ stake: { rows[], location, note, contact }, ward: { … } }`. The website shows
each as its own card; the printed program shows each as its own sub-heading under
the Temple section.

Seeded with the Grand Junction stake interviews (2nd–5th Sunday, 3:30–4:30 PM,
Fruita Building Stake office) and the ward's by-appointment line.

## September 6, 2026 (part 7)

### Temple Hours: a Real Schedule Builder

The first pass (part 6) linked out to the temple's official schedule. The ward
wanted the actual hours on the page and the printed program, so the Temple
section is now a proper schedule builder rather than a link.

**In the admin**, the Temple card holds three lists, all edited the same simple
way:

- **Hours** — add a day, pick open and close times with the native time picker,
  and set a cadence. A day with a break in the middle (open in the morning,
  again in the evening) gets a second time range with "Add time range," so
  Wednesday prints as "8:30 AM – 12:30 PM and 5:30 PM – 8:30 PM." Cadence covers
  the ordinary weekly day and the periodic one — set it to "3rd" and Friday
  prints as "3rd Friday."
- **Closures** — a start date, an optional end date for a range (a maintenance
  closure), and an optional reason. A single day prints with its weekday
  ("Saturday, October 3, 2026"); a range collapses sensibly ("October 5 – 19,
  2026").
- **Recommend interviews** — the same day/time builder, plus an optional note
  ("and by appointment") and a contact line.

Half-filled rows never reach the database: a day with no times, or a blank time
range, is dropped on save.

**On the website**, these render as cards in a Temple section styled like
Announcements — hours as a day/time list, closures flagged in red, interviews in
their own card.

**On the printed program**, the Temple section sits on the inside-left panel
below Ward Announcements, styled to match. The two now share that panel's
fitted region: a wrapper around both is measured as one unit, so a heavy
announcements week and a full set of temple hours scale together to fill the
space rather than colliding. The announcements' one-versus-two-column trial is
preserved.

The `temple` node grew to hold the new shape:
`{ show, templeName, address, scheduleUrl, hours[], closures[], interviews[],
interviewsNote, interviewsContact, notes }`, where each hours/interviews entry is
`{ day, cadence, ranges: [{ open, close }] }` and each closure is
`{ start, end, reason }`. Times are stored 24-hour and formatted to 12-hour for
display. It still needs a read/write rule in the Firebase console before it can
be populated.

## September 6, 2026 (part 6)

### A Temple Section, in One Place

Temple hours and recommend interviews used to be typed by hand into a weekly
announcement — which is why they felt unofficial and quietly went stale. They
now have their own home: a single **Temple** area in the admin that feeds both
the website and the printed program.

- **Hours point at the source of truth, not a copy.** Rather than re-typing
  session times that drift out of date, the admin holds a link to the temple's
  own page on ChurchofJesusChrist.org. That page is the authoritative schedule,
  so the hours are correct by construction and never need maintaining. On the
  website it renders as a "View temple schedule ↗" button; on the printed
  program, where a link cannot be clicked, it prints as a short readable
  address (`churchofjesuschrist.org/temples/…`).
- **Recommend interviews live beside it.** When and where the bishopric is
  available, plus an optional contact line, kept in the same section so the
  whole thing is changed in one place.
- **It reveals itself only when it has something to say.** A show/hide toggle,
  and the section stays hidden on the site and the program until it is turned on
  and given real content — matching how Announcements and Classrooms already
  appear only when populated. An interview-only week shows just the interviews,
  with no bare "Temple" heading left floating.
- **Built on the existing section engine.** The admin card registers as one more
  entry in `SECTION_SPEC` (a new `temple` kind), so it saves independently, marks
  itself dirty, and re-reads on open exactly like every other section — no new
  save machinery. The public side reuses the announcement-card styling, so it
  looks native and needed no new CSS (the build is unchanged).

Data lives in a new `temple` Firebase node:
`{ show, templeName, scheduleUrl, address, wardTempleDay, interviews,
interviewsContact, notes }`.

## September 6, 2026 (part 5)

### Small Things That Make It Feel Good to Read

The research here is [processing fluency](https://pages.ucsd.edu/~pwinkiel/reber-schwarz-winkielman-beauty-PSPR-2004.pdf)
(Reber, Schwarz & Winkielman): the more easily something is read, the more
pleasant it feels — and the reader never attributes the pleasure to the ease.
They credit the thing itself. So most of what makes a page *feel* good is the
same work that makes it easy to read, which the last four rounds of changes
already banked.

Two additions:

- **The line under the ward logo is set in small caps** instead of full
  capitals. "The Church of Jesus Christ of Latter-day Saints" is the longest
  line on the cover and the first thing anyone reads, and full capitals cost
  readers 10-20% of their reading speed — every word becomes the same rectangle,
  so the eye has to spell it out letter by letter instead of recognising the
  shape. Small caps keep the quiet, formal look and give the words their shapes
  back. It is also how the Church sets its own name.
- **One warm ink palette.** The greys had drifted into a mix of neutral (#222,
  #444, #555, #666) and warm. Warm greys read as softer than neutral ones, and
  one consistent family is easier to process than several. Every value was
  matched in lightness to the one it replaced, so nothing lost contrast — the
  two lightest gained a little (row labels 5.3:1 → 6.1:1).

Considered and left alone:

- **A warmer heading font.** Curved letterforms do read as friendlier than
  angular ones, but that research concerns shape extremes, not the difference
  between two classical serifs. Set side by side against Crimson Pro, Playfair
  Display's higher contrast gives "Aspen Ward" presence the warmer option loses,
  for no warmth anyone would notice.
- **The type scale.** Thirteen sizes sounded like too many, but no two sizes
  within 5% of each other ever appear in the same place, so nothing reads as an
  accident.

## September 6, 2026 (part 4)

### Typographic Polish

Small print-typography wins, each measured against the real program rather than
taken on faith:

- **Long announcements are hyphenated.** They were the only real running prose
  on the sheet and were losing a third of their width to ragged line ends. The
  same text now sets in 26 lines instead of 32, which the fit pass hands
  straight back as larger type (91.7% → 93.3%). Only three hyphens appear in
  this week's copy, so there is no ladder down the margin.
- **Paragraphs never end on a stranded word** (`text-wrap: pretty`), and a
  two-line heading splits evenly instead of dropping one word onto its own line
  (`text-wrap: balance`).
- **A heading can no longer be left at the foot of a column**, and a lone line
  of a paragraph cannot be stranded at the top or bottom of one, for the weeks
  when announcements fall back to two columns.

Two things were tested and deliberately **not** adopted:

- **Tabular figures.** The hope was that they would line up the temple hours.
  Measured, they move the columns by about 2px — the misalignment comes from the
  spaces typed into the admin panel, not from digit widths, so this would have
  been change for its own sake.
- **A different body font.** Crimson Pro has a smaller x-height than Georgia or
  Charter, which at first looks like a legibility argument for switching. But it
  is also proportionally narrower, and on a page that scales type to fill a
  fixed box what matters is x-height per unit of width. By that measure Crimson
  Pro (0.978) sits level with Charter (0.981) and ahead of Georgia (0.964).
  Switching would trade a bigger x-height for a smaller point size and gain
  nothing.

## September 6, 2026 (part 3)

### Three Fixes to the Printed Program

**Events could vanish entirely.** The print page only accepted the events list
as an array, but Firebase hands back an object whenever the keys are sparse —
delete the middle one of three events and the rest arrive as `{0:…, 2:…}`. A
page full of events then printed "No upcoming events." The home page and the
missionaries list already allowed for both shapes; the print page now does too.

**Missionaries were capped at 45% of the back page.** A long missionary list was
shrunk to fit that 45% even when the events above it ended halfway down and the
space was going spare. The column is now divided by what each side actually
needs — with nine missionaries and one event they get 78% of it instead of 45%,
and a side that needs less than its share hands the surplus back rather than
printing a gap. Neither side can be squeezed below a quarter of the column.

**A heavy announcements week only had one answer: shrink the type.** Announcements
now fall back to two columns, which hold roughly twice the text at a given size
— the same trick the events list already uses. Both layouts are measured and the
one that prints larger wins, so a normal week is untouched and stays in a single
column.

## September 6, 2026 (part 2)

### Easier to Read at a Glance

The program was a grid of same-sized rows: "Presiding" and "Brother Hardee"
were set in identical type, so nothing told the eye which was the question and
which was the answer.

- **Names lead, labels recede.** Labels are smaller and softer grey; the names
  people are actually looking for stay full size and near-black. Size and
  weight carry the hierarchy rather than colour, because the program is printed
  in greyscale and the green reduces to grey on paper.
- **No cost in type size.** The lighter labels open the page up on their own, so
  the scale-to-fit pass still runs at 94% and the names print at the same size
  as before.
- **"Administration of the Sacrament" is centred and italic.** It has no label,
  and right-aligned it read as an answer to a missing question.
- **The testimony passage is framed by hairline rules** instead of a grey panel.
  Browsers drop background fills when printing unless you tick "Background
  graphics", so the panel was only ever visible on screen — the rules print.
- **Announcement headings pick up the ward green**, with more space between
  announcements and roomier line spacing on the long ones.

## September 6, 2026

### Long Hymn Titles Stay on One Line

A hymn like `#62 - All Creatures Of Our God And King` was wider than the name
column on the printed program, so it wrapped and left "And King" stranded on a
line of its own.

The number and the title are now sized separately. The number keeps the row's
full size; the title shrinks only as far as it has to, so the hymn sits on one
line:

> Opening Hymn                #62 - All Creatures Of Our God And King

- **Only the hymns that need it shrink.** In this week's program, `#1007 - As
  Bread Is Broken` and `#134 - I Believe In Christ` already fit, and print
  untouched at full size.
- **The whole program gets bigger.** Recovering that wrapped line let the
  scale-to-fit pass raise the program from 92% to 97%, so every other row —
  speakers, presiding, benediction — prints slightly larger too.
- **A title too long to rescue wraps as before.** Below about three quarters of
  full size the title would be too small to read next to a full-size number, so
  it goes back to wrapping at full size rather than printing tiny *and*
  wrapped.
- Rows that are not hymns are untouched. A row only counts as a hymn if it
  starts with `#` and a number, or the label says hymn/song/musical — so
  `2 Nephi 2:25 - Men are that they might have joy` is left alone.

## August 18, 2026 (part 3)

### Prompt to Save When Leaving a Section

Switching sections used to just fold the current one away, leaving any unsaved
edits sitting there quietly. Easy to forget, and the longer edits sit unsaved
the more likely someone else saves that section first.

Leaving a section with unsaved changes now asks:

> You have unsaved changes in Opening.
> OK — save them now
> Cancel — leave them unsaved for the moment

- Applies both to opening a different section and to folding up the one you are
  editing.
- **Declining is safe** — the edits stay in the form and the section stays
  amber until you save or reload. Nothing is discarded either way.
- No prompt when the section has no changes, so it does not nag.

## August 18, 2026 (part 2)

### Two People Can Now Edit at the Same Time

Reported after real work was lost: one person saved, then the other saved and
the first person's changes vanished — even though they were editing different
sections.

**The cause.** Every "Save Changes" button wrote the *entire* form. All twelve
of them. So the sequence was:

1. Both admins open the panel and load the same snapshot.
2. He edits Speakers and saves. The database now has his speakers.
3. Your form still holds the speakers from when *you* loaded the page.
4. You edit something else and save — your save rewrites everything, stale
   speakers included, and his work is gone silently.

Working on different sections gave no protection at all, and the
section-labelled buttons made it look like it should have.

**The fix.** Each section now owns one database path and saves only that path:

- `Speakers` writes `sundayProgram/sections/speakers` and nothing else.
- **Opening a section re-reads it**, so a colleague's saved edits appear the
  moment you expand it.
- **One section open at a time.** Opening one closes the others, which is what
  makes the re-read on open reliable.
- **Saving re-reads that section**, so what you see is what is actually stored.
- **Only the section you changed turns amber**, which now matches what its
  button does. The header button saves just the changed sections — never the
  untouched ones, since writing those is what destroyed other people's work.
- Reopening a section with unsaved edits keeps your edits rather than
  overwriting them with the stored copy.
- The old whole-form writer was deleted outright, so it cannot be called again
  by accident.

**Verified** by driving two admin sessions at once against a scratch copy of the
data. With the new code both editors' work survives and each sees the other's on
expanding the section. Running the identical scenario against the previous code
loses the edits — confirming the test detects the bug rather than just passing.

Also added a `main` landmark to the printable program (accessibility 96 to 100).

## August 18, 2026

### Performance, Accessibility and Platform Update

Acting on the six-month review. Measured before and after in the same run with
caching disabled, on a simulated phone.

| Page | Before | After | |
|---|---|---|---|
| /zoom | 2,044 KB | 262 KB | **-87%** |
| /classrooms | 419 KB | 233 KB | **-44%** |
| / (home) | 166 KB | 100 KB | **-40%** |
| /print | 225 KB | 159 KB | **-29%** |

Lighthouse on the home page went from 75 / 91 / 100 / 100 to **98 / 100 / 100 /
100**. Every public page now scores 100 for accessibility.

**Images**

- Converted to WebP at sensible dimensions. The worst offender was the church
  logo on the Zoom page: a 3840x2160 PNG (847 KB) displayed at 150px wide, now
  15 KB. The annotated Zoom screenshot went 929 KB to 48 KB with its small text
  still legible at 1:1.
- The print cover logo was deliberately **left as JPEG** - WebP was no smaller
  at print quality, and that image goes on paper.
- Every image now declares width and height, so nothing reflows as they load.
  The two instruction screenshots load lazily.

**Layout stability (CLS 0.751 -> 0.076 first visit, 0.017 returning)**

The page used to jump badly while loading. Three separate causes, each measured
rather than guessed:

- The header grew ~59px when the Announcements nav link appeared, wrapping the
  nav onto a second row and shoving the whole page down. Announcements now
  default to shown, since a ward nearly always has them.
- The program, events and announcements areas render skeleton placeholders, and
  remember their previous height so returning visitors get the space reserved
  exactly.
- The hero subtitle and meta line reserve their height rather than growing when
  ward details arrive.

**Fonts**

- Self-hosted as variable fonts (one file per family instead of one per weight),
  removing a render-blocking third-party request. First contentful paint on the
  home page went from 464ms to 72ms; on the print page, 2,224ms to 40ms.

**Accessibility**

- Event cards were missing `role="listitem"`, so screen readers announced the
  events list as malformed.
- Muted text was 3.85:1 where 4.5:1 is required; the token is now 5.29:1.
- The Zoom button was 3.33:1 against white, and that page had no main landmark.

**Smaller pages, no SDK where it is not needed**

- The home and printable program pages only ever read, so they now use plain
  database requests instead of the ~74 KB Firebase SDK. Pages that need live
  updates (classroom finder) or write (admin panels) still use the SDK.

**Platform features new since this was built**

- `field-sizing: content` (Baseline June 2026) now handles the growing admin
  textareas natively; the JavaScript remains as a fallback for older browsers.
- Cross-document view transitions cross-fade navigation, and speculation rules
  prerender the public pages. Both degrade silently where unsupported.

**Housekeeping**

- Removed the dead `api.allorigins.win` fallback, which returned 5xx after 9-20
  seconds every time and could stall the events section. Requests are now
  bounded by a 6-second timeout.
- Added security headers, long cache lifetimes for fonts and images, a
  `robots.txt` and `sitemap.xml`, link-preview images and canonical URLs.
- Dependencies updated (Tailwind 4.1.18 to 4.3.3).

## August 17, 2026

### Missionary Dinner Calendar Hidden

Temporarily taken off the site. It could not read its data in production —
anonymous sign-in succeeds but the database denies `/signups`, so the calendar
rendered empty and nobody could sign up.

- Removed the "Missionary" link from the main navigation.
- `/missionary` now redirects to the homepage, so the page is unreachable even
  for anyone with the URL bookmarked. The redirect is deliberately **temporary**
  rather than permanent, so browsers do not cache it and make the page hard to
  bring back.
- `missionary.html` is left in place and unchanged, with a comment at the top
  explaining why it is hidden and exactly how to restore it.

**Unaffected:** the "Missionaries & Military" list on the printed program and in
the admin panel is a separate feature and still works normally.

## August 16, 2026 (part 3)

### Unsaved Changes Are Now Visible in the Admin Panel

The admin panel does not auto-save, and there was nothing on screen indicating
that edits were still only in the browser.

- **Save buttons turn amber with a nudging arrow** the moment anything is
  edited, and return to green once saved. All twelve light up together, because
  every one of them runs `saveProgram()` and writes the entire form — they are
  not per-section saves, which was the source of the impression that each
  section had to be saved separately.

- **Logging out with unsaved edits now asks first.** It previously discarded
  them silently: the browser's unload warning never fired because logging out
  does not navigate away, it just swaps which panel is visible.

- Colour is not the only signal — the buttons also carry a
  "You have unsaved changes" tooltip, and the arrow stays visible (just still)
  under `prefers-reduced-motion`.

## August 16, 2026 (part 2)

### Printable Program Now Fits Its Two Pages

The printed program is two landscape sheets, each split into half-pages, and
every region has a fixed height with `overflow: hidden`. Anything too tall was
**silently cut off** — a speaker could simply disappear from the program with no
warning. Measured on a busy week (20 program rows, 7 announcements, 6 events,
7 missionaries), 10 items were being lost.

- **Every region now scales to fit.** Font sizes and spacing are expressed
  against a `--fit` multiplier, and each region binary-searches the largest
  value at which its content still fits. Same busy week now loses nothing.

- **The program section had no fit logic at all** — only `fitty`, which shrank
  names horizontally and did nothing about height. It is now fitted like every
  other region.

- **Fit checks width as well as height.** The events and missionaries lists use
  `column-count`, so overflow there spills sideways rather than downward and a
  height-only check missed it entirely.

- **Refits at the right moments** — after load, after web fonts finish loading
  (they change every measurement), on resize, and before printing. Previously a
  single fixed 500ms timeout.

- **Missionaries print in two columns** when there are four or more, roughly
  doubling capacity before any shrinking is needed.

- **Events and missionaries share space sensibly.** The rigid 2/3–1/3 split
  wasted room whenever one side was short; missionaries now take what they need
  up to 45% and events get the rest.

- **On-screen warning when content genuinely cannot fit.** Rather than printing
  a program with people missing, the preview shows a banner naming the region.
  Hidden when printing.

- **Removed the `fitty` dependency** and its CDN script — no longer needed now
  that regions scale as a whole, and one less third-party request.

### Multi-line Program Details

- **Details fields are now textareas.** Pressing Enter creates a real line
  break, and the field grows as you type instead of scrolling. Applies to
  program items, announcements, and event details.

- **Spacing is preserved exactly.** Line breaks and repeated spaces carry
  through to both the public page and the printed program (`white-space:
  pre-wrap` everywhere they are rendered). Only leading blank lines and trailing
  whitespace are stripped.

- **Long names wrap instead of shrinking.** `.row-name` was `white-space:
  nowrap` with `fitty` shrinking oversized text; it now wraps, which is both
  more legible and what makes typed line breaks work.

### Cleanup

- **One Firebase config.** It was copy-pasted into all six pages; it now lives
  in `js/firebase.js` and every page imports `db` from there.

- **Removed `mobile.html`** — 1,469 orphaned lines, linked from nowhere, still
  reading the pre-Firebase Google Sheets feed, but live at `/mobile` serving a
  stale program to anyone who found it.

- **Removed dead PWA scaffolding** — `public/service-worker.js` cached ~25 files
  that do not exist (`/css/variables.css`, `/js/app.js`, …) and
  `public/manifest.json` pointed at icons that were never generated. Neither was
  referenced by any page.

- **Images are hosted locally.** The building floorplans, ward logo, and Zoom
  screenshots were hot-linked from a third-party GoHighLevel CDN bucket the ward
  does not control. They now live in `public/assets/`.

- **Documentation matches reality.** Added `docs/ARCHITECTURE.md` describing how
  the site is actually built; flagged the older docs that describe a modular
  `css/` + `js/` + `tests/` structure that was planned but never built.

- **5th Sundays** no longer claim to be Priesthood/RS/YM/YW week in the
  classroom finder; they show the date without asserting a schedule.

## August 16, 2026

### Code Review Fixes

**Bug fixes**

- **Program introduction no longer gets overwritten** - `loadWardInfo()` and `loadProgram()` run in parallel, and the ward-info handler unconditionally replaced the intro with the hardcoded string "A quick look". Whichever request finished last won, so the message written in the admin panel appeared or vanished at random. The program's own introduction now always wins.

- **"Hide banner" and "hide events" switches now work reliably** - Both toggles live in the ward info sheet, but the banner and events code read them before that sheet had loaded. They now await ward info instead of racing it.

- **Fixed stray text in the hero subtitle** - The page rendered `"Sunday Worship Service · ."` with a dangling separator and period.

- **Fixed classroom highlight timer** - Selecting a room started a 15-second auto-clear that was never cancelled, so picking a second room inherited the first room's countdown and the highlight could vanish almost immediately. Tab switches now clear the highlight through the same path.

- **Missionary calendar no longer deletes data while rendering** - `clearPastSignups()` ran inside `renderCalendar()`, which is the Firebase listener callback, so every render issued deletes that re-triggered the listener. Pruning now happens once per page load.

- **Admin saves are atomic** - Four sequential `set()` calls were replaced with a single multi-path `update()`, so a mid-save failure can no longer leave the database half-written. Site settings are now written by key instead of replacing the whole `siteSettings` node.

- **Fixed data loss when Firebase returns objects** - Firebase returns an object rather than an array when keys are sparse. The admin panel only handled arrays, so it rendered an empty form and the next save wrote that emptiness over the real events and missionaries.

- **Removed the event icon workaround** - `renderEvents()` took positional arrays, which is how the icon column shifted links into the wrong slot (patched around on January 31 with an empty placeholder). It now takes records, and the admin panel preserves any stored icon instead of discarding it.

- **Unsaved changes warning in admin** - Navigating away mid-edit silently discarded everything.

- **Theme fixes** - The classroom finder wrote its auto-detected theme to localStorage, so the page permanently stopped following the operating system. It now stores only a deliberate toggle. Both public pages resolve the theme before first paint, removing the light-to-dark flash.

**Correctness / hardening**

- **HTML escaping on all rendered content** - `index.html` and `print.html` interpolated database text straight into `innerHTML`, so a `<`, `&`, or quote typed into an announcement broke the rendering. Added proper escaping; the misleadingly named `sanitize()` helper (which only converted newlines) is now `formatMultiline()`. Links are validated as `http(s)` before rendering.

- **Subresource integrity** on the `fitty` CDN script in the printable program.

**Polish**

- **Favicon is now linked** - `public/assets/favicon.svg` existed but no page referenced it.
- **Added meta descriptions and Open Graph tags** so shared links show a preview.
- **Admin and print pages marked `noindex`.**
- Removed dead code: `zoomToRoom()` and unused pan variables in the classroom finder, debug `console.log` calls in the printable program and missionary page.

## January 31, 2026

### Event Links Fix

- **Fixed event links not working** - Links added to events via admin were displaying as plain text instead of being clickable. The Firebase data conversion was missing the icon placeholder field, causing the link to be placed in the wrong position.

- **Link now applies to event title** - When an event has a link, the title (e.g., "Stake Adult Fireside") is now the clickable element instead of the time/details.

- **Added "Click for more info" indicator** - Events with links now display a small italic hint below the time to let users know the title is clickable.

## January 26, 2026

### Updates for Classroom Finder

- **New Classroom Finder Page** (`/classrooms`)
  - Interactive floorplan with room highlighting
  - Tab switching between Sunday School and Priesthood/RS/YM/YW schedules
  - Auto-selects correct tab based on which Sunday of the month
  - Mobile-optimized with pinch-to-zoom, drag-to-pan, and zoom controls
  - Selected room card displays prominently on mobile
  - Dark/light theme support

- **New Classroom Admin Page** (`/classrooms-admin`)
  - Password-protected admin interface (shares auth with main admin)
  - Add/remove room assignments for each schedule type
  - Dropdown room selector with all building rooms
  - Floorplan reference image for identifying room numbers
  - Saves directly to Firebase

- **Main Admin Updates** (`/admin`)
  - Added "Site Settings" section
  - Toggle to show/hide Classrooms link in main navigation
  - Direct link to Classroom Admin page

- **Navigation Updates** (`/index.html`)
  - Conditional "Classrooms" nav link (controlled via admin Site Settings)
  - Loads visibility setting from Firebase `siteSettings.showClassroomsNav`

- **Firebase Schema Additions**
  - `classrooms/sundaySchool` - Array of room assignments for 1st/3rd Sundays
  - `classrooms/quorumsClasses` - Array of room assignments for 2nd/4th Sundays
  - `siteSettings/showClassroomsNav` - Boolean for nav link visibility
