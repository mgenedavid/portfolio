# Gene David Mendoza — Pre-Medical Portfolio

Portfolio repository for **Gene David Mendoza**, a Biomedical Science student at Brigham Young University–Idaho preparing for a career in medicine (interested in **neurology**, **neurosurgery**, and **thoracic surgery**).

> **Status:** Private draft populated with verified LinkedIn and planning-table details. Ready to review, refine, and publish via GitHub Pages once remaining details and upcoming 2027 credentials are complete.

---

## Sections Included

1. **Hero** — Identity, headline, specialty interests, headshot slot, and quick links (LinkedIn, CV PDF).
2. **At-a-Glance Snapshot** — Education, clinical focus, languages (Spanish, English, Portuguese), and certification summary.
3. **About, Education, Languages & Skills** — B.S. Biomedical Sciences (Chemistry minor) at BYU-Idaho, Associate’s Degree at BYU–Pathway Worldwide, trilingual proficiency, and core competencies.
4. **Certifications & Training** — Active (**BLS**, **QPR Gatekeeper**, **HAZMAT**, **ICS-100**) and pending (**EMT Certification**, target 2027).
5. **Experience** — Research Assistant (Parkinson’s disease & neural regeneration), Physician Shadowing `[ADD details]`, Student Mentor (40 incoming students), STEM Student Tutor, Executive Assistant, Development Team Lead, and Administrative Assistant.
6. **Projects & Creative Work** — **BYUI Pre-Med Course Guide** (with Bro. Felts), **Margin Notes** (STEM study hub), and **Book Writing / Manuscript**.
7. **Service & Volunteering** — Depot Manager (Rexburg Free Clinic / food bank) and Full-Time Missionary service (Lima, Peru).
8. **Upcoming Milestones — 2027** — Separate roadmap section keeping planned goals clearly distinguished from current credentials (neuroimaging course, biochemistry research, EMT exam/clinical experience, MCAT prep, website launches, depression/anxiety support volunteering, manuscript completion).

---

## Quick Edits

All content lives in **[`data/profile.js`](data/profile.js)** — edit that single file to update the entire site.

### Items to Double-Check Before Making Public
- [ ] Confirm exact compound name in the Parkinson’s disease research assistant bullet
- [ ] Add **HAZMAT** and **ICS-100** issuing organizations and dates
- [ ] Add **physician shadowing** specialty(ies), setting, and hours (HIPAA-safe, no patient identifiers)
- [ ] Confirm **Development Team Lead** dates (overlapping slightly with mission dates on LinkedIn)
- [ ] Confirm preferred volunteering label (**Rexburg Free Clinic** vs. food bank)
- [ ] Add book project title/summary when ready to share publicly
- [ ] Add high-res headshot (`assets/headshot.jpg`) and CV PDF (`assets/cv.pdf`)
- [ ] Add preferred public contact email in `data/profile.js`
- [ ] Update **EMT**, **MCAT**, and **2027** items as completed

---

## Run Locally & Publish Later

Serve locally over HTTP (required for ES modules):
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000`.

When ready to publish via **GitHub Pages**:
1. Review `data/profile.js` to ensure no private IDs or personal contact info you don't want public.
2. Change visibility from **Private** to **Public** (Settings → General → Danger Zone).
3. Enable **Settings → Pages → Deploy from branch `main` / `/ (root)`**.
