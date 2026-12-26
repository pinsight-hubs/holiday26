# Event Page Kit

One simple web page for any event: a family holiday, birthday, wedding, reunion or church programme.
Guests open one link (shared on WhatsApp) and see the plan, the activities, what to bring, the idea form and the photo album.
The page changes by itself with the dates: a countdown before, "Today" during, and a thank-you after.

You never need to write code. You fill in a form, and the kit builds the page.

---

## What's in this folder

| Item | What it is | Do you touch it? |
|---|---|---|
| `index.html` | The event page people see | No |
| `setup.html` | The setup form you fill in (can be installed as an app) | No, you just use it |
| `manifest.json`, `sw.js` | Let the setup form install as an app | No |
| `events/` folder | One file per event: its words, dates, photos and links | The setup form makes these for you |
| `events/list.js` | The list of your events, and which one the main link shows | The setup form makes this for you |
| `images/` folder | Sample photos | Optional |
| `archive/` folder | Old versions kept for your records | No |
| `README.md` | This guide | No |
| `PROMPTS.md` | Ready prompts for AI tools (ChatGPT, Claude) | No |

---

## Part 1: Put the kit online (once only, about 15 minutes)

You need a free GitHub account (github.com).

1. On GitHub, tap **+** (top right) → **New repository**. Give it a name, e.g. `our-events`. Choose **Public**. Tap **Create repository**.
2. Tap **uploading an existing file**. Drag in **everything inside this kit folder** (the files and the folders). Tap **Commit changes**.
3. Go to **Settings → Pages**. Under *Branch*, choose **main** and **/(root)**, then **Save**.
4. Wait 1–2 minutes. Your link appears at the top of that page, like `https://yourname.github.io/our-events/`.
5. Open the link. That's your event page. Share it on WhatsApp.

The setup form is the same link with `setup.html` at the end, e.g. `https://yourname.github.io/our-events/setup.html`.
There's also a quiet ✦ link to it at the bottom of the event page (see below). To keep it handy:

- **Install it as an app:** open the setup link and tap **📲 Install as app** at the top (Chrome, Edge, Android). On iPhone: tap **Share → Add to Home Screen**. It then opens from your home screen or desktop like any app.
- **Add a passcode (recommended):** in the setup form, scroll to **5. Passcode**, type a passcode, tap **Download list.js with this passcode**, and upload that list.js into the **events** folder. Anyone who opens the setup page then sees "Organisers only" and a button back to the event page.

### The quiet setup link on your event page
At the very bottom of every event page there's a small **✦**. Guests won't think much of it. Tap it to open the setup page, for example when you want to change something quickly from your phone.

**Set your passcode first.** Until you do, the ✦ opens the setup page for anyone who taps it.

To change the link, open `events/list.js` on GitHub → tap the **pencil icon** → change the line → **Commit changes**:
- **Hide it:** `showSetupLink: false,`
- **Show it again:** `showSetupLink: true,`
- **Change how it looks:** `setupLinkText: "✦",` → put any word or symbol between the quotes, e.g. `"·"` or `"Organiser setup"`.

### Passcode: set, change, remove or hand over
- **Set or change it:** setup page → **5. Passcode** → type it → **Download list.js with this passcode** → upload that list.js into the **events** folder. The old passcode stops working straight away, including in the installed app.
- **Remove it:** setup page → **5. Passcode** → tick **No passcode** → download list.js → upload it.
- **Forgot it:** on GitHub, open `events/list.js` → pencil icon → change the long code after `lock:` to `""` → **Commit changes**. Then set a new one.
- **Handing the site over to someone:** set a new passcode just for them (or remove it), hide the ✦ link if they don't want it, and add them to your GitHub repository under **Settings → Collaborators** if they'll upload files themselves. To take access away later, change the passcode and remove them from Collaborators.

**Good to know:** even without a passcode, nobody can change your live page from the setup form. Changes only go live when someone uploads a file to **your** GitHub, and only you have your GitHub login. The passcode simply keeps guests from opening the setup page and getting confused.


---

## Part 2: Create a new event

1. Open your **setup.html** link.
2. Under **"Create a new event"**, tap a starter: **Blank**, **Birthday**, **Wedding**, **Church / community**, or a **copy** of an event you already have.
   A **green bar** confirms you are making a new event. Your current event is not touched.
3. Fill in the sections. The page on the right updates as you type.
   - **Basics:** name, dates, welcome line, top photo.
   - **Colours:** pick colours that match the mood.
   - **Idea form:** paste your Google Form link and the last day for ideas.
   - **Links:** photo album, WhatsApp group, video call, location.
   - **The plan:** one card per day or stop.
   - **Activities, Get ready, Together cards, Storyboard, Album tiles:** fill what you need and leave the rest empty. Empty parts don't show on the page.
