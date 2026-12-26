/* =====================================================================
   NEW EVENT TEMPLATE: copy this file, rename it (e.g. birthday-2027.js),
   fill it in, then add it to events/list.js.
   Works for any event: holiday, birthday, wedding, reunion, retreat,
   church programme, class trip. Anything you leave "" or [] is hidden.
   Dates are "YYYY-MM-DD". Icons: home, gift, tree, car, wave, bag,
   film, star, heart, music.
   ===================================================================== */
window.EVENT = {
  title: "Event name",
  titleAccent: "Highlighted word",
  year: 2027,
  start: "2027-01-01",
  end:   "2027-01-01",
  dateLabel: "1 January 2027",
  intro: "One sentence that tells people what this is and why they should come.",
  heroImage: "images/hero.jpg",
  theme: { accent: "#ff7a59", gold: "#ffc94d", night: "#0f1a3a" },

  form: { url: "", closesOn: "" },      // Google Form link + last planning day
  feedbackFormUrl: "",                  // shown after the event ends

  links: { album: "", whatsapp: "", videoCall: "", beach: "", dance: "" },

  days: [
    {from:"2027-01-01", to:"2027-01-01", label:"1 JAN", title:"The day", place:"Venue, City", icon:"star", color:"#ff7a59",
     items:["First thing","Second thing","Third thing"]}
  ],

  results: { responses: 0, joining: [], votes: [], wishesTitle: "", wishes: [], feel: [], ideas: [] },

  activities: [
    {emoji:"🎉", title:"Activity name", text:"One line on what it is.", bg:"linear-gradient(160deg,#7b4fd6,#3b2a7a)"}
  ],
  wear: "",
  checklist: [],
  together: { image: "", title: "", text: "", cards: [] },
  storyboard: [],
  moments: [],
  faq: [
    ["Do I need to pay?","Answer here."]
  ]
};
