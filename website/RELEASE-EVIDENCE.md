# Release evidence

Record the candidate commit, deployment URL, review date and reviewer for each check. Pending means not verified; automated evidence does not substitute for manual approval.

| Gate | Evidence required | Status |
| --- | --- | --- |
| Visual baselines | Review CI captures for both themes and widths; approve exact images from candidate commit before storing baselines | Pending |
| Laboratory CLS | Representative route test at 390 and 1440, maximum 0.10 | Pending CI |
| Field performance | Search Console or CrUX URL/origin scope, 28-day period, p75 LCP, INP and CLS; mark insufficient traffic unavailable | Pending |
| WCAG 2.2 AA | Applicable criteria, keyboard and screen reader results, zoom/reflow, contrast, target size, focus visibility and defects | Pending |
| SEO | Search Console ownership, submitted sitemap, indexed pages, URL inspection and canonical status | Pending |
| Physical devices | Actual iOS Safari and Android Chrome hardware, orientation, touch, navigation, diagrams and progress | Pending |
| TOC integration | Replace protected setter only after click, scroll, history, mobile and guided-mode regression coverage | Pending |
| CSS consolidation | Compare computed styles and reviewed screenshots before and after each removal | Pending |
| Technical review | Independent reviewer, Git version, OS, disposable repository reproduction, findings and corrections | Pending |
| External links | Scheduled audit artifact; manually investigate blocked or transient responses | Pending |

## Review record

For each finding record route, environment, expected result, actual result, severity, evidence link and resolution commit. Never include credentials or personal browsing data. Re-run affected checks after fixes.
