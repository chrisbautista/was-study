# Domain One — Creating Accessible Web Solutions (40%)

> Checked directly against `WASBoK.pdf` (Oct 2024, v2.3). Page numbers below refer to that PDF.
> Sections marked "(APG reference, not BoK text)" are general W3C Authoring Practices Guide
> knowledge the BoK points you toward by naming the APG as a resource — not something the BoK
> itself walks through in this much detail.

## A. Guidelines, Principles and Techniques (pp. 5–12)

**The exam's primary WCAG version is 2.2** (BoK: "Understand and interpret WCAG 2.2," "Be familiar
with WCAG 2.2 Success Criteria"). It also covers concepts from 2.0 and 2.1, mostly as
version-history context.

- **WCAG versioning**: 2.0 (2008) → 2.1 (2018, added 12 SC over 2.0 — touch/speech input, low
  vision, cognitive disabilities) → 2.2 (final Oct 2023, added 9 SC — 2 at A, 4 at AA, 3 at AAA,
  see cheatsheet for the list). WCAG 3.0 is in early development, likely years from a public
  recommendation, with a different conformance model.
- **Normative vs. non-normative**: guidelines/specs (WCAG, ATAG, ARIA) are normative — required for
  conformance. Techniques and Understanding documents are non-normative — guidance, not requirements,
  and they change faster since they don't need the same formal process.
- **Three kinds of Techniques**: Sufficient (meeting it = passing the SC), Failure (meeting it = the
  SC fails), Advisory (optional best practice, not required). Techniques can go stale — some
  "sufficient" techniques are now considered insufficient given better implementations since.
- **ATAG 2.0** — two parts: (A) accessible UI for the authoring tool itself, (B) supporting authors
  in producing accessible content. Currently references WCAG 2.0 directly, though its Success
  Criteria are straightforward to map onto 2.1/2.2.
- **EN 301 549** — the harmonized EU standard, developed by CEN/CENELEC/ETSI under EU Commission
  mandate, supporting the Web Accessibility Directive (2016/2102) and (once updated under Mandate
  587) the European Accessibility Act (in force since **June 28, 2025**). Current version 3.2.1
  (2021). Broader scope than web — covers hardware, software, documents, support services. Clauses
  9–11 harmonize with WCAG 2.1 A/AA specifically (referencing WCAG2ICT for non-web ICT); **Annex A
  Table A.1 adds 38 requirements beyond WCAG**; Annex B maps functional-performance user needs to
  technical clauses; Annex C describes test procedures (without a detailed methodology). Adopted
  outside the EU too: Australia (as AS EN 301 549), Canada, Mexico, Kenya.

## B. Basic Knowledge of Programming (pp. 13–16)

**The exam does not test JavaScript syntax.** Direct BoK quote: "The WAS exam does not cover the
details of JavaScript programming syntax... a person should be able to pass the exam without being
a professional JavaScript programmer." It tests the concepts below, not code-writing ability.

- **Progressive enhancement**: essential content/functionality works even without JS (old browsers,
  restrictive settings, bandwidth limits, company policy).
- **Semantic HTML vs. custom controls**: `onClick` on a `<button>`/`<a>` gets mouse *and* keyboard
  behavior for free. `onClick` on a `<div>` gets neither automatically — even with `tabindex` added
  for focusability, you still need a manual `keydown`/`keyup` handler for Enter/Space.
  Device-independent event handlers must work across keyboard, mouse, touch, and voice.
- **Simplify events**: one event type per interactive element. A menu item that expands on hover but
  activates a link on click breaks for keyboard, touch, and gesture-based mobile screen reader users.
- **Dynamic content**: toggling CSS classes, changing ARIA attribute values, adding content to a
  live-region container are the three JS-driven accessibility mechanisms named directly.
