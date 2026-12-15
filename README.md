# Scheduler Pro

**A rule-based day planner that shows its work.** Give it your tasks, habits and deadlines, and it fills your free hours from rules you write. Open any block and you can see exactly why it landed where it did.

**Live site:** [schedulerplus.web.app](https://schedulerplus.web.app)

---

## Why it exists

Most auto-schedulers are black boxes. You add tasks, an algorithm moves them around, and when something lands in the wrong place there's no way to know why or how to fix it. Planners that stay out of the way usually just leave you to schedule everything by hand.

Scheduler Pro sits between the two. It plans the day automatically, but every decision comes from rules you can read and change: lanes that sort items into a base score, boosts that add points when a condition matches, and guarantees that make room for things that can't wait. Each item has a **See why** breakdown showing every rule that applied, so you can change the rule instead of guessing.

It began as a personal planner built around one student's real week (classes, assignments, habits and the occasional all-nighter) and grew into a general tool where you define your own types, values and priorities.

## Features

### Today
- A timeline of the day's blocks, planned around fixed-time items, your work windows and breaks.
- A **Now** line that marks where you are in the day and moves along as blocks start.
- Check blocks off as you go; completed work counts toward each item's time needed, and the rest of the day reflows around it.
- Due-date labels on every block (*Overdue 2d*, *Due today*, *Due tomorrow*, *Due Fri Dec 18*).
- Browse other days to see what's planned ahead.
- **All-nighter mode:** plan a night session, choose which items qualify with conditions, and set a goal.

### Items
- Create items from your own types, each with the values that type uses.
- **Search** with the same condition builder used for priority rules, optionally including finished items.
- **Select** several items, in the lists or in search results, and delete them together after a confirmation that lists what will go.

### Types and values
- Define your own types (Task, Habit, Class, Event, anything) with a color each.
- Values come in several kinds: text, number, date, duration, time range, true/false and value sets (lists of choices).
- A value can take on a role the planner understands: due date, only-on-this-date, how long it takes, fixed time, allowed time window, repeats on these days, or times per week.

### Priority rules
- **Lanes** and **sub-lanes** sort items into ordered groups with base scores.
- **Boosts** add or subtract points: a flat amount, a table lookup (for example by priority or category), or points per day before or after a date.
- **Guarantees** bump items that must happen today ahead of everything else.
- Conditions join with **and** or **or** per condition, and can test any value, an item's name, its type, minutes left, and more. Comparisons include ≤, ≥, <, >, =, ≠, *is empty* and *is set*, plus text matching (contains, starts with, equals).
- **Saved rules:** save any condition list and load a copy of it anywhere conditions appear.
- Drag to reorder lanes, boosts, types and rules.

### Utility
- A **Pomodoro** timer with adjustable focus and break lengths.
- A **weekly review** of what got done, what slipped and what's coming up.

### Settings
- **Customize colors** with preset themes, including pastel and light ones; text contrast adjusts automatically.
- **Text editor:** rename the app, and choose fonts and text size.
- Manage saved values and saved rules.
- **Backup:** export everything as a file or as text, and import a backup to sync another schedule to it exactly, with a preview of what will change and Undo afterwards.

### Accounts and sync
- **Sign in with Google.** Each account has its own private schedule, and new accounts start with a clean setup and a short guide.
- Changes sync live across devices, usually within a second or two.
- Works offline: changes are kept on the device and upload when you reconnect.

## How it plans a day

1. **Fixed-time items** (classes, events) are pinned first.
2. Every other item that's due to be worked on gets a **score**: the base score of the first lane it matches, plus any boosts that apply.
3. **Guarantees** move items that can't wait to the front.
4. Items are placed in score order into the open time inside their allowed windows, split around pinned blocks and breaks.
5. Habits stop once they've met their times-per-week target.

Open any item and **See why** lists each step: which lane matched, which boosts added points, and where it was placed.

## Tech

- **Plain HTML, CSS and JavaScript.** No framework and no build step; each page is a single file.
- **Firebase Authentication** for Google sign-in.
- **Cloud Firestore** for storage and live sync, with offline persistence (persistent local cache, multi-tab).
- **Firebase Hosting** to serve the site.
- Fonts: Barlow Condensed, IBM Plex Sans and IBM Plex Mono (Google Fonts).

## Project structure

```
.
├── public/              # everything that gets served
│   ├── index.html       # home page: overview, update log, sign-in
│   ├── app.html         # the planner itself
│   ├── privacy.html     # privacy policy
│   ├── auth.js          # Google sign-in and Firebase setup (loads the Firebase SDK)
│   ├── icon.png
│   └── favicon.ico
├── firebase.json        # hosting settings (publishes to all site addresses)
├── firestore.rules      # database security rules
├── .firebaserc          # which Firebase project to use
└── README.md
```

## Data and security

Each user's schedule is stored under their own account:

```
users/{uid}/docs/config      settings, types, values, rules, colors, text settings
users/{uid}/docs/it-{id}     one document per item
users/{uid}/docs/day-{date}  one document per day of check-offs
```

Each document holds its piece of the schedule as JSON text in a single field, `j`. The security rules in [`firestore.rules`](firestore.rules) allow a signed-in user to read and write only their own `users/{uid}` documents, and limit what a document can contain.

The Firebase web config in `auth.js` is meant to be public. It identifies the project but doesn't grant access to anything; the security rules do that.

See the [privacy policy](https://schedulerplus.web.app/privacy) for what's stored and how to delete it.

## Running your own copy

You'll need [Node.js](https://nodejs.org) (LTS) and a Firebase project.

1. In the [Firebase console](https://console.firebase.google.com), create a project, add a **web app**, enable **Google** under Authentication → Sign-in method, and create a **Firestore database** (production mode).
2. Replace the config object in `public/auth.js` with your project's web config, and the project ID in `.firebaserc` with yours.
3. In `firebase.json`, change the `site` names to your own Hosting sites (or keep a single entry for your project's default site).
4. Install the Firebase tools and deploy:
   ```
   npm install -g firebase-tools
   firebase login
   firebase deploy
   ```
   On Windows PowerShell, use `firebase.cmd` in place of `firebase`.
5. If you serve the site from any address other than your project's default `web.app` address, add it under Authentication → Settings → **Authorized domains**.

To preview locally, serve the `public` folder with any static server (for example `npx serve public`) and add `localhost` to Authorized domains.

## Updates

The home page has an **update log** with every release. Highlights so far:

- **Dec 14, 2026:** select and delete items in bulk; update log added.
- **Nov 23, 2026:** ≠ (not equal) comparison; fix for schedules that couldn't load.
- **Nov 19, 2026:** launched online with Google sign-in and live sync.
- **Oct 2026:** Now line on Today, import that syncs everything, search, backups, and/or conditions, saved rules.

## Contact

Questions, bugs or ideas: [gpjackson1001@gmail.com](mailto:gpjackson1001@gmail.com), or open an issue on this repository.
