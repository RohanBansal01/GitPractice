# Git Merge & Rebase Conflicts – Step by Step

<img width="1502" height="994" alt="image" src="https://github.com/user-attachments/assets/fb6bfc50-51d8-4d36-8b42-3683262facc3" />

This guide explains:
- Why conflicts happen
- How to resolve merge and rebase conflicts
- How Git records conflict resolutions
- Best practices teams follow to avoid them
<img width="219" height="230" alt="image" src="https://github.com/user-attachments/assets/c923b1d9-fd38-46eb-841b-57aa522ccb06" />

---

## 📚 Index

1. [What Is a Git Conflict](#1-what-is-a-git-conflict)  
2. [When Conflicts Occur](#2-when-conflicts-occur)  
3. [Creating a Feature Branch](#3-creating-a-feature-branch)  
4. [Making Conflicting Changes](#4-making-conflicting-changes)  
5. [Triggering a Merge Conflict](#5-triggering-a-merge-conflict)  
6. [Understanding Conflict Markers](#6-understanding-conflict-markers)  
7. [Resolving a Merge Conflict](#7-resolving-a-merge-conflict)  
8. [Completing or Aborting a Merge](#8-completing-or-aborting-a-merge)  
9. [Visual Diagram – Merge Conflict](#9-visual-diagram--merge-conflict)  
10. [Real Merge Conflict Scenario](#10-real-merge-conflict-scenario)  
11. [Triggering a Rebase Conflict](#11-triggering-a-rebase-conflict)  
12. [Resolving a Rebase Conflict](#12-resolving-a-rebase-conflict)  
13. [Visual Diagram – Rebase Conflict](#13-visual-diagram--rebase-conflict)  
14. [Common Mistakes](#14-common-mistakes)  
15. [Best Practices & Mental Model](#15-best-practices--mental-model)  

---

## 1. What Is a Git Conflict

A **Git conflict** occurs when Git cannot automatically decide
which changes to keep.

**Typical causes:**
- Incompatible edits to a file in two branches
- Same lines modified differently
- File deleted in one branch and edited in another

---

## 2. When Conflicts Occur

Conflicts commonly occur during:

```bash
git merge
git rebase
git cherry-pick
```

Git pauses the operation and asks **you** to resolve it.

---

## 3. Creating a Feature Branch

Start in a new disposable directory with Git 2.28+ and Bash/Git Bash:

```bash
git init -b main
git config user.name "Practice"
git config user.email "practice@example.com"
printf 'Original\n' > conflict.txt
git add conflict.txt
git commit -m "Initial commit"
```

```bash
git checkout -b feature-branch
```

**Explanation:**

* Creates a new branch from `main`
* Switches to `feature-branch`

---

## 4. Making Conflicting Changes

### 4.1 Feature Branch Change

```bash
printf 'Feature branch change\n' > conflict.txt
git add conflict.txt
git commit -m "Feature branch change"
```

**Explanation:**

* Modifies `conflict.txt`
* Creates a commit unique to feature branch

### 4.2 Main Branch Change

```bash
git checkout main
printf 'Main branch change\n' > conflict.txt
git add conflict.txt
git commit -m "Main branch change"
```

**Explanation:**

* Modifies the **same file and same line**
* Produces a content conflict in this setup with default merge behavior

---

## 5. Triggering a Merge Conflict

```bash
git merge feature-branch
```

**Explanation:**

* Git cannot auto-merge
* Merge stops and reports a conflict

---

## 6. Understanding Conflict Markers

Open `conflict.txt`:

```text
<<<<<<< HEAD
Main branch change
=======
Feature branch change
>>>>>>> feature-branch
```

**Meaning:**

* `HEAD` → current branch (`main`)
* Bottom section → incoming branch
* You must decide final content

---

## 7. Resolving a Merge Conflict

### 7.1 Example Resolution

Edit conflict.txt to contain the following two lines, with no conflict markers. Save the file before staging.
```text
Main branch change
Feature branch change
```

```bash
git add conflict.txt
```

**Explanation:**

* Stages the edited file; Git does not remove markers for you
* Marks file as resolved

---

## 8. Completing or Aborting a Merge

### 8.1 Complete Merge

```bash
git commit -m "Resolved merge conflict"
```

### 8.2 Abort Merge

Alternative to completing the merge, while it is still in progress:

```bash
git merge --abort
```

**Explanation:**

* `commit` finalizes merge
* `abort` attempts to restore pre-merge state; prior uncommitted edits may not be reconstructed

---

## 9. Visual Diagram – Merge Conflict

### 9.1 Before Merge

```
      M (main, HEAD)
     /
A --- F (feature-branch)
```

### 9.2 During Merge

```
git merge feature-branch

❌ Conflict in conflict.txt
```

### 9.3 After Resolution

```
main (HEAD)
*
| Resolved merge conflict
|\
| * Feature branch change
* | Main branch change
|/
* Initial commit
```

---

## 10. Real Merge Conflict Scenario

**Scenario:**
Two developers update `timeout` value.

```text
<<<<<<< HEAD
timeout: 30
=======
timeout: 60
>>>>>>> feature-branch
```

**Resolution:**

```text
timeout: 60
```

```bash
git add config.yml
git commit -m "Resolve timeout conflict"
```

---

## 11. Triggering a Rebase Conflict

Repeat sections 3–4 in a fresh disposable repository, stopping before the merge. Then run:

```bash
git checkout feature-branch
git rebase main
```

**Explanation:**

* Git replays feature commits on top of `main`
* Conflict may occur mid-rebase

---

## 12. Resolving a Rebase Conflict

### 12.1 Fix Conflict

```bash
# Fix the file
git add conflict.txt
git rebase --continue
```

### 12.2 Abort Rebase

Alternative while the rebase is still in progress:
```bash
git rebase --abort
```

**Explanation:**

* `continue` resumes rebase
* `abort` restores original branch

---

## 13. Visual Diagram – Rebase Conflict

### 13.1 Before Rebase

```
      M (main)
     /
A --- F (feature-branch, HEAD)
```

### 13.2 After Rebase (Resolved)

```
feature-branch (HEAD)
*
| Feature commit'
*
| Main commit
*
| Initial commit
```

---

## 14. Common Mistakes

❌ Panic-editing conflict markers  
❌ Forgetting `git add` after resolving  
❌ Rebasing shared branches  
❌ Auto-resolving without understanding

<img width="481" height="494" alt="image" src="https://github.com/user-attachments/assets/1283ccee-0f9d-442d-b5d8-4753f3419b21" />

---

## 15. Best Practices & Mental Model

### 15.1 Best Practices

✔ Keep commits small  
✔ Fetch and inspect upstream changes before integrating; choose the integration mode deliberately  
✔ Resolve conflicts locally  
✔ Use merge for shared branches  
✔ Prefer rebasing unpublished commits; coordinate published rewrites

### 15.2 Final Mental Model

<img width="277" height="182" alt="image" src="https://github.com/user-attachments/assets/b1062db7-f24b-46e7-b8b1-448687268baa" />

> **A conflict is Git asking you to choose the source of truth.  
> Git merges non-conflicting changes automatically; unresolved conflicts require resolution.**


## Technical qualifications and practice prerequisites

Changes to the same file need not conflict. Edit conflict markers before staging: git add marks a path resolved but does not remove markers. Merge abort may not reconstruct pre-existing edits. Start each merge or rebase conflict exercise independently with divergent edits to the same lines.

Use a fresh disposable repository for each exercise. See [official Git manuals](https://git-scm.com/docs).


## Visual summary

```mermaid
flowchart TD
 A["Merge divergent histories"] --> B{"Conflict?"}
 B -->|No| C["Inspect result"]
 B -->|Yes| D["Inspect unmerged paths"] --> E["Edit resolution"] --> F["Stage resolved paths"] --> G["Complete merge"]
 D --> H["Abort active merge"]
```

## Related learning

- [Branching](branching.md)
- [Rebasing](rebasing.md)
- [Stashing](stashing.md)
- [Rerere](debugging/README.md#8-rerere)
- [Disaster recovery](disaster-recovery.md)
- [Gitpractice roadmap](gitpractice-roadmap.md)
- [Main repository](README.md)

[Back to top](#git-merge--rebase-conflicts--step-by-step)
