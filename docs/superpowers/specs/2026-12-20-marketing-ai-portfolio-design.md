# Design Spec: Sai Abishek G — Marketing AI Portfolio (GitHub Pages)

**Date:** 2026-12-20  
**Target Directory:** `c:\Users\SAIABISHAK\OneDrive\Desktop\Gemini\sai-abishek-portfolio\`  
**Target Deployment:** GitHub Pages (`jaibhairavicreation-alt.github.io` or dedicated personal GitHub Pages repo)

---

## 1. Intent & Why

Sai Abishek G is actively applying for **Marketing AI, Marketing Automation, AI Adoption, and Go-To-Market (GTM) Strategy** roles. Hiring managers, recruiters, and founders need to see—within 30 seconds on the landing page and in deep detail on individual case studies—that Sai is not a generic marketer who "uses ChatGPT," but a **5+ year B2B growth leader who builds production AI agents (n8n, Claude, Gemini API, RAG), runs quantitative AI strategy validation (1,000-customer Monte Carlo simulations), and ships measurable organic & paid growth**.

The site must double as:
1. A flagship **profile portfolio** linked from his resume, LinkedIn, and job applications.
2. A **shareable case-study library** where each case study has its own clean URL (e.g., `/case-studies/client-a-ai-gtm-simulation.html`) to drop directly into recruiter emails and interview follow-ups.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **Instant executive credibility:** Clear positioning (*AI Marketing & Automation | AI Adoption | GTM Strategy*), headline proof metrics (`3K → 700K+` LinkedIn growth in 6 months, `25+` B2B clients served, `+12.5 pp` simulated GTM conversion lift, `5+` years B2B growth), and direct contact/resume actions above the fold.
- **8 deep, real case studies** grounded in Sai's actual Google Drive & workspace deliverables, covering the full Marketing AI spectrum: AI simulation/validation, AI SaaS architecture, production n8n agents, organic growth, brand/GTM pitch decks, lead automation, performance funnels, and multi-city ABM.
- **Selected Video & Creative Showcase:** Present his campaign/product video work cleanly with category filtering and privacy-safe handling (support both direct Google Drive preview embeds and "Available on request" fallback for NDA-sensitive footage).
- **Zero-build GitHub Pages reliability:** Pure semantic HTML5, modern CSS3 (custom properties, CSS Grid/Flexbox), and lightweight vanilla JS—zero build failures, sub-second load, trivial to maintain directly on GitHub.
- **Bonus GitHub Profile `README.md`:** A crisp companion profile README (`GITHUB_PROFILE_README.md`) ready to paste into `<username>/<username>` pointing recruiters to the live portfolio and top case studies.

### Non-Goals
- No backend server, CMS, database, or contact-form server (use direct `mailto:`, LinkedIn, and copy-email buttons).
- No heavy frontend frameworks (React/Next.js/Tailwind build pipelines).
- No hosting raw 28–70 MB `.mp4` files inside the Git repo (GitHub Pages soft limits & slow loads).

### Anti-Goals (Failure Conditions)
- **ZERO Client Name or Customer Data Leaks (Hard Constraint):** No real client names, client founder names, client logos/seals, client URLs, client phone numbers, or client-specific confidential contact data may appear anywhere in HTML, CSS, JS, filenames, URL slugs, `<title>`, meta tags, alt text, or comments.
- **No generic "AI slop" look:** Avoid cliché purple-neon gradients, generic stock illustrations, or vague filler copy. Every number, workflow node, and strategy framework must come directly from Sai's real work.
- **No broken embeds:** Never embed a private Google Drive iframe without a graceful fallback/watch-link or clear visibility notice.

---

## 3. Privacy & Anonymization Mapping (Mandatory)

| Portfolio Label | URL Slug | Domain / Industry | Engagement Type |
| :--- | :--- | :--- | :--- |
| **Client A** | `case-studies/client-a-ai-gtm-simulation.html` | Boutique B2B Corporate Gifting Brand | Client Engagement (Anonymized) |
| **Own Product** | `case-studies/ai-social-media-manager-saas.html` | Chat-First AI Social Media Manager SaaS | Own Product Architecture |
| **Own AI Agent** | `case-studies/track-a-linkedin-ai-agent.html` | Automated LinkedIn Post Generator (n8n + Gemini) | Own AI Agent Build |
| **Client B** | `case-studies/client-b-linkedin-growth-700k.html` | Premier Technical University (Official LinkedIn) | Client Engagement (Anonymized) |
| **Client C** | `case-studies/client-c-healthcare-gtm-pitch.html` | Multilingual Chronic-Care HealthTech App | Client Engagement (Anonymized) |
| **Client D** | `case-studies/client-d-events-lead-automation.html` | Luxury Events & Corporate Exhibitions Firm | Client Engagement (Anonymized) |
| **Client E** | `case-studies/client-e-mba-performance-funnel.html` | National Technical Education Institute (MBA) | Client Engagement (Anonymized) |
| **Client F** | `case-studies/client-f-mobility-expansion-strategy.html` | Premium Corporate & Airport Mobility Brand | Client Engagement (Anonymized) |

- **Sai's own identity (Allowed):** `Sai Abishek G`, `saiabishek6@gmail.com`, `linkedin.com/in/sai-abishek`, `Chennai, India`, `JBC Marketing (Founder & Managing Director)`, prior full-time employers listed on his public resume (`Ecostel` as CMO, `Accenture` as Marketing Associate, `MSC Technology` as Business Analyst, `MBA — College of Engineering Guindy, Anna University`, `B.E. — Rajalakshmi Institute of Technology`, `AirTribe Generative AI Program`).
- **Client lists inside Experience bullets:** Replace named agency clients with industry descriptors (*"multi-specialty hospitals, national technical institutes, universities, and industry management associations"*).
- **Video Reel items:** Label strictly as **Client G (Consumer Electronics Retail — Festive Ad Film)**, **Client H (Healthcare Specialist — Personal Branding Reel)**, and **Client C (HealthTech App — Product Explainer & Subtitled Feature Reel)**. Because video files themselves may display client branding on screen, each video card includes a clean preview/request state with an easy config toggle in `assets/js/videos-config.js` so Sai can choose per-video whether to show a live Google Drive embed (once set to "Anyone with the link") or "Preview on Request (NDA-Protected)".

---

## 4. Approaches Considered

1. **Approach 1 (Selected): Bespoke Multi-Page Editorial Portfolio (`HTML / CSS / JS`) + Bonus GitHub Profile README**
   - *Pros:* Instant load, zero CI/build fragility on GitHub Pages, dedicated shareable URL for every case study, clean editorial design, easy future edits.
   - *Cons:* Shared header/footer markup repeated across static pages (mitigated via tiny vanilla JS layout helper or clean consistent HTML templates).
2. **Approach 2: Single-Page React App (`Vite + React + Tailwind`)**
   - *Pros:* Component reuse & interactive chart libraries.
   - *Cons:* Requires Node build + GitHub Actions deployment, SPA routing friction for direct case-study links, harder quick edits.
3. **Approach 3: GitHub Profile README + Markdown Repo**
   - *Pros:* Minimal effort.
   - *Cons:* Looks like a developer repo, poor visual hierarchy for marketing recruiters, no video/visual showcase.

---

## 5. Site Architecture & Visual Design

### File Structure & Pathing Rules
- **Strictly relative paths everywhere** (`assets/...` and `case-studies/...` from root; `../assets/...` and `../index.html` from `case-studies/`) so the site works identically on `<username>.github.io/`, `<username>.github.io/<repo-name>/`, and local browser previews without breaking CSS/JS or links.
- **Resume Action:** Above-the-fold "View Resume / Save PDF" links to a dedicated, print-optimized **`resume.html`** page (fully client-anonymized from Sai's Master Resume) with a one-click `window.print()` PDF button.
- **Video Reel Privacy Default:** All video showcase cards default to `mode: "nda"` (*"Preview Available on Request — NDA-Protected"*, opening a prefilled `mailto:saiabishek6@gmail.com` interview request). No private Google Drive file IDs or client-branded video embeds are exposed in public code by default; `assets/js/videos-config.js` lets Sai flip any individual video to `mode: "public"` with a Drive file ID whenever he wants to make a specific reel public.
- **Content Grounding:** All 8 case studies, metrics, architecture diagrams, and resume entries are authored directly from Sai's verified Master Resume and project deliverables already extracted from Google Drive and the local workspace—no placeholder filler.

```text
sai-abishek-portfolio/
├── index.html                                      # Flagship profile, KPIs, filterable 8 case studies, video reel, AI stack, experience, contact
├── resume.html                                     # Client-anonymized, print-to-PDF ready executive resume
├── GITHUB_PROFILE_README.md                        # Bonus copy-paste GitHub profile README
├── README.md                                       # Repo setup & GitHub Pages deploy instructions
├── assets/
│   ├── css/
│   │   └── styles.css                              # Editorial design system (tokens, typography, grid, case-study prose, print styles)
│   └── js/
│       ├── main.js                                 # Category filters, theme toggle (Light/Dark), copy-email, video modal/request, scroll-spy
│       └── videos-config.js                        # Easy per-video NDA-request vs. public embed toggle
└── case-studies/
    ├── client-a-ai-gtm-simulation.html             # 1,000-customer Monte Carlo sim + 6-layer AI council validation (with SVG charts/tables)
    ├── ai-social-media-manager-saas.html           # 4-workflow n8n architecture diagram + unit economics & LTV:CAC breakdown
    ├── track-a-linkedin-ai-agent.html              # 7-node n8n + Gemini Flash/2.5 Pro pipeline + JSON schema & 901ms benchmark
    ├── client-b-linkedin-growth-700k.html          # 3K → 700K+ growth playbook, impersonator cleanup, department templates
    ├── client-c-healthcare-gtm-pitch.html          # Brand system, TAM/SAM/SOM sizing (₹45K Cr / ₹23K Cr), ₹6 Cr seed GTM
    ├── client-d-events-lead-automation.html        # 90-day digital engine + 0% lead-leakage DM/WhatsApp automation
    ├── client-e-mba-performance-funnel.html        # 4-segment funnel, ₹35K lean budget, 10% enrollment-linked fee model
    └── client-f-mobility-expansion-strategy.html   # 3-city rollout (BLR/PNQ/BOM), LinkedIn ABM + Search + 2-Click Booking CRO
