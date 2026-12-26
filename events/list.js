/* =====================================================================
   YOUR EVENTS
   - "current" is the event the main link opens.
   - To add a new event: copy events/_template.js, rename it (e.g.
     holiday-2027.js), fill it in, then add one line to "list" below.
   - Any event opens with:  yoursite/?event=holiday-2027
   - "archive" holds older versions kept exactly as they were.
   ===================================================================== */
window.EVENTS = {
  current: "holiday-2026",
  /* Setup page passcode. Set it from the setup page (section 5), then upload the list.js it gives you.
     Empty "" means no passcode. */
  lock: "",
  /* A small, quiet link to the setup page at the very bottom of event pages.
     showSetupLink: true shows it, false hides it.
     setupLinkText: what the link looks like. "✦" is a small star only you will know about.
     You can use any word or symbol, e.g. "·" or "Organiser setup". */
  showSetupLink: true,
  setupLinkText: "✦",
  list: [
    { id: "holiday-2026", name: "Family & Friends Holiday 2026", dates: "23–29 Dec 2026" }
  ],
  /* Starter events used by the setup page. They also open with ?event=demo-birthday */
  demos: [
    { id: "demo-birthday", name: "Birthday starter" },
    { id: "demo-wedding",  name: "Wedding starter" },
    { id: "demo-church",   name: "Church or community programme starter" }
  ],
  archive: [
    { name: "Holiday 2026 · planning page (original)", url: "archive/holiday-2026-planning/" }
  ]
};
