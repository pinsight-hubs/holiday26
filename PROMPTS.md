# AI prompts for the Event Page Kit

Copy a prompt, fill in the parts in [brackets], and paste it into ChatGPT, Claude or any AI assistant.
Then copy the answers into the boxes of setup.html.

---

## 1. Plan the event and fill every box of the setup form

```
Act as an experienced event planner in [city, country] who plans warm, well-organised events for families and communities.

I'm setting up a one-page event website. Write the content for each box below. Keep the language simple and friendly. Do not invent prices, phone numbers, addresses or people's names; write [to confirm] where I need to add a real detail.

EVENT
- Type: [birthday / wedding / family holiday / reunion / church programme / other]
- Who it's for: [names]
- Dates: [first day] to [last day]
- Places: [venues or homes, with the day for each]
- Guests: [roughly how many, and who: family, friends, colleagues]
- Budget level: [simple / moderate / generous]
- The feeling we want: [e.g. relaxed, joyful, prayerful, memorable]
- Must-haves: [anything already decided]

GIVE ME, UNDER THESE HEADINGS:
1. Basics: event name, one highlighted word, date as people should read it, a one-line welcome (under 20 words).
2. Colours: three colours as hex codes (main, highlight, dark) that suit the mood.
3. The plan: one card per day or stop, each with a short date label (e.g. 23 DEC), title, place, and 3–5 things that happen (one per line).
4. Activities: 4–6 activities, each with an emoji, a name and one line about it.
5. What to wear: one or two sentences.
6. Pack and bring: 5–8 items, one per line.
7. Questions people will ask: 4–6 questions with short answers.
8. Together cards (optional): up to 3 cards (e.g. chip in, prayer, calling people who can't come), each with an emoji, title, short text and 3–4 points.
9. Memory storyboard: 5–8 shots to film or photograph, each with a title and one line on what to capture.

Format everything so I can copy it straight into a form. No introduction or closing remarks.
```

---

## 2. Write the Google Form questions

```
Act as an event organiser writing a short, friendly Google Form for guests of a [type of event] on [dates].

The form should help me: [collect RSVPs / gather activity ideas / plan food / collect wishes for the celebrant — choose what applies].

Write 7–10 questions. For each one, give:
- the question, in simple words
- the answer type (short answer, paragraph, multiple choice, checkboxes or dropdown)
- the options, if it's a choice question
- whether it's required

Rules: keep it under 3 minutes to fill. Ask for names only once. Include one optional question about food allergies or anything we should know. Put the fun questions last. No introduction or closing remarks.
```

**Ready-made question sets:**

- **Birthday:** Your name · Will you come? · Bringing anyone? · A song you'd love to hear · A wish or message for the celebrant · Anything we should know about food?
- **Wedding:** Your full name · Will you attend? (engagement / wedding / both / can't make it) · How many with you? · Bride's side, groom's side or friend? · Anything we should know about food? · A song for the dance floor · A prayer or advice for the couple
- **Family holiday / reunion:** Your name · Which days will you join? · Which activities are you most excited about? · Your idea · A link for your idea · What can you bring or help with? · Who should we call that can't be with us? · Anything we should know? · One word for how you want it to feel
- **Church / community programme:** Your name · Which days will you attend? · Which sessions interest you most? · Would you like to take part (sing, speak, perform, volunteer)? · A question for the speakers · Anything we should know?

---

## 3. Turn form answers into results (counts only)

Download your form responses (Responses → three dots → **Download responses (.csv)**), then:

```
Act as a careful data assistant. I'm attaching my Google Form responses as a CSV file.

Give me ONLY counts, never names, in this exact format so I can paste it into my event page:

1. Number of responses: [number]
2. Who's joining (one per line, "label | number"), based on the column "[name of the attendance column]"
3. Votes per activity (one per line, "activity | number"), from the column "[name of the activities column]". Count each activity a person ticked.
4. How people want it to feel: list each word given, one per line (repeat words that were given more than once).
5. Ideas: a short list of the distinct ideas people suggested, merging duplicates, each under 8 words, with how many people suggested it.
6. Anything the organiser should know privately (allergies, accessibility needs): list these separately and mark them PRIVATE. Do not put names on the public lists.

Check your counts twice. If an answer is unclear, list it under "Unclear" instead of guessing.
```

---

## 4. Write the WhatsApp message to share the page

```
Write a short, warm WhatsApp message (under 60 words) inviting [who] to open our event page for [event name] on [dates]. Mention that they can see the plan, share ideas and add photos. End with the link: [your link]. Use one or two emojis, not more.
```
