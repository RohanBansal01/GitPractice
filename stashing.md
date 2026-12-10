# Git Stash 

This guide explains **Git stash** in depth:
- What stash really is
- How it works internally
- When it’s safe and unsafe
- How conflicts occur with stash
- How senior developers use it correctly

<img width="600" height="400" alt="image" src="https://github.com/user-attachments/assets/d3d579c8-e3b6-4a8b-b049-ca32597ebabc" />

---

## 📌 Index

1. [What Is Git Stash](#1-what-is-git-stash)  
2. [When Git Stash Is Used](#2-when-git-stash-is-used)  
3. [What Git Stash Is NOT](#3-what-git-stash-is-not)  
4. [Working Directory vs Staging vs Commit](#4-working-directory-vs-staging-vs-commit)  
5. [Creating Uncommitted Changes](#5-creating-uncommitted-changes)  
6. [Saving Changes to Stash](#6-saving-changes-to-stash)  
7. [What Happens Internally (Internals)](#7-what-happens-internally-internals)  
8. [Listing & Inspecting Stashes](#8-listing--inspecting-stashes)  
9. [Applying vs Popping a Stash](#9-applying-vs-popping-a-stash)  
10. [Visual Diagram – Stash Lifecycle](#10-visual-diagram--stash-lifecycle)  
11. [Real Stash Conflict Scenario](#11-real-stash-conflict-scenario)  
12. [Resolving a Stash Conflict](#12-resolving-a-stash-conflict)  
13. [Dropping & Clearing Stashes](#13-dropping--clearing-stashes)  
14. [Common Mistakes](#14-common-mistakes)  
15. [Best Practices & Final Mental Model](#15-best-practices--final-mental-model)  

---

## 1. What Is Git Stash

`git stash` temporarily **shelves uncommitted changes** so you can:
- Switch branches
- Pull updates
- Fix urgent issues

Without committing unfinished work.

> **Stash is a clipboard, not a backup.**

---

## 2. When Git Stash Is Used

✔ Quick context switch  
✔ Temporarily set aside work before integrating updates (conflicts may still occur)  
✔ Fix urgent production issue  
✔ Save experimental work briefly  

❌ Long-term storage  
❌ Collaboration  
❌ Replacing commits  

---

## 3. What Git Stash Is NOT

❌ Not normally part of ordinary branch history  
❌ Not transferred by ordinary branch pushes  
❌ Not safe forever  
❌ Not visible to teammates  

Stashes are **local and fragile**.

---

## 4. Working Directory vs Staging vs Commit

Before stash:

```
Working Directory → modified files
Staging Area     → may have files
Commit History   → unchanged
```

Stash affects:
- Working Directory
- Staging Area

Stash creates internal commits without advancing ordinary branch history.

---

## 5. Creating Uncommitted Changes

Start in a fresh disposable directory (Git 2.28+, Bash/Git Bash):

```bash
git init -b main
git config user.name "Practice"
git config user.email "practice@example.com"
printf 'Original\n' > temp.txt
git add temp.txt
git commit -m "Initial commit"
```

```bash
echo "Temporary work" >> temp.txt
git status
```

**Explanation:**
- File is modified
- Changes exist only locally
- Not yet safe to commit

---

## 6. Saving Changes to Stash

```bash
git stash push -u -m "Temporary work"
```

**Explanation:**
- Saves staged + unstaged changes
- Restores saved paths to their baseline
- Creates a stash entry

Saved paths are restored; ignored or excluded changes may remain.

---

## 7. What Happens Internally (Internals)

Internally Git:
```
1. Creates index and working-tree commits, plus an additional commit when saving untracked files
2. Updates refs/stash to the stash commit; its reflog tracks earlier entries
3. Resets working directory to HEAD
```

Stash is **a hidden commit stack**, not magic.

---

## 8. Listing & Inspecting Stashes

```bash
git stash list
```

```bash
git stash show "stash@{0}"
```

```bash
git stash show -p "stash@{0}"
```

**Explanation:**
- `list` → shows stash stack
- `show` → summary
- `-p` → patch for saved tracked changes; use `--include-untracked` to include saved untracked content

---

## 9. Applying vs Popping a Stash

### 9.1 Apply
```bash
git stash apply
```
✔ Attempts to restore changes; conflicts are possible  
✔ Keeps stash  

### 9.2 Pop
```bash
git stash pop
```
✔ Restores changes  
✔ Drops the selected stash on successful application  

> Use **apply** if you’re unsure.

---

## 10. Visual Diagram – Stash Lifecycle

### 10.1 Before Stash
```
Working Directory:
├── temp.txt (modified)

Staging Area: maybe files
Commit History:
* Initial commit
```

### 10.2 After `git stash`
```
Working Directory: saved paths restored; excluded changes may remain
Index: matches HEAD for saved tracked paths

Stash Stack:
* stash@{0} → temp.txt changes

Commit History:
* Initial commit
```

### 10.3 After `git stash pop`
```
Working Directory:
├── temp.txt (restored)

Stash Stack: selected entry removed on success
Commit History unchanged
```

---

## 11. Real Stash Conflict Scenario

In a fresh repository repeat the initialization in section 5, replace temp.txt with a single line `Stashed change`, and stash it. Create a new branch from the same base, replace the line with `Main branch change`, stage and commit it. Applying the stash now produces a content conflict under default behavior.
A conflict may occur when:
- You stash changes
- Switch branch
- That branch changed the same lines

```bash
git stash apply
```

❌ Conflict in `temp.txt`

---

## 12. Resolving a Stash Conflict

Conflict markers appear:

```text
<<<<<<< Updated upstream
Main branch change
=======
Stashed change
>>>>>>> Stashed changes
```

### 12.1 Resolve manually
Edit temp.txt to the intended contents and remove conflict markers before staging.
```bash
git add temp.txt
```

> If using `pop`, Git removes stash **only if successful**.

---

## 13. Dropping & Clearing Stashes

### 13.1 Drop one stash
```bash
git stash drop "stash@{0}"
```

### 13.2 Clear all stashes
```bash
git stash clear
```

⚠️ **Destructive operation: recovery is not guaranteed**

---

## 14. Common Mistakes

❌ Using stash as long-term storage  
❌ Forgetting stashes exist  
❌ Clearing stash accidentally  
❌ Stashing work instead of committing  
❌ Assuming stash is shared  

---

## 15. Best Practices & Final Mental Model

### 15.1 Best Practices
✔ Stash only short-lived work  
✔ Use stash messages  
✔ Prefer commits over stash  
✔ Inspect and drop only entries you no longer need  
✔ Use apply to retain the stash, then drop it after verification; do not apply the same changes twice  

### 15.2 Final Mental Model

> **Stash is a temporary drawer —  
> commits retained by references are more durable shelves.**

<img width="500" height="659" alt="image" src="https://github.com/user-attachments/assets/b5d947be-649f-4655-b44a-03b2d5bb2f6b" />

---

## 🧠 One-Line Summary

> **Git stash saves time, not history — use it briefly and deliberately.**


## Technical qualifications and practice prerequisites

Default stash excludes untracked and ignored files. Use git stash push -u to include untracked files, or -a to include ignored files too. The index is reset to HEAD for saved paths; `--keep-index` changes this behavior. Stash entries are internal commits. Use git stash apply --index to attempt restoration of staged state. A conflicting pop retains the stash. Clearing all stashes is destructive; inspect and drop individual entries instead.

Use a fresh disposable repository for each exercise. See [official Git manuals](https://git-scm.com/docs).


## Visual summary

```mermaid
flowchart TD
 A["Tracked staged and unstaged edits"] -->|stash push| B["Stash entry"]
 A --> C["Working tree and index reset to HEAD"]
 B -->|apply| D["Restore changes; keep entry"]
 B -->|successful pop| E["Restore changes; drop entry"]
 B -->|conflicting pop| F["Resolve conflict; entry retained"]
```

## Related learning

- [Foundation roadmap](gitpractice-roadmap.md)
- [Merge and rebase conflicts](conflicts.md)
- [Worktrees and repository management](repository-management/README.md)
- [Reproducible stash lab](quality-assurance.md)

[Back to top](#git-stash)
