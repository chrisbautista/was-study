# WAS Cheatsheets — pure memorization

Checked directly against `WASBoK.pdf` (Oct 2024, v2.3) plus verified W3C/MDN sources for the items
the BoK names but doesn't spell out numerically (accessible-name precedence). Drill this the week
before the exam.

## The 5 rules for using ARIA

1. Use a native HTML element/attribute instead of an ARIA-patched one, whenever one exists with the
   needed semantics/behavior built in.
2. Do not change native semantics, unless you really have to.
3. All interactive ARIA controls must be usable with the keyboard.
4. Do not use `role="presentation"` or `aria-hidden="true"` on a focusable element.
5. All interactive elements must have an accessible name.

## Accessible name computation precedence

Per W3C Accessible Name and Description Computation 1.2 (the BoK describes the concept — "walk a
list of sources, use the highest-priority one" — without spelling out this exact order):
1. `aria-labelledby`
2. `aria-label`
3. Native host-language labeling (`<label>`, `alt`, SVG `<title>`)
4. Name-from-content (roles that allow it)
5. `title` attribute (last resort)

`aria-describedby` is a separate computation — the accessible *description*, never the name.

## `aria-hidden` / `display:none` — the trap cuts both directions

- **Direction 1 (commonly drilled)**: `aria-hidden="true"` on a *focusable* element hides it from AT
  while leaving it visually present and still Tab-reachable — a screen reader user tabs into content
  that was just announced as not existing.
- **Direction 2 (the BoK's own example)**: content that *should* be hidden from AT (e.g. a closed
  dropdown menu) isn't, because it was only hidden **visually** — the screen reader still announces
  it, confusing a user who can't see it either way.
- If the goal is "hide visually only, keep available to AT," `display:none`/`visibility:hidden` are
  the *wrong* tool — they remove from both the visual render and the accessibility tree together.

## Live region politeness levels

| Value | Behavior |
|---|---|
| `off` (default) | No proactive announcement |
| `polite` | Announced when AT is next idle — correct for most status updates |
| `assertive` | Interrupts immediately — reserve for time-critical content |

Live-region containers must exist in the DOM **before** content is injected into them.

## Two composite-widget focus strategies

| Strategy | Mechanism | BoK's example use case |
|---|---|---|
| Roving tabindex | Active element = `tabindex="0"`; rest = `tabindex="-1"`; JS toggles + `.focus()` on arrow-key nav | Most composite widgets (menus, toolbars) |
| `aria-activedescendant` | DOM focus stays on the container; the property tracks the `id` of the "pseudo-focused" item | Editable combobox — DOM focus must stay in the input |

## WCAG versioning

- **2.0** (2008) → **2.1** (2018, +12 SC: touch/speech input, low vision, cognitive) →
  **2.2** (final Oct 2023, +9 SC, −1 removed: 4.1.1 Parsing)
- **2.2's 9 new SCs**: 2 at A (3.2.6 Consistent Help, 3.3.7 Redundant Entry), 4 at AA (2.4.11 Focus
  Not Obscured Minimum, 2.5.7 Dragging Movements, 2.5.8 Target Size Minimum, 3.3.8 Accessible
  Authentication Minimum), 3 at AAA (2.4.12 Focus Not Obscured Enhanced, 2.4.13 Focus Appearance,
  3.3.9 Accessible Authentication Enhanced).
- **The exam's primary version is 2.2** — see AGENTS.md gotcha.

## The 5 WCAG Conformance Requirements

