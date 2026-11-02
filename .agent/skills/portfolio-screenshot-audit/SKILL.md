---
name: portfolio-screenshot-audit
description: Captures high-resolution responsive visual screenshots of Eugene F. Flores II's portfolio website across desktop, laptop, tablet, and mobile viewports to inspect offsets, visual hierarchy, vertical rhythm, and UI layout issues.
---

# Portfolio Screenshot & Visual Audit Skill

This skill provides an automated workflow to take visual snapshots of `index.html` across multiple screen viewports (desktop, laptop, tablet, mobile), enabling agents and reviewers to diagnose spacing anomalies, misalignment, line wraps, typography collision, and visual offset issues without guessing.

---

## 1. When to Use This Skill

Activate this skill when:
- The user reports that the design looks "off", unbalanced, misaligned, or cramped.
- Reviewing visual changes to CSS layouts (`styles.css`), hero grid, card alignments, or navigation bar.
- Performing a visual UI design review with Gemini 4 Argon (`pro`) to inspect actual pixel-rendered snapshots.
- Checking responsive breakpoints (1440px desktop, 1024px laptop, 768px tablet, 390px mobile).

---

## 2. Running Screenshot Captures

The skill bundles a ready-to-run Playwright automation script leveraging the local Google Chrome installation:

```powershell
python ".agent/skills/portfolio-screenshot-audit/scripts/capture_screenshots.py"
```

### Captured Snapshots Directory
The screenshots are automatically generated inside `.screenshots/`:
* `desktop_full.png` — Full-page render at 1440x900
* `desktop_hero.png` — Above-the-fold viewport at 1440x900
* `laptop_hero.png` — Above-the-fold viewport at 1024x768
* `tablet_full.png` — Full-page render at 768x1024
* `mobile_full.png` — Full-page render at 390x844
* `mobile_hero.png` — Above-the-fold viewport on mobile (iPhone 14/15 size)

---

## 3. Visual Audit Checklist

When analyzing the captured snapshots, inspect the following design dimensions:

### A. Above-the-Fold & Hero Balance
1. **Vertical Centering & Line Heights:** Check if the headline (`display hero-title`), availability pill, and role carousel are vertically balanced relative to the project carousel card on the right.
2. **Availability Pill Alignment:** Verify that the pill margin does not push the eyebrow or headline too far down below the fold.
3. **CTA Button Grouping:** Verify equal gap spacing (12px), uniform heights (44px min-height), and clean wrapping behavior.

### B. Sticky Header & Offset Clearance
1. **Scroll Margin Offset:** Ensure `scroll-padding-top` matches or exceeds the sticky header height so section ruled lines and headings are never covered.
2. **Header Transparency & Blur:** Confirm that content scrolling beneath the frosted header is softly diffused without causing visual clutter behind navigation text.

### C. Project Cards & Grid Alignment
1. **Spotlight Card Heights:** Compare the heights of Card 1 (*Fruited to Fight*) and Card 2 (*Langit Lupa*). Verify uniform card-body padding and alignment of action links.
2. **Compact Projects 3-Card Balance:** Check that the compact cards (`M2VEX`, `Fruited to Return`, `Michelle`) span the container evenly without orphaned cards or uneven gaps.
3. **Image Aspect Ratios:** Confirm that card artwork is not stretched, pixelated, or overflowing its card boundary.

### D. Typography & Spacing Rhythm
1. **Font Hierarchy:** Inspect font size jumps between display headers (`clamp()`), metadata (`JetBrains Mono`), and body copy (`Space Grotesk`).
2. **Whitespace Ratios:** Verify section padding (`padding-block: 64px 76px`) creates clear separation without creating cavernous dead zones.
