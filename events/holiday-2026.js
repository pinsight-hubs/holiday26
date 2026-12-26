/* =====================================================================
   FAMILY & FRIENDS HOLIDAY 2026
   Edit the text between the quotes. Leave "" or [] to hide a part.
   Dates are "YYYY-MM-DD". The page works out countdown, "Today",
   "Done" and before/during/after on its own from these dates.
   ===================================================================== */
window.EVENT = {
  title: "Family & Friends",
  titleAccent: "Holiday",
  year: 2026,
  start: "2026-12-23",
  end:   "2026-12-29",
  dateLabel: "23 – 29 December 2026",
  intro: "Two home visits, Christmas together, one beach day and a lot of laughter.",
  heroImage: "images/hero.jpg",
  theme: { accent: "#ff7a59", gold: "#ffc94d", night: "#0f1a3a" },

  /* ---- Idea form: stays available the whole time ---- */
  form: {
    url: "https://docs.google.com/forms/d/e/1FAIpQLScss8PXjUnxkOibypdQsAcIyWLIYVEF2_qorQOB-K9zf3D6FA/viewform",
    closesOn: "2026-12-24",   // before this date the form shows in full on the page
    // after it, the results show and a small "Still have an idea?" button stays
  },
  feedbackFormUrl: "",        // optional "how was it?" form, shown after the event ends

  /* ---- Links ("" hides the button) ---- */
  links: {
    album:     "https://photos.app.goo.gl/nscRz1MB8ow12oQ9A",
    whatsapp:  "",
    videoCall: "",
    beach:     "",
    dance:     ""
  },

  /* ---- The plan ---- */
  days: [
    {from:"2026-12-23", to:"2026-12-23", label:"23 DEC", title:"Arrivals", place:"Home visit · Iyana-Ipaja, Lagos", icon:"home", color:"#ff7a59",
     items:["The get-together begins","Arrive anytime, settle in and catch up","Welcome drinks"]},
    {from:"2026-12-24", to:"2026-12-24", label:"24 DEC", title:"Arrivals + Christmas Eve", place:"Home visit · Iyana-Ipaja, Lagos", icon:"gift", color:"#e0424d",
     items:["Still welcoming arrivals","Rock, paper, scissors food challenge","Dinner and Christmas Eve together"]},
    {from:"2026-12-25", to:"2026-12-25", label:"25 DEC", title:"Christmas Day", place:"Home visit · Iyana-Ipaja, Lagos", icon:"tree", color:"#1b9e6b",
     items:["Stay in, with a lot of food","Christmas video calls with the people we miss","Who’s Most Likely To… and Family Feud","Charades and dice games in the evening"]},
    {from:"2026-12-26", to:"2026-12-27", label:"26 – 27 DEC", title:"On to Ifo", place:"Home visit · Ifo, Ogun State", icon:"car", color:"#7b4fd6",
     items:["Leave early on the 26th","Cinema outing (most requested)","2027 Circle: goals and prayer","Dance challenge practice"]},
    {from:"2026-12-28", to:"2026-12-28", label:"28 DEC", title:"Beach day", place:"Friends join us", icon:"wave", color:"#ffffff", highlight:true,
     items:["Leave early, back the same day","We bring our own food and snacks","Sandcastle contest, photo walk","Dance final take, sunset group photo"]},
    {from:"2026-12-29", to:"2026-12-29", label:"29 DEC", title:"See you soon", place:"Departures", icon:"bag", color:"#0e8fb0",
     items:["Last breakfast together","Final group photo","Safe trip home, everyone"]}
  ],

  /* ---- What the form told us (counts only, never names) ---- */
  results: {
    responses: 4,
    joining: [["At Iyana-Ipaja (23–25)",2],["At Ifo (26–27)",1],["By video call",1]],
    votes: [["Who’s Most Likely To…",3],["Our 2027 Circle",3],["Family Feud",2],["Photo walk",2],["Dance challenge",1],["Christmas Day outing",1]],
    wishesTitle: "Christmas Day wishes",
    wishes: ["Movies","Stay in, with a lot of food","An outing in Abule Egba","Time with family"],
    feel: ["Memorable","Memorable","Memorable","Affectionate","Therapeutic","Safe"],
    ideas: [
      {emoji:"🎬", text:"Cinema outing", note:"Suggested by 3 of you", url:""},
      {emoji:"✊", text:"Rock, paper, scissors food challenge", note:"A food twist on the classic", url:""},
      {emoji:"🎭", text:"Charades", note:"Act it out, no talking", url:""},
      {emoji:"🎲", text:"Dice games", note:"Quick and easy for everyone", url:""},
      {emoji:"📱", text:"Game idea from TikTok", note:"Shared in the form", url:"https://vt.tiktok.com/ZSGWJsVer/"},
      {emoji:"📱", text:"Another game idea from TikTok", note:"Shared in the form", url:"https://vt.tiktok.com/ZSGWJQJku/"},
      {emoji:"😂", text:"Tunde Perry skits", note:"Inspiration from TikTok", url:"https://www.tiktok.com/search?q=Tunde%20Perry"}
    ]
  },

  /* ---- Activities (sorted by votes when titles match the votes above) ---- */
  activities: [
    {emoji:"👉", title:"Who’s Most Likely To…", text:"Point at the person. No talking allowed.", bg:"linear-gradient(160deg,#7b4fd6,#3b2a7a)"},
    {emoji:"🙏", title:"Our 2027 Circle", text:"Share our goals for 2027, pray over them together and pick a buddy to cheer each other on.", bg:"linear-gradient(160deg,#1b9e6b,#0c6b4a)"},
    {emoji:"🎤", title:"Family Feud", text:"Nigerian edition. “Name something Nigerian mums say when you’re late…”", bg:"linear-gradient(160deg,#ff7a59,#e0424d)"},
    {emoji:"📸", title:"Photo walk", text:"A slow walk with our cameras out. Everyone gets their shot.", bg:"linear-gradient(160deg,#ff6fb0,#b0306f)"},
    {emoji:"💃", title:"Dance challenge", text:"Practice at Ifo, final take at the beach. One wide shot, all of us.", bg:"linear-gradient(160deg,#3b2a7a,#0f1a3a)"},
    {emoji:"🎬", title:"Cinema outing", text:"The most requested idea. Popcorn, a good film, all of us together.", bg:"linear-gradient(160deg,#e09a00,#b35a00)"},
    {emoji:"🎲", title:"Quick games", text:"Rock, paper, scissors food challenge, charades and dice games for in-between moments.", bg:"linear-gradient(160deg,#e0424d,#8c1d3a)"},
    {emoji:"🏖️", title:"Beach day", text:"Sandcastle contest, photo walk, the dance final take and a sunset group photo.", bg:"linear-gradient(160deg,#0e8fb0,#0a5f86)"}
  ],
  wear: "No matching outfits needed. Casual team wear we already own: <b>denim on denim</b> or <b>relaxed streetwear</b>.",

  /* ---- Pack / bring checklist (each person ticks on their own phone) ---- */
  checklist: ["Denim or streetwear outfit","Swimwear and a towel for the beach","Phone charger and power bank","Snacks or a dish to share (optional)","Your 2027 goals, written down","Sunscreen and a cap"],

  /* ---- Together cards ---- */
  together: {
    image: "images/together.jpg",
    title: "Together, in every way",
    text: "Little things that make this holiday ours, even for those who can’t be there.",
    cards: [
      {emoji:"🤝", title:"Chip in (optional)", text:"Thank you to everyone who offered to bring something or chip in. No pressure at all. You can still help with:",
       items:["Drinks, snacks or a dish","Beach day transport","Cooler, speaker, mats or a canopy","Any amount towards the beach day"], pill:"Only the organisers see what you shared"},
      {emoji:"🙏", title:"Our 2027 Circle", style:"green", text:"One evening together: we ask how everyone is really doing and share our goals for 2027.",
       items:["Each person shares 1–3 goals","We pray over them together, as one family","Everyone writes a kind wish for someone else","Pick a goal buddy and check in every few months"], pill:"Check-ins: March · June · September"},
      {emoji:"📞", title:"Love across the miles", text:"You named the people you want to hear from. We’ll ring them together, on speaker:", callButton:true,
       items:["<b>Christmas Day video call</b>, including those joining from afar","<b>“Call someone we miss” hour</b>","<b>A group “Merry Christmas” video</b> we record and send","<b>A voice note</b> from each of us for the kids at home"]}
    ]
  },

  /* ---- Memory storyboard ---- */
  storyboard: [
    ["Arrivals","The door opens, hugs on the doorstep. Film from inside.","home","#ff7a59","#fff1ea"],
    ["Christmas table","Food being served, hands passing plates, everyone at the table.","gift","#e0424d","#ffe9ea"],
    ["Game face","Reactions during the games. Catch the shouting and the laughter.","tree","#1b9e6b","#e6f7ef"],
    ["Road trip","Packing the car, singing on the way to Ifo.","car","#7b4fd6","#efe9ff"],
    ["Cinema night","Popcorn, tickets, everyone in a row before the film.","film","#e09a00","#fff6df"],
    ["Feet in the sand","Close-ups at the beach: footprints, sandcastles, the waves.","wave","#0e8fb0","#e5f6fb"],
    ["Golden hour","The dance take and the sunset group photo.","wave","#ff7a59","#fff1ea"],
    ["Goodbyes","Last hugs, waving at the car, the empty chairs after.","bag","#0e8fb0","#e5f6fb"]
  ],

  /* ---- Album tiles ---- */
  moments: [
    {label:"Arrivals",  photo:"images/arrivals.jpg",  album:""},
    {label:"Christmas", photo:"images/christmas.jpg", album:""},
    {label:"Ifo days",  photo:"images/ifo.jpg",       album:""},
    {label:"Beach day", photo:"images/beach.jpg",     album:""},
    {label:"Goodbyes",  photo:"images/goodbyes.jpg",  album:""}
  ],

  /* ---- Questions people always ask ---- */
  faq: [
    ["Do I have to come for all the days?","No. Come for the days that work for you. The plan shows where we are each day."],
    ["Do I need to pay?","No. Chipping in is optional, and only the organisers see what you offer."],
    ["I have an idea but the planning is over. Can I still share it?","Yes. Tap “Still have an idea?” and send it. We’ll fit it in if we can, or keep it for next year."],
    ["Where do I put my photos and videos?","In the shared album. Tap “Add your photos” at the top of the page."]
  ]
};
