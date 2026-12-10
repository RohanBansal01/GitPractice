# Advanced Git and GitHub curriculum

[Main repository](README.md) · [Foundation roadmap](gitpractice-roadmap.md)

## Table of contents

1. [Advanced daily Git — 10 topics](advanced-git/README.md)
2. [Debugging and investigation — 8 topics](debugging/README.md)
3. [Repository management — 10 topics](repository-management/README.md)
4. [Deep Git internals — 10 topics](internals/README.md)
5. [Professional GitHub workflows — 14 topics](github/README.md)
6. [Production scenarios — 16 topics](real-world-scenarios/README.md)

```mermaid
flowchart TD
 A[Existing foundations] --> B[Advanced daily Git]
 B --> C[Debugging]
 B --> D[Repository management]
 D --> E[Deep internals]
 C --> F[Production scenarios]
 E --> F
 B --> G[GitHub workflows]
 G --> F
```

## How to study

Use disposable repositories for local experiments and authorized sandbox repositories for GitHub features. Start with the existing foundations; the advanced chapters extend them and the scenarios apply them rather than restating full tutorials. Each chapter has a clickable contents list and links back here. Mermaid diagrams render on supported GitHub Markdown pages; they are static flowcharts, not executable simulations.

## Validation status

This curriculum covers 68 topics with topic-specific diagrams and expanded technical notes. A self-contained reset and restore lab is available in the advanced daily Git chapter. Automated workflows cover selected Git labs, local Markdown links, example inventory and Mermaid rendering. Check actual CI results; examples and external references have not been exhaustively verified, and some prerequisites require manual setup. Consult the linked official documentation before production use.

## Automated practice

See [quality assurance](quality-assurance.md) for 13 isolated Git labs and the scope of automated checks.

## GitHub tricks and developer productivity

Explore [GitHub tricks](github-tricks.md) for URL transformations, search, shortcuts, CLI recipes and hosted developer tools.

For baseline exercises use Git 2.28 or newer; newer features have individual requirements (SSH signing 2.34, rebase --update-refs 2.38). Prefer a supported release.

## Supporting study

Use the [engineering guides](docs/README.md), [learning resources](resources/README.md) and [foundation roadmap](gitpractice-roadmap.md) as needed. Demonstrate each workflow in a disposable repository before applying it to shared history.

[Back to top](#advanced-git-and-github-curriculum)
