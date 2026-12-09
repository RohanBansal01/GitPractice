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
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Object storage"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Inspect a commit, then its tree and blob IDs. Never edit object files directly.

```bash
git cat-file -t HEAD
git cat-file -p HEAD
```

### Reference

[Further explanation](https://git-scm.com/docs/git-cat-file) · [Back to contents](#table-of-contents)

## 2. Packfiles

Packfiles store objects compactly, potentially as deltas; pack indexes locate objects.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Packfiles"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Compare loose and packed counts before and after normal maintenance. Delta bases are storage details, not commit parents.

```bash
git count-objects -vH
```

### Reference

[Further explanation](https://git-scm.com/docs/gitformat-pack) · [Back to contents](#table-of-contents)

## 3. Garbage collection

Maintenance packs objects and may expire unreachable objects according to retention policy.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Garbage collection"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Run only in a disposable repository. Refs and reflogs can retain objects; avoid aggressive immediate pruning during concurrent writes.

```bash
git gc
```

### Reference

[Further explanation](https://git-scm.com/docs/git-gc) · [Back to contents](#table-of-contents)

## 4. Refspecs

A refspec maps source refs to destination refs; leading plus permits non-fast-forward updates.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Refspecs"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

In a clone, inspect the usual +refs/heads/*:refs/remotes/origin/* mapping. Fetch and push have different direction; never blindly overwrite refs.

```bash
git config --get-all remote.origin.fetch
```

### Reference

[Further explanation](https://git-scm.com/docs/git-fetch) · [Back to contents](#table-of-contents)

## 5. Index internals

Index entries hold path, mode, object ID and stage. Conflicts may have stages 1 base, 2 ours, 3 theirs.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Index internals"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Inspect a conflict from the existing conflicts lesson. Some stages can be absent; rebase side labels differ from merge.

```bash
git ls-files --stage
git ls-files -u
```

### Reference

[Further explanation](https://git-scm.com/docs/git-ls-files) · [Back to contents](#table-of-contents)

## 6. Transfer protocols

Git negotiates objects and refs over transports such as HTTPS and SSH; protocol version is distinct from transport.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Transfer protocols"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Lists advertised refs without cloning. Authentication and permissions depend on server; never put tokens in URLs.

```bash
git ls-remote https://github.com/RohanBansal01/GitPractice.git
```

### Reference

[Further explanation](https://git-scm.com/docs/gitprotocol-v2) · [Back to contents](#table-of-contents)

## 7. Plumbing commands

Low-level commands expose objects and refs; porcelain commands provide user workflows.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Plumbing commands"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

hash-object without -w computes an ID without storing the object. Prefer porcelain for changes; update-ref can move refs directly.

```bash
git hash-object example.txt
git ls-tree HEAD
git cat-file -p HEAD
```

### Reference

[Further explanation](https://git-scm.com/docs/git-hash-object) · [Back to contents](#table-of-contents)

## 8. Merge strategies

ort handles ordinary two-head merges; octopus handles multiple heads; ours strategy keeps current tree entirely.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Merge strategies"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Requires a feature branch. -X ours is not -s ours: it favors our side in conflicting hunks, not all incoming changes.

```bash
git merge -s ort feature
```

### Reference

[Further explanation](https://git-scm.com/docs/git-merge) · [Back to contents](#table-of-contents)

## 9. Object integrity

fsck checks object validity and connectivity; dangling objects are not necessarily corruption.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Object integrity"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Inspect output before attempting repair. Restore missing objects from trusted backups or another complete clone; do not prune during investigation.

```bash
git fsck --full
```

### Reference

[Further explanation](https://git-scm.com/docs/git-fsck) · [Back to contents](#table-of-contents)

## 10. Commit signing

Signatures attest to a commit object using a configured signing key; trust depends on verification policy.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Commit signing"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Configure GPG or SSH signing first for git commit -S. Signing is distinct from authentication and does not prove code is safe.

```bash
git log --show-signature -1
```

### Reference

[Further explanation](https://git-scm.com/docs/git-verify-commit) · [Back to contents](#table-of-contents)

