# Git Disaster Recovery

This guide explains **how to recover from catastrophic Git mistakes**, so you:

* Don’t panic when history is broken
* Recover lost commits safely
* Fix messed-up branches without hurting teammates

<img width="318" height="159" alt="image" src="https://github.com/user-attachments/assets/d6100ea1-c813-4256-95db-43e24bd62575" />

> ⚠️ Practical, hands-on, real-world advice — no fluff.

---

## 📚 Index

1. [Why Disaster Recovery Matters](#1-why-disaster-recovery-matters)  
2. [Understand the Graph First](#2-understand-the-graph-first)  
3. [Check `HEAD` and Current Branch](#3-check-head-and-current-branch)  
4. [Viewing `reflog` for Recovery Points](#4-viewing-reflog-for-recovery-points)  
5. [Recovering a Lost Commit](#5-recovering-a-lost-commit)  
6. [Undoing a Bad Rebase](#6-undoing-a-bad-rebase)  
7. [Undoing a Bad Merge](#7-undoing-a-bad-merge)  
8. [Fixing a Broken Branch](#8-fixing-a-broken-branch)  
9. [Reset vs Revert](#9-reset-vs-revert)  
10. [Recovering Deleted Branches](#10-recovering-deleted-branches)  
11. [Recovering Forced-Pushed History](#11-recovering-forced-pushed-history)  
12. [When to Use `git fsck`](#12-when-to-use-git-fsck)  
13. [Recovering Orphaned Commits](#13-recovering-orphaned-commits)  
14. [Common Recovery Mistakes](#14-common-recovery-mistakes)  
15. [Final Recovery Mental Model](#15-final-recovery-mental-model)  

---

## 1. Why Disaster Recovery Matters

Git rarely deletes commits instantly.  
Lost commits may remain recoverable; uncommitted edits may never have been stored.

> Knowledge of internals + reflog = confidence under pressure.

---

## 2. Understand the Graph First

Always visualize history:

```bash
git log --graph --oneline --all
```

Questions to ask:

* Where is `HEAD`?  
* Which branch is broken?  
* What commit(s) are missing?

---

## 3. Check `HEAD` and Current Branch

```bash
git status
git branch -vv
```

* Are you on the branch you think you are?  
* Are you detached?

Detachment often explains “lost commits.”

---

## 4. Viewing `reflog` for Recovery Points

```bash
git reflog
```

Example:

```
d4e5f6 HEAD@{0}: reset: moving to d4e5f6
a1b2c3 HEAD@{1}: commit: Add login feature
```

Reflog records local ref updates when enabled; it is not a universal undo log.

---

## 5. Recovering a Lost Commit

The hashes below are illustrative; substitute the actual verified commit ID from your reflog. Creating a branch preserves the commit without switching or overwriting your working files.
```bash
git show a1b2c3
git branch recovered-branch a1b2c3
```

Or restore branch:

```bash
git branch recovered a1b2c3
```

> A retained dangling commit may be recovered; pruning or repository damage can remove it.

---

## 6. Undoing a Bad Rebase

```bash
git reflog --all
# Replace a1b2c3 with the verified pre-rebase commit ID.
git show a1b2c3
git branch before-rebase a1b2c3
```

* Identify the actual pre-rebase commit from the reflog.  
* Reflog entries are local and can expire.

---

## 7. Undoing a Bad Merge

### 7.1 Abort Merge

If merge went wrong:

```bash
git merge --abort
```

### 7.2 Reset After Merge

If already committed, preserve the current tip and identify the pre-merge commit. For a published merge, prefer a reviewed revert; reverting a merge requires selecting the appropriate mainline parent. For an unpublished merge, reset only after backing up uncommitted work and verifying the target.

```bash
git reflog --all
# Inspect the actual recovery commit and preserve it with a recovery branch.
```

> Check status and preserve work before selecting a verified recovery point.

---

## 8. Fixing a Broken Branch

Scenario: branch points to wrong commit

```bash
git status
git branch -vv
git reflog --all
```

> These inspection commands help identify the problem without changing branch history.

---

## 9. Reset vs Revert

| Reset                | Revert                     |
| -------------------- | -------------------------- |
| Moves branch pointer | Creates new commit to undo |
| Dangerous on shared  | Usually preferred for published history    |
| Changes local state; later push may publish it           | Creates a new commit                |

> Prefer revert for published history. Force-with-lease is a push option, not a reset option.

---

## 10. Recovering Deleted Branches

Substitute the actual commit ID for a1b2c3 in this and subsequent examples.
```bash
git reflog
git branch recovered a1b2c3
```

Even a branch deleted days ago can often be restored.

---

## 11. Recovering Forced-Pushed History

```bash
git fetch origin
git reflog show origin/main
# Preserve the verified candidate with a recovery branch first.
```

> A lease checks an expected remote ref value; implicit leases can be weakened by fetch. Remote-tracking reflogs may be absent.

---

## 12. When to Use `git fsck`

```bash
git fsck --lost-found
```

* Finds dangling objects and writes recoverable contents under the Git directory's lost-found area  
* Useful if commits are “lost” after weird operations

> Use fsck for integrity checks or when searching for retained unreachable objects.

---

## 13. Recovering Orphaned Commits

```bash
git show a1b2c3
git branch recovered a1b2c3
```

* Unreachable commits are not reachable from the relevant roots; ancestors, tags and reflogs may retain commits  
* Reflog + fsck = rescue toolset

---

## 14. Common Recovery Mistakes

❌ Panic and delete `.git/`  
❌ Force push without checking teammates  
❌ Reset shared branches blindly  
❌ Forgetting reflog exists  
❌ Ignoring backup forks

> Recovery depends on retained objects, references and backups.

---

## 15. Final Recovery Mental Model

> **Git stores committed snapshots as objects, with refs and optional reflogs.  
> Commits are immutable; pointers move.  
> Reflog and fetch are your lifelines.  
> Reset/recover/rebase carefully, never blindly.**

These techniques improve recovery chances but cannot guarantee recovery.


## Recovery safety

Reflog positions vary and entries expire. Inspect the actual commit with `git show` and create a recovery branch before resetting. Back up uncommitted work. Prefer revert for published history. Force-with-lease is a push option, not a reset option; background fetches can weaken implicit leases. Remote-tracking reflogs may not exist. Uncommitted edits may never have become Git objects. Recovery is not guaranteed.


## Visual summary

```mermaid
flowchart TD
 A["Unexpected history change"] --> B["Stop destructive operations"] --> C["Inspect status, log and reflog"] --> D{"Desired commit found?"}
 D -->|Yes| E["Create rescue branch"] --> F["Inspect and plan recovery"]
 D -->|No| G["Check backups or other clones"]
```

## Related learning

- [Git internals](git-internals.md)
- [Advanced daily Git](advanced-git/README.md)
- [Quality assurance](quality-assurance.md)
- [Production scenarios](real-world-scenarios/README.md)
- [Gitpractice roadmap](gitpractice-roadmap.md)
- [Main repository](README.md)

[Back to top](#git-disaster-recovery)
