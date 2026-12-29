# Welcome! A Beginner's Guide to Changing the UBCO Aerospace Website

> Read this if you're new to this repository, new to git, or new to coding in general.
> It explains the whole process in plain language — from "what is this thing?" to
> "my change is live on the internet!". You don't need any prior experience.

---

## Table of Contents

1. [What this website is and how it works](#1-what-this-website-is-and-how-it-works)
2. [The tools you'll need](#2-the-tools-youll-need)
3. [First-time setup (do this once)](#3-first-time-setup-do-this-once)
4. [How to see your changes as you work](#4-how-to-see-your-changes-as-you-work)
5. [A map of the website's files](#5-a-map-of-the-websites-files)
6. [Common tasks, step by step](#6-common-tasks-step-by-step)
7. [How to publish your changes (the git workflow)](#7-how-to-publish-your-changes-the-git-workflow)
8. [Quick git command cheat sheet](#8-quick-git-command-cheat-sheet)
9. [Tips for finding things](#9-tips-for-finding-things)
10. [Troubleshooting](#10-troubleshooting)
11. [Things you should never touch](#11-things-you-should-never-touch)
12. [Where to learn more](#12-where-to-learn-more)

---

## 1. What this website is and how it works

This repository contains the code for the **UBCO Aerospace club website**
(you can see it live at **https://ubcoaerospace.ca**).

Here's the 30-second version of how it all works:

- The site is built with a tool called **Astro**, which reads a collection of
  **text files and folders** in this repository and turns them into web pages.
- When you want to change the website, you **edit those text files**. You don't
  need to "upload" anything or touch a server.
- Every change you make goes through a program called **git** (pronounced like
  the word "get"), which keeps a history of changes and lets people work on the
  site at the same time without breaking it.
- Once your change is saved to the project's main branch on GitHub, an
  **automatic robot** (you'll see it as "GitHub Actions") rebuilds the site and
  puts the new version live. Nobody has to click a "deploy" button.

Think of it like writing a document in Google Docs with version history —
except the document happens to be a website, and "sharing" happens through a
website called GitHub.

---

## 2. The tools you'll need

These are the only things you need to install, and you only install them once.

| Tool | What it's for | Where to get it |
| ---- | ------------- | --------------- |
| **Node.js** (and npm, which comes with it) | The program that reads the site's code and shows it to you in your browser | https://nodejs.org — download the **LTS** version (the "long-term support" one, e.g. version 20 or 22). The important thing is that it's version **18.17.1 or newer**. |
| **A code editor** | The program you use to open and edit the website's files. Like a document editor, but for code. | **Visual Studio Code** (free): https://code.visualstudio.com — this is the most popular choice. |
| **A terminal** | Where you type commands (like a black window with text). | On Windows: "PowerShell" or "Terminal". On Mac: "Terminal". It's built in — you don't need to install it. |
| **A GitHub account** | The online home of the code. You'll use it to review and combine your changes. | https://github.com — if this is a club project, ask another member to add you to the club's GitHub organization. |

> *Feeling nervous about the terminal?* You can do most of the git steps
> visually instead using a free app called **GitHub Desktop**
> (https://desktop.github.com). This guide explains the terminal commands, but
> GitHub Desktop does the same thing with buttons — either way works.

---

## 3. First-time setup (do this once)

### Step 1: Get a copy of the website's code on your computer

Open your terminal and type:

```bash
git clone https://github.com/UBCOAerospaceClub/astro-website.git
```

This downloads a full copy of the website onto your computer (a "clone").
When it's done, move into the project folder:

```bash
cd astro-website
```

### Step 2: Install the site's "ingredients"

The website uses some helper software packages. They're not stored in the
repository by default — you download them with one command:

```bash
npm install
```

This can take a few minutes the first time. You only need to run it again if
the project's `package.json` file changes (rare).

### Step 3: Open the project in your editor

If you installed Visual Studio Code, you can open the project folder with:

```bash
code .
```

(Or open Visual Studio Code normally and use *File → Open Folder*.)

### ✅ You're done with setup. Now let's see the site.

---

## 4. How to see your changes as you work

Astro has a built-in "live preview" that shows a copy of the website running
**on your own computer** (not on the internet). It updates itself automatically
every time you save a file, so you can watch your edits appear in real time.

Run this in the terminal (make sure you're inside the `astro-website` folder):

```bash
npm run dev
```

You'll see something like this:

```
  🚀  Local:      http://localhost:4321
```

Now open your web browser and go to **http://localhost:4321** — that's your
personal copy of the website.

**Important:** you can make a mess here and nothing bad happens. This local
copy is only for you. The real website only changes when you publish (see
[Section 7](#7-how-to-publish-your-changes-the-git-workflow)).

When you're done working, press `Ctrl + C` in the terminal to stop the preview.

---

## 5. A map of the website's files

Here's what the main folders and files mean. You'll live in the `src` folder.

```
astro-website/
├── src/                          ← ✏️ You will almost always work here
│   ├── pages/                    ← One file per web page
│   │   ├── index.astro           ← The homepage
│   │   ├── uav/
│   │   │   ├── index.astro       ← The "UAV division" page
│   │   │   └── projects/
│   │   │       └── jellyfish-II-2026/
│   │   │           ├── index.md  ← One project's page (markdown)
│   │   │           └── *.jpg     ← That project's photos and videos
│   │   ├── rocketry/             ← Same pattern for the rocketry division
│   │   └── fixed-wing/           ← Same pattern for the fixed-wing division
│   ├── layouts/
│   │   ├── base.astro            ← The shared "frame" of every page (nav bar, footer)
│   │   └── project.astro         ← The shared "frame" of project pages
│   ├── components/
│   │   └── DivisionPage.astro    ← The shared design of the three division pages
│   ├── data/
│   │   └── club.ts               ← Sponsors, the sponsorship package, join link, Discord and email
│   └── styles/                   ← Colors, fonts, and animation settings
├── public/                       ← 📦 Shared files (images, videos, logos, icons)
│   ├── sponsor-logos/            ← Sponsor logo images
│   ├── leadership-pictures/      ← Team lead photos
│   └── *.png / *.jpg / *.svg     ← Things used on many pages (logo, hero image)
├── package.json                  ← A list of the site's ingredients (rarely touched)
└── .github/workflows/            ← The "robot" that publishes the site (never touch)
```

### The two kinds of files you'll edit

| Kind | Extension | What it's for | Example |
| ---- | --------- | ------------- | ------- |
| **Project pages** | `.md` (markdown) | Writing articles: project write-ups, reports on competitions, etc. These are text files with some simple formatting. | `src/pages/uav/projects/jellyfish-II-2026/index.md` |
| **Regular pages** | `.astro` | The pages that make up the site itself: the homepage, the division pages, the navigation, the sponsor logos, the leadership section. | `src/pages/index.astro` (homepage) |

### How a project page is built (the `.md` files)

Every project page is a folder containing a file called `index.md` plus that
project's images:

```
src/pages/uav/projects/jellyfish-II-2026/
├── index.md
├── catch.jpeg
├── mounted.jpeg
└── IMG_6443.jpg
```

The `index.md` file begins with a block called **frontmatter** — a set of
"settings" at the very top between two lines of `---`. It looks like this:

```
---
layout: ../../../../layouts/project.astro
title: Jellyfish II - 2026
description: A Mothership, a Scout, and a Water Cannon
thumbnail: IMG_6437.jpg
---

(Your article text goes below here, after the second ---)
```

Those settings do the following:

- **`layout`** — which page design to use. **Always keep the same value:**
  `../../../../layouts/project.astro`. Think of it as "put this project inside
  the standard project-page design."
- **`title`** — the project's name. Shown at the top of the page and on the
  project card.
- **`description`** — one sentence about the project. Shown under the title in
  the card on the division page.
- **`thumbnail`** — the file name of the image used as the card's background.
  The image must be in the **same folder** as the `index.md` file.

Below the second `---` is where the actual article text goes, written in
**markdown**. Markdown is just plain text with a few simple symbols:

```markdown
## A Sub-Heading (a line starting with ##)

This is a normal paragraph. You can make text **bold** or *italic*.

- A bullet list
- item two
- item three

![Description of the image](my-photo.jpg)
```

> The site shows no captions under photos. The words in the square brackets
> aren't shown either, but screen readers read them out, so describe the photo there.

> **Best practice:** when you start a new project page, copy an existing
> project's `index.md` file and edit the parts that are different. Copying a
> working example is the safest way to avoid mistakes.

---

## 6. Common tasks, step by step

The two most common jobs are: **adding/updating project pages**, and **editing
the site's text** (homepage, division pages, etc.). Here's how to do each one.

### Task A — Add a new project page

**Goal:** a new project card appears on the division page, and clicking it
opens a full project write-up.

1. With the live preview running (`npm run dev`), first check that the preview
   works: open http://localhost:4321 and look at the UAV / Rocketry / Fixed
   Wing pages.
2. Look at an existing project to use as a template. For example, open
   `src/pages/uav/projects/jellyfish-II-2026/index.md`. Copy the whole file.
3. Create a new folder inside the right division's `projects` folder. Name it
   after the project using lowercase letters and hyphens (e.g. `my-project`):
   `src/pages/<division>/projects/<project-name>/`
4. Paste the copied file there as `index.md`, then edit the frontmatter:
   - `title` → your project's name
   - `description` → one sentence
   - `thumbnail` → the image file name you want on the card
   - `headerVideo` (optional) → a video to show at the top of the project page
     instead of the thumbnail, e.g. `/rocketry/projects/dragon-lady/header.mp4`
     (put the file in `public/` at that path). It plays when clicked.
     `headerPoster` sets the still shown before it plays.
   - `headerImage` (optional) → a designed title banner, e.g. `header.png`
     (put it in the same `public/` folder as the thumbnail). It replaces the
     big project name, the one-line description and the thumbnail at the top of
     the page (the thumbnail still shows on the division page).
   - `order` (optional) → a number that sets the project's place on the
     division page: `order: 1` comes first, `order: 2` second. Projects without
     an `order` come after those, in alphabetical order.
5. Add your images and videos **in the same folder** (drag them in via your
   editor, File Explorer, or Finder). Add images inside the article with
   `![Description](name-of-file.jpg)`. Add videos like this:

   ```html
   <video width="100%" height="auto" class="rounded-xl" controls>
     <source src="name-of-video.mp4" type="video/mp4">
     Your browser does not support the video tag.
   </video>
   ```

6. Look at the preview — the project card should appear automatically on the
   division page, and the page itself should be at a URL like
   `http://localhost:4321/<division>/projects/<project-name>/`.

> **Pro tip about images:** images can slow a page down. Try to use compressed
> JPG or PNG files (a few hundred KB each is fine). Don't upload raw files
> straight from a camera that are tens of megabytes.

### Task B — Edit the text of a page (e.g. the homepage)

**Goal:** change a heading, a paragraph, a title, or a link.

1. Open `src/pages/index.astro` (homepage) or `src/pages/uav/index.astro`
   (division page) in your editor.
2. You'll see what looks like a mix of a normal webpage and code. The text you
   see written in plain English is the text that appears on the site. For
   example, on the homepage you can search for the line:

   ```
   <p style="position: relative; grid-column: 1 / span 6; ...">UAV / Fixed-Wing / Rocketry</p>
   ```

   The text inside the `>` `</p>` tags is what visitors see. Change it and
   watch the preview update.
3. **The rule of thumb:** if the visible text is inside quotes that start with
   `<` — like `<p>`, `<h2>`, `<a>`, `<h4>` — that's what shows on screen.
   Change that. Everything with a `class="..."` is decoration; leave it alone
   unless you know what you're doing.
4. Save the file and check the preview.

> **Don't be alarmed by the code.** The bits that look like
> `<h3 class="text-4xl font-bold mb-6 font-heading-sans">About Us</h3>` are
> mostly: *element type* (`<h3>` = heading level 3), *style classes*
> (size, boldness, color) and then the visible text "About Us". The structure
> stays the same; you're usually only changing the visible text.
>
> Also note: `&#8226;` is just the way the `•` character is written in code —
> you can type `•` directly instead.

### Task C — Add a new sponsor

Sponsors show in two places: the homepage and the Sponsors page (`/sponsors`).
Both read the same list, so you only change it once.

1. Put the sponsor's logo in the `public/sponsor-logos/` folder. A PNG works
   best. The logo shows on a white tile, so a dark or coloured logo is fine.
2. Open `src/data/club.ts`.
3. Find the list called `sponsors`.
4. Add a new line under the right tier, for example:

   ```
   { name: "My Company", tier: "gold", logo: "/sponsor-logos/MyCompany.png" },
   ```

   The tier is `platinum`, `gold`, `silver` or `bronze`. Platinum sponsors show
   first and largest. The rest follow, slightly smaller, in tier order. The page
   sorts each tier by name, and never shows the tier itself.

5. To link the logo to the sponsor's website, add `href`:

   ```
   { name: "My Company", tier: "gold", logo: "/sponsor-logos/MyCompany.png", href: "https://www.example.com/" },
   ```

6. Save and check the preview. A sponsor without a `logo` stays
   hidden until you add one. To replace a logo, overwrite its file in `public/sponsor-logos/`
   with one of the same name, or change the path in the list.

### Task D — Add or change team leads

The lead lists are empty for now, so their sections are hidden. A section
appears as soon as its list has someone in it.

- **Homepage executive team** → `src/pages/index.astro`. Near the top, edit the
  list called `executives`. Each person has a `name`, a `role` and a `photo`, for
  example `{ name: "Alex Smith", role: "President", photo: "/leadership-pictures/alex-smith.jpg" },`.
  Leave `photo` as `""` to show an empty square until the photo is ready.
- **Division team leads** → `src/pages/uav/index.astro`, `rocketry/index.astro`
  or `fixed-wing/index.astro`. Add people to the `leads` list near the top of the
  file. Each lead has a `name`, a `role` and a `photo`, for example:

  ```
  { name: "Alex Smith", role: "Team Lead", photo: "/leadership-pictures/alex.jpg" },
  ```

Add the new photo to `public/leadership-pictures/` first. Use a square photo,
about 800 px wide.

### Task E — Change the homepage video or pictures

- **Hero video:** the rocket that turns in front of the headline. It has a
  see-through background, and there are three files in `public/media/`, all
  1920 × 284:
  - `hero-rocket.webm`: the video, VP9 with transparency (Chrome, Edge, Firefox).
  - `hero-rocket.webp`: the same animation as an animated WebP, for Safari and
    iPhones, which can't show see-through WebM video.
  - `hero-rocket-poster.png`: a still with a see-through background, shown while
    the video loads and to visitors who turn off motion.

  Keep it under about 10 seconds and a few MB. In Blender, tick Render
  Properties → Film → Transparent and render to WebM / VP9 / RGBA. Then ask
  Claude Code to make the three files. On phones the rocket stands upright.
- **Hero background:** the red-to-black pixel gradient (red at the top) is one
  tiny image, `public/media/hero-dither.png`, stretched to the hero's height. It
  is made by `scripts/make-hero-dither.cjs`; the command to remake it is at the
  top of that file.
- **Hero clips:** after 7 seconds of the rocket, the hero plays clips in order
  behind the headline (which stays up but shrinks to half size), then goes back
  to the rocket. Now: the
  launch (`public/media/hero-loop.mp4`, still `hero-poster.jpg`), then the drone
  flight (`public/media/hero-drone.mp4`, still `hero-drone-poster.jpg`). Each is
  a muted MP4 under about 10 seconds and 5 MB. They are the
  `<video class="hero-clip">` lines in `src/pages/index.astro` and play top to
  bottom; to add one, copy a line. To change the 7 seconds, change the `7000`
  values in the hero script there. On phones the clips are cropped taller.
- **Hero arrow logo:** the small club arrow in the hero's top-left corner is
  `public/media/logos/ubco-aerospace-arrow.png`. Its size is the `width` in the
  `.hero-arrow` lines of `src/styles/global.css` (96 px on computers, 72 px on phones).
- **Hero headline ("We push the limits."):** two giant lines on computers
  ("We push" / "the limits."), four centred words on phones. The lines are in
  `src/pages/index.astro`; each `<br class="phone-only" />` is a line break that
  only shows on phones. The size (`min(calc((100vw - 96px) / 4.15), 31svh)` in `src/styles/global.css`,
  `.display.hero-title`) makes the longer line fill the page width without the
  hero growing taller than the screen. The line spacing (`line-height: 0.98`) is
  just enough to keep the "p" of "push" from touching the line below. If you change the words, adjust that size.
- **Division and gallery pictures:** put a new file in `public/media/` and
  change its `src` in `src/pages/index.astro`. Resize photos to about 1600 px
  wide first, so the page loads quickly.
- **Club logo:** the logo at the top left of every page is
  `public/media/logos/ubco-aerospace-wordmark.png`. It is a transparent PNG with
  white in place of the original black, so it shows on the black page. To change
  it, replace the file with one of the same name.
- **Browser tab icon (favicon):** `public/favicon-32.png`, `public/favicon.png`
  (512 px) and `public/apple-touch-icon.png` (180 px, used when someone saves the
  site to a phone's home screen). To change it, replace all three with square PNGs
  of the same sizes and names.
- **Division logos:** put a PNG for each division in `public/media/logos/`,
  for example `public/media/logos/uav.png`. Then set `logo: "/media/logos/uav.png"`
  in the `divisions` list in `src/pages/index.astro` (homepage card), and
  `logo="/media/logos/uav.png"` in `src/pages/uav/index.astro` (top of the
  division page). Leave it as `""` to show the name as text instead. A logo on a
  transparent background looks best on the black page.
- **Division page design:** the shared design of the UAV, Rocketry and Fixed
  Wing pages is in `src/components/DivisionPage.astro`. Each division's own
  text is in its `index.astro` file.
- **Featured project:** edit `featured` near the top of `src/pages/index.astro`:
  its `name`, `href` (the project page), `text`, `banner` (the wide title picture
  on computers) and `bannerPhone` (a squarer picture for phones).
- **Countdowns:** edit the `countdowns` list near the top of
  `src/pages/index.astro`. Each one has a `date` (the first day of the event,
  written as `YYYY-MM-DD`), a `label` (what it counts down to) and `after` (what
  shows once the date has passed). Now: AEAC 2027 (14 May) and Launch Canada
  2027. The Launch Canada date (15 August) is an estimate, because the real
  dates have not been announced: update it when they are.

**How the homepage changes on phones:** the menu folds into a "Menu" button, the
division cards and the four gallery photos become rows you swipe sideways, and
the sponsor logos move past in one strip. You don't need to do anything for this:
it happens automatically from the same lists.

### Task G — Add photos and videos to the Gallery page

The Gallery page (`/gallery`) shows every photo in the `src/gallery/` folder.

1. Resize the photo to about 1600 px wide (JPG). The site makes smaller copies
   for phones by itself.
2. Put it in `src/gallery/`. The order on the page follows the file names, so
   start each name with a number: `08-launch-day.jpg`.
3. No captions are shown. Give the file a descriptive name anyway, because it
   becomes the photo's description for screen readers and search engines:
   `08-launch-day.jpg` becomes "Launch day". For a longer description, add a
   line to the `descriptions` list at the top of `src/pages/gallery.astro`.
4. To remove a photo, delete its file.

Clicking a photo opens it full screen. The arrow keys move between photos.

Short videos work too: put an MP4 in `src/gallery/` (muted, under about 10
seconds and 5 MB). It plays on a loop while it's on screen. A still picture with
the same name plus `.poster.jpg` (e.g. `39-launch.poster.jpg`) shows before the
video loads. The easiest way is to drop the original in `incoming/gallery/` and
ask Claude to "process incoming".

### Task H — Replace lots of photos and videos at once

Put the originals (any size, straight off a phone or camera) in the matching
folder inside `incoming/`, then ask Claude Code to "process incoming". Each
folder has a `WHAT-GOES-HERE.txt`, and `incoming/START-HERE.txt` explains the
rest. The `incoming/` folder is never uploaded to GitHub.

### Task F — Edit a subteam (logo, text and photos)

Each division page has a **Subteams** section. Each subteam is one small file
in `src/subteams/<division>/`, for example `src/subteams/rocketry/06-avionics.md`.

1. Put the subteam's logo and photos in `public/<division>/subteams/<subteam>/`,
   for example `public/rocketry/subteams/avionics/logo.png`. Resize photos to
   about 1600 px wide first.
2. Open the subteam's file. At the top, set:
   - `logo` → the logo's path, e.g. `"/rocketry/subteams/avionics/logo.png"`.
     Use a landscape logo that already includes the subteam's name. The page
     shows it up to 420 px wide and 140 px tall. Leave it as `""` to show the
     subteam's name as text instead.
   - `images` → up to 3 photo paths, one per line:

     ```
     images:
       - /rocketry/subteams/avionics/photo-1.jpg
       - /rocketry/subteams/avionics/photo-2.jpg
     ```
3. Below the second `---`, replace the text in square brackets with two or
   three sentences about the subteam.
4. **To add a subteam,** copy a file and give it the next number. The number
   at the start of the file name sets the order on the page.
5. **To remove a subteam,** delete its file.

---

### Task I — Update the sponsorship package

The Sponsors page (`/sponsors`) links to the sponsorship package, a PDF on
Google Drive. The tiers are only in the package, not on the website.

- To update the package, replace the file in Google Drive (in Drive: right-click
  the file → File information → Manage versions → Upload new version). The link
  stays the same, so the website needs no change.
- To link a different file instead, share it as "Anyone with the link", open
  `src/data/club.ts` and paste its link into `sponsorPackage`.

### Task J — Change the Join page

The Join page (`/join`) is `src/pages/join.astro`. The Rubric sign-up link, the
Discord link and the email address are in `src/data/club.ts`. The subteam names
on the page come from the subteam files by themselves (Task F).

### Task K — Log a pizza debt (the hidden pizza tracker)

Miss a deadline, buy the team pizza. The tracker is a hidden page at
`ubcoaerospace.ca/pizza`: it isn't in the menu or linked from any page, and
search engines are asked not to list it. Anyone who has the address can still
open it, so keep it to the joke.

It's deliberately silly: no header, menu, footer or club branding, just the
rabbit picture and Comic Sans (Comic Neue on phones). It doesn't use the
site's usual layout or styles, so changes to the rest of the site don't touch it.

Pizza is owed by Rocketry subteams. The page lists every subteam with the
pizzas it owes, most first. The numbers are in `src/data/pizza.ts`:

```ts
"Avionics": 2,
"Recovery": 1,
```

Change a number: up when a team misses a deadline, down when they bring the
pizza. The quickest way is on GitHub: open `src/data/pizza.ts`, click the
pencil (Edit), change the number and click **Commit changes**. The live page
updates in about a minute. Keep the team names exactly as they are; a
misspelled name stops the update (the Actions tab shows a red ✗ and a message
listing the right names) and the page keeps its old numbers.

The page is `src/pages/pizza.astro`; the background picture is
`public/pizza/rabbit.jpg`.

## 7. How to publish your changes (the git workflow)

This is the part people find scariest, but it's really just four steps:
**branch → commit → push → pull request → merge**. Here's what each means in
plain language.

### A short explanation of git (the mental model)

- **Commit** — like hitting "save" with a short diary entry about what you did
  ("added photos to the Guardian project").
- **Branch** — a separate "workspace copy" of the code where you make your
  changes safely. The main, always-live version is called `main`.
- **Pull request (PR)** — a formal request to merge your branch's changes into
  `main`. It's where other club members can look at your changes and say "looks
  good!" before they go live.
- **Merge** — actually combining your changes into `main`. **Merging is what
  publishes your change** — the deploy robot watches `main` and rebuilds the
  site within a few minutes.

**Why bother with branches?** Because if everyone edited `main` directly,
people would overwrite each other constantly. Branches let everyone work at
once. This rule is a team-safe habit even for tiny text changes.

### The step-by-step ritual (repeat this every time you make a change)

**Step 1 — Make sure you have the latest code.**

```bash
git pull
```

**Step 2 — Create a branch with a descriptive name.**

```bash
git checkout -b add-my-project-page
```

(Use hyphens instead of spaces. Name it after what you're doing.)

**Step 3 — Make your edits** (Section 6), saving files as you go. Check the
preview often to make sure everything looks right.

**Step 4 — See which files you changed** (optional but a good habit):

```bash
git status
```

This lists changed files. Only files you expect to be there should be listed.

**Step 5 — "Save" your changes as a commit.**

First, tell git which files to include. To include everything you changed:

```bash
git add .
```

(If you only want one file, you can do `git add src/pages/uav/index.astro`
instead.) Then create the commit with a short description:

```bash
git commit -m "Add my project page"
```

**Step 6 — Upload your branch to GitHub.**

```bash
git push -u origin add-my-project-page
```

(`-u origin` only needs to be there the first time you push a new branch.)

**Step 7 — Open a pull request on GitHub.**

Go to the repository page on GitHub (https://github.com/UBCOAerospaceClub/astro-website).
You'll usually see a yellow banner saying something like *"add-my-project-page
had recent pushes — Compare & pull request"*. Click it, write a short sentence
about what you changed (and mention anyone you'd like to review it), and click
**Create pull request**.

**Step 8 — Get a review, then merge.**

- Wait for at least one other person to look at it. Answer any comments they
  leave on the PR.
- When everyone is happy, click the green **Merge pull request** button.
- That's it! Within a few minutes, GitHub's robot builds the site and
  https://ubcoaerospace.ca updates automatically. (You can watch the progress
  on the PR page / the "Actions" tab.)

### Checklist before you ask for a review

- [ ] I checked my page at http://localhost:4321 and it looks right
- [ ] No broken image links (broken images show an empty icon — check!)
- [ ] No leftover placeholder text / obvious typos
- [ ] My branch name and commit message describe what I did
- [ ] I didn't add huge files (keep images small and compressed)

---

## 8. Quick git command cheat sheet

| Situation | Command |
| --------- | ------- |
| Copy the project to your computer (once) | `git clone https://github.com/UBCOAerospaceClub/astro-website.git` |
| Get the latest changes | `git pull` |
| Start a new branch | `git checkout -b my-branch-name` |
| See what changed | `git status` |
| Stage/find changed files | `git add .` |
| Save a commit with a message | `git commit -m "Describe your change"` |
| Upload to GitHub | `git push -u origin my-branch-name` |
| Go back to the main branch | `git checkout main` |

If you get stuck, `git status` is your friend — it tells you what's going on.
And remember everyone messes up git sometimes; nothing here is permanent until
the pull request is merged.

---

## 9. Tips for finding things

- **Find where certain text lives:** In Visual Studio Code, press
  `Ctrl + Shift + F` (Windows/Linux) or `Cmd + Shift + F` (Mac) and type any
  phrase that appears on the site (e.g. "Team Lead"). It will show you exactly
  which file it's in.
- **See the full file list:** In VS Code, the file explorer is the icon at the
  top-left. This is your map of the whole site.
- **Copy, don't guess:** when in doubt, imitate an existing file that does
  something similar. The codebase is repetitive on purpose — that's a feature.

---

## 10. Troubleshooting

| Problem | What's probably happening | Fix |
| ------- | ------------------------- | --- |
| `npm` is not recognized as a command | Node.js isn't installed, or the terminal was open before you installed it | Install Node.js from nodejs.org, then **close and reopen** the terminal |
| `npm install` fails or takes forever | Network hiccup or leftover broken install | Run `npm install` again |
| `npm run dev` starts but the page is blank | You forgot to install; or the terminal is in the wrong folder | Make sure you ran `npm install` and that you're in the `astro-website` folder (you can check your location with `pwd` on Mac / `cd` on Windows) |
| Port 4321 already in use | Another `npm run dev` is running | Stop the other one with `Ctrl + C` — or let the preview continue; it will print an alternative port to use |
| My image shows a broken icon | Wrong path or missing file | In `.astro` pages, paths starting with `/` point to the `public/` folder (e.g. `/sponsor-logos/X.png`). In `.md` project pages, use the file name if the image is in the same folder as `index.md` |
| My new project doesn't show on the division page | Wrong folder or missing `index.md` | Make sure it's at `src/pages/<division>/projects/<name>/index.md`, and that the file is named exactly `index.md` |
| The live website still shows the old version after merging | It takes a couple of minutes to rebuild | Wait ~2–5 minutes, then hard-refresh the page (`Ctrl + Shift + R` / `Cmd + Shift + R`). You can watch the "Actions" tab on GitHub. |

---

## 11. Things you should never touch

- **`node_modules/`** — downloaded helper code. Always ignore it.
- **`.astro/`** (the folder in the project root) — Astro's own workspace files.
- **`dist/`** — where builds go; it's rebuilt automatically.
- **`package-lock.json`** — this locks the versions of the site's ingredients.
  Any commit changing it should be a deliberate, reviewed decision.
- **`.github/workflows/`** — the robot that deploys the site. One bad edit here
  can break publishing for everyone.
- **Never commit your personal information, passwords, or API keys.** Text
  files are readable by anyone with access to the repo.

If you're unsure whether a change is safe, ask someone — every club member
started exactly where you are now.

---

## 12. Where to learn more

- **Markdown (writing `.md` files):** a one-page cheat sheet at
  https://www.markdownguide.org/cheat-sheet/
- **Astro (the site's engine):** the official "getting started" guide at
  https://docs.astro.build — the site follows the "Astro + Tailwind" setup.
- **Git fundamentals**, explained with pictures: https://rogerdudler.github.io/git-guide/
- **GitHub Desktop** (no-terminal git): https://desktop.github.com

And the best resource of all: **ask the club**. Someone has almost certainly
done the exact same task before and can walk you through it in five minutes.

---

*Happy editing, and thanks for improving the club's website! 🚀*