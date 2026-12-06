# KBD Classes (`kbdclasses.com`) — Design System & Product Specification

## 1. Brand Identity
* **Brand Name:** KBD Classes
* **Domain:** `kbdclasses.com`
* **Official YouTube:** `https://www.youtube.com/@kbdclasses`
* **Core Pillars:** Brain Science | Abacus | Vedic Maths
* **Logo Taglines:**
  * Primary Ribbon: *"Learn Today, Lead Tomorrow."*
  * Supporting Mottos: *"Think Smart, Learn Better"* · *"Grow Bright, Achieve More"*
* **Target Audience:** School students (Classes 1–10 / Ages 5–16) and their parents seeking sharper calculation speed, stronger concentration, exam confidence, and whole-brain cognitive growth.

---

## 2. Visual Direction & Aesthetic Philosophy
**"Academic Prestige Meets Playful Cognitive Discovery"**

Rather than using cluttered, discount-banner ed-tech templates, KBD Classes combines:
* **Warm Academic Clarity:** Soft parchment-ivory canvas (`#FAF8F2`) and crisp white cards (`#FFFFFF`) that reduce eye strain for parents and students.
* **Royal Sapphire Authority:** Deep navy (`#081C4D`, `#0F2A6B`) drawn directly from the KBD crest for high-contrast headings, trust anchors, and dark showcase bands.
* **Radiant Gold Energy:** Warm amber-gold (`#F59E0B`, `#FBBF24`, `#D97706`) drawn from the glowing brain & ribbon in the logo—used intentionally for CTAs, achievement highlights, and interactive bead/number accents.
* **Crimson Spark Accent:** Subtle crimson (`#DC2626`) inspired by the logo's underline swooshes for "Live" indicators, speed-challenge badges, and interactive focus cues.

---

## 3. Color Tokens (Tailwind CSS v4 `@theme`)
* `--color-navy-950`: `#051336` (deep footer & hero dark cards)
* `--color-navy-900`: `#081C4D` (primary dark surface & brand ink)
* `--color-navy-800`: `#0F2A6B` (primary buttons & gradient stops)
* `--color-navy-700`: `#1D3E8F` (hover states & subtle borders on dark)
* `--color-gold-600`: `#D97706` (accessible gold text on light backgrounds)
* `--color-gold-500`: `#F59E0B` (primary accent CTAs & active highlights)
* `--color-gold-400`: `#FBBF24` (bright highlights on dark navy)
* `--color-gold-100`: `#FEF3C7` (soft warm tint badges)
* `--color-crimson-500`: `#DC2626` (subtle swoosh accents & live timer)
* `--color-surface`: `#FAF8F2` (primary warm ivory page canvas)
* `--color-surface-alt`: `#F1EFE6` (alternating section background)
* `--color-ink`: `#0F172A` (high-contrast body headings)
* `--color-ink-muted`: `#475569` (readable secondary copy)

---

## 4. Typography & Hierarchy
* **Display Font:** `Plus Jakarta Sans` (700/800 weight, tight tracking `-0.02em`, `text-wrap: balance`)
* **Body Font:** `Inter` (400/500/600 weight, comfortable `1.6` line-height)
* **Numeric / Calculation Font:** `Space Grotesk` with `font-variant-numeric: tabular-nums` so columns of figures, timers, and Vedic Maths steps never jitter.
* **Formatting Rules:** Real typographic ellipses (`…`), curly quotes (`“ ”`), and crisp numeral alignment.

---

## 5. Signature Differentiators (Superior to Generic Tuition Sites)
1. **Interactive Abacus & Vedic Maths Lab:** Live Soroban bead playground + Traditional vs. Vedic Sutra step-by-step speed visualizer right on the homepage and `/lab`.
2. **Smart 3-Step Track Recommender:** Matches student grade (Class 1–10) and learning goal (Speed, Focus, School Marks, Olympiad) to the right KBD program and pre-fills the demo form.
3. **Sample Parent Growth Report Preview:** Visual dashboard preview showing how parents track calculation speed, accuracy, memory/focus milestones, and monthly PTMs.
4. **Authentic `@kbdclasses` YouTube Showcase:** Categorized lessons (Abacus, Vedic Maths Shortcuts, NCERT/CBSE Class 8–10 Maths) linking parents directly to real teaching videos.
5. **Accessible, Fast Static-First Astro Architecture:** Semantic HTML, visible `:focus-visible` rings, `prefers-reduced-motion` support, mobile-first layout, and zero-bloat performance.
