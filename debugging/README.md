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
flowchart TD
 G[Known good] --> M[Candidate midpoint] --> B[Known bad]
 M -->|Test| R{Result}
 R -->|Good| G2[Move good boundary]
 R -->|Bad| B2[Move bad boundary]
```

### Reproducible exercise

Run `python tests/git_labs.py GitLabs.test_bisect` from the repository root. The lab creates a linear history, classifies each candidate and asserts the first bad commit. See [quality assurance](../quality-assurance.md).

### Internal behavior and edge cases

Bisect assumes a useful good/bad classification along ancestry. Nonmonotonic failures or flaky tests can mislead. `git bisect run` interprets exit 0 as good, 125 as skip, and ordinary nonzero test failure as bad (see manual for exact range). Confirm the candidate against its parent.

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
flowchart TD
 F[Current file lines] --> B[Blame attribution] --> C[Commit] --> D[Inspect patch and context]
```

### Internal behavior and edge cases

`git blame -L 1,5 -- example.txt` narrows the range. Renames and copied lines may require additional options. Attribution identifies a revision, not fault or intent.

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
flowchart TD
 R[Reachable commits] --> F[Filter author or path] --> P[Patch or graph output]
```

### Internal behavior and edge cases

`git log --all` starts from refs, not every object. `--first-parent` follows integration history; `--ancestry-path` restricts ancestry within a range. `-S` and `-G` answer different questions.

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
flowchart TD
 H[HEAD] -->|git diff cached| I[Index]
 I -->|git diff| W[Working tree]
 H -->|git diff HEAD| W
```

### Internal behavior and edge cases

For a PR-style comparison use `git diff main...feature` (merge base to feature). `git diff main feature` compares endpoint trees. Reverse order reverses the patch. Untracked files are not shown by ordinary diff.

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
flowchart TD
 A[Common ancestor] --> M[Main tip]
 A --> F[Feature tip]
 M --> B[Merge base query]
 F --> B
 B --> A
```

### Internal behavior and edge cases

A best common ancestor is not necessarily the most recent by timestamp. Criss-cross merges can yield multiple bases. Use `--is-ancestor` for fast-forward eligibility, not equality of trees.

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
flowchart TD
 A[Ancestor] --> B[First parent] --> M[Merge]
 C[Second parent] --> M
```

### Internal behavior and edge cases

`HEAD^1` selects first parent; `HEAD^2` selects second parent only if present. `HEAD~2` follows first parents twice. Reflog selectors refer to local recorded ref values and may expire.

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
flowchart TD
 W[Tracked working files] --> Q[Pattern match]
 I[Index] -->|cached| Q
 T[Named tree] --> Q
```

### Internal behavior and edge cases

Use `git grep -F` for literal strings and `-i` for case-insensitive matching. Quote patterns to avoid shell expansion. Untracked files require explicit options and are not included by default.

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
flowchart TD
 C[Conflict preimage] --> R[Manual resolution] --> S[Recorded resolution]
 N[Equivalent later conflict] --> S --> V[Review reused result]
```

### Reproducible exercise

Run `python tests/git_labs.py GitLabs.test_rerere` from the repository root. The lab repeats a conflict and checks the reused resolution before committing.

### Internal behavior and edge cases

Rerere is local and does not replace tests. `git rerere diff` shows resolution progress; `git rerere forget path` forgets the recorded resolution for a current conflict. Automatic index updates depend on configuration.

### Practical example

Enable before a conflict, resolve and stage it, then repeat equivalent conflict. Inspect reused resolution and test before committing; do not assume correctness.

```bash
git config rerere.enabled true
git rerere status
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-rerere).

[Back to contents](#table-of-contents)

## Related learning

- [Git internals](../git-internals.md)
- [Conflicts](../conflicts.md)
- [Disaster recovery](../disaster-recovery.md)
- [Production scenarios](../real-world-scenarios/README.md)
- [Advanced curriculum](../advanced-curriculum.md)
- [Main repository](../README.md)

[Back to top](#debugging-and-investigation)
