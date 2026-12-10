# Deep Git internals

[Advanced curriculum](../advanced-curriculum.md) | [Foundations](../README.md)

## Table of contents

1. [Object storage](#1-object-storage)
2. [Packfiles](#2-packfiles)
3. [Garbage collection](#3-garbage-collection)
4. [Refspecs](#4-refspecs)
5. [Index internals](#5-index-internals)
6. [Transfer protocols](#6-transfer-protocols)
7. [Plumbing commands](#7-plumbing-commands)
8. [Merge strategies](#8-merge-strategies)
9. [Object integrity](#9-object-integrity)
10. [Commit signing](#10-commit-signing)

## Prerequisites

Use a disposable repository or authorized sandbox. Examples are independent; replace uppercase placeholders with actual values. GitHub CLI examples require gh installed and authenticated. Do not run write operations on shared production branches without approval.

## 1. Object storage

Objects are content-addressed by type, size and payload; loose objects are compressed. IDs depend on repository hash format.

```mermaid
flowchart TD
 P[Type size and payload] --> H[Object hash]
 P --> Z[Compressed loose object]
```

### Internal behavior and edge cases

Object IDs include the header and payload, not the filename. SHA-1 and SHA-256 repositories differ. `git cat-file -s HEAD` reports payload size.

### Example and prerequisites

Inspect a commit, then its tree and blob IDs. Never edit object files directly.

```bash
git cat-file -t HEAD
git cat-file -p HEAD
```

### Reference

[Object storage reference](https://git-scm.com/docs/git-cat-file) · [Back to contents](#table-of-contents)

## 2. Packfiles

Packfiles store objects compactly, potentially as deltas; pack indexes locate objects.

```mermaid
flowchart TD
 O[Objects] --> P[Pack entries]
 P --> D[Optional delta representation]
 I[Pack index] --> P
```

### Internal behavior and edge cases

Delta compression is independent of commit ancestry. `git verify-pack -v` accepts a pack index path; use an actual path from your repository.

### Example and prerequisites

Compare loose and packed counts before and after normal maintenance. Delta bases are storage details, not commit parents.

```bash
git count-objects -vH
```

### Reference

[Packfiles reference](https://git-scm.com/docs/gitformat-pack) · [Back to contents](#table-of-contents)

## 3. Garbage collection

Maintenance packs objects and may expire unreachable objects according to retention policy.

```mermaid
flowchart TD
 R[Refs and retained reflogs] --> L[Reachable objects]
 U[Unreachable objects] --> E[Retention policy] --> P[Eligible pruning]
```

### Internal behavior and edge cases

Unreachable does not mean immediately deleted. Avoid `--prune=now` during concurrent writes; reflog expiration and object pruning are separate policies.

### Example and prerequisites

Run only in a disposable repository. Refs and reflogs can retain objects; avoid aggressive immediate pruning during concurrent writes.

```bash
git gc
```

### Reference

[Garbage collection reference](https://git-scm.com/docs/git-gc) · [Back to contents](#table-of-contents)

## 4. Refspecs

A refspec maps source refs to destination refs; leading plus permits non-fast-forward updates.

```mermaid
flowchart TD
 S[Remote refs heads main] -->|fetch refspec| D[Local refs remotes origin main]
```

### Internal behavior and edge cases

A wildcard refspec maps corresponding names; a negative fetch refspec excludes sources. Fetch updates remote-tracking refs rather than normally moving the checked-out branch.

### Example and prerequisites

In a clone, inspect the usual +refs/heads/*:refs/remotes/origin/* mapping. Fetch and push have different direction; never blindly overwrite refs.

```bash
git config --get-all remote.origin.fetch
```

### Reference

[Refspecs reference](https://git-scm.com/docs/git-fetch) · [Back to contents](#table-of-contents)

## 5. Index internals

Index entries hold path, mode, object ID and stage. Conflicts may have stages 1 base, 2 ours, 3 theirs.

```mermaid
flowchart TD
 B[Base stage 1] --> I[Unmerged index]
 O[Ours stage 2] --> I
 T[Theirs stage 3] --> I
 I -->|git add resolved file| S[Stage 0]
```

### Internal behavior and edge cases

Inspect stages using `git show :1:example.txt` when present. A deletion conflict can lack a stage. Rebase ours/theirs terminology follows the replay context.

### Example and prerequisites

Inspect a conflict from the existing conflicts lesson. Some stages can be absent; rebase side labels differ from merge.

```bash
git ls-files --stage
git ls-files -u
```

### Reference

[Index internals reference](https://git-scm.com/docs/git-ls-files) · [Back to contents](#table-of-contents)

## 6. Transfer protocols

Git negotiates objects and refs over transports such as HTTPS and SSH; protocol version is distinct from transport.

```mermaid
flowchart TD
 C[Client] -->|Ref discovery and wants| S[Server]
 S -->|Negotiated pack| C
```

### Internal behavior and edge cases

Protocol v2 separates capability advertisement and commands. Transport encryption and authentication are separate concerns; do not expose trace logs containing credentials.

### Example and prerequisites

Lists advertised refs without cloning. Authentication and permissions depend on server; never put tokens in URLs.

```bash
git ls-remote https://github.com/RohanBansal01/GitPractice.git
```

### Reference

[Transfer protocols reference](https://git-scm.com/docs/gitprotocol-v2) · [Back to contents](#table-of-contents)

## 7. Plumbing commands

Low-level commands expose objects and refs; porcelain commands provide user workflows.

```mermaid
flowchart TD
 F[File bytes] --> H[hash-object]
 T[Tree] --> L[ls-tree]
 C[Commit] --> P[cat-file]
```

### Internal behavior and edge cases

Use read-only plumbing first. `git update-ref` supports an expected old ID for conditional updates; incorrect ref changes can lose reachability.

### Example and prerequisites

hash-object without -w computes an ID without storing the object. Prefer porcelain for changes; update-ref can move refs directly.

```bash
git hash-object example.txt
git ls-tree HEAD
git cat-file -p HEAD
```

### Reference

[Plumbing commands reference](https://git-scm.com/docs/git-hash-object) · [Back to contents](#table-of-contents)

## 8. Merge strategies

Git 2.34 made ort the default two-head merge strategy; use a version supporting ort for the explicit example below. ort handles ordinary two-head merges; octopus handles multiple heads; ours strategy keeps current tree entirely.

```mermaid
flowchart TD
 B[Base tree] --> M[Main tree]
 B --> F[Feature tree]
 M --> O[ort merge]
 F --> O
```

### Internal behavior and edge cases

A strategy chooses the overall algorithm; strategy options tune it. `-s ours` discards the other tree's changes while recording ancestry, unlike `-X ours`.

### Example and prerequisites

Requires a feature branch. -X ours is not -s ours: it favors our side in conflicting hunks, not all incoming changes.

```bash
git merge -s ort feature
```

### Reference

[Merge strategies reference](https://git-scm.com/docs/git-merge) · [Back to contents](#table-of-contents)

## 9. Object integrity

fsck checks object validity and connectivity; dangling objects are not necessarily corruption.

```mermaid
flowchart TD
 R[Refs] --> C[Commit] --> T[Tree] --> B[Blob]
 F[fsck] --> C
 F --> T
 F --> B
```

### Internal behavior and edge cases

Connectivity and object validity are different checks. A dangling object can be normal after amend. Missing objects require investigation, not automatic pruning.

### Example and prerequisites

Inspect output before attempting repair. Restore missing objects from trusted backups or another complete clone; do not prune during investigation.

```bash
git fsck --full
```

### Reference

[Object integrity reference](https://git-scm.com/docs/git-fsck) · [Back to contents](#table-of-contents)

## 10. Commit signing

Signatures attest to a commit object using a configured signing key; trust depends on verification policy.

```mermaid
flowchart TD
 C[Commit payload] --> S[Signature]
 S --> V[Verification using trusted key]
```

### Internal behavior and edge cases

SSH signing requires configured allowed signers for local trust verification. GitHub verified status has hosting-specific rules; a valid signature does not establish correctness.

### Example and prerequisites

Configure GPG or SSH signing first for git commit -S. Signing is distinct from authentication and does not prove code is safe.

```bash
git log --show-signature -1
```

### Reference

[Commit signing reference](https://git-scm.com/docs/git-verify-commit) · [Back to contents](#table-of-contents)

## Related learning

- [git internals](../git-internals.md)
- [debugging](../debugging/README.md)
- [disaster recovery](../disaster-recovery.md)

[Back to top](#deep-git-internals)