```

### Visual Direction ("Editorial Intelligence")
- **Aesthetic:** Clean, authoritative editorial layout inspired by modern AI research & strategy publications—warm off-white canvas (`#FAF9F6`) with deep ink (`#111318`), crisp hairline borders (`#E4E2DC`), muted slate secondary text (`#525866`), and restrained emerald/teal signal accent (`#0F766E`) + subtle warm amber highlight (`#B45309`) for metrics. Full **Dark Mode** toggle (`#0B0D12` canvas, `#F4F4F5` ink, `#2DD4BF` accent) saved to `localStorage`.
- **Typography:** Google Fonts pairing — `Fraunces` (or `Instrument Serif`) / `Plus Jakarta Sans` for sharp editorial authority + `JetBrains Mono` for metrics, JSON schemas, workflow nodes, and tags.
- **Interactive & Visual Craft:**
  - Filterable Case Study grid (`All`, `AI Systems & Agents`, `AI Strategy & GTM`, `Growth & Performance`).
  - Inline **SVG Architecture & Flow Diagrams** (7-node n8n LinkedIn agent, 4-workflow AI Social Media SaaS, 6-layer validation stack) and **SVG Data Visuals** (Variant A vs B vs C vs D conversion bar chart with 95% CI, Unit Economics margin ladder).
  - Clean **Sticky Table of Contents** & Next/Previous Case Study navigation on every case study page.
  - **One-click Copy Email** (`saiabishek6@gmail.com`) and **Print / Save as PDF** friendly resume/case study styling.

---

## 6. What's Left to the Builder

- Exact responsive breakpoints, subtle CSS hover/entrance transitions, accessible ARIA attributes for tabs/filters/modals, and mobile menu behavior.
- Exact SVG layout coordinates for the architecture diagrams and simulation charts.
- Automated privacy audit verification (grep across the entire `sai-abishek-portfolio/` tree ensuring zero occurrences of any real client name or customer PII).
