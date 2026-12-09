# Advanced daily Git

[Advanced curriculum](../advanced-curriculum.md) | [Existing foundations](../README.md)

## Table of contents

1. [Reset](#1-reset)
2. [Restore](#2-restore)
3. [Revert](#3-revert)
4. [Cherry-pick](#4-cherry-pick)
5. [Interactive rebase](#5-interactive-rebase)
6. [Amend](#6-amend)
7. [Clean](#7-clean)
8. [Tags](#8-tags)
9. [Ignore patterns](#9-ignore-patterns)
10. [Configuration](#10-configuration)

## Practice prerequisites

Use Git 2.28+ in Bash or Git Bash, in a new disposable directory. For local examples initialize a repository with `git init -b main`, configure local identity, create example.txt, stage and commit it. Commands below are independent; satisfy the stated prerequisites before running. Never experiment on production branches. Shell commands such as printf are Bash-specific.

## 1. Reset

Move the current branch or detached HEAD to a target; soft retains index and working tree, mixed resets index, hard resets both and can destroy tracked edits.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Reset operation"] --> C["Inspect result and validate"]
```

### Practical example

Create two commits first; inspect staged changes after soft reset. Mixed is the default. Path-limited reset changes index entries, not HEAD.

```bash
git reset --soft HEAD~1
git status
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-reset).

[Back to contents](#table-of-contents)

## 2. Restore

Restore selected paths without moving HEAD.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Restore operation"] --> C["Inspect result and validate"]
```

### Practical example

First stage a modification to a tracked example.txt. The first command unstages while retaining working changes; the second discards those changes. Back up first.

```bash
git restore --staged example.txt
git restore --source=HEAD -- example.txt
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-restore).

[Back to contents](#table-of-contents)

## 3. Revert

Create a new commit reversing an earlier change, preserving published ancestry.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Revert operation"] --> C["Inspect result and validate"]
```

### Practical example

Use a clean repository with two commits. For a merge, -m 1 selects parent one as mainline; verify parents before choosing. Reverting a merge affects later merge behavior.

```bash
git revert HEAD
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-revert).

[Back to contents](#table-of-contents)

## 4. Cherry-pick

Apply a selected commit's change to the current branch, normally creating a new commit.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Cherry-pick operation"] --> C["Inspect result and validate"]
```

### Practical example

Create a feature branch with a commit absent from main, switch to main, then run the command. Resolve conflicts, stage, continue or abort.

```bash
git cherry-pick feature
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-cherry-pick).

[Back to contents](#table-of-contents)

## 5. Interactive rebase

Edit a sequence of unpublished commits using a todo list.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Interactive rebase operation"] --> C["Inspect result and validate"]
```

### Practical example

Requires at least three commits. Keep oldest first; squash or fixup combines with preceding commit; reword changes message; edit pauses; drop omits. Abort while active if needed.

```bash
git rebase -i HEAD~2
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-rebase).

[Back to contents](#table-of-contents)

## 6. Amend

Replace the tip commit with a new commit using staged contents and optionally a new message.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Amend operation"] --> C["Inspect result and validate"]
```

### Practical example

Stage intended changes first. Existing commit ID normally changes; avoid rewriting published work without coordination.

```bash
git commit --amend --no-edit
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-commit).

[Back to contents](#table-of-contents)

## 7. Clean

Remove untracked files; ignored files are excluded by default.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Clean operation"] --> C["Inspect result and validate"]
```

### Practical example

Create an untracked scratch file in a disposable repository. Inspect dry-run output before deletion. Git cannot generally recover untracked content; -x includes ignored files.

```bash
git clean -nd
git clean -fd
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-clean).

[Back to contents](#table-of-contents)

## 8. Tags

Lightweight tags are refs; annotated tags point to tag objects containing metadata.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Tags operation"] --> C["Inspect result and validate"]
```

### Practical example

Requires a commit. Push explicitly with git push origin v1.0; deletion locally does not delete remote tags. Avoid moving published release tags.

```bash
git tag v1-light
git tag -a v1.0 -m "Release"
git show v1.0
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-tag).

[Back to contents](#table-of-contents)

## 9. Ignore patterns

Ignore rules affect untracked paths, not files already tracked.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Ignore patterns operation"] --> C["Inspect result and validate"]
```

### Practical example

Patterns are relative to the containing ignore file; negation cannot reinclude a file under an excluded parent directory unless parent is re-included. Use git rm --cached only when intentionally untracking.

```bash
printf '*.log\n' > .gitignore
git check-ignore -v debug.log
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/gitignore).

[Back to contents](#table-of-contents)

## 10. Configuration

Git reads system, global and repository configuration; later scopes generally override earlier ones for single-valued settings.

```mermaid
flowchart LR
 A["Inspect repository state"] --> B["Configuration operation"] --> C["Inspect result and validate"]
```

### Practical example

Run inside a repository. Multi-valued settings may accumulate. Avoid publishing configuration output containing credentials.

```bash
git config --show-origin --show-scope --list
git config --local user.name "Practice"
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-config).

[Back to contents](#table-of-contents)

