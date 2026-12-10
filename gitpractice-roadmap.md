# GitPractice – Learning Roadmap 🧭

This roadmap is designed to take you from **Git beginner → confident team contributor → senior-level Git user**.

The goal is not memorizing commands, but **understanding what Git is doing and how to recover when things go wrong**.

<img width="600" height="428" alt="image" src="https://github.com/user-attachments/assets/6d0ce931-1661-4da4-b523-0d3c95c02656" />

---

## 📚 Index

1. [Level 1: Foundations (Beginner)](#1-level-1-foundations-beginner)
2. [Level 2: Branching & Local Workflows (Intermediate)](#2-level-2-branching--local-workflows-intermediate)
3. [Level 3: Remote Workflows (Team-Ready)](#3-level-3-remote-workflows-team-ready)
4. [Level 4: Git Internals (Confidence Layer)](#4-level-4-git-internals-confidence-layer)
5. [Level 5: Disaster Recovery (Senior-Level)](#5-level-5-disaster-recovery-senior-level)
6. [Additional Documentation / Reference Docs](#6-additional-documentation--reference-material)
7. [Git Learning Resources](#7-git-learning-resources)
8. [Final Mental Model](#8-final-mental-model)
9. [How to Use This Roadmap](#9-how-to-use-this-roadmap)

---

## 1. Level 1: Foundations (Beginner)

**Goal:** Become comfortable using Git locally without fear.

### 1.1 Topics

* What Git is (snapshot-based, not diff-based)
* Repository, working tree, staging area
* Commits and commit history

### 1.2 Practice From Repo

* [basic-commands.md](basic-commands.md)

### 1.3 Must-Know Commands

The command names in this roadmap are topics to study, not a runnable script. Consult the linked lessons for arguments and prerequisites.

```bash
git init
git status
git add
git commit
git log
git diff
```

### 1.4 You’re Ready to Move On When

* You understand what a commit represents
* You know what is staged vs unstaged
* You can stage selected edits, commit them and inspect the resulting history

---

## 2. Level 2: Branching & Local Workflows (Intermediate)

**Goal:** Work with branches confidently and understand history.

### 2.1 Topics

* Branches as pointers
* Merging vs rebasing
* Conflict basics
* Temporarily shelving work with stash

### 2.2 Practice From Repo

* [branching.md](branching.md)
* [stashing.md](stashing.md)
* [rebasing.md](rebasing.md)
* [conflicts.md](conflicts.md)

### 2.3 Must-Know Commands

```bash
git branch
git switch
git merge
git rebase
git cherry-pick
git stash
```

### 2.4 Common Mistakes to Learn From

* Rebasing shared branches
* Resolving conflicts without understanding them

### 2.5 You’re Ready to Move On When

* You can explain the difference between merge and rebase
* You can fix a simple conflict calmly

---

## 3. Level 3: Remote Workflows (Team-Ready)

**Goal:** Work safely with other developers.

### 3.1 Topics

* Remotes and remote-tracking branches
* `fetch` vs `pull`
* Push safety rules

### 3.2 Practice From Repo

* [git-workflow.md](git-workflow.md)

### 3.3 Must-Know Commands

```bash
git remote -v
git fetch
git pull
git push
```

### 3.4 Senior Rules

* Prefer `fetch` over blind `pull`
* Avoid force-pushing shared branches unless explicitly coordinated and permitted
* Always understand what you are pushing

### 3.5 You’re Ready to Move On When

* You understand what `origin/main` really is
* You can explain why a push was rejected

---

## 4. Level 4: Git Internals (Confidence Layer)

**Goal:** Understand *why* Git behaves the way it does.

### 4.1 Topics

* `.git` directory
* Objects (commit, tree, blob, annotated tag)
* Refs, HEAD, detached HEAD
* Reflog

### 4.2 Practice From Repo

* [git-internals.md](git-internals.md)

### 4.3 Key Insight

> Git is a graph of immutable objects with movable pointers.

### 4.4 You’re Ready to Move On When

* You understand that deleting commits usually means losing refs
* You can identify HEAD, a branch ref and a reflog recovery point

---

## 5. Level 5: Disaster Recovery (Senior-Level)

**Goal:** Stay calm under pressure and recover from mistakes.

### 5.1 Topics

* Undoing bad rebases
* Recovering deleted commits
* Fixing broken branches

### 5.2 Practice From Repo

* [disaster-recovery.md](disaster-recovery.md)

### 5.3 Must-Know Commands

```bash
git reflog
# Study hard reset only in a disposable repository.
git revert
```

### 5.4 Senior Mindset

* Mistakes are expected
* Recovery is a skill, not luck
* Reflog is your best friend

---

## 6. Additional Documentation / Reference Material

Open the [engineering documentation index](docs/README.md) for clickable guides.

To **master Git in a professional, team-based environment**, refer to the following **engineering reference documents**. These go beyond commands and focus on **workflow discipline, collaboration standards, and engineering culture**.

```
├── docs/
│   ├── pull-request-guidelines.md        # PR rules, review standards, and workflow
│   ├── engineering-vocabulary.md         # Common industry and Git terminology
│   ├── engineering-foundations.md        # Ownership, production mindset, incident handling
│   ├── git-github-shortcuts.md           # Frequently used Git & GitHub shortcuts
│   ├── git-tools-industry-guide.md       # Comparison of Git tools (CLI, GUIs, Bash, etc.)
│   ├── github-markdown.md                # GitHub-flavored Markdown standards
│   └── tickets-and-issue-tracking.md     # Ticketing systems, issue tracking, and workflow
```

> These documents complement hands-on Git usage by establishing **PR culture, shared vocabulary, and a senior-level engineering mindset** required for real-world teams.

---

## 7. Git Learning Resources

Open the [resource index](resources/README.md) for clickable guides.

This folder contains **curated learning resources** to master Git and GitHub in an **industry-ready way**.

The resources are organized into separate markdown files so you can follow them step-by-step.

```
├── resources/
│   ├── interactive-platforms.md      # Best interactive Git learning websites
│   ├── official-documentation.md     # Official Git & GitHub documentation links
│   ├── youtube-playlists.md          # Best YouTube playlists (short + long courses)
│   ├── git-tools.md                  # Industry tools used with Git for productivity
│   └── cheat-sheets.md               # Git cheat sheets, PDFs, and command shortcuts
```

### 7.1 interactive-platforms.md

Contains the best interactive websites to practice Git hands-on.

**Examples:**

* Learn Git Branching
* Git Immersion
* Oh My Git
* GitHub Skills

### 7.2 official-documentation.md

Contains official Git and GitHub documentation links.

**Examples:**

* Git Official Docs
* Pro Git Book
* GitHub Docs

### 7.3 youtube-playlists.md

Contains the best free YouTube video courses (short + long duration) for Git and GitHub.

**Examples:**

* FreeCodeCamp Git Course
* Shradha Khapra Git Tutorial
* Tech with Jatin Masterclass
* ThePrimeagen Git Course

### 7.4 git-tools.md

Contains industry tools used with Git for better productivity.

**Includes:**

* Git CLI tools
* GUI tools
* Merge conflict tools
* IDE integrations
* Hosting platforms
* CI/CD tools

### 7.5 cheat-sheets.md

Contains Git cheat sheets and quick reference resources.

**Includes:**

* Command references
* Shortcut guides
* PDF cheat sheets
* Most used Git commands

---

## 8. Final Mental Model

> **Git provides recovery mechanisms, but destructive operations can lose data.
> Unreachable commits may be recoverable until expiration and pruning.
> Diagnose references, index, working tree, configuration and remote state separately.
> Reflog may retain local ref updates, but entries expire and uncommitted edits may not be recoverable.**

Once this clicks, Git stops being scary.

---

## 9. How to Use This Roadmap

* Follow levels in order
* Practice, don’t rush
* Break things intentionally
* Recover them confidently

This is how real Git mastery is built.

Before moving on, recover a lost commit in a disposable repository and explain why recovery of uncommitted edits is not guaranteed. Use the [automated practice labs](quality-assurance.md) to check selected workflows.

Continue to the [advanced curriculum](advanced-curriculum.md) for 68 specialized topics. Return to this roadmap whenever a prerequisite needs revision.

---


## Technical qualifications

Command names are study topics, not a runnable script; supply required arguments. Study stashing, restore, revert and cherry-pick in separate disposable repositories. Git has four object types including annotated tags.


## Visual summary

```mermaid
flowchart TD
 A["Foundations"] --> B["Branching, stash and rebase"] --> C["Remote collaboration"] --> D["Internals"] --> E["Recovery"] --> F["Advanced curriculum"]
```

[Back to top](#gitpractice--learning-roadmap-)
