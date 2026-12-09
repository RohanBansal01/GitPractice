# Debugging and investigation

[Advanced curriculum](../advanced-curriculum.md) | [Existing foundations](../README.md)

## Table of contents

1. [Bisect](#1-bisect)
2. [Blame](#2-blame)
3. [Advanced log](#3-advanced-log)
4. [Advanced diff](#4-advanced-diff)
5. [Merge base](#5-merge-base)
6. [Revision syntax](#6-revision-syntax)
7. [Grep](#7-grep)
8. [Rerere](#8-rerere)

## Practice prerequisites

Use Git 2.28+ in Bash or Git Bash, in a new disposable directory. For local examples initialize a repository with `git init -b main`, configure local identity, create example.txt, stage and commit it. Commands below are independent; satisfy the stated prerequisites before running. Never experiment on production branches. Shell commands such as printf are Bash-specific.

## 1. Bisect

Binary search ancestry for a regression using known good and bad commits.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Bisect operation"] --> C["Inspect result and validate"]
```

### Practical example

Requires a reproducible regression and known good ancestor; test each selected commit and mark good or bad. Skip untestable commits; reset restores starting checkout.

```bash
git bisect start
git bisect bad
git bisect good HEAD~2
git bisect reset
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-bisect).

[Back to contents](#table-of-contents)

## 2. Blame

Attribute surviving lines to commits, not necessarily original authorship or responsibility.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Blame operation"] --> C["Inspect result and validate"]
```

### Practical example

Use a tracked file; -L 1,5 limits lines, -w ignores whitespace. Inspect the identified commit before drawing conclusions.

```bash
git blame -- example.txt
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-blame).

[Back to contents](#table-of-contents)

## 3. Advanced log

Filter reachable history by author, date, path or content changes.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Advanced log operation"] --> C["Inspect result and validate"]
```

### Practical example

-S detects changes in occurrence count; -G matches changed lines by regex. Path history can simplify merges; --follow works for one path.

```bash
git log --all --oneline --graph --decorate
git log -p -- example.txt
git log -S 'needle' --all
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-log).

[Back to contents](#table-of-contents)

## 4. Advanced diff

Compare snapshots or working state; two-dot diff compares endpoints and three-dot uses merge base on the left.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Advanced diff operation"] --> C["Inspect result and validate"]
```

### Practical example

Requires feature ref for last command. Unlike log ranges, diff is about endpoints; three-dot is asymmetric. Inspect both staged and unstaged changes.

```bash
git diff
git diff --cached
git diff main...feature
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-diff).

[Back to contents](#table-of-contents)

## 5. Merge base

Find best common ancestors for history comparison.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Merge base operation"] --> C["Inspect result and validate"]
```

### Practical example

Create diverging branches. Exit 0 means ancestor, 1 means not; multiple best bases can exist, use --all to inspect.

```bash
git merge-base main feature
git merge-base --is-ancestor main feature
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-merge-base).

[Back to contents](#table-of-contents)

## 6. Revision syntax

Name commits through refs, ancestry and reflogs; ranges describe reachable sets.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Revision syntax operation"] --> C["Inspect result and validate"]
```

### Practical example

~ follows first parents repeatedly; ^2 selects second parent of a merge. A..B excludes commits reachable from A; A...B is symmetric difference for log. Quote reflog expressions in PowerShell.

```bash
git show HEAD~1
git log HEAD~2..HEAD
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/gitrevisions).

[Back to contents](#table-of-contents)

## 7. Grep

Search tracked content in working tree or a named tree.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Grep operation"] --> C["Inspect result and validate"]
```

### Practical example

No matches returns status 1. Use --cached for index; historical searches do not require checkout.

```bash
git grep -n 'needle'
git grep -n 'needle' HEAD
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-grep).

[Back to contents](#table-of-contents)

## 8. Rerere

Record and reuse conflict resolutions locally.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Rerere operation"] --> C["Inspect result and validate"]
```

### Practical example

Enable before a conflict, resolve and stage it, then repeat equivalent conflict. Inspect reused resolution and test before committing; do not assume correctness.

```bash
git config rerere.enabled true
git rerere status
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-rerere).

[Back to contents](#table-of-contents)