4. **Photos:** tap **📷 Upload** next to any photo box and choose a picture from your phone or computer, like adding a header image to a Google Form. Nothing else to do.
5. Scroll to **"3. Get your file"**. Check the page name (for example `tolu-femi-wedding-2027`), then tap **Download event file**.
6. Tap **Download list.js** too. This makes your new event the one the main link opens.
7. On GitHub, open the **events** folder → **Add file → Upload files** → drag in the event file → **Commit changes**.
   Then go back to the main folder of your repository, open the **events** folder again, upload **list.js** the same way (it replaces the old one) → **Commit changes**.
8. Wait 1–2 minutes and open your link.

Your setup form remembers what you typed on that device, so you can stop and continue later.

---

## Part 3: Change an event that already exists

1. Open **setup.html**.
2. Under **"Or change an event that already exists"**, choose the event and tap **Edit**. An **orange bar** confirms you are editing it.
3. Make your changes and tap **Download event file**.
4. On GitHub, open **events → Add file → Upload files**, drag the file in (it replaces the old one) → **Commit changes**.

You don't need to upload list.js when you are only editing.

---

## Part 4: The Google Form (ideas or RSVPs)

1. Create a form at forms.google.com. Suggested questions for each kind of event are in **PROMPTS.md**.
2. Tap **Send → link icon → Copy**. Paste that link into the **Idea form** section of the setup form.
3. Set **"Planning ends on"**. Before that date, the full form shows on the page. After it, a small **"Still have an idea?"** button stays, so people can keep sending ideas.
4. When answers come in, open the form's **Responses** tab. Type the **counts only** into the **Form results** section of the setup form (for example "Family Feud | 3").

---

## Part 5: Next year, or another event

You never rebuild anything. Open setup.html, tap **Copy of** your last event (or a starter), change the dates and details, download, upload. Old events still open at `yourlink/?event=their-page-name`.

---

## Common questions

**Does the page read the Google Form answers by itself?**
No. Create the form first (before or while you set up the page). When answers come in, read them in the form's Responses tab and type the counts into the setup form. The form link stays on the page, so people can keep sending ideas.

**How do I get list.js?**
It's a second button in the setup form, under "4. Make it the main page". The event file and list.js are two separate downloads.

**When do I need list.js?**
Only when you add a **new** event and want the main link to show it. When you only edit an event, you don't need it.

**Do photos and links go with the file?**
Yes. Links you paste, and photos you add with the **📷 Upload** button, are saved inside the event file. Upload that one file and they go with it.
(Another way, for many large photos: upload them into the **images** folder on GitHub and type the name, e.g. `images/beach.jpg`, into the photo box.)

**Can I change my holiday page into a birthday page?**
Yes, on the same website. Create a new Birthday event, download the birthday file **and** list.js, and upload both. The main link now shows the birthday. The holiday is still there at `yourlink/?event=holiday-2026`.

**I'm setting it up for someone who doesn't have a site yet. What do I give them?**
A full copy of this kit with **their** event inside and list.js pointing to it. They upload the whole folder to their own GitHub (Part 1) and they're live. Their copy has its own setup form, so they can make new events themselves later.

**I'm setting it up for someone who already has the kit.**
Send them only the new event file (and list.js if it should become their main page). They upload it to their **events** folder.

**In one line:** create the Google Form → fill the setup form → download (photos and links are inside) → upload to GitHub. For a new event that should become the main page, also upload list.js.

---

## Keep it private

The page is public: anyone with the link can see it. Put **counts and ideas** on the page.
**Never** put names next to answers, allergies or health details, money people gave, or phone numbers. Keep those in the form responses, which only you can see.

---

## If something looks wrong

- **The page says "Loading…" and nothing shows:** the last file you uploaded has a problem. On GitHub, open that file → **History** → open the version before → copy it back. Or open setup.html, open the file there, fix it and download again.
- **Your change isn't showing:** wait 2 minutes, then refresh the page. On a phone, close the tab and open the link again.
- **A button is missing:** its link is empty, or it doesn't start with `https://`.

---

## For organisers who set this up for clients

- In your repository's **Settings**, tick **Template repository**. For each client, tap **Use this template** to make them their own copy, then set up their event.
- A client who only needs one event doesn't need to touch anything. Send them the link.
- A client with several events can use setup.html themselves (Parts 2 and 3). If they'd rather not use GitHub, they can send you the downloaded file on WhatsApp and you upload it for them.
