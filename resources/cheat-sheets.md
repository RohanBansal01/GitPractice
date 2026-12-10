# Git Cheat Sheets 🧾

This document contains selected Git cheat sheets and quick reference guides.  
These resources are extremely useful for revision, interviews, and daily Git usage.


<img width="275" height="184" alt="image" src="https://github.com/user-attachments/assets/a297ab50-0c88-4e44-99cd-9afd8410b3e1" />


---

## ⭐ GitHub Education Git Cheat Sheet (Best Quick Reference)

🔗 https://education.github.com/git-cheat-sheet-education.pdf  

**Why recommended:**
- Simple and beginner friendly  
- Covers most used Git commands  
- Very useful for quick revision

📌 Recommended for: **Beginners → Intermediate**

---

## ⭐ Atlassian Git Cheat Sheet (Industry Standard)

🔗 https://www.atlassian.com/git/tutorials/atlassian-git-cheatsheet  

**Why recommended:**
- Very detailed and professional  
- Covers Git workflows and common use cases  
- Great for developers working in teams

📌 Recommended for: **Intermediate → Advanced**

---

## ⭐ Git Tower Cheat Sheet (Clean & Visual)

🔗 https://www.git-tower.com/blog/git-cheat-sheet/  

**Why recommended:**
- Beautiful and visual cheat sheet  
- Covers common Git scenarios  
- Easy to understand and remember

📌 Recommended for: **Beginners**

---

## ⭐ GitLab Git Cheat Sheet

🔗 https://about.gitlab.com/images/press/git-cheat-sheet.pdf  

**Why recommended:**
- Covers Git commands in a very structured way  
- Useful for GitLab + GitHub both  
- Quick learning reference

📌 Recommended for: **Beginners → Intermediate**

---

## ⭐ Oh Shit, Git!? (Real-Life Debugging Guide)

🔗 [https://ohshitgit.com/](https://ohshitgit.com/)

**Why recommended:**

* Focuses on *real mistakes developers make*
* Gives exact commands to fix Git disasters
* Extremely useful when you’re stuck (not just learning)
* Covers scenarios like:

  * Committed to wrong branch
  * Messed up rebase
  * Deleted something important
  * Broken history

📌 Recommended for: **Intermediate → Advanced (Useful for reference)**

---

##  Suggested Usage

- Keep one cheat sheet open while practicing Git commands  
- Use cheat sheets for quick command lookup instead of Googling  
- Best for interview revision

---


## Additional guidance

Check command semantics against the official manual and actual repository state before using destructive commands. Cheat sheets cannot replace recovery planning.


## Visual summary

```mermaid
flowchart TD
 A["Find command in reference"] --> B["Check official manual"] --> C{"Destructive operation?"}
 C -->|Yes| D["Back up and inspect dry run if supported"] --> E["Practice in sandbox"]
 C -->|No| E
```

## Related learning

- [basic commands](../basic-commands.md)
- [advanced git](../advanced-git/README.md)
- [docs/git github shortcuts](../docs/git-github-shortcuts.md)

[Back to top](#git-cheat-sheets-)
