# Live summit risk profile

Two pages for a live session:

- **`summit/screen.html`**: the big-screen scoreboard. Shows the live share and count of Slow, Moderate and Aggressive, a QR code for the audience, the average score and the score spread.
- **`summit/vote.html`**: what the audience opens on their phones (via the QR code). Nine questions, one per screen, EN/BM. Each person sees their own profile at the end, and their answer appears on the scoreboard within a second.

Questions, weights, bands (Slow 0–39, Moderate 40–69, Aggressive 70–100) and caps are the same as `risk-profile.html`, reworded to "you". They live in `summit/profile.js`.

## Try it now (no setup)

- Demo with fake answers streaming in: `summit/screen.html?demo`
- Rehearsal: with no database set, open `screen.html` and `vote.html` in two tabs of the same browser. Answers sync between those tabs only.

## Go live (one-time, about 10 minutes, free)

Answers from many phones need a shared database. This uses **Firebase Realtime Database** on the free Spark plan (no card needed). Phones only send one short request each, and only the scoreboard keeps a live connection, so a hall of several hundred people fits well inside the free limits.

1. Go to <https://console.firebase.google.com>, sign in with a Google account, **Add project** (any name, Analytics off).
2. In the left menu: **Build → Realtime Database → Create database**. Pick the location closest to the venue (e.g. Singapore `asia-southeast1`), choose **Start in locked mode**.
3. Open the **Rules** tab, replace everything with the contents of `summit/firebase-rules.json`, and press **Publish**. These rules let anyone add one answer and read results, but nobody can edit or delete answers.
4. Copy the database URL shown at the top of the **Data** tab (looks like `https://your-project-default-rtdb.asia-southeast1.firebasedatabase.app`).
5. Paste it into `summit/config.js` as `databaseURL`, commit to `main`.

No API key is needed. The pages talk to Firebase over its plain REST API.

## On the day

- Open `https://<your-site>/summit/screen.html?event=kl-2026` on the stage laptop and press **F** for fullscreen. Use a new `event` code for each session to start from zero; the QR code carries the same code to phones.
- Keys: **H** hide/reveal results (build suspense, then reveal), **L** English/Bahasa, **Q** hide/show the QR, **T** light/dark, **F** fullscreen. Move the mouse to see the buttons, including **Download CSV** of all answers.
- Link options: `?lang=ms` start in Bahasa, `?hide` start with results hidden, `?theme=light` for a bright room, `?noqr` hide the QR.
- If the venue Wi-Fi is weak, phones on mobile data work fine; the scoreboard reconnects by itself.

## Hosting

Any static host works. With GitHub Pages: repo **Settings → Pages → Deploy from branch → `main` / root**. The pages are then at `https://rizwanaxim.github.io/1m/summit/screen.html`.
