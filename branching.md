# Git Branching & Merging – Step by Step

This document is a **team-ready guide** covering:
- Branching and merging fundamentals
- Real-world workflows
- PR, code review, and CI/CD integration
- Conflict and rebase scenarios
- Best practices used in production teams

---

## 📚 Index

1. [View Current Branch](#1-view-current-branch)
2. [Create a New Branch](#2-create-a-new-branch)
3. [Switch to the New Branch](#3-switch-to-the-new-branch)
4. [Make Changes in Feature Branch](#4-make-changes-in-feature-branch)
5. [Switch Back to Main](#5-switch-back-to-main)
6. [Merge Feature Branch into Main](#6-merge-feature-branch-into-main)
7. [Delete Feature Branch](#7-delete-feature-branch)
8. [View All Branches](#8-view-all-branches)
9. [Visual Diagram – Basic Branching](#9-visual-diagram--basic-branching)
10. [Fast-Forward vs Merge Commit](#10-fast-forward-vs-merge-commit)
11. [Merge vs Rebase](#11-merge-vs-rebase)
12. [Real-World Developer Workflow](#12-real-world-developer-workflow)
13. [PR / Code Review Flow](#13-pr--code-review-flow)
14. [CI/CD Interaction with Branches](#14-cicd-interaction-with-branches)
15. [Real Merge Conflict Scenario](#15-real-merge-conflict-scenario)
16. [Real Rebase Conflict Scenario](#16-real-rebase-conflict-scenario)
17. [Common Mistakes](#17-common-mistakes)
18. [Best Practices](#18-best-practices)
19. [Team Branching Strategies](#19-team-branching-strategies)
20. [Final Mental Model](#20-final-mental-model)

---

## 1. View Current Branch

For sections 1–7, start in a new disposable directory using Git 2.28+ and Bash (Git Bash on Windows).

```bash
git init -b main
git config user.name "Practice"
git config user.email "practice@example.com"
git commit --allow-empty -m "Initial commit"
```

```bash
git branch
```

**Explanation:**

* Lists all local branches
* `*` marks the active branch
* Initial branch name depends on configuration; this exercise explicitly uses `main`

<img width="275" height="184" alt="image" src="https://github.com/user-attachments/assets/3000020f-c43f-4b12-ad38-7b79fb2d97d5" />

---

## 2. Create a New Branch

```bash
git branch feature-branch
```

**Explanation:**

* Creates a new branch
* Does NOT switch to it
* Both branches point to the same commit

---

## 3. Switch to the New Branch

```bash
git checkout feature-branch
```

### 3.1 Alternative (Git 2.23+)

```bash
git switch feature-branch
```

**Explanation:**

* Git updates the index and working tree to the selected branch, preserving compatible edits or refusing incompatible ones
* New commits go here

---

## 4. Make Changes in Feature Branch

```bash
echo "Feature work" >> feature.txt
git add feature.txt
git commit -m "Added feature.txt in feature-branch"
```

**Explanation:**

* Commit is reachable from feature branch; other refs may also reach it
* `main` remains stable

---

## 5. Switch Back to Main

```bash
git checkout main
```

**Explanation:**

* Feature changes are not yet in `main`

---

## 6. Merge Feature Branch into Main

```bash
git merge feature-branch
```

**Explanation:**

* Integrates feature work
* With default merge behavior, fast-forwards in this exercise; divergent histories normally require a merge commit

---

## 7. Delete Feature Branch

```bash
git branch -d feature-branch
```

**Explanation:**

* Deletes the local branch if fully merged into its upstream, or HEAD if no upstream is configured

---

## 8. View All Branches

```bash
git branch      # Local
git branch -a   # Local + remote-tracking refs
```

---

## 9. Visual Diagram – Basic Branching

### 9.1 Initial State

```
main (HEAD)
*
| Initial commit
```

### 9.2 Feature Branch Created

```
A (HEAD -> main, feature-branch)
```

Both branches point to A; HEAD still refers to main until you switch.

### 9.3 Commit on Feature Branch

```
A (main) --- B (HEAD -> feature-branch)
```

### 9.4 Merge into Main

```
A --- B (HEAD -> main, feature-branch)
```

---

## 10. Fast-Forward vs Merge Commit

For a fresh fast-forward exercise, repeat sections 1–5 and stop before merging. A fast-forward requires the current tip to be an ancestor of the incoming tip.
### 10.1 Fast-Forward

```bash
git merge feature-branch
```

```
main (HEAD)
*
| Feature commit
*
| Initial commit
```

**Explanation:**

* No divergence
* Pointer just moves forward

### 10.2 Merge Commit

In a separate fresh directory, repeat sections 1–5, then create an independent commit on main:

```bash
echo main > main.txt
git add main.txt
git commit -m "Advance main"
git merge --no-edit feature-branch
git log --graph --oneline --all
```

```
main (HEAD)
*
| Merge commit
|\
| * Feature commit
* | Main commit
|/
* Initial commit
```

---

## 11. Merge vs Rebase

### 11.1 Merge (Safe for Teams)

```bash
git merge feature-branch
```

* Preserves history
* Preferred for shared branches

### 11.2 Rebase (Clean History)

```bash
git checkout feature-branch
git rebase main
```

* Rewrites commits
* Avoid rewriting published commits without coordination

---

## 12. Real-World Developer Workflow

This direct-push example assumes a configured writable origin and a team policy permitting direct updates to main. Otherwise use the PR workflow in section 13. Edit and inspect the intended files before staging.
```bash
git checkout -b login-feature
git add .
git commit -m "Add login validation"

git checkout main
git pull --ff-only origin main

git merge login-feature
git push origin main

git branch -d login-feature
```

---

## 13. PR / Code Review Flow

```bash
git checkout -b feature/api-timeout
git push -u origin feature/api-timeout
```

**Typical PR Flow:**

1. Developer opens Pull Request
2. CI runs (tests, lint, security)
3. Reviewers comment / approve
4. PR merged into `main`
5. Branch deleted

**Key Rule:**

> ❌ Follow repository policy for direct pushes to `main`

---

## 14. CI/CD Interaction with Branches

### 14.1 Common Setup

| Branch    | CI/CD Action          |
| --------- | --------------------- |
| feature/* | Run tests only        |
| main      | Test + build + deploy |
| release/* | Test + staging deploy |

### 14.2 Example CI Rule

This is only a GitHub Actions trigger fragment, not a complete workflow. Jobs and steps must be defined separately.

```yaml
on:
  push:
    branches:
      - main
```

**Explanation:**

* CI reduces risk but cannot guarantee defect-free production
* Configured workflow triggers and deployment policies determine deployment flow

---

## 15. Real Merge Conflict Scenario

In a fresh disposable directory using Bash/Git Bash, run:

```bash
git init -b main
git config user.name "Practice"
git config user.email "practice@example.com"
printf 'timeout: 45\n' > config.yml
git add config.yml
git commit -m "Initial timeout"
git switch -c feature-branch
printf 'timeout: 60\n' > config.yml
git commit -am "Feature timeout"
git switch main
printf 'timeout: 30\n' > config.yml
git commit -am "Main timeout"
```

Then merge while on main.
```bash
git merge feature-branch
```

Conflict in `config.yml`

```text
<<<<<<< HEAD
timeout: 30
=======
timeout: 60
>>>>>>> feature-branch
```

### 15.1 Resolution

Edit config.yml to the following content before staging:

```text
timeout: 60
```

```bash
git add config.yml
git commit -m "Resolve merge conflict"
```

---

## 16. Real Rebase Conflict Scenario

Repeat the divergent setup from section 15 in a separate repository, without merging first. Edit the conflicted file before staging; abort is an alternative to continuing.
```bash
git checkout feature-branch
git rebase main
```

Conflict appears.

### 16.1 Fix → Continue

```bash
git add config.yml
git rebase --continue
```

### 16.2 Abort if needed

```bash
git rebase --abort
```

---

## 17. Common Mistakes

❌ Working directly on `main`  
❌ Rebasing shared branches  
❌ Huge long-running branches  
❌ Skipping PR reviews

---

## 18. Best Practices

✔ One feature per branch  
✔ Small, frequent merges  
✔ PRs with CI checks  
✔ Delete merged branches  
✔ Choose merge or rebase according to history and collaboration policy

---

## 19. Team Branching Strategies

### 19.1 Git Flow

* `main` → production
* `develop` → integration
* May suit teams maintaining scheduled releases and multiple supported versions

### 19.2 Trunk-Based Development

* Single `main`
* Short-lived branches
* May suit teams integrating frequently with reliable automated checks

---

## 20. Final Mental Model

<img width="218" height="231" alt="image" src="https://github.com/user-attachments/assets/d1dd88c9-89ca-400d-afa9-53d91155c6ad" />

> **Branches are pointers, commits are immutable, merges reconcile truth, and CI enforces discipline.**


## Technical qualifications and practice prerequisites

A branch points to a commit, not an exclusive set of commits. Branch creation requires a starting commit. Switching may preserve compatible edits or refuse conflicting ones. A merge can fast-forward without creating a merge commit; use --no-ff when a merge commit is intended. Recreate deleted branches in independent exercises. Direct pushes to main are only appropriate in disposable exercises or when team policy permits.

Use a fresh disposable repository for each exercise. See [official Git manuals](https://git-scm.com/docs).


## Visual summary

```mermaid
gitGraph
 commit id: "A"
 branch feature
 checkout feature
 commit id: "B"
 checkout main
 commit id: "C"
 merge feature id: "M"
```

## Related learning

- [Basic commands](basic-commands.md)
- [Rebasing](rebasing.md)
- [Conflicts](conflicts.md)
- [Git workflow](git-workflow.md)
- [Gitpractice roadmap](gitpractice-roadmap.md)
- [Main repository](README.md)

[Back to top](#git-branching--merging--step-by-step)
