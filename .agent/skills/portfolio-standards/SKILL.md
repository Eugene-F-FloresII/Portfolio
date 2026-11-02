---
name: portfolio-standards
description: Comprehensive standards and conversion principles for developing, maintaining, and enhancing Eugene F. Flores II's Game Developer & Gameplay Programmer portfolio website. Use whenever updating index.html, styles.css, animations, project case studies, or portfolio copy to ensure maximum recruiter conversion, flawless accessibility, and elite technical credibility.
---

# Portfolio Website Standards & Conversion Blueprint

This skill governs the structure, copywriting, technical performance, and conversion design for Eugene F. Flores II's game development portfolio website (`C:\Users\MY PC\Portfolio Website`).

Strict adherence to these standards ensures the portfolio passes recruiter screening in 5 seconds and converts visitors into job interviews and freelance contracts.

---

## 1. The 5-Second Hero Section ("Why Hire Me")

Recruiters and hiring managers spend an average of **5 to 10 seconds** evaluating a portfolio before deciding whether to read or bounce. The hero section must deliver instant clarity without requiring a single scroll.

### Mandatory Above-The-Fold Elements
1. **Exact Professional Title:**
   * `Eugene F. Flores II — Game Developer & Gameplay Programmer` (Primary: Unity C#; Secondary: Godot C# & GDScript).
   * **DO NOT** use generic or cliché titles (e.g., *"Passionate Coder"*, *"Code Ninja"*, *"Digital Creator"*).
2. **Current Availability & Location Pill:**
   * Clear status badge: `● Available for Full-Time Roles & Contracts (Remote / Hybrid)` with location context (`Davao City / Philippines`).
3. **Positioned Value Proposition ("Why Hire Eugene"):**
   * Must communicate specialization, architecture maturity, and tangible outcomes:
   * *Formula:* `[Target Role] + [Core Engine/Architecture Patterns] + [Commercial/Award-Winning Proof]`.
   * *Example:* *"I craft responsive, satisfying gameplay systems and clean architectures in Unity and Godot. Co-developer on a commercial Steam release, solo client lead, and 2nd Place Pixel Forge Jam winner."*
4. **Immediate Dual Conversion CTAs:**
   * **Primary Action:** Direct anchor jump to flagship work (`[See Selected Work ↓]`).
   * **Secondary Action:** Direct resume download (`[Download Résumé (PDF)]`) and frictionless contact (`[Email Eugene]`).

---

## 2. Information Architecture & Section Hierarchy

The portfolio follows an intentional sequential funnel optimized for rapid recruiter scanning:

```
[Sticky Header: Brand Title | Selected Work | All Projects | Experience | Recognition | About | Resume CTA]
       │
       ▼
[1. Hero Section: 5-Second Positioning + Availability Pill + Hero Highlights + Dual CTAs]
       │
       ▼
[2. Selected Work / Flagship Case Studies: Top 2-3 deep-dives with STAR-Impact data & playable links]
       │
       ▼
[3. All Projects Directory: Tag-filtered grid (All, Unity, Godot, Game Jams, Professional)]
       │
       ▼
[4. Professional Experience: Split-column commercial client work vs. jam releases & gameplay tools]
       │
       ▼
[5. Recognition & Social Proof: Pixel Forge Jam 2026 Certificate + Upwork client contract receipts]
       │
       ▼
[6. Skills & Architecture in Context: 6 modular domains; NO arbitrary percentage bars]
       │
       ▼
[7. About Me & Engineering Philosophy: Concise background, photo, education (Mapúa MCM)]
       │
       ▼
[8. Conversion Footer: Direct email (with 1-click copy), LinkedIn, GitHub, itch.io, Resume]
```

---

## 3. Flagship Project Case Studies (STAR-Impact Framework)

Game programming recruiters want proof of architectural competence, problem-solving, and code hygiene—not just surface-level trailers.

### Required Anatomy for Flagship Projects (*Fruited to Fight*, *Langit Lupa: Office Wars*, *M2VEX*):

1. **Executive TL;DR Box (For Scanners):**
   * **Role & Scope:** Exactly what Eugene was responsible for (e.g., *"Lead Gameplay Programmer — Solo client project"* or *"Co-developer — Mechanics implementation and Steam SDK integration"*).
   * **Engine & Core Architecture:** Unity (C#), Scriptable Object Architecture Pattern (SOAP), Observer, Factory, Service Locator.
   * **Key Metrics:** Tangible outcomes (e.g., *"Reduced balancing iteration time by 25%"*, *"2nd Place Judges' Pick out of 45+ entries"*).
2. **The Engineering Challenge & Trade-offs:**
   * Detail a non-trivial technical obstacle (e.g., decoupled event management, pathfinding latency, frame-rate bottlenecks on mobile/WebGL).
   * Explain *why* a specific architecture was chosen over alternatives (e.g., *"Selected Scriptable Object Architecture Pattern (SOAP) to decouple UI and combat events, eliminating null-reference coupling during rapid jam prototyping"*).
3. **Public Code Verification:**
   * Every flagship project **MUST** link to either:
     * A public GitHub repository, OR
     * A clean, documented C# code gist showcasing the core state machine or manager pattern.
4. **Immediate Gameplay Visuals:**
   * Lightweight, optimized `.gif` or web-optimized video loop showing mechanics juice, particle feedback, and responsive controls without forcing visitors to leave the page.
   * Direct link to playable WebGL / itch.io build (`[Play on itch.io ↗]`) or Steam page (`[View on Steam ↗]`).

---

## 4. Skills & Architecture Rules (Zero Cliché Policy)

* **NO Percentage Skill Bars:**
  * **STRICT PROHIBITION:** Never use percentage progress bars (e.g., `Unity: 90%`, `C#: 85%`). They convey amateurism and trigger the Dunning-Kruger red flag.
* **Semantic Category Grouping:**
  * Categorize competencies into distinct technical domains:
    1. **Unity Engine:** 2D/3D physics, URP, Animation Controller, Cinemachine, AudioMixer, Profiler.
    2. **Godot Engine:** 2D scenes, GDScript, C# integration, tilemaps, rapid game jam prototyping.
    3. **C# & Architecture:** Scriptable Object Architecture Pattern (SOAP), Observer, Factory, Service Locator, State Machines, LINQ, C# Reflection.
    4. **UI/UX & Art Tools:** Figma wireframing, Aseprite pixel art, responsive canvas scaling.
    5. **AI-Assisted Workflows:** Antigravity agentic workflows, Claude, MeshyAI asset generation pipelines.
    6. **Version Control & Web:** Git, GitHub branching, HTML5, CSS3, ES6+ JavaScript.

---

## 5. Technical & Codebase Standards

All code modifications to `C:\Users\MY PC\Portfolio Website` must adhere to these technical baselines:

### Vanilla Web Stack (Zero Dependency Overhead)
* **Zero Runtime Frameworks:** Maintain pure static HTML5, CSS3, and modern vanilla JavaScript (ES6+). Do not inject heavy npm dependencies, React, or bloated CSS frameworks.
* **Asset Optimization:**
  * Typography: Locally hosted web fonts (`SpaceGrotesk-Latin.woff2`, `JetBrainsMono-VariableFont_wght.ttf`).
  * Images: Web-optimized formats (`.webp`, compressed `.gif`, `.svg` icons) with explicit `width`, `height`, and `loading="lazy"`.
* **Accessibility (a11y) & WCAG Compliance:**
  * Maintain **0 Axe-Core violations**.
  * Complete keyboard operability (`Tab`, `Enter`, `Escape` for navigation drawers and modals).
  * Explicit ARIA landmark attributes (`<main>`, `<nav>`, `<section>`, `aria-live`, `aria-roledescription="carousel"`).
  * Strict respect for `prefers-reduced-motion: reduce` across all CSS and JS animations.
* **Performance Benchmark:**
  * Target Google Lighthouse scores of **95+** across Performance, Accessibility, Best Practices, and SEO.

---

## 6. Verification & Review Protocol

Before committing any updates or publishing changes to the portfolio website:

1. **Accessibility Check:** Run an automated accessibility check to guarantee zero WCAG violations.
2. **Mobile Responsiveness:** Verify navigation drawer, project cards, and carousels on standard mobile viewports (375px, 414px, 768px, 1024px, 1440px).
3. **Link Health Audit:** Ensure all resume links (`docs/Flores_Resume.pdf`), itch.io games, Steam pages, GitHub repos, and LinkedIn profiles resolve with 200 OK status.
4. **Automated Review Delegation:**
   * Code implementations **MUST** undergo review by a subagent using **Gemini 4 Argon** (`Model: 'pro'`) for code standards and UI visual integrity.
   * File skimming and context pre-screening must use **Gemini Flash on Low** (`Model: 'flash_lite'`).
