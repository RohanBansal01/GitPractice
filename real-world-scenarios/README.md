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
 N0["Wrong branch tip"] --> N1["Rescue ref"] --> N2["Cherry-pick on intended branch"] --> N3["Undo original safely"]
```

### Example and prerequisites

Inspect status and log first. Use revert for published history; reset only unpublished work after backup.

```bash
git branch rescue HEAD
```

### Reference

[Wrong branch commit reference](../advanced-git/README.md#4-cherry-pick) · [Back to contents](#table-of-contents)

## 2. Pushed credentials

Revoke or rotate immediately, assess access logs and notify security owners.

```mermaid
flowchart TD
 N0["Credential exposed"] --> N1["Revoke or rotate"] --> N2["Investigate access"] --> N3["Coordinate cleanup"]
```

### Example and prerequisites

Do not paste the secret into commands or tickets. History cleanup is secondary to revocation; coordinate all clones and forks.

```bash
git log --all --oneline
```

### Reference

[Pushed credentials reference](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) · [Back to contents](#table-of-contents)

## 3. Wrong pull request merge

Identify merge method and actual commits; coordinate a reviewed revert.

```mermaid
flowchart TD
 N0["Wrong integration"] --> N1["Identify merge method"] --> N2["Review inverse change"] --> N3["Test revert PR"]
```

### Example and prerequisites

Do not assume HEAD is the merge. For a merge commit select verified mainline parent; squash/rebase merges require different commit selection.

```bash
git show --no-patch --pretty=raw HEAD
```

### Reference

[Wrong pull request merge reference](../advanced-git/README.md#3-revert) · [Back to contents](#table-of-contents)

## 4. Accidental force push

Stop concurrent updates, find old tip in trusted clones or reflogs, preserve it.

```mermaid
flowchart TD
 N0["Remote tip overwritten"] --> N1["Locate previous tip"] --> N2["Preserve rescue ref"] --> N3["Coordinate conditional restoration"]
```

### Example and prerequisites

Compare recovered and current histories; coordinate restoration with explicit lease and branch policy. Recovery is not guaranteed.

```bash
git reflog --all
```

### Reference

[Accidental force push reference](../disaster-recovery.md) · [Back to contents](#table-of-contents)

## 5. Release bug fix

Cherry-pick a verified fix onto a release branch and run release-specific tests.

```mermaid
flowchart TD
 N0["Fix commit"] --> N1["Inspect dependencies"] --> N2["Cherry-pick to release"] --> N3["Run release tests"]
```

### Example and prerequisites

Replace FIX_SHA with actual commit ID; inspect dependencies and resolve conflicts. -x records source on conflict-free picks.

```bash
git cherry-pick -x FIX_SHA
```

### Reference

[Release bug fix reference](../advanced-git/README.md#4-cherry-pick) · [Back to contents](#table-of-contents)

## 6. PR review updates

Make focused changes on the PR head branch, test and push.

```mermaid
flowchart TD
 N0["Reviewer feedback"] --> N1["Edit PR branch"] --> N2["Test and commit"] --> N3["Push and request review"]
```

### Example and prerequisites

Stage intended files and commit; push to existing PR branch. Address reviewer comments with evidence.

```bash
git status
git diff
```

### Reference

[PR review updates reference](../docs/pull-request-guidelines.md) · [Back to contents](#table-of-contents)

## 7. Messy commits

Use interactive rebase only when rewriting is acceptable.

```mermaid
flowchart TD
 N0["Messy unpublished history"] --> N1["Preserve old tip"] --> N2["Interactive rebase"] --> N3["Compare final trees"]
```

### Example and prerequisites

Requires four commits. Preserve old tip first, verify final tree and tests, coordinate published rewrites.

```bash
git rebase -i HEAD~3
```

### Reference

[Messy commits reference](../advanced-git/README.md#5-interactive-rebase) · [Back to contents](#table-of-contents)

## 8. Long-running feature

Fetch, inspect divergence, choose merge or rebase based on policy.

```mermaid
flowchart TD
 N0["Divergent feature"] --> N1["Fetch and inspect"] --> N2["Merge or rebase"] --> N3["Resolve and test"]
```

### Example and prerequisites

Resolve and test integration in feature branch, not directly in shared main.

```bash
git fetch origin
git log --left-right --oneline HEAD...origin/main
```

### Reference

[Long-running feature reference](../conflicts.md) · [Back to contents](#table-of-contents)

## 9. Production regression

Reproduce failure and bisect between known good and bad revisions.

```mermaid
flowchart TD
 N0["Regression"] --> N1["Known good and bad"] --> N2["Bisect with tests"] --> N3["Confirm culprit"]
