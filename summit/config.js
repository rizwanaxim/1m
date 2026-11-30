// Live summit settings. Edit this file, commit, and GitHub Pages serves the new value.
//
// databaseURL: your Firebase Realtime Database URL, for example
//   "https://my-summit-default-rtdb.asia-southeast1.firebasedatabase.app"
// Leave it empty to use rehearsal mode: answers only sync between tabs of one browser.
//
// defaultEvent: the event code used when the link has no ?event=... part.
// Use a new code for each session to start from zero (e.g. "kl-summit-am", "kl-summit-pm").
//
// voteURL: optional short link to show under the QR code (e.g. a bit.ly that points to vote.html).
// Leave empty to show the real link.
window.SUMMIT_CONFIG = {
  databaseURL: "",
  defaultEvent: "summit",
  title: { en: "What kind of investor is in the room?", ms: "Pelabur jenis apa dalam dewan ini?" },
  voteURL: ""
};
