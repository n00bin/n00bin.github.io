// The only file to edit when something changes. Empty links show as "opening soon".
const SITE = {
  // Goes through Google's account picker: the plain group link tells non-members "You don't have permission", its About page does not.
  groupUrl: "https://accounts.google.com/AccountChooser?continue=https%3A%2F%2Fgroups.google.com%2Fg%2Fn00bin-app-testers%2Fabout",
  feedbackUrl: "https://docs.google.com/forms/d/e/1FAIpQLSewIrI5rEwhpLNhsLa17uPSTXc_A9fbWfjn6HPVjLgPj_6L2A/viewform",
  // /ideas/ sends people here. Apps link to /ideas/, so if the form ever changes, change it here and no app needs an update.
  ideasUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfZwT9qUb3evlugKWUe8uKY-iAbYXIA1Xb-SAxd0Y9MzjDV3g/viewform",
  contact: "n00binhard@gmail.com",
  youtube: "https://www.youtube.com/@N00binHard"
};
// Headings on the page, in this order. A heading shows only when an app uses it; a new one can be added here any time.
const CATEGORIES = ["Education", "Health & fitness", "Games", "Entertainment", "Utilities"];
// status: "soon" = test not started, "open" = testers wanted now, "live" = on the Play Store.
// testUrl: Play Console > Closed testing > Testers > "Copy link" (shown only once the test is published).
const APPS = [
  { id: "wordami", name: "Wordami", category: "Education", kind: "Language learning", status: "open", testUrl: "https://play.google.com/apps/testing/com.n00bin.wordami",
    text: "Learn a language in little lessons, with listening and speaking practice and a parrot called Ami.",
    tryThis: ["Finish two lessons", "Do one speaking practice", "Come back on a second day"] },
  { id: "forge", name: "FORGE", category: "Health & fitness", kind: "Workout tracker", status: "open", testUrl: "https://play.google.com/apps/testing/com.n00bin.forgeworkout",
    text: "Log your lifts and runs, follow a program and watch your numbers climb.",
    tryThis: ["Log one workout", "Track a run or a walk", "Look at your progress charts"] },
  { id: "glasswright", name: "The Glasswright", category: "Games", kind: "Idle crew game", status: "open", testUrl: "https://play.google.com/apps/testing/com.N00binNetwork.HackerCollective",
    text: "Build a hacker crew, run the neon city, and outplay the eye that never blinks. No ads, no account.",
    tryThis: ["Hire a crew and send them on jobs", "Leave it, then read the night report", "Fit one cyberware mod"] },
  { id: "bingewatcher", name: "Binge Watcher", category: "Entertainment", kind: "Movie, TV and anime tracker", status: "live",
    storeUrl: "https://play.google.com/store/apps/details?id=com.onrender.watchwise_kmo5.twa",
    text: "Keep track of what you've watched and what's next, with picks based on your own ratings.", tryThis: [] }
];
