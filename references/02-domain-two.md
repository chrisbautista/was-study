# Domain Two — Identify Accessibility Issues (40%)

> Checked directly against `WASBoK.pdf` (Oct 2024, v2.3). Page numbers below refer to that PDF.
> Priority domain given the identified gap: strong on code, weaker on hands-on AT testing — see
> `../testing/`.

## A. Interoperability and Compatibility Issues (pp. 44–46)

Not all screen reader/browser/OS combinations support accessibility equally well. **The BoK's own
recommended combinations** (test with at least two screen readers):

| Platform | Combination |
|---|---|
| Windows | JAWS + Chrome |
| Windows | NVDA + Firefox, or NVDA + Chrome |
| Windows | Narrator + Edge |
| macOS | VoiceOver + Safari |
| iOS | VoiceOver + Safari |
| Android | TalkBack + Chrome |

Domain One H's per-disability strategies map onto **EN 301 549 Annex B's "Functional Performance
Statements"** (usage without vision, with limited vision, without perception of color, without
hearing, with limited hearing, without vocal capability, with limited manipulation/strength/reach,
minimizing photosensitive seizure triggers, with limited cognition, privacy) — framed as functional
*requirements*, not distinct user categories, since one person can need several simultaneously (a
low-vision screen reader user needs zoom, contrast, *and* programmatic access all at once).

## B. Identifying Guidelines and Principles Regarding Issues (pp. 47–51)

**Accessibility target level**: driven by law/policy/customer/organizational goals; absent specific
requirements, default to the latest WCAG version. WCAG 2.1 added 12 SC over 2.0 (cognitive, touch,
orientation); WCAG 2.2 added 9 more (2 A / 4 AA / 3 AAA — see cheatsheet). EN 301 549 references
WCAG 2.1 A/AA directly in clauses 9–11 and adds **38 requirements beyond WCAG** (Annex A Table A.1).

**The 5 WCAG Conformance Requirements** (the normative document's own list — a page conforms only
if ALL are met):
1. **Conformance level** — every Success Criterion at the target level (A, or A+AA) must be
   satisfied, or a conforming alternate version provided. One failing requirement breaks
   conformance for the whole page.
2. **Full pages** — conformance applies to whole pages only; you can't exclude parts of a page from
   scope.
3. **Complete processes** — every page in a multi-step process (e.g. checkout) must conform at the
   target level; one broken step breaks the whole process's conformance.
4. **Only accessibility-supported ways of using technologies** — if something is delivered in a way
   that isn't accessibility-supported, an accessibility-supported alternative must also be available.
5. **Non-interference** — content delivered in a non-accessibility-supported or non-conforming way
   must not block access to the rest of the page. This specifically requires meeting **1.4.2 Audio
   Control, 2.1.2 No Keyboard Trap, 2.2.2 Pause/Stop/Hide, and 2.3.1 Three Flashes or Below
   Threshold** for the whole page, including the non-conforming parts.

Conformance is tested against a **representative sample**, not every page — but a strict
conformance claim only covers the specific pages actually shown to conform, not "the site" as a
whole.

**WCAG-EM (Website Accessibility Conformance Evaluation Methodology)** — a W3C methodology (not a
normative requirement) for structuring conformance evaluations. **5 steps**:
1. **Define scope** — what's included, evaluation goal, target conformance level.
2. **Explore the website** — key pages, functionality, content types, technologies used.
3. **Select a representative sample** — structured + randomly-selected pages, since testing every
   page usually isn't feasible.
4. **Evaluate the sample** — successes/failures per Success Criterion, accessibility support of the
   features used, recorded evaluation steps.
5. **Report findings** — aggregate results, evaluation statements, optional overall score.
The WCAG-EM Report Tool can generate a structured report and guide you through these steps.

**Assigning Success Criteria and failures**: don't confuse overlapping requirements. Example from
the BoK: **2.4.6** (Headings and Labels) requires headings/labels to be *descriptive* if used;
**1.3.1** (Info and Relationships) requires them to be correctly *marked up*; missing labels
specifically also implicate **3.3.2** (Labels or Instructions). Misreading which SC actually applies
leads to inconsistent error reporting.

**Known gaps the BoK flags in WCAG 2.2 itself** (not exam-critical, but useful context for why some
real issues won't map to a clean SC): pseudomotion effects (visual-only, no actual motion — can
still trigger vestibular/migraine/seizure issues); color contrast specifically for color-blind
users; font weight's interaction with contrast; ornate fonts; deeper cognitive-load guidance;
personalization/customization/theming; enforced layout consistency; voice-interaction accessibility.

## C/F. Testing with Assistive Technologies (both titled this in the BoK — see AGENTS.md gotcha)

### C — issues to look for, by disability group (pp. 52–56)

