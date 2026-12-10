# Git Internals

This guide explains **how Git actually works under the hood**, using the **real internal components** Git uses every day.

You’ll understand:

* Why Git feels safe  
* Why mistakes are recoverable  
* What changes when you run each command

> Lightweight, practical, non-academic.  
> This is the **confidence layer** most developers never build.

<img width="1782" height="1606" alt="image" src="https://github.com/user-attachments/assets/b915968d-9d79-4b17-8904-b005de76ae1a" />

---

## 📚 Index

1. [What Git Internals Really Are](#1-what-git-internals-really-are)  
2. [The `.git` Directory (Big Picture)](#2-the-git-directory-big-picture)  
3. [Git Objects (Blue)](#3-git-objects-blue)  
4. [Commit Objects](#4-commit-objects)  
5. [Tree Objects](#5-tree-objects)  
6. [Blob Objects](#6-blob-objects)  
7. [Git Refs (Red)](#7-git-refs-red)  
8. [Branches Are Just Refs](#8-branches-are-just-refs)  
9. [Tags vs Branch Refs](#9-tags-vs-branch-refs)  
10. [`HEAD` and Detached `HEAD`](#10-head-and-detached-head)  
11. [Logs / Reflog (Green)](#11-logs--reflog-green)  
12. [Why Reflog Is Your Safety Net](#12-why-reflog-is-your-safety-net)  
13. [Remotes as Refs](#13-remotes-as-refs)  
14. [Config & Temp Files](#14-config--temp-files)  
15. [Final Unified Mental Model](#15-final-unified-mental-model)  
16. [Git Internals — Do’s and Don’ts](#16-git-internals--dos-and-donts-senior-rules)  

---

## 1. What Git Internals Really Are

**Git internals are the files inside `.git/` that store your history, pointers, and recovery data.**

Git doesn’t hide magic — it hides *files*.

---

## 2. The `.git` Directory (Big Picture)

At a high level, `.git/` contains:

* **Objects** → actual data (blue)  
* **Refs** → pointers to data (red)  
* **Logs** → history of pointer movement (green)  
* **Config** → behavior settings (light gray)  
* **Temp** → short-lived operational files (gray)  

Git also maintains an index and may update the working tree. Linked worktrees can use a .git file pointing to administrative storage.

---

## 3. Git Objects (Blue)

**Objects store committed and staged content and history; other repository state lives outside the object database.**

Located in:

```
.git/objects/
```

They are:

* Immutable  
* Content-addressed (by hash)  
* Never edited, only added  

Four fundamental object types exist (blob, tree, commit and annotated tag):

* commit  
* tree  
* blob  
* annotated tag  

---

## 4. Commit Objects

A **commit object** contains:

* Pointer to a tree  
* Zero or more parent commit IDs  
* Metadata (author, committer, their timestamps, message)  

Conceptually:

```
commit
 ├── tree
 ├── parent
 └── metadata
```

Commits do **not** store files directly.

---

## 5. Tree Objects

A **tree object** represents a directory.

It maps:

```
filename + mode → blob (or gitlink for a submodule)
subdir   → tree
```

Trees give Git its directory structure.  
Without trees, commits would be flat.

---

## 6. Blob Objects

A **blob** stores raw file content.

Important:

* No filename  
* No permissions  
* Just bytes  

If two files have the same content → same blob.  
This is why Git is space-efficient.

---

## 7. Git Refs (Red)

**Refs name objects or refer symbolically to other refs. Branch refs point to commits.**

Loose refs commonly live in .git/refs; refs may also be packed. Use Git commands rather than relying on their physical layout.

Examples:

* `refs/heads/main`  
* `refs/heads/feature-login`  
* `refs/remotes/origin/main`  
* `refs/tags/v1.0`  

Refs are how humans interact with commits.

---

## 8. Branches Are Just Refs

A branch is nothing more than:

```
branch-name → commit-hash
```

When you commit:

* Git creates a new commit object  
* Git moves the branch ref forward  

Old commits remain untouched.  
Branches are cheap because refs are cheap.

---

## 9. Tags vs Branch Refs

| Branch Ref        | Tag Ref        |
| ----------------- | -------------- |
| Moves             | Normally kept fixed; can be moved    |
| Development       | Release marker |
| Updated on commit | Updated explicitly, not by ordinary commits  |

Tags are **anchors**.  
Branches are **moving pointers**.

---

## 10. `HEAD` and Detached `HEAD`

`HEAD` is a special ref:

```
HEAD → current branch → commit
```

Detached `HEAD`:

```
HEAD → commit (no branch)
```

This happens when you checkout a commit directly.

Fix immediately:

```bash
git switch -c new-branch
```

After leaving detached HEAD, commits without other retaining references may eventually become unreachable.

---

## 11. Logs / Reflog (Green)

**Logs record ref movement over time.**

Located in:

```
.git/logs/
```

`reflog` answers:

> “Where did this ref point before?”

Commands recorded:

* commit  
* reset  
* rebase  
* checkout  
* amend  

---

## 12. Why Reflog Is Your Safety Net

Commits aren’t lost immediately.  

Even after:

```bash
# Example only: hard reset can discard uncommitted changes.
```

You can recover:

```bash
git reflog
# Inspect the reflog and preserve the verified commit before resetting.
```

Reflogs record local ref updates when enabled; they expire and do not record arbitrary file edits.

---

## 13. Remotes as Refs

Remote branches are just refs too:

```
refs/remotes/origin/main
```

Rules:

* You never commit to them  
* They can be updated by fetch, push and explicit ref operations  

`git fetch` = update remote refs  
`git pull` = fetch followed by integration (fast-forward, merge or rebase, depending on options and configuration)  

---

## 14. Config & Temp Files

### 14.1 Config (Light Gray)

Located in:

```
.git/config
```

Controls:

* remotes  
* merge behavior  
* rebase defaults  
* hooks  

### 14.2 Temp (Gray)

Examples:

* `MERGE_HEAD`  
* `REBASE_HEAD`  
* `CHERRY_PICK_HEAD`  

These record operation state and may persist after interruption.  
If Git crashes, these explain what was happening.

---

## 15. Final Unified Mental Model

> **Git is a content-addressed object store**  
> * refs that move  
> * logs that remember movement  
> * config that controls behavior  

You don’t “delete commits”.  
Lost references may be recoverable while reflog entries and objects remain.

---

## 16. Git Internals — Do’s and Don’ts (Senior Rules)

These rules exist **because of how Git internals work**, not because of “best practice folklore”.

---

### 16.1 ✅ DO: Think in Pointers, Not Files

**Why (internals):**

* Files live in **blob objects**  
* History is tracked by **refs pointing to commits**  

**Rule:**

> History rewriting creates replacement objects and updates refs; other operations can change the index or working tree without moving refs.  

This mindset prevents panic.

---

### 16.2 ❌ DON’T: Panic After `reset --hard`

**Why (internals):**

* Commits still exist as objects  
* Refs, index and working tree updated  
* Reflog may have recorded the movement if enabled  

**Correct response:**

```bash
git reflog
# Inspect the reflog and preserve the verified commit before resetting.
```

Committed snapshots may be recoverable while retained; uncommitted changes may be lost.

---

### 16.3 ✅ DO: Create a Branch Immediately in Detached `HEAD`

**Why (internals):**

* Detached `HEAD` points directly to a commit rather than a branch  
* Unreferenced commits can be garbage-collected  

**Rule:**

```bash
git switch -c safe-branch
```

This creates a **ref**, which protects the commit.

---

### 16.4 ❌ DON’T: Commit Directly to `origin/*`

**Why (internals):**

* `origin/*` lives under `refs/remotes/`  
* These are local remote-tracking refs  

They exist to **observe**, not modify.

---

### 16.5 ✅ DO: Fetch Before Any Risky Operation

**Why (internals):**

* `git fetch` downloads objects and updates refs according to refspecs  
* Ref updates and pruning may remove old reference values  
* Normally leaves checked-out files unchanged  

**Senior rule:**

> Fetch normally avoids integration into the working tree, but changes repository state.

---

### 16.6 ❌ DON’T: Use `git pull` Blindly

**Why (internals):**

* `pull` = `fetch` + `merge/rebase`  
* That means **ref movement + possible conflict**  

Always know *which refs will move* before pulling.

---

### 16.7 ✅ DO: Use `--force-with-lease`, Never Plain `--force`

**Why (internals):**

* Plain force requests non-fast-forward updates, subject to server policy  
* Lease checks the remote ref state first  

```bash
git push --force-with-lease
```

A lease checks an expected value; an implicit lease can be weakened by background fetch. Coordinate rewrites.

---

### 16.8 ❌ DON’T: Delete `.git` Files Manually (Unless You Know Why)

**Why (internals):**

* `.git` is not cache  
* Objects, refs, logs are interdependent  

Deleting files here can orphan commits permanently.  

If you don’t know what it is — don’t delete it.

---

### 16.9 ✅ DO: Use Reflog as Your Undo History

**Why (internals):**

* Reflog logs **ref movement**, not commits  
* It survives rebases, resets, amends  

Mental model:

> Reflog = “timeline of my mistakes”

---

### 16.10 ❌ DON’T: Assume Commits Are Deleted Immediately

**Why (internals):**

* Objects are garbage-collected lazily  
* Pruning considers reachability from retaining roots such as refs and reflogs, plus configured expiry and maintenance rules  
* Pruning timing depends on configuration and maintenance commands  

This is why recovery usually works.

---

### 16.11 ✅ DO: Understand Temp Files During Operations

**Why (internals):**

* Files like `MERGE_HEAD`, `REBASE_HEAD`  
* Indicate Git is mid-operation  

If something breaks:

* These files explain *what Git was doing*  

Never ignore them.

---

### 16.12 ❌ DON’T: Rebase Shared Branches

**Why (internals):**

* Rebase creates replacement commit objects  
* Remote refs now point to different histories  
* Teammates’ refs diverge  

Prefer rebasing unpublished commits; coordinate published rewrites.

---

### 16.13 ✅ DO: Use Tags for Releases, Not Branches

**Why (internals):**

* Tags are conventionally stable but can be moved or deleted  
* Branch refs move constantly  

Releases need **immutability**, not convenience.

---

### 16.14 ❌ DON’T: Fear Git — Fear Ignorance

**Why (internals):**

* Git is conservative  
* Objects persist  
* Logs remember  
* Refs are recoverable  

Most damage comes from *not knowing where pointers moved*.

---

## 🧠 Final Operational Mental Model (With Rules)

> **Objects store truth  
> Refs decide visibility  
> Logs remember mistakes  
> Config controls behavior  
> Temp files show intent**  

If you respect those five layers:

* You can reduce the risk of losing work  
* You can reduce disruption to collaborators  
* You won’t fear Git internals  

You’ll **reason about Git instead of memorizing commands**.


## Technical qualifications and practice prerequisites

Git has four fundamental object types: blob, tree, commit and annotated tag. Trees store names, modes and object IDs. A linked worktree may have a .git file. Refs can be packed and tags can move. Detached HEAD commits are not immediately unreachable. Reflogs are local, configurable and expire. Hard reset changes index and working tree; uncommitted work may be lost. Rebase creates replacement commits. Recovery is not guaranteed.

Use a fresh disposable repository for each exercise. See [official Git manuals](https://git-scm.com/docs).


## Visual summary

```mermaid
flowchart TD
 H["HEAD"] --> R["Branch ref"] --> C["Commit object"]
 C --> P["Parent commit"]
 C --> T["Root tree"] --> B["Blob"]
 T --> S["Subtree"]
```

## Related learning

- [Basic commands](basic-commands.md)
- [Deep Git internals](internals/README.md)
- [Debugging and investigation](debugging/README.md)
- [Disaster recovery](disaster-recovery.md)
- [Gitpractice roadmap](gitpractice-roadmap.md)
- [Main repository](README.md)

[Back to top](#git-internals)