- **Managing focus**: focus movement must be predictable; know when to trap it (modals). When JS
  moves visual focus, it must move keyboard focus to match. New/changed content should generally be
  added *after* the current focus point in the DOM — screen reader users rarely navigate backward,
  so content inserted earlier in the DOM is likely to be missed. Two composite-widget focus
  strategies exist — **roving tabindex** and **`aria-activedescendant`** — detailed in section D3
  below.
- **Managing state**: native HTML elements convey their own state; custom controls need ARIA state
  attributes toggled via JS (e.g. `aria-selected`, `aria-expanded`). Live-region containers must
  **already exist in the DOM at page load** — content can then be added/exchanged into them
  dynamically; creating the container and its content in the same operation is unreliable.

## C. Create Interactive Controls/Widgets (pp. 17–18)

Study tasks the BoK names directly: know the **5 rules for using ARIA** (full list in section D
below); understand semantic structure (some roles require parent/child roles or specific
attributes); know the keyboard interaction model — general patterns plus widget-specific ones; test
across platforms/browsers/AT rather than assuming spec conformance equals working; know when a
failure is a design flaw vs. poor AT/browser support, and when it's appropriate (rarely, carefully)
to code around a browser/AT bug.

## D. Using ARIA (pp. 18–24)

**The 5 rules for using ARIA** (BoK, direct list):
1. Use a native HTML element/attribute with the needed semantics/behavior built in, instead of
   repurposing a generic element with an ARIA role, whenever one exists.
2. Do not change native semantics, unless you really have to.
3. All interactive ARIA controls must be usable with the keyboard.
4. Do not use `role="presentation"` or `aria-hidden="true"` on a focusable element.
5. All interactive elements must have an accessible name.