**Screen reader users**: alternatives for images/video; semantic markup for headings/lists/tables/
paragraphs; meaningful (usually visual-order-matching) reading order; no instructions relying on
sensory characteristics alone (shape/color/position); auto-playing audio can be stopped; scrolling
content can be stopped; descriptive page titles; a way to bypass repeated content (skip links,
landmarks); no keyboard traps; logical focus order; descriptive link text; correct page language set
(for pronunciation); programmatically identified + text-described error messages; correct/updated
role-name-value for interactive components; dynamic status conveyed via live regions.

**Keyboard/alternative input users**: full keyboard operability, no traps; skip-repeated-content
mechanism; logical focus order; visible focus indicator; multipoint/path-based gestures have a
single-pointer alternative; only up-events trigger actions (or the action is reversible); motion-
activated functionality has a UI-control alternative *and* can be disabled entirely (tremor/spasm
protection); native controls or correct ARIA markup so elements can be numbered for voice
activation; character-key shortcuts can be turned off/remapped or are only active on focus (voice
control accident-prevention); audio can be silenced (voice control); programmatic label matches
visual label (voice control needs this to say the right thing).

**Auditory disabilities**: captioned videos; caption accuracy (auto-caption errors corrected);
transcripts for audio-only content.

**Low vision**: no single-orientation lock; no color-only conveyed information; sufficient text and
non-text (icons, input borders) contrast; text resizable to 200% with no functional loss; real text
not images of text; no required two-dimensional scrolling; no content/functionality loss when
changing text spacing; hover/focus content dismissible without losing focus, not auto-closing, and
itself hoverable; stoppable moving content; logical focus order; visible focus indicator; available
labels/instructions for inputs.

**Cognitive/learning disabilities**: autocomplete attributes on data-collection fields; auto-play
audio can be stopped; adjustable/disable-able session timeouts; stoppable moving content;
descriptive page titles and link text; more than one way to find a page (nav/search/sitemap);
descriptive headings/labels; no unexpected context change on focus (e.g. auto-submitting a form) or
on input (e.g. a checkbox toggle); consistent navigation placement and consistent identification of
same-function components; programmatically identified, text-described errors with suggestions;
error-prevention mechanisms for legal/financial data; icon+text combinations.

**Touch users** (not all touch-device owners use touch — some use voice, Bluetooth keyboards, or
switches): large touch targets with adequate spacing; no orientation lock; single-pointer
alternative to multipoint/path gestures; UI-control alternative to motion-activated functions, with
a disable option; full content/functionality parity with desktop, even if reorganized behind a menu;
200% resize/zoom without functional loss.

### F — testing execution and specific mechanics (pp. 64–69)

Screen reader testing (in conformance-testing context) isn't the same as task-based usability
testing with real AT users — it focuses on whether content is *programmatically available*: correct
name/role/value on focus, equivalent interaction to non-AT use, navigability by heading/list/
landmark, correct table-header association. Goals: catch what automated checks/code review miss,
analyze ARIA constructs, verify code-analysis findings, and assess AT-support across environments.
Native content is well-supported; custom ARIA/JS widgets are where gaps and incorrect implementations
concentrate.

**State changes announced out of focus** matter for screen reader users — a toast message, a cart
subtotal updating, a shipping fee changing. The relevant Success Criteria: **4.1.3 Status Messages,
4.1.2 Name Role Value, 3.2.2 On Input**.

**The CSS-hiding trap cuts both directions** — know both:
- Content that *should* be hidden from AT (e.g. a closed dropdown menu) but isn't, because it was
  only hidden **visually** (some CSS techniques don't remove it from the accessibility tree) — the
  screen reader announces content the sighted user can't see, which is confusing. (This is the
  BoK's own worked example.)
- The commonly-drilled reverse: `aria-hidden="true"` on a focusable element hides it from AT while
  leaving it visually present and Tab-reachable — see cheatsheet.
- If the intent is "hide visually only, but keep a non-visual explanation available to AT,"
  `display:none`/`visibility:hidden` are the *wrong* tools — they hide from AT too, defeating the
  intent.

Manual keyboard checklist: full keyboard operability; no traps; skip-repeated-content mechanism;
logical/intuitive focus order, including *within* composite widgets; visible focus indicator; visual
label matches (or is fully included in) the programmatic label.

Manual content checklist: correctly marked-up headings/lists/structure; descriptive titles/
headings/labels; descriptive (in-context) links; marked-up language changes; no function/content
loss at 200% zoom or resize, or with adjusted text spacing; accurate/meaningful alt text; accurate
captions/audio-description/transcripts; animation stoppable or auto-stops within 5 seconds; no
content flashes; sufficient contrast (note: text over gradients/images can't be checked
automatically); no color-only conveyed information; consistent navigation order and consistent
identification of same-function components across pages.

**Usability testing vs. accessibility testing**: passing accessibility guidelines is a floor, not a
ceiling — a design can technically conform and still be unintuitive or difficult for the group it's
meant to serve. Usability testing measures that gap.

## D/H. Testing Tools for the Web (both titled this in the BoK — see AGENTS.md gotcha)

### ACT Rules (pp. 57–59)

The **ACT (Accessibility Conformance Testing) Rules Community Group** — accessibility tool
vendors, test-procedure authors, and test experts — harmonizes interpretation of WCAG/ARIA for
testing, producing exact test cases. **Non-normative**: not required for determining conformance;
WCAG conformance is determined by the normative Success Criteria text itself. ACT Rules are atomic
(test one narrow aspect) where a Success Criterion usually covers several aspects — e.g. "Form Field
has non-empty accessible name" tests one slice of 4.1.2 Name, Role, Value, not the whole SC. Passing
an ACT Rule check doesn't mean the whole related requirement is met; it means no error that
*specific* rule addresses was found.

### Automated testing tools (pp. 59–61, repeated pp. 72–73)

No tool finds everything, and none can determine conformance alone — always pair with manual
testing. Automated tools are good at catching **formal** issues (is an element named? are ARIA
attribute values valid? correctly nested?) but can't judge **content quality** (is this alt text
actually meaningful? does it describe the link target?) — that needs a human. False positives are
possible; tools also miss issues introduced by dynamic, user-triggered page changes.