```

### Example and prerequisites

Use deterministic tests; mark untestable commits skip, reset when done, validate culprit independently.

```bash
git bisect start
```

### Reference

[Production regression reference](../debugging/README.md#1-bisect) · [Back to contents](#table-of-contents)

## 10. Multiple release branches

Track supported versions and backport minimal fixes with tests.

```mermaid
flowchart TD
 N0["Supported releases"] --> N1["Select fix"] --> N2["Backport independently"] --> N3["Validate each version"]
```

### Example and prerequisites

Avoid merging unrelated future features into maintenance branches; document fix provenance.

```bash
git branch -a
```

### Reference

[Multiple release branches reference](../branching.md) · [Back to contents](#table-of-contents)

## 11. Urgent hotfix

Use separate worktree to preserve unfinished feature edits.

```mermaid
flowchart TD
 N0["Unfinished feature"] --> N1["Separate worktree"] --> N2["Hotfix and test"] --> N3["Open reviewed PR"]
```

### Example and prerequisites

Requires unused branch and path. Ensure main is correct base; test and open PR under incident policy.

```bash
git worktree add -b urgent-fix ../urgent-fix main
```

### Reference

[Urgent hotfix reference](../repository-management/README.md#1-worktree) · [Back to contents](#table-of-contents)

## 12. Synchronize fork

Fetch upstream and fast-forward local main when possible.

```mermaid
flowchart TD
 N0["Upstream ref"] --> N1["Fetch"] --> N2["Fast-forward fork main"] --> N3["Push to fork"]
```

### Example and prerequisites

Requires configured upstream and clean main. If divergent, inspect instead of forcing; push to fork only after review.

```bash
git fetch upstream
git switch main
git merge --ff-only upstream/main
```

### Reference

[Synchronize fork reference](../git-workflow.md) · [Back to contents](#table-of-contents)

## 13. Sensitive history cleanup

Rotate secrets first; coordinate history rewriting using approved tooling and hosting guidance.

```mermaid
flowchart TD
 N0["Secret in history"] --> N1["Rotate first"] --> N2["Coordinate rewrite"] --> N3["Verify and clean clones"]
```

### Example and prerequisites

Do not run destructive filters blindly. Back up securely, account for tags, forks, caches and collaborators; verify removal and rotate credentials.

```bash
git log --all --oneline
```

### Reference

[Sensitive history cleanup reference](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) · [Back to contents](#table-of-contents)

## 14. Line endings

Use agreed attributes to normalize text consistently across platforms.

```mermaid
flowchart TD
 N0["Mixed line endings"] --> N1["Inspect index"] --> N2["Agree attributes"] --> N3["Review normalization"]
```

### Example and prerequisites

Inspect index and working-tree endings. Separate normalization commits from functional changes; review .gitattributes policy.

```bash
git ls-files --eol
```

### Reference

[Line endings reference](../repository-management/README.md#9-attributes) · [Back to contents](#table-of-contents)

## 15. Interrupted rebase

Inspect operation state and resolve, continue or abort.

```mermaid
flowchart TD
 N0["Active rebase"] --> N1["Inspect status"] --> N2["Resolve or abort"] --> N3["Verify final history"]
```

### Example and prerequisites

Do not start another rebase or reset blindly. Stage resolved paths and continue; abort only if abandoning operation.

```bash
git status
```

### Reference

[Interrupted rebase reference](../rebasing.md) · [Back to contents](#table-of-contents)

## 16. Hosting migration

Inventory refs, LFS, submodules, permissions, CI and metadata before moving.

```mermaid
flowchart TD
 N0["Source inventory"] --> N1["Prepare destination"] --> N2["Transfer approved refs and assets"] --> N3["Verify migration"]
```

### Example and prerequisites

A mirror clone/push can transfer refs but not all hosting metadata; mirror push can delete destination refs. Use empty approved destination and verify.

```bash
git ls-remote origin
```

### Reference

[Hosting migration reference](../git-workflow.md) · [Back to contents](#table-of-contents)

## Related learning

- [quality assurance](../quality-assurance.md)
- [docs/engineering foundations](../docs/engineering-foundations.md)

[Back to top](#production-scenarios)
