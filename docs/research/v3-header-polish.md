# V3 header polish

19 December 2026

The next comparison should change what the header does before Menu opens. The
earlier rounds explored how a hidden list opens, how it looks once open, and
how the sticky surface changes with scroll. The three latest treatments still
share a translucent top bar, while the quiet rail, editorial index, and floating
panel devote different amounts of space and visual weight to the same few
destinations. Comparing how the closed header meets the cobalt hero is likely
to explain more of the owner's reaction than another change to panel geometry.
[Earlier prototype notes](../prototypes/v3-header.md) · [Earlier research](v3-header-inspiration.md)

## Why the prototypes may feel unfinished

- **The bar and hero compete for the same edge.** In the local captures the
  blue translucent bar sits over a heavily blurred cobalt hero. The bar still
  reads as a separate layer even when the colors are related. Glass fixed the
  abrupt 48px color change documented in round 2. Matching the header's left
  edge, text rhythm, and vertical spacing to the hero would test the remaining
  composition problem.
- **There are several equally prominent signals.** The menu control, future
  theme preview, thin rules, and visible navigation label repeat across the
  latest treatments. The comparison toolbar competes for attention from the
  bottom of the screen. A clean capture with the toolbar and theme placeholder
  hidden would test how much of the impression comes from the study UI. Check
  the future control's footprint separately.
- **The menu decoration is doing more work than the destinations need.** The
  quiet rail leaves a large utility gap, the index adds numbering and blurbs,
  and the floating version frames each destination as a tile. For four
  familiar page names, these details can make navigation feel heavier. Use
  one current-page cue and a compact utility grouping as a visual control.

These are hypotheses from the local comparison and documented prototype
behavior. The external examples below establish layout or interaction
precedents. Their appearance and usability on devices were outside this review.

## Three directions to compare

| Direction | Adaptation for V3 | Trade-off |
| --- | --- | --- |
| **Visible destinations in a second row** | Place Home, Projects, Experience, and About in one text row beneath the name and Menu. Let the row scroll with the page while the compact top bar and Menu stay within reach. On wider layouts, combine name and destinations on one content-aligned line when space allows. USWDS bases its basic header on the number of sections and available room next to the site name. GOV.UK's service navigation demonstrates a separate navigation container with a Menu toggle and explicit current link. [USWDS basic header](https://designsystem.digital.gov/components/header/#basic-header) · [GOV.UK service navigation](https://design-system.service.gov.uk/components/service-navigation/) | Exposes each destination on landing and leaves more reading space once scrolled. It adds a row at the top and repeats links inside Menu. Check the full four-label row with 44px targets at 320px, at enlarged text sizes, and on a short screen. Collapse the row when its content outgrows the available space. |
| **Hero-aligned masthead with a local disclosure** | Make the name and Menu the quiet top line of the hero. Carry the hero's gutter through the bar and preserve a stable touch target and bar height. Open one compact, opaque block of plain links directly below the bar, with the current page indicated and résumé/contact grouped close to the last row. Hold the page visibly in context and try a non-modal disclosure. W3C's example provides a button, ordinary links, expanded state, and Escape behavior. [W3C disclosure navigation](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/) | Has the smallest initial footprint and fewest decorative elements. Every destination costs an extra tap on narrow screens. Check focus and dismissal alongside the sticky positioning, especially when the open disclosure overlaps the next focusable element. |
| **Navigation in the page introduction** | Let the Home composition lead with links into the portfolio's work, using the hero or its immediate continuation. Keep a labeled persistent Menu for the complete list, dedicated Home, and utilities across routes. On project briefs, consider a single Projects parent link near the brief heading so deep links retain context. Jeremy Keith's homepage demonstrates weaving links into a personal introduction. W3C's breadcrumb pattern provides the hierarchy model for a parent link within a longer trail if one is needed. [Adactio homepage](https://adactio.com/) · [W3C breadcrumb pattern](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/) | Gives a portfolio visitor a path into the work before they need the header. It puts more weight on Home's editorial ordering and can duplicate existing actions. Check a direct landing on Projects and a project brief, where the Home introduction is absent. |

Use existing labels and content ordering first. If the introduction needs a
short selection of destinations or new copy, declare both in typed content.
Test utility placement independently, with résumé/contact in the menu only
on narrow screens and their current exposed position at wider widths as the
starting point. Try a more visible single utility only if the owner wants a
particular action prioritized. Keep the home-linked name and dedicated Home
destination.

## First comparison

1. Compare the visible row and the local disclosure at 360px on Home and
   Projects, with matching typography, surface, and destination order. Include
   a clean capture of the current header. Show each at the top, mid-hero, and
   after the cobalt-to-navy boundary. Compare the edge alignment and active
   state before tuning blur or animation.
2. Open the menu while scrolled and ask someone to find Experience, open the
   résumé, and return Home. Start one task from a direct project-brief link.
   Note any wrong turn, obscured target, or uncertainty about the active page.
   Show the in-page introduction direction if both header treatments still
   feel detached from the page.
3. Check 320px, 768px, and a short phone viewport for clipping, wrapping, and
   reach. Check 1280px and 1920px for alignment with the hero and body content.
   Keep the trigger at the top while scrolling. Use available container width
   for layout and 44px targets for the touch-first view below 64rem.
   [Touch-first ADR](../adr/0003-touch-first-below-64rem.md) · [Adaptive layout ADR](../adr/0004-layouts-adapt-to-their-space.md)
4. For a disclosure, check Tab order, Escape, and focus return. For a modal
   comparison, check initial focus, contained Tab order, Escape, and focus
   return. When closed, verify that the sticky bar leaves focused links visible
   as the page scrolls. Compare a brief state transition with reduced motion.
   [W3C disclosure navigation](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/) · [W3C modal dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) · [W3C focus visibility guidance](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
