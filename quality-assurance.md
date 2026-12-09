# Quality assurance

[Back to repository](README.md)

## Table of contents

- [Run the checks](#run-the-checks)
- [What is covered](#what-is-covered)
- [Review checklist](#review-checklist)

## Run the checks

Install Git 2.28 or newer and Python 3.10 or newer. From the repository root:

```text
python tests/git_labs.py
python tests/check_docs.py
```

On systems where Python is named python3, use that executable instead. The labs use temporary repositories, local configuration and no remote services. They do not modify your working repository.

## What is covered

| Lab | Expected result |
|---|---|
| Reset and restore | Staged, unstaged and clean states |
| Revert | New commit restores original tree |
| Cherry-pick | Change applied with different ancestry |
| Merge conflict | Three index stages; abort restores tip |
| Rerere | Previously recorded resolution reused |
| Bisect | First bad commit identified by comparing the bad boundary and its classified good parent in the linear lab history |
| Tags | Lightweight and annotated object types |
| Stash | Apply restores changes and retains entry |

Read the individual test methods for full setup, commands and assertions. The GitHub Actions workflow requests Linux, Windows and macOS runners. A configured workflow is not proof that tests passed: inspect the actual run results.

The Markdown checker covers common inline local link paths and fenced block balance. It reports potential heading fragment mismatches as advisory warnings using a simplified slug algorithm. Review these against GitHub rendering. It does not validate reference-style links, external URLs, HTML links or Mermaid rendering.

## Review checklist

- Check command prerequisites and expected state.
- Inspect destructive commands for data-loss warnings.
- Verify diagrams against actual Git state transitions.
- Open references and confirm that they explain the relevant topic.
- Review overlap and cross-links.
- Check CI results on all three operating systems.
- Record any untested behavior instead of assuming success.

## Extended audit

The extended documentation audit inventories fenced examples and URL candidates, renders extracted Mermaid blocks with a pinned Mermaid CLI version, and publishes artifacts. Run the external link job manually from Actions on a trusted branch. It probes selected public HTTPS hosts only; other destinations and placeholders require manual review. HTTP status is not proof of relevance or correct fragments. The inventory is regex-based and may miss complex Markdown syntax. Command examples are inventoried, not blindly executed; existing isolated labs remain the executable regression suite. Review each example's prerequisites and classify it as safe local, authenticated, destructive, platform-specific or illustrative before testing. No complete command execution or GitHub-rendering equivalence is claimed.
