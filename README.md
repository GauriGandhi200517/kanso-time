# 🌿 Kanso Time (簡素)

> **Focus on less. Make room for what matters.**

Kanso Time is a minimalist, Japanese-inspired **Zen focus timer and timeboxing workspace** created by **Gauri Gandhi**. It combines a calm visual identity with practical daily planning and transparent browser runtime metrics, without accounts, paid APIs or external media.

🌐 **Live app:** https://gaurigandhi200517.github.io/kanso-time/

## ✨ Features

- **Zen Focus Timer:** 25-minute focus, 5-minute short break, 15-minute long break, or a custom 1–180 minute focus or break. Animated SVG progress, pause/resume/reset, completion feedback and optional soft cue.
- **Daily Intention & Clock:** A live local date and time, plus a new original motivational / anti-procrastination quote each calendar day. The quote remains stable for the day and rotates automatically at midnight. No third-party quote API.
- **Kanso Task Flow:** Rule of 3 priorities per local calendar day, with editable titles and check-off progress.
- **Festival Calendar:** Navigate months and years, jump to today, filter major Indian and international festivals, and see date details with source links. Covers curated fixed annual observances and verified movable dates for 2026–27; other years show fixed-date entries only. Not an exhaustive public-holiday list. Regional traditions and moon-sighting dates can vary.
- **Visual Timeboxing:** A 24-hour visual daytime track with editable same-day timeboxes, conflict checks, chronological sorting and focus/life/rest categories.
- **Ambient Soundscapes:** Four nonmusical procedural environmental sound textures — rain, ocean, bamboo rustle and brownian noise — synthesized in Web Audio, with mute, stop and volume controls. Starts only after a user gesture.
- **Live Runtime Inspector:** Approximate animation FPS, DOM element count, JavaScript heap usage where the browser exposes it, and the actual AudioContext state.
- **Wabi-Sabi Themes:** Six selectable palettes — Light Sand, Dark Zen, Matcha Forest, Sakura Blossom, Ocean Blue and Lavender Mist — in a keyboard-friendly swatch picker. The chosen theme is remembered locally. Responsive layouts and reduced-motion support.

## 🛠 Tech stack

Semantic HTML5 · CSS variables & grid · Vanilla JavaScript · SVG · Web Audio API · localStorage · Node.js built-in test runner · GitHub Pages.

## 🚀 Run locally

No dependencies or API keys are required. From this repository:

```bash
npm test
npm start
```

Open http://localhost:8000/. The public repository serves these files from its root.

## 🧪 Implementation details

- The timer calculates remaining time from a wall-clock deadline rather than assuming an interval fires at a precise rate. A completed focus session credits its scheduled minutes to the local date on which it finished, once per settlement. Paused or reset sessions do not count as completed.
- Task and schedule records are scoped to the local calendar day. A timebox cannot overlap another timebox or cross midnight. The three-priority limit is enforced and no server is involved.
- Timer completion is reconciled on reopening and browser visibility changes. Audio cues cannot fire while the browser is closed or if audio is blocked/suspended.
- The inspector is a lightweight in-app runtime monitor. It is **not** Chrome DevTools or an official Core Web Vitals measurement suite; heap metrics are nonstandard and may be unavailable.
- Audio is synthesized as filtered environmental noise, not music or recordings. The selected sound is not resumed automatically after a page reload.

## 📁 Structure

```
index.html       — semantic dashboard
styles.css       — responsive six-palette design
engine.js        — pure timer, date, schedule and validation logic
festivals.js     — curated sourced celebrations and pure calendar logic
calendar.js      — interactive month view and festival agenda
app.js           — app interaction, persistence, procedural sound and metrics
icon.svg         — original open-orbit clock mark
test.cjs         — automated logic tests
package.json     — local development scripts
README.md        — project documentation
```

The companion Site uses the same static assets under `dist/`.

## 📅 Festival date sources

The calendar bundles curated dates, no external API. See the in-app Calendar coverage & date sources and each festival’s source links, including Indian government calendars, UN observances, official national holiday calendars and religious heritage sources. Fixed dates are actual celebrations rather than substitute days off. Movable dates are only included for 2026 and 2027. Multiple entries on one date are intentional. Jewish holiday entries mark the first evening of observance; lunar dates are indicative.

## 🔒 Privacy and limitations

All tasks, timeboxes, theme, timer and focus statistics are stored in your browser's localStorage. They are not sent to a backend. Data is specific to this browser and origin and may disappear when browser storage is cleared, disabled or unavailable. The content-security policy blocks external network connections; the host can still process ordinary asset requests. No account or syncing service is provided.

## 👩‍💻 Creator

**Gauri Gandhi** — AI & ML engineering student and developer.

*Designed with the spirit of kanso: simplicity, clarity, and enough.*
