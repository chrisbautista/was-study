# WAS Exam Overview

> Sources: IAAP WAS Body of Knowledge, Oct 2024, v2.3 (`WASBoK.pdf`, in this folder), IAAP
> Professional Certification Handbook (Jan 2026 ed. #2, general — applies across CPACC/WAS/ADS), and
> Deque's WAS Certification Exam Guide summary.

## What the credential is

WAS (Web Accessibility Specialist) is IAAP's **technical** web-focused certification — aimed at
practitioners with intermediate experience (IAAP's own guidance: 3–5 years in a web accessibility
role: developer, designer, UX/QA, or content). Unlike CPACC's cross-disciplinary conceptual scope,
WAS assumes working familiarity with HTML, CSS, and JavaScript, and tests your ability to build,
identify, and remediate accessibility issues in actual web solutions.

**Related credentials:** CPACC (foundational, cross-disciplinary) and ADS (Accessible Document
Specialist) are the other two. **CPACC + WAS = CPWA** (Certified Professional in Web Accessibility) —
held automatically once you hold both underlying certifications. This is the credential this whole
two-cert plan is aiming at.

## Domain weightings — memorize these

| Domain | Topic | Weight |
|---|---|---|
| **One** | Creating Accessible Web Solutions | **40%** |
| **Two** | Identify Accessibility Issues | **40%** |
| **Three** | Remediating Issues | **20%** |

### Domain One at a glance
- W3C guidelines/specs: **WCAG 2.2** (the exam's primary version — see AGENTS.md gotcha), ATAG,
  WAI-ARIA, EN 301 549
- Basic programming knowledge: JS + accessibility APIs, semantic HTML vs. custom controls,
  device-independent event handlers, dynamic content, focus/state management
- Building interactive ARIA widgets (combobox, dialog, tabs, accordion, menu button, disclosure)
- Using ARIA correctly: accessible names/descriptions, the Authoring Practices Guide, the
  accessibility tree
- Standard vs. custom controls; when a native element beats an ARIA-patched one
- Single Page Applications: focus management, live regions, AJAX update announcements
- User strategies by disability: no/low vision, limited reading capacity, cognitive, motor, auditory

### Domain Two at a glance
- Interoperability and compatibility across browser/AT combinations
- WCAG-EM conformance evaluation methodology, target conformance levels
- Manual testing with assistive technologies (screen reader, keyboard, low vision, cognitive, touch)
- Automated tools and ACT Rules; what automated testing can and can't catch
- Accessibility QA planning; end-user impact testing

### Domain Three at a glance
- Assessing issue severity and prioritizing remediation
- Distinguishing WCAG failures from best-practice recommendations; fix vs. redesign calls
- Procurement: accessibility expert roles, conformance reporting (VPAT/ACR), maturity models

## Format and scoring

- **75 multiple-choice questions, 2 hours**, delivered via Pearson VUE (test center or remote
  proctoring) — same delivery mechanism as CPACC. Each question: one correct answer, one
  near-correct distractor, two incorrect options, radio-button selection.
- **No practical or demonstration component.** You are never asked to operate a screen reader, write
  code, or share your screen doing either — every question is answered by selecting a radio button.
  (See the "How Christopher studies" note in `../AGENTS.md` — hands-on AT practice is prep technique,
  not exam content.)
- IAAP does **not** issue percentage scores. Scaled score **200–800**, **passing mark 600** — this is
  the same scale used across all IAAP certifications (per the general Certification Handbook), not a
  WAS-specific number.
- Domain-level feedback only (above-standard / near-standard / below-standard), no per-question
  breakdown of right/wrong.

## Preparation time

IAAP's own estimate: **30–80 hours total.** Official prep course content runs ~15–30 hours;
the rest is self-study and practice. Given the identified gap (strong on code, weak on hands-on AT
testing), lean toward the higher end of that range and weight the extra hours toward Domain Two.

The BoK is explicit that this isn't a coding test: "The WAS exam does not cover the details of
JavaScript programming syntax... a person should be able to pass the exam without being a
professional JavaScript programmer." What's required instead is hands-on experience recognizing and
reasoning about accessibility issues in code you're shown, not writing code from scratch.

## Retake policy

Same structure as CPACC (per the general Certification Handbook, not WAS-specific):
- Must wait **two exam sessions** before reapplying after a fail.
- May retake at a **reduced rate once** within one year of the first attempt.
- Maximum **two retakes within a year** of the original exam.

## Eligibility

No hard prerequisite is enforced by IAAP for WAS — anyone can apply. In practice, the exam assumes
working HTML/CSS/JS knowledge; there's no formal gate checking for it. CPACC is **not** a
prerequisite for WAS despite the natural pairing into CPWA — they can technically be taken in either
order or independently.

## Session logistics — confirmed (Sep 6, 2026, from IAAP's Exam Session Dates page)

IAAP runs **six exam sessions a year** in two-month blocks. Confirmed dates relevant to this plan:

| Session | Applications open | Applications close | Payment due | Exam window | Results sent |
|---|---|---|---|---|---|
| **Nov/Dec 2026 (CPACC)** | Oct 28, 2026 | **Nov 12, 2026, 5pm ET** | Nov 18, 2026 | Nov 12 – Dec 9, 2026 | Jan 6–20, 2027 |
| **Jan/Feb 2027** | Jan 6, 2027 | Jan 20, 2027, 5pm ET | Jan 27, 2027 | Jan 20 – Feb 17, 2027 | Mar 17–31, 2027 |
| **Mar/Apr 2027 (WAS target)** | Mar 3, 2027 | **Mar 17, 2027, 5pm ET** | Mar 24, 2027 | Mar 17 – Apr 14, 2027 | May 19 – Jun 2, 2027 |

**Why Mar/Apr 2027, not Jan/Feb 2027**: Jan/Feb 2027's application window (Jan 6–20) closes on
essentially the same day CPACC results arrive (Jan 6–20) — there's no real margin to see the CPACC
outcome, let alone get any dedicated post-CPACC WAS study in, before that application would need to
be submitted. Mar/Apr 2027 gives a full ~15-week prep runway after the CPACC exam ends (Dec 9) with
its application deadline (Mar 17) landing comfortably after CPACC results are long known.

**The 6-month math is worth being explicit about, because it's tighter than "Mar/Apr 2027" sounds**:
- From **today (Sep 6, 2026)** to WAS results (May 19–Jun 2, 2027) is **~8.5–9 months** — not inside
  a strict 6-month-from-now window.
- From the **CPACC exam window opening (Nov 12, 2026)** to WAS results (~Jun 2, 2027 at the latest)
  is **~6.6 months** — close to 6 months, slightly over depending on which end of each date range you
  count from.
- From **CPACC results arriving** (~Jan 6–20, 2027) to **WAS results arriving** (~May 19–Jun 2, 2027)
  — i.e. how long between actually holding one credential and the other — is **~4–5 months**, which
  *is* comfortably inside 6 months.

**The only way to hit a strict 6-months-from-today target would be the Jan/Feb 2027 session** — but
that's the one flagged above as too tight to prep for responsibly, since it would mean applying
before there's been any real post-CPACC study time at all. **Decided (Sep 6, 2026): Christopher is
keeping Mar/Apr 2027 as the target**, accepting that it runs a couple of months past a strict
6-months-from-today reading, in exchange for an actual prep runway after CPACC. Don't reopen this
question — it's settled, not still open.

## Official links worth bookmarking

- [IAAP Certification Overview](https://www.accessibilityassociation.org/certification-overview)
- [About WAS](https://www.accessibilityassociation.org/was)
- [WAS Content Outline](https://www.accessibilityassociation.org/was-content-outline)
- [WAS Body of Knowledge PDF](https://www.accessibilityassociation.org/sfsites/c/resource/WASBoK_PDF) 
- [Certification Exam Session Dates](https://www.accessibilityassociation.org/exam-session-dates)
- [Continuing Accessibility Education Credits (CAEC) and Renewal FAQ](https://www.accessibilityassociation.org/caecs-faq)

> **Verify before you register**, same rule as CPACC: question format, fees, and session windows
> change. Check the current values on IAAP's site rather than trusting any secondhand number,
> including this file.