**Named tools by category** (BoK's own list, IAAP does not endorse any specific product):
- **Site-wide scanning**: AMP and Tenon.io (Level Access), WAVE API (WebAIM), WorldSpace Comply
  (Deque), Sort Site (PowerMapper).
- **Server-based page analysis**: AIM Report (WebAIM), SiteImprove Accessibility.
- **Browser-based dev/QA tools** (one page at a time): AInspector (Firefox), ANDI (SSA), ARC
  Platform (TPGi), axe browser add-on (Deque), Google Accessibility Developer Tools, **Google
  Chrome Lighthouse**, JavaScript bookmarklets, MS Accessibility Insights, WAVE browser add-on.
- **Unit/integration testing** (code-level, pre-deployment): axe API (Selenium integration, Deque),
  Tenon API (Level Access).
- **EU government monitoring tools**: Access Monitor (Portugal), BOSA Accessibility Checker
  (Belgium), Observatorio de Accesibilidad Web (Spain).
- **Guided manual testing (heuristic-based)**: Accessibility Insights for Web (Microsoft), ARC
  Platform (TPGi), Axe Auditor (Deque), JAWS Inspect (Freedom Scientific).
- **Accessibility API viewers**: Accessibility Viewer (Windows, Paciello Group), Xcode Accessibility
  Inspector (macOS, Apple).
- **Simulators**: Colour Oracle (color-blindness), No Coffee (low vision and other conditions).
- **Single-purpose tools**: Headings Map, PEAT (photosensitive epilepsy analysis), Contrast Checker
  and Colour Contrast Analyser (WebAIM / Paciello Group).

## E. Accessibility Quality Assurance (pp. 61–63)

**Plan – Create – Test (P.C.T.)**: the cycle to run through building or remediating a site/feature.
Accessibility experts and people with disabilities should be involved at every stage, not bolted on
at Test.
- **Plan**: consider accessibility from the start; include people with disabilities in research;
  document goals (define conformance target in the "definition of done"); assign responsibility
  (into job descriptions); budget for it; ensure training/expertise access; review the existing
  environment (guidelines, libraries, QA checks already in place).
- **Create**: build accessibility into IA/UX; address disabled users' needs in design decisions;
  developers meet code-level requirements; content creators produce accessible content (structure,
  alt text, descriptive headings/links/labels).
- **Test**: QA/auditors test markup and content; combine automated + manual, aware of automated
  limits; test continuously through iterative development, not just at the end; use a standard
  report structure; verify fixes; track and communicate progress.

**Agile vs. Waterfall**: Agile tests early and often, integrated into the cycle. Waterfall is
linear — each phase depends on the last, and testing happens at the end, under time/budget
pressure that often makes it rushed, partial, or skipped. Fixing accessibility issues found late in
a linear process costs more than building it in from the start.

## G. Testing for End-user Impact (pp. 70–71)

Passing WCAG's testable Success Criteria is necessary but not sufficient for real usability — the
BoK's own example: keyboard-operable navigation with dozens of tab stops technically meets the
requirement while being genuinely poor to use. Standards-based techniques also lag behind emerging
best practices sometimes, since documenting/approving a WCAG Technique is slow and some approaches
aren't yet mature or easily testable enough to formalize. Cognitive-accessibility guidance in
particular is largely **non-normative supplemental guidance** — encouraged, not required. Real user
testing (including people with disabilities, involved as early as requirements/prototyping, not
just final validation) is the only way to close the standards-vs-usability gap; input from one
person with a disability doesn't generalize to their whole group, since disability experience,
AT expertise, and needs vary widely even within one category.