1. Conformance level (all SC at target level, or a conforming alternate version)
2. Full pages only (can't exclude parts)
3. Complete processes (every page in a multi-step flow must conform)
4. Only accessibility-supported technologies (an accessible fallback if not)
5. Non-interference — non-conforming content still must not block the rest of the page: requires
   **1.4.2 Audio Control, 2.1.2 No Keyboard Trap, 2.2.2 Pause/Stop/Hide, 2.3.1 Three Flashes**

## WCAG-EM's 5 steps

1. Define scope (target, conformance level, technologies)
2. Explore the site (purpose, templates, tech)
3. Select a representative sample (structured + random)
4. Evaluate the sample (every criterion, every page, incl. accessibility support)
5. Report findings (evaluation statements, optional score)

## EN 301 549 quick facts

Current version **3.2.1** (2021); harmonized EU standard (CEN/CENELEC/ETSI); supports the Web
Accessibility Directive and the European Accessibility Act (in force **June 28, 2025**); clauses
9–11 harmonize with **WCAG 2.1 A/AA**; **Annex A adds 38 requirements** beyond WCAG; Annex B maps
functional-performance user needs to technical clauses; Annex C describes (but doesn't fully detail)
test procedures. Adopted outside the EU: Australia, Canada, Mexico, Kenya.

## Recommended AT/browser combinations

| Platform | Combination |
|---|---|
| Windows | JAWS + Chrome |
| Windows | NVDA + Firefox, or NVDA + Chrome |
| Windows | Narrator + Edge |
| macOS | VoiceOver + Safari |
| iOS | VoiceOver + Safari |
| Android | TalkBack + Chrome |

## ACT Rules quick facts

Non-normative, W3C ACT Rules Community Group, atomic (test one narrow aspect of an SC — e.g. "Form
Field has non-empty accessible name" tests one slice of 4.1.2). Passing an ACT check ≠ the whole SC
is met.

## Automated testing tool categories (know a couple of names per category)

Site-wide scanning (AMP, Tenon.io, WAVE API, WorldSpace Comply, Sort Site) · server-based (AIM
Report, SiteImprove) · browser-based dev/QA (AInspector, ANDI, ARC Platform, axe add-on, Lighthouse,
MS Accessibility Insights, WAVE add-on) · unit/integration (axe API + Selenium, Tenon API) · EU
monitoring (Access Monitor/Portugal, BOSA/Belgium, Observatorio/Spain) · guided manual (Accessibility
Insights for Web, ARC Platform, Axe Auditor, JAWS Inspect) · API viewers (Accessibility Viewer/
Windows, Xcode Accessibility Inspector/Mac) · simulators (Colour Oracle, No Coffee) · single-purpose
(Headings Map, PEAT, Contrast Checker, Colour Contrast Analyser).

## Named AT tools by disability group (Domain One H)

- **No vision**: JAWS, NVDA (Windows); VoiceOver (Mac/iOS); TalkBack (Android); ChromeVox (ChromeOS)
- **Low vision**: ZoomText, SuperNova, Fusion (Windows magnification); built-in OS magnifiers
- **Limited reading**: Kurzweil, read&write, BrowseAloud, NaturalReader
- **Motor**: Dragon/Dragon Anywhere; Voice Control (macOS/iOS); Voice Access (Android); Windows
  Speech Recognition; EyeGaze, Tobii (eye tracking); Switch Control (iOS/Android)

## VPAT editions — exact names

VPAT 2.4 Rev 508 (Section 508) · VPAT 2.4 Rev EU (EN 301 549) · VPAT 2.4 Rev WCAG (**WCAG 2.1**
specifically) · VPAT 2.4 INT (508 + EN 301 549 + WCAG 2.1). Conformance levels: Supports /
Partially Supports / Does Not Support / Not Applicable.

## Procurement maturity models — exactly two, per the BoK

1. **PDAA** (Policy Driven Adoption for Accessibility) — NASCIO initiative
2. **W3C Accessibility Maturity Model**, Procurement dimension

(Not the Business Disability Forum model — that's CPACC's, not referenced in the WAS BoK.)

## Severity/prioritization — the 7 factors (Domain Three A)

Impact (high/med/low) · low-effort repairs · repeated issues (templates/design systems) · key
content/tasks (80/20 traffic rule) · cost-benefit · impact on interface (redesign magnitude) ·
legal risk.

## Fix vs. redesign — the 5 factors (Domain Three B)

Severity/scope of defects · code complexity/maintainability · user impact · resource availability ·
future-proofing.

## Automated testing coverage (Deque Automated Accessibility Coverage Report — not a BoK figure)

- **By WCAG success criteria**: ~16 of 50 WCAG 2.1 AA criteria fully covered by automation → ~30%
- **By issue volume** (weighted by real-world frequency): ~57% of actual defects caught
- Don't quote a flat number without saying which framing — and attribute to Deque, not the BoK/W3C.

## APG widget pattern quick-reference (general APG reference, not BoK text — see notes/01)

| Widget | Key roles/states | Distinguishing keyboard behavior |
|---|---|---|
| Combobox | `combobox`, `aria-expanded`, `aria-controls`, `aria-activedescendant` | Focus stays on input; popup selection faked via `aria-activedescendant` |
| Dialog (modal) | `dialog`, `aria-modal="true"` | Tab/Shift+Tab trap inside; Escape closes; focus returns to invoker |
| Tabs | `tablist`/`tab`/`tabpanel`, `aria-selected` | Arrow keys move focus between tabs; automatic vs. manual activation is an author choice |
| Accordion | heading-wrapped `button`, `aria-expanded` | Enter/Space toggles; Tab moves in document order — **no** arrow-key roving |
| Menu Button | `aria-haspopup="menu"`, menu = `role="menu"` | Enter/Space opens + focuses first item |
| Disclosure | `role="button"`, `aria-expanded` | Simplest: Enter or Space toggles, nothing else required |
