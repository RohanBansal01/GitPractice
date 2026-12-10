# GitPractice 📚

[Open GitPractice website](https://rohanbansal01.github.io/GitPractice/) — browse the complete learning guide online.

[![Git practice quality](https://github.com/RohanBansal01/GitPractice/actions/workflows/quality.yml/badge.svg?branch=master)](https://github.com/RohanBansal01/GitPractice/actions/workflows/quality.yml)

[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repo-black?logo=github)](https://github.com/RohanBansal01/GitPractice)

**GitPractice** is a hands-on repository for learning, practicing, and mastering **Git and GitHub**, from fundamentals to advanced real-world workflows.

This repository focuses on **how Git actually works**, not just memorizing commands.

Created and maintained by [Rohan Bansal (@RohanBansal01)](https://github.com/RohanBansal01). GitPractice is a free, MIT-licensed learning resource for students and software developers. Start with the [learning roadmap](gitpractice-roadmap.md), practice in the [interactive learning platforms](resources/interactive-platforms.md), or explore the [advanced curriculum](advanced-curriculum.md).


---

## 📖 Table of Contents

- [1. Project Overview](#1-project-overview)
- [2. Repository Structure](#2-repository-structure)
- [3. Engineering Review and Delivery Standards](#3-engineering-review-and-delivery-standards)
  - [3.1 Engineering Docs and Guides](#31-engineering-docs-and-guides)
- [4. Common Confusion: Git vs GitHub vs GitLab](#4-common-confusion-git-vs-github-vs-gitlab)
- [5. Installation and Setup](#5-installation-and-setup)
- [6. How to Use This Repository](#6-how-to-use-this-repository)
- [7. Features](#7-features)
- [8. Contributing](#8-contributing)
- [9. License](#9-license)
- [10. Maintainer](#10-maintainer)
- [Technical qualifications](#technical-qualifications)
- [Advanced Git and GitHub curriculum](#advanced-git-and-github-curriculum)
- [Visual summary](#visual-summary)
- [Quality assurance and reproducible labs](#quality-assurance-and-reproducible-labs)
- [GitHub tricks and developer productivity](#github-tricks-and-developer-productivity)
- [Cite, share and explore](#cite-share-and-explore)
- [Interactive practice](#interactive-practice)

---

## 1. Project Overview

| Learning goal | Start here |
|---|---|
| Fundamentals | [Basic commands](basic-commands.md) |
| Structured study | [Roadmap](gitpractice-roadmap.md) |
| Advanced topics | [Curriculum](advanced-curriculum.md) |
| Production recovery | [Scenarios](real-world-scenarios/README.md) |
| Productivity | [GitHub tricks](github-tricks.md) |
| Automated practice | [Labs](quality-assurance.md) |
| Professional workflows | [Engineering guides](docs/README.md) |

This repository helps you:

- Understand Git fundamentals (commits, branches, merges)
- Practice common Git commands and workflows
- Learn advanced concepts like rebasing, stashing, and cherry-picking
- Build confidence with Git internals and disaster recovery
- Follow best practices for collaborative, team-based Git usage

---

## 2. Repository Structure

```bash
GitPractice/
│
├── .github/workflows/quality.yml
├── advanced-git/README.md
├── debugging/README.md
├── repository-management/README.md
├── internals/README.md
├── github/README.md
├── real-world-scenarios/README.md
├── tests/
│   ├── check_docs.py
│   └── git_labs.py
├── advanced-curriculum.md
├── quality-assurance.md
├── CONTRIBUTING.md
├── SECURITY.md
├── CODE_OF_CONDUCT.md
├── docs/
│   ├── pull-request-guidelines.md
│   ├── engineering-vocabulary.md
│   ├── engineering-foundations.md
│   ├── git-github-shortcuts.md
│   ├── git-tools-industry-guide.md
│   ├── github-markdown.md
│   └── tickets-and-issue-tracking.md
│
├── github-tricks.md
├── gitpractice-roadmap.md
├── basic-commands.md
├── git-workflow.md
├── git-internals.md
├── branching.md
├── rebasing.md
├── stashing.md
├── conflicts.md
├── disaster-recovery.md
│
├── resources/
│   ├── README.md
│   ├── interactive-platforms.md
│   ├── official-documentation.md
│   ├── youtube-playlists.md
│   ├── git-tools.md
│   └── cheat-sheets.md
│
├── README.md
└── LICENSE
````

> Folder names are intentionally **lowercase and hyphenated** for consistency and cross-platform compatibility.

---

## 3. Engineering Review and Delivery Standards

This section explains how pull requests, code reviews, and engineering workflows are handled in professional teams.

---

### 3.1 Engineering Docs and Guides

These documents reflect how Git, GitHub, and engineering practices are handled in real-world professional teams.

#### 📄 Pull Request Guidelines

→ [docs/pull-request-guidelines.md](docs/pull-request-guidelines.md)

How to create high-quality pull requests, conduct code reviews, handle approvals, and follow professional do’s and don’ts.

#### 🧠 Engineering Vocabulary

→ [docs/engineering-vocabulary.md](docs/engineering-vocabulary.md)

Common industry terms every software engineer should know when working with Git, GitHub, code reviews, and production systems.

#### 🏗 Engineering Foundations

→ [docs/engineering-foundations.md](docs/engineering-foundations.md)

Core engineering principles including ownership, production mindset, incident handling, rollback strategies, and trade-off analysis.

#### ⚡ Git and GitHub Shortcuts

→ [docs/git-github-shortcuts.md](docs/git-github-shortcuts.md)

Common Git and GitHub shortcuts used in real-world projects, terminals, and daily developer workflows.

#### 🛠 Git Tools – Industry Guide

→ [docs/git-tools-industry-guide.md](docs/git-tools-industry-guide.md)

A practical comparison of Git Bash, GitHub CLI, terminal tools, and what professionals use in day-to-day development.

#### 📝 GitHub Markdown Guide

→ [docs/github-markdown.md](docs/github-markdown.md)

Industry-grade GitHub Markdown standards for READMEs, documentation, pull requests, and issues.

#### 🎫 Ticketing Workflow Guide (JIRA, Azure DevOps, ServiceNow, GitHub Issues)

→ [docs/tickets-and-issue-tracking.md](docs/tickets-and-issue-tracking.md)

Explains how ticketing systems work in real companies, including ticket lifecycle, types, priority vs severity, and how tickets connect with branches, commits, PRs, QA, and releases.

---

These documents explain:

* How PR reviews work in teams
* What reviewers expect
* How to give and receive feedback professionally
* How to think like a senior engineer in real-world projects
* How to handle incidents, rollbacks, and production issues

> Understanding PR reviews and engineering foundations is useful in collaborative projects.

<img width="800" height="600" alt="image" src="https://github.com/user-attachments/assets/d4ffabc6-9b5f-499d-9e86-853baa9e9b7e" />

---

## 4. Common Confusion: Git vs GitHub vs GitLab

Many people confuse **Git**, **GitHub**, and **GitLab**.
This repository focuses primarily on **Git**, while demonstrating how it is used with platforms like GitHub and GitLab.

| Tool       | What it is                                          |
| ---------- | --------------------------------------------------- |
| **Git**    | A distributed version control system (runs locally) |
| **GitHub** | A hosting and collaboration platform for Git        |
| **GitLab** | A DevOps platform built around Git                  |

> Git manages history.
> GitHub and GitLab both provide Git hosting, collaboration, CI/CD and other software lifecycle capabilities.

If you understand Git deeply, switching between GitHub, GitLab, or any future tool becomes easy.

---

## 5. Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/RohanBansal01/GitPractice.git
cd GitPractice
```

2. Open the Markdown lessons and run exercises in a disposable repository.

---

## 6. How to Use This Repository

This repository is structured to help you learn Git step by step:

1. Each lesson focuses on a single Git concept (example: [branching](branching.md), [rebasing](rebasing.md), [disaster recovery](disaster-recovery.md))
2. Start by following the GitPractice roadmap:

   * [GitPractice Roadmap](gitpractice-roadmap.md)
3. Run Git commands locally to experiment with the examples and exercises
4. Modify files and practice recovery only in disposable repositories, never in a repository containing valuable work.

> Tip: Don’t just memorize commands — understand what Git is doing behind the scenes.

You can also explore additional learning material here:

* [resources/README.md](resources/README.md)

---

## 7. Features

* Beginner through advanced Git and GitHub coverage
* Practical real-world workflows (not academic theory)
* Git internals explained in a developer-friendly way
* Disaster recovery scenarios to build confidence
* Suitable for solo learning and team preparation

---

## 8. Contributing

Contributions are welcome. See [contribution guidelines](CONTRIBUTING.md) and [security reporting](SECURITY.md).

1. Fork the repository
2. Create a new branch:

```bash
git checkout -b feature-name
```

3. Make your changes and commit:

```bash
git status
git add README.md
git diff --cached
git commit -m "Add feature"
```

4. Push your branch:

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## 9. License

This project is licensed under the **MIT License**.
See the [LICENSE](LICENSE) file for details.

---

## 10. Maintainer

**Maintained by [Rohan Bansal](https://github.com/RohanBansal01)**

---

Git is safest when you understand how to recover, not just how to commit.



## Technical qualifications

Use Git 2.28 or newer for the baseline labs; switch and restore require 2.23, SSH signing requires 2.34, and rebase --update-refs requires 2.38. Prefer a currently supported Git release. Fork and clone your fork before contributing if you lack write access. Pull requests are a collaboration policy, not a Git requirement. Replace sample paths and branch names with actual values.


## Advanced Git and GitHub curriculum

Continue with the [68-topic advanced curriculum](advanced-curriculum.md), including daily Git, debugging, repository management, internals, GitHub workflows and production scenarios.


## Visual summary

```mermaid
flowchart TD
 A["Start with basic commands"] --> B["Branching and collaboration"] --> C["Conflicts and recovery"] --> D["Git internals"] --> E["Advanced curriculum"]
```

## Quality assurance and reproducible labs

[Run the automated Git exercises and documentation checks](quality-assurance.md).

## GitHub tricks and developer productivity

Explore [GitHub tricks](github-tricks.md) for URL transformations, search, shortcuts, CLI recipes and hosted developer tools.

## Cite, share and explore

GitPractice is a free Git and GitHub learning resource for students and developers. If it helps you, consider starring the repository to bookmark it and sharing a useful lesson with others.

- [AI-readable learning index](llms.txt)
- [Citation metadata](CITATION.cff)
- [Project metadata](codemeta.json)
- [Publishing and discovery guide](DISCOVERABILITY.md)

## Interactive practice

Practice using the [external interactive learning platforms](resources/interactive-platforms.md), [reproducible labs](quality-assurance.md) and [downloadable quick reference](https://rohanbansal01.github.io/GitPractice/git-cheat-sheet.txt). The website supports browser-local lesson completion tracking.

[Back to top](#gitpractice-)
