# UI acceptance protocol

Automated evidence is not manual sign-off. Record commit, deployment URL, date, tester, device, OS, browser, viewport, theme, route, expected and actual result, screenshot and issue severity. Do not record personal information without consent.

## Visual review
Download website-browser-evidence from CI. Review every generated route at all eight widths and both themes across Chromium, Firefox and WebKit. Review viewport captures at 390 and 1440; scroll long pages manually at all widths. Check headings, dividers, code frames, diagrams, tables, navigation, sticky elements, footer, overflow, spacing, typography and focus. Record each route and pass/fail; fix defects and rerun.

## Real devices
Use physical iPhone Safari, Android Chrome, tablet and desktop. Test portrait and landscape, touch targets, pinch zoom, keyboard, browser back, search, menu, theme, code copy, focus mode, step navigation, completion/undo, links and 404. Record actual hardware; emulation does not count.

## Accessibility
Target WCAG 2.2 AA. Automated axe checks are a subset. Manually verify keyboard-only operation, focus visibility/order and not obscured, skip link, screen reader (VoiceOver/NVDA/TalkBack), headings, meaningful link names, diagrams and alternatives, contrast, 200% zoom, 320px reflow, target size, reduced motion and status announcements. Record applicable success criteria and evidence. No compliance claim until reviewed.

## Performance
CI records lab LCP, session-window laboratory CLS, navigation timing and event samples (not INP). Review representative pages on mobile and desktop. For real Core Web Vitals use Search Console/CrUX field data where available: p75 LCP <=2.5s, INP <=200ms, CLS <=0.1. If insufficient traffic, report unavailable, not passed. Lab measurements are diagnostic, not field data.

## Learner study
Recruit consenting beginners and experienced developers. Ask them to find a first lesson, explain staging, locate a recovery command, copy an example, switch theme, resume progress and find an external practice resource. Observe without coaching; record completion, time, errors, confusion and voluntary feedback. No fabricated participants or results.

## Sign-off
- Automated build and full browser matrix: pending CI
- Manual every-page visual review: pending
- Physical devices: pending
- Manual WCAG review: pending
- Field performance: pending availability
- Learner study: pending recruitment
- Resolve defects and repeat affected checks before claiming a 9.5 design target.

## CI tiers
Routine PRs run Chromium at 390 and 1440 with axe checks and viewport captures in both themes; full three-browser, eight-width audit runs weekly or via workflow_dispatch. Full screenshots are captured at 390 and 1440 only. Before design sign-off, manually dispatch the full audit on the candidate branch and review the results. Superseded runs are cancelled. Scheduled audits do not deploy.

## Final refinement acceptance
Full audit adds 1920px; captures viewport screenshots at 390 and 1440 (not entire long documents). Inspect long pages by scrolling manually. Routine tests include enlarged text/landscape and guided-reading focus. Lab guardrails: navigation duration <10s and CLS <=0.10; these are coarse regression limits, not field CWV certification. Verify manual/scheduled audit does not deploy. Record actual visual/device/learner evidence before assigning a final score.

See [quality assurance](../quality-assurance.md).


## Navigation glass acceptance
On each route with navigation, check left sidebar links, disclosure headings, desktop table of contents and mobile table of contents in both themes. Hover adjacent rows and verify the glass highlight expands without moving text or changing the selected page. Keyboard focus must remain visible; touch must not require a hover gesture. Verify native current-page and current-section states, fragment navigation in both reading modes, collapsed groups and reduced motion. Decorative layers must not intercept clicks or introduce overflow. The automated sidebar test checks hover rendering and reduced motion; manual visual review remains required.

## Quality hardening evidence
Routine CI captures every route at mobile and desktop widths in both themes. These captures are review artifacts, not approved visual baselines. Lab CLS above 0.10 fails the representative-route release test; LCP above 2.5 seconds remains diagnostic. Manual device, screen reader, learner and field performance sign-off remains outstanding until actual evidence is recorded.

## Release evidence checklist
Use [release evidence](RELEASE-EVIDENCE.md) to record actual review results. Do not approve screenshots solely because CI generated them.
