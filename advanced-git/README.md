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
flowchart TD
 H[Current tip B] --> T[Target A]
 T --> S[Soft: index retained]
 T --> M[Mixed: index reset]
 T --> W[Hard: index and files reset]
```

### Internal behavior and edge cases

Use a fresh repo with initial commit A, then change example.txt and commit B. Run `git reset --soft HEAD~1`; `git diff --cached` shows B's change. Run `git reset --mixed HEAD` to unstage it without discarding the file. Hard reset is destructive and is not needed to complete this exercise. Compare `git rev-parse HEAD`, `git ls-files --stage` and `git diff`.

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
flowchart TD
 H[HEAD snapshot] -->|restore staged| I[Index]
 I -->|restore default| W[Working tree]
 H -->|restore source HEAD| W
```

### Internal behavior and edge cases

Default source is index for working-tree restoration and HEAD for staged restoration. `--staged --worktree` updates both; pathspec limits affected files. Create and stage an edit, unstage it, then inspect `git diff` before discarding anything.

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
flowchart TD
 A[Commit A] --> B[Commit B] --> R[Revert B: new commit]
```

### Internal behavior and edge cases

Revert computes an inverse change relative to the selected parent, not a time travel operation. Later edits can conflict. `git revert --continue` resumes after staging; `git revert --abort` abandons an active sequence. Inspect `git show HEAD`.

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
flowchart TD
 A[Base] --> B[Feature fix]
 A --> C[Main change] --> D[New commit with fix]
```

### Internal behavior and edge cases

Cherry-pick uses the selected commit and its parent to apply a change. The resulting ID usually differs because ancestry and metadata differ. `--no-commit` applies without committing; `--abort` restores the pre-sequence state. Avoid picking merge commits without identifying mainline.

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
flowchart TD
 A[Base] --> B[Commit one] --> C[Commit two]
 A --> D[Combined replacement commit]
```

### Internal behavior and edge cases

Interactive rebase rewrites selected commits, not just their messages. The todo order is oldest first. Preserve a rescue branch before rewriting. Compare final trees with `git diff rescue HEAD` if no content change was intended. A merge-containing range requires special care; ordinary rebase does not preserve merge topology.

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
flowchart TD
 A[Parent] --> B[Old tip]
 A --> C[Replacement tip]
```

### Internal behavior and edge cases

Amend uses the current index, so unrelated staged changes become part of the replacement. `git diff --cached` before amend and `git show HEAD` afterward. Use a new commit instead when the old tip is shared.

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
flowchart TD
 U[Untracked files] --> D[Dry run]
 D --> Q{Review candidates}
 Q -->|Approved| F[Delete selected files]
 Q -->|Not approved| K[Keep files]
```

### Internal behavior and edge cases

`-d` includes untracked directories, `-f` authorizes deletion, `-n` previews. `-X` selects only ignored files; `-x` also includes ignored files. A dry run does not protect against changes occurring before execution.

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
flowchart TD
 L[Lightweight tag ref] --> C[Commit]
 R[Annotated tag ref] --> T[Tag object] --> C
```

### Internal behavior and edge cases

Use `git cat-file -t v1-light` and `git cat-file -t v1.0` to distinguish commit and tag objects. Annotated tags can be signed. `git push --tags` publishes all local tags, so prefer an explicit tag when releasing.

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
flowchart TD
 P[Path] --> T{Already tracked?}
 T -->|Yes| K[Ignore does not untrack]
 T -->|No| R[Evaluate ignore rules] --> I{Ignored?}
```

### Internal behavior and edge cases

Use `git check-ignore -v --no-index debug.log` to inspect rules even for tracked paths. Ignore rules are not security controls. Never commit secrets merely because a later ignore rule exists.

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
flowchart TD
 S[System] --> G[Global] --> L[Local] --> W[Worktree if enabled] --> C[Command scope]
```

### Internal behavior and edge cases

Use `git config --get user.name` to inspect effective value and `--show-origin` to identify its source. Worktree scope requires extension configuration. Command scope includes `git -c key=value`; avoid exposing sensitive config.

### Practical example

Run inside a repository. Multi-valued settings may accumulate. Avoid publishing configuration output containing credentials.

```bash
git config --show-origin --show-scope --list
git config --local user.name "Practice"
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-config).

[Back to contents](#table-of-contents)


## Reproducible reset and restore lab

Run in Bash in a new empty directory. This lab creates its own commits and checks the expected state; do not run in an existing project.

```bash
set -e
git init -b main
git config user.name Practice
git config user.email practice@example.invalid
printf 'one\n' > example.txt
git add example.txt
git commit -m initial
printf 'two\n' > example.txt
git commit -am second
git reset --soft HEAD~1
git diff --cached --exit-code && exit 1 || test "$?" -eq 1
git restore --staged example.txt
git diff --cached --exit-code
git diff --exit-code && exit 1 || test "$?" -eq 1
git restore example.txt
git diff --exit-code
```

Expected: soft reset leaves the second change staged; restore --staged leaves it unstaged; final restore returns the file to the index version. The last diff is empty.

## Related learning

- [Basic commands](../basic-commands.md)
- [Rebasing](../rebasing.md)
- [Disaster recovery](../disaster-recovery.md)
- [Production scenarios](../real-world-scenarios/README.md)
- [Advanced curriculum](../advanced-curriculum.md)
- [Main repository](../README.md)

[Back to top](#advanced-daily-git)
