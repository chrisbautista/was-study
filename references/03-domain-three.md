# Domain Three — Remediating Issues (20%)

> Checked directly against `WASBoK.pdf` (Oct 2024, v2.3). Page numbers below refer to that PDF.
> Lowest weight of the three domains, but still worth full marks — 20% of 75 questions is 15
> questions, and this domain's content is denser and more concretely listable than its weight
> suggests.

## A. Level of Severity and Prioritization of Issues (pp. 74–76)

Testing should happen early and often through the whole production process, but when remediation
work must be prioritized (limited resources, or an already-live site/app), the BoK names **7
concrete factors**:

1. **Impact** — high/medium/low, based on whether disabled users can complete the task at all.
   High-impact: a CAPTCHA with no alternative, a keyboard-inoperable control, content completely
   hidden from programmatic output — any of these can fully block use. Medium-impact issues make
   use harder without blocking it entirely. EN 301 549 Annex B is a useful tool for assessing impact
   per user group.
2. **Low-effort repairs** — prioritize quick wins; distinguish style, markup, and functionality
   fixes by effort.
3. **Repeated issues** — a defect in a shared template, component library, or design system (or
   reused code, like a common form/dialog pattern) compounds across every instance it appears in;
   fixing it once has outsized value.
4. **Key content and tasks** — fix the highest-traffic pages first (the BoK's own framing: "20% of
   your pages get 90% of traffic"), plus core tasks like registration, search, or checkout, and new
   content/features (to avoid introducing new barriers).
5. **Cost-benefit** — weigh remediation cost against the benefit, especially for determining whether
   users can complete a task as a result.
6. **Impact on interface** — issues requiring substantial redesign can be deprioritized relative to
   issues with little to no interface impact, where appropriate.
7. **Legal risk** — whether the specific issue carries identifiable legal exposure.

## B. Recommending Strategies/Techniques for Fixing Issues (pp. 76–78)

**Failures vs. optional best practices** — a conformance failure requires a clear, documented
mapping to a WCAG Failure or a clear normative-requirement miss; describe the underlying deficiency
precisely. Content can minimally conform and still be hard to use — a good auditor flags
non-failure deficiencies too, and recommends better practice, without conflating that with a
conformance failure. WCAG's supporting documents (Understanding texts, Techniques, ARIA Authoring
Practices) help judge which category an issue falls into when it isn't obvious.

**Fixing vs. redesign** — the BoK names **5 factors** for this decision:
1. **Severity and scope of defects** — minor/localized issues favor remediation; widespread issues,
   especially in templates/design systems, may need a rewrite.
2. **Code complexity and maintainability** — old, poorly structured code makes remediation harder
   and costlier; a rewrite can be cleaner and more maintainable.
3. **User impact** — prioritize actual user experience; severe hindrance may justify a rewrite over
   a patch.
4. **Resource availability** — time/budget/expertise available; remediation is usually faster and
   cheaper, but a rewrite can be more robust and future-proof if resources allow.
5. **Future-proofing** — a rewrite can incorporate current/emerging best practices for
   longer-term resilience.

In practice, a **hybrid approach** is common: remediate critical issues immediately while planning
a longer-term rewrite for sustainable accessibility.

## C. Integrate Accessibility into the Procurement Process (pp. 79–81)

Like security and privacy, procurement is the point of maximum leverage over how accessible a
purchased product/service ends up being.

**What accessibility experts provide to purchasers**: governance-practice guidance; ICT procurement
standards advice (e.g. EN 301 549); suitable RFP/tender questions; evaluation of tender responses,
ACRs, and VPATs; product testing; suggested contract language; vendor management (defect
remediation, accessibility roadmaps).

**What accessibility experts help vendors do**: audit existing systems; remedy defects; create
ACRs; respond to tender accessibility questions.

**Accessibility Conformance Reports (ACRs)** — an ACR is a reporting format built on the **Voluntary
Product Accessibility Template (VPAT)**, produced by the Information Technology Industry Council
(ITI). The terms are used interchangeably in practice: what a vendor calls "our VPAT" is, once
filled out, technically an ACR. **VPAT editions, exactly as named**:
- **VPAT 2.4 Rev 508** — U.S. Section 508
- **VPAT 2.4 Rev EU** — EN 301 549
- **VPAT 2.4 Rev WCAG** — the WCAG 2.1 version specifically (not "any WCAG level" — the BoK names
  2.1 for this edition)
- **VPAT 2.4 INT** — incorporates Section 508 + EN 301 549 + WCAG 2.1 together

Conformance levels per criterion, **exact BoK wording**:
- **Supports** — meets the criterion via at least one method, with no known defects, or with
  equivalent facilitation.
- **Partially Supports** — some product functionality doesn't meet the criterion.
- **Does Not Support** — the *majority* of relevant functionality fails the criterion.
- **Not Applicable** — the criterion doesn't apply to this product.

It's preferable for an independent accessibility professional to produce the ACR rather than the
vendor doing it in-house. In practice, very few products fully "Support" every criterion — a
Partially/Does Not Support entry is useful signal for what to scrutinize during product review.

**Mitigating accessibility defects** once known — the BoK's 5-point list: obtain a remediation
roadmap from the vendor; include binding accessibility commitments in the contract; put an
alternative-access plan in place for affected users; monitor vendor performance against defect
management over time; factor accessibility performance into contract negotiations and renewals.

**Accessibility maturity models — exactly two named for procurement**, both confirmed in the BoK
text (this resolves an earlier open question in this folder — see AGENTS.md):
1. **PDAA (Policy Driven Adoption for Accessibility)** — an initiative by NASCIO (the National
   Association of Chief Information Officers) helping procurement organizations select vendors who
   can meet accessibility requirements.
2. **The W3C Accessibility Maturity Model's Procurement dimension** — assesses sourcing,
   negotiation, and vendor selection by reviewing accessibility processes, criteria, contract
   language, and decision-making across the procurement lifecycle.

The Business Disability Forum model (the one CPACC covers) is **not** referenced anywhere in the
WAS BoK — don't cross-apply it here.
