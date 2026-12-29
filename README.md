# Gene David Mendoza — Pre-Med Portfolio (Outline & Starter)

A clean, lightweight portfolio outline and static site template for an aspiring physician interested in **neurology**, **neurosurgery**, and **thoracic surgery**.

> **Status:** Draft template (private while certifications and updated clinical/LinkedIn details are in progress).  
> No build step required—plain HTML, CSS, and JavaScript, ready for GitHub Pages whenever you decide to make it public.

---

## Quick Start: Updating Your Portfolio

All personal details live in one file: **[`data/profile.js`](data/profile.js)**.

When your certifications and updated LinkedIn are ready:
1. Open `data/profile.js` and replace each `[ADD: ...]` placeholder with your real details.
2. Add your headshot (e.g., `assets/headshot.jpg`) and set `headshot` in `data/profile.js`.
3. Add your resume/CV PDF (e.g., `assets/cv.pdf`) and set `cvUrl` in `data/profile.js`.
4. Leave any section array empty (or omit sensitive items) if you aren't ready to publish it yet.
5. Preview locally:
   ```bash
   python3 -m http.server 8000
   ```
   Open `http://localhost:8000`.

### Going Live Later (GitHub Pages)
1. Review `data/profile.js` to confirm no private phone numbers, addresses, or license IDs are included.
2. Switch repository visibility from **Private** to **Public** (Settings → General → Danger Zone).
3. Enable GitHub Pages (Settings → Pages → Deploy from branch `main`, folder `/ (root)`).

---

## 8-Section Portfolio Outline

1. **Hero** — Name, pre-med/educator identity, concise specialty-curiosity headline, headshot slot, and primary links (Credentials, Projects, LinkedIn, CV).
2. **At-a-Glance Snapshot** — 4 quick cards: Education, Interests, Clinical Hours, Certifications.
3. **About & Coursework** — Brief narrative connecting anatomy, biochemistry, teaching, and service, alongside key science courses (`BIO 460`, `CHEM 481`, `CHEM 352`, `CHEM 106`, `BIO 181`).
4. **Certifications & Training** — Structured cards for upcoming credentials (title, issuer, issue/expiration date, status).
5. **Clinical Exposure, Shadowing & Research** — Chronological, HIPAA-safe summaries of direct patient care, shadowing (neurology/neurosurgery/thoracic), and lab/poster work.
6. **Featured Projects** — Pre-filled with verified GitHub projects:
   - [Margin Notes](https://github.com/mgenedavid/byui-science-study-hub) — Open-access BYU-Idaho BIO/CHEM study hub
   - [BYUI Pre-Med Course Guide](https://github.com/mgenedavid/BYUI-premed-guide) — 53-course guide and semester planner
7. **Teaching, Tutoring & Community Service** — 1-on-1 science tutoring, TA/mentoring roles, and non-clinical volunteering.
8. **Connect** — Public email, LinkedIn, GitHub, and availability for shadowing, research collaborations, or mentorship.

---

## Launch Checklist

- [ ] Export updated LinkedIn PDF / resume text
- [ ] Confirm degree, major, minor, and expected graduation date
- [ ] Add clean neutral-background headshot (`assets/headshot.jpg`)
- [ ] Add newly earned certifications (name, issuer, dates — keep private ID numbers off the web)
- [ ] Add clinical roles and approximate hours
- [ ] Add physician shadowing (specialty, setting, hours — strictly HIPAA-safe)
- [ ] Add lab/research experience, posters, or swap for leadership roles
- [ ] Quantify tutoring and non-clinical volunteering
- [ ] Export matching 1–2 page CV PDF (`assets/cv.pdf`)
- [ ] Double-check contact info before making the repo public

---

## Positioning Note

Frame specific specialty interests (*neurology*, *neurosurgery*, *thoracic surgery*) as informed areas of curiosity rather than fixed decisions. Emphasize the common thread: deep 3D anatomical reasoning, physiological precision, calm focus, and service to patients and peers.