**Accessible names and descriptions**: the accessible name identifies an element's purpose to AT
(e.g. a link's name is its link text; a text field's name is usually its linked label). The
accessible description adds supplementary info (e.g. an input's format hint). AT announces them
differently — name first, description last, sometimes after a delay. WCAG 4.1.2 Name, Role, Value
requires the name (and description where relevant). The **Accessible Name and Description
Computation** is the algorithm user agents use to pick a name/description from multiple possible
sources (link/button text, `alt`, linked `<label>`, `aria-label`/`title`, text referenced by
`aria-labelledby`/`aria-describedby`) — it walks the list and uses the highest-priority source
present (see cheatsheet for the specific precedence order, which comes from the W3C AccName spec
rather than being spelled out in the BoK's own text).

**ARIA Authoring Practices Guide (APG)**: non-normative, illustrates ARIA 1.2 usage via patterns and
examples. Two main sections: **Patterns** (widget types, keyboard interaction, roles/states/
properties, examples) and **Practices** (landmark regions, naming/describing, keyboard interface
design). The APG explicitly does not claim to be a comprehensive design system or production-ready
code, and its samples don't address ARIA support gaps across browsers/AT or mobile/touch
compatibility — test independently before shipping APG-derived code. *(APG reference, not BoK
text): the specific widget patterns — combobox, dialog/modal, tabs, accordion, menu button,
disclosure — worth drilling hands-on are covered in `../testing/00-setup.md`.*

**Keyboard interaction and focus management within composite widgets** — a "composite widget" is a
UI component containing multiple focusable elements. Universal convention: Tab/Shift+Tab move
between components; arrow keys move focus *within* a composite component. Two strategies:
- **Roving tabindex**: the active element gets `tabindex="0"`; all others get `tabindex="-1"`
  (still programmatically focusable via `.focus()`, but out of the natural tab order). A keydown
  listener detects arrow-key navigation and, on each move, toggles the previous active element to
  `-1`, the newly active one to `0`, and calls `.focus()` on it.
- **`aria-activedescendant`**: DOM focus never leaves the container (the element with the role that
  supports this property). Arrow-key navigation gives elements "pseudo focus" — `aria-activedescendant`
  on the container is updated to match the `id` of the currently active element, and AT announces
  that element as active even though DOM focus stays on the container. **The BoK's own example**:
  an editable combobox (`role="combobox"`) needs this strategy specifically because DOM focus must
  stay inside the input element.

**The Accessibility Tree**: the browser parses HTML into the DOM, then builds a *reduced,
AT-consumable* Accessibility Tree from it, exposed via the OS's Accessibility API. What you see
visually is based on the DOM, not raw source — and the Accessibility Tree is a further reduction
of the DOM to what's relevant for AT. It carries: **role** (type — "button," "main content"),
**state** (situation — "disabled," "expanded," "checked"), **name**, **description**, and
**relationship** info. Implicit ARIA semantics for HTML features come from the HTML Accessibility
API Mappings spec.

**ARIA roles, states, and properties**:
- **Role categories**: Abstract (categorization only — authors must never use these directly),
  Widget (interactive controls — button, menu, slider, combobox, etc.), Document structure
  (heading, table, cell), Landmark (banner, navigation, main), Live region (alert, status), Window
  (dialog, alertdialog).
- Adding an ARIA role to an element **does not** give it native browser behavior or styling — the
  author still has to make it focusable, implement the expected keyboard interaction, and keep
  properties updated. ARIA attributes don't change how the browser treats an element's default
  behavior at all — only what AT is told it is.
- **State vs. property**: states change more often with interaction (`aria-expanded`,
  `aria-checked`); properties are typically more static (`aria-label`, `aria-labelledby`) — though
  this isn't a strict rule (`aria-valuetext` is a property that's expected to change often).
- Categorized further into: widget attributes (`aria-selected`), live region attributes
  (`aria-live`), drag-and-drop attributes (`aria-grabbed`), relationship attributes
  (`aria-activedescendant`).

## E. Accessibility-supported Technologies (pp. 25–26)

"Accessibility support" is a formal WCAG concept — **Conformance Requirement 5.2.4**: any
information/functionality provided in a way that isn't accessibility-supported must *also* be
available in a way that is. New technologies may not be accessibility-supported immediately, since
AT/browsers may need updates first. Workarounds/polyfills can be appropriate for AT gaps or bugs,
but **use polyfills cautiously — they've been a source of security concerns**, and screen reader
behavior can change at any time, breaking a workaround silently.

**Screen readers, desktop vs. mobile**: desktop screen readers (JAWS, NVDA) offer more advanced
keyboard shortcuts and customization, suited to complex tasks. Mobile screen readers (VoiceOver on
iOS, TalkBack on Android) rely on touch gestures, optimized for on-the-go, smaller-screen use —
less feature-rich but more intuitive for quick actions.

## F. Standard vs. Custom Controls (pp. 27–28)

- Native HTML widgets should be preferred over custom ARIA widgets whenever possible — built-in
  accessibility, less implementation risk, broader/more consistent support.
- **A custom role completely overrides the native role**: `<li role="button">` is treated as a
  button by the accessibility API, not as a list item. Assigning a role has real consequences for
  how the whole element is understood.
- **`role="application"` should be used sparingly, if at all** — it overrides many AT navigation
  keystrokes, including the ones that let screen reader users jump by heading, landmark, or table,
  which is usually a much bigger loss than whatever problem `application` was meant to solve.
- Keyboard model for most widgets: Tab reaches the widget as a whole (or its active/selected
  element); arrow keys navigate *within* it — Tab is not generally used for internal navigation.
- Roles fall into: describing widget type (menu, treeitem, slider, progressbar), describing page
  structure (headings, regions, tables), describing widget state (checked, expanded), and defining
  live regions plus their interruption policy (critical updates via alert dialog, incidental ones
  within the page).

## G. Single Page Applications (pp. 29–30)

SPAs don't fire normal page-load events, so screen readers (which normally announce the page title
and a semantic-element summary on load) stay silent when AJAX swaps in new content — users may not
know anything changed. **If content loads as the direct result of a user action** (e.g. activating a
button), notify the user. BoK's three concrete recommendations:
1. Update the page title via JavaScript (`document.title`).
2. Send focus to the new content.
3. Use `aria-live` to announce content without moving focus (e.g. a status message like "New Page:
   [Name]").

**If content loads passively** (not as a direct result of a user action), notification may not be
needed — depends on the content's importance/urgency and whether it was inserted above or below the
user's current position.

## H. Strategies of Persons with Disabilities (pp. 31–43)

Adaptive strategies (reconfiguring standard software/hardware — larger text, changed colors,
slower mouse, captions on) vs. assistive technologies (dedicated tools — screen readers,
magnifiers, alternative input). Six groups, each with named tools worth knowing:

**Without vision** — screen readers convert content to speech/Braille (a refreshable Braille
display raises/lowers pins to form characters). Reading is **linear**, following DOM order, not
visual layout — this is why semantic markup and correct DOM order matter more than visual order.
Common approach: scan via headings/landmarks first, then explore in detail. Screen readers offer
different interaction modes (read/browse, forms, application mode on Windows tools; the **VoiceOver
rotor**; the **TalkBack menu**). On touch devices, gestures replace direct-touch interaction
entirely (swipe right/left to move forward/back, double-tap anywhere to activate) — a completely
different model from sighted touch use. Tools: **JAWS, NVDA** (Windows); **VoiceOver** (Mac/iOS);
**TalkBack** (Android); **ChromeVox** (ChromeOS).

**Low vision** — combines screen reading with visual strategies: text enlargement/zoom, color
changes, magnification software. Magnification can enlarge up to **60x (6000%)**; focus tracking
(the visible area follows pointer/keyboard focus) aids orientation at high zoom. Hover/focus content
(tooltips, submenus) must be dismissible and not auto-close, since it can obscure content
underneath. Tools: **ZoomText, SuperNova, Fusion** (JAWS + magnification combined) on Windows;
built-in OS magnifiers on all major platforms.

**Limited reading capacity** — ADHD, dyslexia, Irlen syndrome, memory loss, among others. May prefer
non-text formats (audio/video/slides) or presentation changes (text size, color, font, spacing, line
width). Text-to-speech (TTS) reads aloud without adding navigation/semantic support the way a screen
reader does — different tool for a different need. Tools: **Kurzweil, read&write, BrowseAloud,
NaturalReader**. Core principle: text must be **real text, not images of text**, or none of this
works.

**Cognitive disabilities** — a broad, diverse group (concentration difficulties, neuropsychiatric/
neurological conditions, autism, AD(H)D — many neurodivergent people don't identify as having a
"disability" at all). Plain, simple, consistent design matters most. Predictable navigation and
consistent identification of repeated components help task completion; novel/unexpected designs
hurt this group along with some visual and motor-disability users too.

**Motor disabilities** — full or partial paralysis, tremors, joint disorders, limb differences.
Standard keystrokes: Tab/Shift+Tab between elements, Enter for links, Enter/Space for buttons.
Unlike screen reader users, keyboard-only users **can't jump directly between headings/links/form
fields** — they navigate sequentially, so "skip to main content" links matter a lot here. A visible
focus indicator is essential since there's no screen reader announcing focus location. Input
devices: head pointer, mouth stick, sip-and-puff mouse, switches, eye tracking. Speech recognition
(command-based: "Tab," "Click home," "MouseGrid" for a numbered overlay when controls lack labels)
serves this group and some cognitive-disability users too. Tools: **Dragon / Dragon Anywhere**;
built-in **Voice Control** (macOS/iOS), **Voice Access** (Android), **Windows Speech Recognition**;
**EyeGaze, Tobii** (eye tracking); **Switch Control** (iOS/Android).

**Auditory disabilities** — early (pre-language-acquisition) vs. late (post-language-acquisition)
hearing loss is a real distinction: early-deaf users often prefer sign language and may find written
text as hard as a foreign language (sign-language videos are a **WCAG 2.1 AAA** success criterion);
late-deaf users generally prefer written text/captions, having already had full language
acquisition. Captions must be accurate — automated-only captioning introduces real translation
errors. Closed captions (togglable) are preferable to open (always-on) ones.
