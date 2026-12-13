# Portfolio Website Implementation Notes — Concept D (`Brutalist-Sawad`)

**Figma Reference:** `Portfolio Idea mwehe` -> Frames `12–15` (`fileKey: ZIzCSlh929tDBtUdyr5Gkd`, `node-id: 4745-595`)  
**Workspace Target:** `c:\Users\MY PC\Portfolio Website`

---

## Visual System Baseline (Locked from Figma `12–15`)
- **Layout:** Sawad sticky 2-column shell (`1140px` max container: `344px` sticky left profile card + `96px` gap + `700px` right content rail; responsive single-column `390px` mobile).
- **Palette:** Warm Cream `#FFF6EC`, Paper White `#FFFFFF`, Maroon `#6E1423` (`24px` architectural grid stroke `#530E1A`), Ochre Gold `#F4B942`, Electric Mint `#5CF1A4`, Sky `#69D3FA`, Ink `#0E0C0C`, Charcoal Body `#3A3434`.
- **Typography:** `Bricolage Grotesque` (Display / Titles / Stat numerals) + `Archivo` (UI labels, kickers, body, inputs). Zero `JetBrains Mono` / `Space Grotesk`.
- **Surface Rules:** `2px solid #0E0C0C` ink borders, hard offset shadows (`4px–6px` blur `0` `#0E0C0C`), `24px` uniform outer radius on case study modals.

---

## Live Website Feature Requirements (Locked — Dec 12, 2026)

### 0. Sticky Profile Card — Download CV CTA (Added)
- Place a high-contrast Ochre Gold (`#F4B942`, `2px #0E0C0C` border, `3px 3px 0 #0E0C0C` shadow) **`Download CV`** button directly below the bio paragraph and above the 4 social icon buttons inside the sticky left profile card.
- Links directly to **`docs/Flores_Resume.pdf`** (or `docs/Resume.pdf` — confirm latest PDF before final deploy) with `download` attribute (`target="_blank" rel="noopener"`).

### 1. Interactive Full-Screen Front-Facing 3D Monitor Stage
- Replace the static 4-work monitor collage with a **single full-bleed showcase screen** inside the front-facing Floating 3D Studio Display bezel (`floating_monitor_front_cutout` shell or CSS-framed bezel).
- Screen renders **high-res screenshots or looping `.gif` media** (`16:9` `object-cover` inside the display frame, e.g., `M2VEX.gif`, gameplay clips, or UI showcases).
- Keep the floating hover presentation (`24px` shadow clearance on desktop, rotated Brutalist stickers framing corners cleanly without obscuring the active display).
- **Interaction Behavior (Locked):**
  - **Auto-Cycles** smoothly through featured project pics/GIFs every few seconds by default.
  - **Hover / Click Override:** Hovering or clicking any project row in `Recent Projects` immediately switches and locks the monitor screen to that project's screenshot/GIF.

### 2. Scrollable Unlimited Projects Section
- `Recent Projects` holds an **unlimited data-driven array** of projects (`JSON`-backed so adding projects requires zero markup rewrites).
- **Container Mechanics (Locked):** Fixed-height **scrollable list container** inside the right column (`max-height: ~440px`, showing ~3–4 rows cleanly) with a custom brutalist `2px`-ink styled scrollbar so overall page height stays compact.
- Clicking a project opens the **`680px` Case Study Modal** (`24px` rounded corners, architectural specs & state machine when applicable).

### 3. Scrollable All-Experiences Section
- Broaden section framing/title from *"Current Experience"* to **`EXPERIENCE`** / **`ALL EXPERIENCE`** to cover all past and current roles.
- **Container Mechanics (Locked):** Uses the same **fixed-height scrollable list container** (`~400–440px`) styled with `2px solid #0E0C0C` hairline row dividers, colored role tags (`Mint`, `Ochre`, `Sky`), and date/arrow metadata.

### 4. Scrollable Awards & Certificates w/ Featured First Item
- Supports an **unlimited list** of recognitions inside the right-column scrollable section.
- **First-Item Spotlight Rule (Locked):** **Slot #1** is always rendered in the large **Pixel Forge Jam Certificate** spotlight layout (framed certificate artwork left + `OFFICIAL CERTIFICATE` Ochre badge + title + multi-line context right), while items **#2+** render as clean compact brutalist cards inside the scrollable list beneath it.

### 5. `CORE TOOLS` Section Roster (Comma-Formatted Roles, No Middle Dots)
- **Removed:** `AI / Antigravity` and `Steamworks SDK`.
- **Updated Tiles (`6` total in `2-col` desktop / `2-col` compact mobile grid):**
  1. **Unity C#** — `Gameplay Architecture, SOAP` *(retained; comma-normalized)*
  2. **Godot Engine** — `GDScript, Rapid Prototypes` *(retained; comma-normalized)*
  3. **TypeScript** — `React Native, Retail POS` *(retained; comma-normalized)*
  4. **AI Workflows** — `Claude, GPT, Gemini Agents` *(replaces `AI / Antigravity`)*
  5. **Figma** — `Design Systems, Handoff` *(retained; comma-normalized)*
  6. **Google Play** — `Store Console, Android Releases` *(replaces `Steamworks SDK`)*
- *(Formatting preference locked: use **commas** between capabilities instead of middots `·`.)*

---

## Pre-Implementation Checklist (When Ready to Code)
1. Audit existing files in `c:\Users\MY PC\Portfolio Website\` (`index.html`, `Assets/`) and keep `05` / Sawad-Fusion Figma `12–15` tokens synced (`#FFF6EC`, `#6E1423`, `#F4B942`, `#5CF1A4`, `#69D3FA`, `#0E0C0C`, `Bricolage Grotesque`, `Archivo`).
2. Create structured `data/portfolio.json` holding `projects[]` (`title`, `subtitle`, `thumb`, `monitorMedia` pic/gif, `caseStudy`), `experiences[]`, `awards[]` (`featured: true` for #1), and `tools[]`.
3. Build keyboard-accessible (`Escape` + focus trap) `24px`-curved Case Study Modal, custom brutalist scrollbars with `scrollbar-gutter: stable` and bottom scroll-fade hint (or subtle scroll indicator) so visitors immediately notice scrollable lists, and run Lighthouse / a11y + Playwright visual verification across desktop (`1440px`) and mobile (`390px`).

