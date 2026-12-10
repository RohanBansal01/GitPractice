# Repository management

[Advanced curriculum](../advanced-curriculum.md) | [Existing foundations](../README.md)

## Table of contents

1. [Worktree](#1-worktree)
2. [Submodules](#2-submodules)
3. [Subtree](#3-subtree)
4. [LFS](#4-lfs)
5. [Shallow clone](#5-shallow-clone)
6. [Partial clone](#6-partial-clone)
7. [Sparse checkout](#7-sparse-checkout)
8. [Archive](#8-archive)
9. [Attributes](#9-attributes)
10. [Hooks](#10-hooks)

## Practice prerequisites

Use Git 2.28+ in Bash or Git Bash, in a new disposable directory. For local examples initialize a repository with `git init -b main`, configure local identity, create example.txt, stage and commit it. Commands below are independent; satisfy the stated prerequisites before running. Never experiment on production branches. Shell commands such as printf are Bash-specific.

## 1. Worktree

Multiple working trees share repository objects and most refs, with separate HEAD and index.

```mermaid
flowchart TD
 O[Shared object database and refs] --> A[Main worktree HEAD and index]
 O --> B[Hotfix worktree HEAD and index]
```

### Internal behavior and edge cases

Worktree administrative metadata is separate from checked-out files. Use `git worktree prune` only for stale metadata; `git worktree remove` normally refuses dirty trees.

### Practical example

Run from main repository; target directory and branch must not exist. A branch normally cannot be checked out in two worktrees. Commit or preserve edits before removal.

```bash
git worktree add -b hotfix ../practice-hotfix main
git worktree list
git worktree remove ../practice-hotfix
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-worktree).

[Back to contents](#table-of-contents)

## 2. Submodules

A gitlink records a specific commit in another repository; .gitmodules records mapping.

```mermaid
flowchart TD
 P[Parent tree] --> G[Gitlink commit ID]
 G --> C[Child repository commit]
 P --> M[.gitmodules mapping]
```

### Internal behavior and edge cases

A submodule checkout can be detached. Updating its files does not update the parent gitlink until staged in the parent. Verify `git submodule status`.

### Practical example

Run in a clone already containing submodules. To add one, use git submodule add with a trusted repository URL and path; commit gitlink and .gitmodules. Publish child commit before parent pointer.

```bash
git submodule update --init --recursive
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-submodule).

[Back to contents](#table-of-contents)

## 3. Subtree

Import another project's history or squashed snapshot into a directory without gitlinks.

```mermaid
flowchart TD
 U[Upstream history] --> I[Imported subtree]
 I --> P[Parent repository tree]
```

### Internal behavior and edge cases

Squashed imports omit individual upstream ancestry from the integration. Keep prefix and remote documented; inspect subtree pull changes before committing.

### Practical example

Requires git subtree installed, a clean tree and configured library remote with main. Future pulls use same prefix and squash policy. Review licensing and upstream changes.

```bash
git subtree add --prefix=vendor/library library main --squash
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://github.com/git/git/blob/master/contrib/subtree/git-subtree.txt).

[Back to contents](#table-of-contents)

## 4. LFS

Git LFS stores pointer files in Git and large payloads in a separate LFS service.

```mermaid
flowchart TD
 C[Git commit] --> P[LFS pointer blob]
 P --> S[LFS payload store]
```

### Internal behavior and edge cases

Use `git lfs ls-files` to inspect tracked pointers and `git lfs pull` to fetch payloads. Migration rewrites history and needs coordination. See [Git LFS](https://git-lfs.com/).

### Practical example

Requires Git LFS and compatible remote. Tracking does not migrate old history. Commit attributes and intended files; verify storage quotas and access.

```bash
git lfs install
git lfs track '*.bin'
git add .gitattributes
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/gitattributes).

[Back to contents](#table-of-contents)

## 5. Shallow clone

Limit available ancestry to reduce initial transfer.

```mermaid
flowchart TD
 A[Older history] -. shallow boundary .-> B[Recent commit] --> C[Tip]
```

### Internal behavior and edge cases

Inspect `git rev-parse --is-shallow-repository`. Merge-base and blame may be limited by missing ancestry. Deepen with `git fetch --deepen=10`.

### Practical example

Use a new directory; history queries may be incomplete. git fetch --unshallow retrieves full history when source is complete.

```bash
git clone --depth 1 https://github.com/RohanBansal01/GitPractice.git shallow-practice
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-clone).

[Back to contents](#table-of-contents)

## 6. Partial clone

Request filtered objects and fetch missing promised objects as needed.

```mermaid
flowchart TD
 R[Remote object store] --> C[Local commits and trees]
 R -. on demand .-> B[Missing blobs]
```

### Internal behavior and edge cases

Partial clone requires server support and a promisor remote. Checkout can fetch missing blobs; inspect configuration rather than assuming transfer savings.

### Practical example

Server must support filtering; checkout may fetch blobs. Offline operations needing absent objects can fail. Unlike shallow clone, ancestry can be complete.

```bash
git clone --filter=blob:none --no-checkout https://github.com/RohanBansal01/GitPractice.git partial-practice
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-clone).

[Back to contents](#table-of-contents)

## 7. Sparse checkout

Limit populated working-tree paths, not necessarily downloaded objects.

```mermaid
flowchart TD
 T[Full tracked tree] --> S[Sparse path selection] --> W[Populated working tree]
```

### Internal behavior and edge cases

Sparse checkout does not remove paths from history. Sparse index is a separate optimization; some tools may expand it. Disable before troubleshooting unexpected omissions.

### Practical example

Run in a disposable clone with those directories. git sparse-checkout disable restores full checkout. Cone mode also includes certain ancestor files.

```bash
git sparse-checkout init --cone
git sparse-checkout set docs resources
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-sparse-checkout).

[Back to contents](#table-of-contents)

## 8. Archive

Export tracked tree content without repository metadata.

```mermaid
flowchart TD
 T[Committed tree] --> F[Apply export attributes] --> Z[Archive file]
```

### Internal behavior and edge cases

Use `git archive --list` for supported formats. Verify archive contents; ignored untracked files and Git metadata are not included.

### Practical example

Requires a commit. Uncommitted edits and submodule contents are not included; export-ignore attributes can omit paths.

```bash
git archive --format=zip --output=practice.zip HEAD
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/git-archive).

[Back to contents](#table-of-contents)

## 9. Attributes

Path-specific attributes control normalization, diff and merge behavior.

```mermaid
flowchart TD
 W[Working file] -->|clean conversion| I[Index blob]
 I -->|checkout conversion| W
```

### Internal behavior and edge cases

Text normalization can change index bytes without changing intended text. Use `git ls-files --eol` and review renormalization in a separate commit.

### Practical example

Coordinate normalization changes; git add --renormalize . may stage widespread changes. Review separately from functional edits.

```bash
printf '* text=auto\n*.sh text eol=lf\n' > .gitattributes
git add .gitattributes
git check-attr -a -- script.sh
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/gitattributes).

[Back to contents](#table-of-contents)

## 10. Hooks

Executable local hooks run at defined Git events; server hooks run on server.

```mermaid
flowchart TD
 G[Git operation] --> H[Configured hook]
 H -->|Success| C[Continue]
 H -->|Failure for veto hook| S[Stop]
```

### Internal behavior and edge cases

Not every hook can veto an operation. Hooks execute local code, so review trusted scripts and use CI or server enforcement for mandatory checks.

### Practical example

A pre-commit hook can reject a commit with nonzero exit; local hooks are not cloned automatically and some can be bypassed. Enforce mandatory policy server-side.

```bash
git config --get core.hooksPath
git rev-parse --git-path hooks
```

### Verification and safety

Check the command exit status and inspect `git status` and relevant refs or output. Do not continue after unexpected results. See [official manual](https://git-scm.com/docs/githooks).

[Back to contents](#table-of-contents)

## Related learning

- [Stashing](../stashing.md)
- [Git workflow](../git-workflow.md)
- [Git tools](../resources/git-tools.md)
- [Advanced curriculum](../advanced-curriculum.md)
- [Main repository](../README.md)

[Back to top](#repository-management)
