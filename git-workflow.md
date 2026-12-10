# Git Remote Workflow

This guide explains **how to work with remotes safely in a team**, so you:

* Don’t break shared branches  
* Understand what Git is protecting you from  
* Know exactly when history changes

<img width="1160" height="1082" alt="image" src="https://github.com/user-attachments/assets/ec8caab6-b656-4e00-826e-6dae83d8dbe9" />

> This is **mandatory knowledge** for real-world Git usage.

---

## 📚 Index

1. [What a Remote Workflow Is](#1-what-a-remote-workflow-is)  
2. [What `origin` Actually Represents](#2-what-origin-actually-represents)  
3. [Local vs Remote Branches](#3-local-vs-remote-branches)  
4. [Remote-Tracking Branches](#4-remote-tracking-branches)  
5. [What `git fetch` Really Does](#5-what-git-fetch-really-does)  
6. [What `fetch` Changes](#6-what-fetch-changes)  
7. [What `git pull` Really Does](#7-what-git-pull-really-does)  
8. [`pull` with Merge vs Rebase](#8-pull-with-merge-vs-rebase)  
9. [Tracking Branches Explained](#9-tracking-branches-explained)  
10. [Setting and Verifying Upstream](#10-setting-and-verifying-upstream)  
11. [What `git push` Really Does](#11-what-git-push-really-does)  
12. [Fast-Forward vs Rejected Push](#12-fast-forward-vs-rejected-push)  
13. [Conditional Force Push (`--force-with-lease`)](#13-conditional-force-push---force-with-lease)  
14. [Common Remote Workflow Mistakes](#14-common-remote-workflow-mistakes)  
15. [Final Team-Safe Mental Model](#15-final-team-safe-mental-model)  

---

## 1. What a Remote Workflow Is

A **remote workflow** is how local Git histories are:

* Observed  
* Integrated  
* Published  

Remote workflows exist because **multiple people move refs independently**.

---

## 2. What `origin` Actually Represents

`origin` is:

* A **name** pointing to a remote repository URL  

It is **not**:

* Special  
* Central authority  
* Automatically trusted  

```
origin → https://github.com/org/repo.git
```

---

## 3. Local vs Remote Branches

Local branches:

```
main
feature-auth
```

Remote-tracking branches:

```
origin/main
origin/feature-auth
```

Key rule:

> Commits normally advance a local branch, or detached HEAD.

---

## 4. Remote-Tracking Branches

`origin/main` means:

> “The last known state of `main` on the remote.”

Facts:

* Local references maintained by Git  
* Updated by fetch and other ref operations  
* Never commit to them

---

## 5. What `git fetch` Really Does

```bash
git fetch origin
```

Internally:

1. Downloads missing objects needed for fetched refs  
2. Updates remote-tracking refs according to configured refspecs  
3. Normally does not update the checked-out local branch  

Fetch changes repository metadata and objects, but normally does not integrate changes into your working tree.

---

## 6. What `fetch` Changes

`git fetch`:

* May update remote-tracking refs non-fast-forward  
* Does not normally integrate changes into the checked-out branch  
* Normally leaves working files unchanged  

**Senior rule:**

> Fetch before you think.

---

## 7. What `git pull` Really Does

```bash
git pull
```

Internally:

```bash
git fetch
git merge FETCH_HEAD   # conceptual example; pull may instead rebase or require fast-forward
```

Meaning:

* Pull **moves refs**  
* Pull can cause conflicts  
* Pull can change history

---

## 8. `pull` with Merge vs Rebase

### 8.1 Merge pull

* Preserves history  
* Fast-forwards when possible or creates a merge commit when needed  
* Safe for shared branches

### 8.2 Rebase pull

* Rewrites commits  
* Cleaner history  
* Prefer rewriting unpublished commits  

Avoid rewriting published commits without coordination.

---

## 9. Tracking Branches Explained

A tracking branch tells Git:

* Where to pull from  
* An input to default push behavior; push destination also depends on configuration  

Check:

```bash
git branch -vv
```

Without an upstream, argument-free pull may fail; explicit remote and branch arguments remain usable.

---

## 10. Setting and Verifying Upstream

Set upstream explicitly:

```bash
git branch --set-upstream-to=origin/main
```

Why this matters:

* `git pull` knows what to merge  
* `git push` may use upstream depending on push.default and remote settings

---

## 11. What `git push` Really Does

```bash
git push origin main
```

Git checks:

1. Is this a fast-forward?  
2. Will commits be lost?  
3. Has the remote advanced?  

Push fails to **protect others**.

---

## 12. Fast-Forward vs Rejected Push

Fast-forward:

```
remote: A → B
local:  A → B → C
```

Rejected:

```
remote: A → B → D
local:  A → B → C
```

Git refuses to overwrite `D`.

---

## 13. Conditional Force Push (`--force-with-lease`)

```bash
git push --force-with-lease
```

An implicit lease compares the remote ref with the corresponding local remote-tracking ref. A mismatch rejects the update. A match permits the request subject to server rules; background fetch can change the expected value. Coordinate any rewrite and prefer an explicit expected commit ID.

---

## 14. Common Remote Workflow Mistakes

❌ Pulling without understanding the integration mode  
❌ Force pushing shared branches  
❌ Rewriting published commits without coordination  
❌ Committing to outdated branches  
❌ Ignoring rejected push warnings  

These practices can increase integration risk; not all of them modify shared refs.

---

## 15. Final Team-Safe Mental Model

> **Local branches are private workspaces.  
> Remote branches are shared truth.  
> Fetch to observe.  
> Merge or rebase consciously.  
> Push only when history is safe.**


## Technical qualifications and practice prerequisites

Fetch updates refs according to refspecs and is not universally consequence-free. Pull may fast-forward, merge or rebase depending on options and configuration. Upstream is not necessarily the push destination. Rebase unpublished commits onto shared upstream history freely; coordinate published rewrites. Force-with-lease checks an expected remote value; background fetch can undermine implicit leases. Prefer explicit expected SHA when coordinating a rewrite.

Use a fresh disposable repository for each exercise. See [official Git manuals](https://git-scm.com/docs).


## Visual summary

```mermaid
flowchart LR
 S["Remote repository"] -->|fetch| R["Local remote-tracking ref"]
 R -->|merge or rebase| L["Local branch"]
 L -->|push if accepted| S
```

## Related learning

- [Branching](branching.md)
- [Professional GitHub workflows](github/README.md)
- [Pull request guidelines](docs/pull-request-guidelines.md)
- [Disaster recovery](disaster-recovery.md)
- [Gitpractice roadmap](gitpractice-roadmap.md)
- [Main repository](README.md)

[Back to top](#git-remote-workflow)
