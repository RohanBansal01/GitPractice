# Production scenarios

[Advanced curriculum](../advanced-curriculum.md) | [Foundations](../README.md)

## Table of contents

1. [Wrong branch commit](#1-wrong-branch-commit)
2. [Pushed credentials](#2-pushed-credentials)
3. [Wrong pull request merge](#3-wrong-pull-request-merge)
4. [Accidental force push](#4-accidental-force-push)
5. [Release bug fix](#5-release-bug-fix)
6. [PR review updates](#6-pr-review-updates)
7. [Messy commits](#7-messy-commits)
8. [Long-running feature](#8-long-running-feature)
9. [Production regression](#9-production-regression)
10. [Multiple release branches](#10-multiple-release-branches)
11. [Urgent hotfix](#11-urgent-hotfix)
12. [Synchronize fork](#12-synchronize-fork)
13. [Sensitive history cleanup](#13-sensitive-history-cleanup)
14. [Line endings](#14-line-endings)
15. [Interrupted rebase](#15-interrupted-rebase)
16. [Hosting migration](#16-hosting-migration)

## Prerequisites

Use a disposable repository or authorized sandbox. Examples are independent; replace uppercase placeholders with actual values. GitHub CLI examples require gh installed and authenticated. Do not run write operations on shared production branches without approval.

## 1. Wrong branch commit

Preserve the commit with a temporary branch, cherry-pick onto intended branch, then undo original safely.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Wrong branch commit"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Inspect status and log first. Use revert for published history; reset only unpublished work after backup.

```bash
git branch rescue HEAD
```

### Reference

[Further explanation](../advanced-git/README.md) · [Back to contents](#table-of-contents)

## 2. Pushed credentials

Revoke or rotate immediately, assess access logs and notify security owners.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Pushed credentials"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Do not paste the secret into commands or tickets. History cleanup is secondary to revocation; coordinate all clones and forks.

```bash
git log --all --oneline
```

### Reference

[Further explanation](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) · [Back to contents](#table-of-contents)

## 3. Wrong pull request merge

Identify merge method and actual commits; coordinate a reviewed revert.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Wrong pull request merge"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Do not assume HEAD is the merge. For a merge commit select verified mainline parent; squash/rebase merges require different commit selection.

```bash
git show --no-patch --pretty=raw HEAD
```

### Reference

[Further explanation](../advanced-git/README.md) · [Back to contents](#table-of-contents)

## 4. Accidental force push

Stop concurrent updates, find old tip in trusted clones or reflogs, preserve it.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Accidental force push"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Compare recovered and current histories; coordinate restoration with explicit lease and branch policy. Recovery is not guaranteed.

```bash
git reflog --all
```

### Reference

[Further explanation](../disaster-recovery.md) · [Back to contents](#table-of-contents)

## 5. Release bug fix

Cherry-pick a verified fix onto a release branch and run release-specific tests.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Release bug fix"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Replace FIX_SHA with actual commit ID; inspect dependencies and resolve conflicts. -x records source on conflict-free picks.

```bash
git cherry-pick -x FIX_SHA
```

### Reference

[Further explanation](../advanced-git/README.md) · [Back to contents](#table-of-contents)

## 6. PR review updates

Make focused changes on the PR head branch, test and push.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["PR review updates"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Stage intended files and commit; push to existing PR branch. Address reviewer comments with evidence.

```bash
git status
git diff
```

### Reference

[Further explanation](../docs/pull-request-guidelines.md) · [Back to contents](#table-of-contents)

## 7. Messy commits

Use interactive rebase only when rewriting is acceptable.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Messy commits"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Requires four commits. Preserve old tip first, verify final tree and tests, coordinate published rewrites.

```bash
git rebase -i HEAD~3
```

### Reference

[Further explanation](../advanced-git/README.md) · [Back to contents](#table-of-contents)

## 8. Long-running feature

Fetch, inspect divergence, choose merge or rebase based on policy.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Long-running feature"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Resolve and test integration in feature branch, not directly in shared main.

```bash
git fetch origin
git log --left-right --oneline HEAD...origin/main
```

### Reference

[Further explanation](../conflicts.md) · [Back to contents](#table-of-contents)

## 9. Production regression

Reproduce failure and bisect between known good and bad revisions.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Production regression"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Use deterministic tests; mark untestable commits skip, reset when done, validate culprit independently.

```bash
git bisect start
```

### Reference

[Further explanation](../debugging/README.md) · [Back to contents](#table-of-contents)

## 10. Multiple release branches

Track supported versions and backport minimal fixes with tests.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Multiple release branches"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Avoid merging unrelated future features into maintenance branches; document fix provenance.

```bash
git branch -a
```

### Reference

[Further explanation](../branching.md) · [Back to contents](#table-of-contents)

## 11. Urgent hotfix

Use separate worktree to preserve unfinished feature edits.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Urgent hotfix"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Requires unused branch and path. Ensure main is correct base; test and open PR under incident policy.

```bash
git worktree add -b urgent-fix ../urgent-fix main
```

### Reference

[Further explanation](../repository-management/README.md) · [Back to contents](#table-of-contents)

## 12. Synchronize fork

Fetch upstream and fast-forward local main when possible.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Synchronize fork"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Requires configured upstream and clean main. If divergent, inspect instead of forcing; push to fork only after review.

```bash
git fetch upstream
git switch main
git merge --ff-only upstream/main
```

### Reference

[Further explanation](../git-workflow.md) · [Back to contents](#table-of-contents)

## 13. Sensitive history cleanup

Rotate secrets first; coordinate history rewriting using approved tooling and hosting guidance.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Sensitive history cleanup"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Do not run destructive filters blindly. Back up securely, account for tags, forks, caches and collaborators; verify removal and rotate credentials.

```bash
git log --all --oneline
```

### Reference

[Further explanation](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) · [Back to contents](#table-of-contents)

## 14. Line endings

Use agreed attributes to normalize text consistently across platforms.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Line endings"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Inspect index and working-tree endings. Separate normalization commits from functional changes; review .gitattributes policy.

```bash
git ls-files --eol
```

### Reference

[Further explanation](../repository-management/README.md) · [Back to contents](#table-of-contents)

## 15. Interrupted rebase

Inspect operation state and resolve, continue or abort.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Interrupted rebase"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Do not start another rebase or reset blindly. Stage resolved paths and continue; abort only if abandoning operation.

```bash
git status
```

### Reference

[Further explanation](../rebasing.md) · [Back to contents](#table-of-contents)

## 16. Hosting migration

Inventory refs, LFS, submodules, permissions, CI and metadata before moving.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Hosting migration"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

A mirror clone/push can transfer refs but not all hosting metadata; mirror push can delete destination refs. Use empty approved destination and verify.

```bash
git ls-remote origin
```

### Reference

[Further explanation](../git-workflow.md) · [Back to contents](#table-of-contents)

