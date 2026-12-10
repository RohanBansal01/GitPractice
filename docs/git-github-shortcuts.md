# 🚀 Git & GitHub Shortcuts Cheatsheet

Industry-ready reference for **Git aliases, terminal shortcuts, and GitHub UI keyboard shortcuts**.
Designed for daily developer workflows and onboarding.

<img width="289" height="175" alt="image" src="https://github.com/user-attachments/assets/3fd35848-7e38-4a66-bbd9-63a27907d63e" />

---

## 📚 Index

1. [Git Aliases (Recommended – Industry Standard)](#-1-git-aliases-recommended--industry-standard)
2. [Shell Aliases (Bash / Zsh)](#-2-shell-aliases-bash--zsh)
3. [Popular Community Shortcut Sets](#-3-popular-community-shortcut-sets)
4. [GitHub Web UI Keyboard Shortcuts](#-4-github-web-ui-keyboard-shortcuts)
5. [Git CLI vs Git Bash vs GitHub CLI](#-5-git-cli-vs-git-bash-vs-github-cli)
6. [Advanced (Power Users)](#-6-advanced-power-users)
7. [Best Practices (Enterprise)](#-7-best-practices-enterprise)

---

## 📌 1. Git Aliases (Recommended – Industry Standard)

Git configuration aliases work across shells when they expand to Git subcommands. Their safety depends on the underlying command.

### 🔹 1.1 Add aliases via command line

```bash
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.last "log -1 HEAD"
```

Usage:

```bash
git st
git co main
git br
git ci -m "message"
```

---

### 🔹 1.2 Equivalent `.gitconfig`

```ini
[alias]
  st = status
  co = checkout
  br = branch
  ci = commit
  lg = log --oneline --graph --decorate --all
```

📍 Location:

* macOS / Linux → `~/.gitconfig`
* Windows → `C:\Users\<user>\.gitconfig`

---

## 📌 2. Shell Aliases (Bash / Zsh)

These are **terminal shortcuts**, not Git-aware.

### 🔹 2.1 Configuration

Add to `~/.bashrc`, `~/.zshrc`, or `~/.bash_profile`:

```bash
alias g='git'
alias gs='git status'
alias ga='git add'
alias gc='git commit'
alias gp='git push'
alias gl='git pull'
alias gd='git diff'
```

### 🔹 2.2 Usage

```bash
gs
ga .
gc -m "msg"
```

⚠️ Bash/Zsh syntax is not valid in Windows CMD or PowerShell. In PowerShell, a function such as `function gs { git status @args }` provides a similar shortcut for the current session. In CMD, `doskey gs=git status $*` defines a session macro. Git config aliases above avoid shell-specific syntax.

---

## 📌 3. Popular Community Shortcut Sets

### 🔹 3.1 oh-my-zsh (Very Common)

Used by many teams.

Examples:

```bash
ga   → git add
gst  → git status
gco  → git checkout
gp   → git push
gup  → git pull --rebase
```

📄 View all shortcuts:

```bash
less ~/.oh-my-zsh/plugins/git/git.plugin.zsh
```

> ℹ️ Read-only reference: opens the oh-my-zsh Git plugin source to **inspect existing aliases and helper logic**.


---

## 📌 4. GitHub Web UI Keyboard Shortcuts

Press `?` on supported GitHub pages outside text inputs to view available shortcuts; see [GitHub keyboard shortcuts](https://docs.github.com/en/get-started/accessibility/keyboard-shortcuts).

### 🔹 4.1 Repository Navigation

| Shortcut | Action              |
| -------- | ------------------- |
| `g c`    | Go to Code tab      |
| `g i`    | Go to Issues        |
| `g p`    | Go to Pull Requests |
| `g a`    | Go to Actions       |

### 🔹 4.2 Files & Code

| Shortcut | Action         |
| -------- | -------------- |
| `t`      | File finder    |
| `l`      | Go to line     |
| `y`      | Copy permalink |
| `b`      | Open blame     |

---

## 📌 5. Git CLI vs Git Bash vs GitHub CLI

### 🔹 5.1 Git

* Core version control system
* Used everywhere

### 🔹 5.2 Git Bash (Windows)

* Unix-like terminal for Windows
* Includes Git + Bash

### 🔹 5.3 GitHub CLI (`gh`)

```bash
gh repo clone owner/repo
gh pr create
gh pr status
gh issue list
```

Used heavily in **CI/CD & automation**.

---

## 📌 6. Advanced (Power Users)

### 🔹 6.1 Git Aliases with Logic

```ini
[alias]
  cob = checkout -b
  undo = reset --soft HEAD~1
  amend = commit --amend --no-edit
```

### 🔹 6.2 Example

These are independent examples, not a sequence. Undo requires a parent commit and moves HEAD while retaining index and working-tree contents; amend replaces the tip commit. Use only in a disposable repository or with unpublished work unless a rewrite is coordinated.
```bash
git cob feature/login
git undo
git amend
```

---

## 📌 7. Best Practices (Enterprise)

<img width="225" height="225" alt="image" src="https://github.com/user-attachments/assets/337d8925-cccb-4200-899a-cd25753aedce" />

✅ Prefer **Git aliases** over shell aliases
✅ Keep aliases **documented** in repo
✅ Avoid redefining standard commands
✅ Share via onboarding docs

---


## Technical qualifications

Shell aliases require Bash or Zsh; Git config aliases work across shells. Global configuration locations vary. Undo and amend aliases can rewrite history; avoid rewriting published commits without coordination.


## Visual summary

```mermaid
flowchart TD
 A["Choose shortcut type"] --> B["Git config alias"] --> C["Git subcommand"]
 A --> D["Shell alias or function"] --> C
 A --> E["GitHub web shortcut"] --> F["Browser navigation"]
```

## Related learning

- [github tricks](../github-tricks.md)
- [basic commands](../basic-commands.md)
- [git tools industry guide](git-tools-industry-guide.md)

[Back to top](#-git--github-shortcuts-cheatsheet)
