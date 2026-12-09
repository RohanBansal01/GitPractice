# Professional GitHub workflows

[Advanced curriculum](../advanced-curriculum.md) | [Foundations](../README.md)

## Table of contents

1. [Branch protection](#1-branch-protection)
2. [Rulesets](#2-rulesets)
3. [Actions](#3-actions)
4. [Secrets and variables](#4-secrets-and-variables)
5. [CODEOWNERS](#5-codeowners)
6. [Merge queues](#6-merge-queues)
7. [PR merge strategies](#7-pr-merge-strategies)
8. [Releases](#8-releases)
9. [Environments](#9-environments)
10. [Security](#10-security)
11. [Authentication](#11-authentication)
12. [GitHub CLI](#12-github-cli)
13. [Webhooks](#13-webhooks)
14. [REST and GraphQL APIs](#14-rest-and-graphql-apis)

## Prerequisites

Use a disposable repository or authorized sandbox. Examples are independent; replace uppercase placeholders with actual values. GitHub CLI examples require gh installed and authenticated. Do not run write operations on shared production branches without approval.

## 1. Branch protection

Configure protected branch rules to require reviews or checks and restrict updates. Availability and bypass permissions depend on plan and repository.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Branch protection"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Replace OWNER/REPO, authenticate gh and use a repository you administer. Read existing rules before changing them.

```bash
gh api repos/OWNER/REPO/branches/main/protection
```

### Reference

[Further explanation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches) · [Back to contents](#table-of-contents)

## 2. Rulesets

Rulesets apply rules to matching refs and may layer with other rulesets and branch protection.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Rulesets"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Inspect enforcement and bypass actors; test in a sandbox before applying organization-wide rules.

```bash
gh api repos/OWNER/REPO/rulesets
```

### Reference

[Further explanation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets) · [Back to contents](#table-of-contents)

## 3. Actions

Workflows respond to events; jobs run on runners and steps execute commands or actions.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Actions"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Save YAML under .github/workflows in a sandbox. This smoke workflow does not check out code or test a project. Add checkout and actual build/test commands; minimize permissions.

```yaml
name: CI
on: [push, pull_request]
jobs:
 test:
   runs-on: ubuntu-latest
   steps:
     - run: echo 'Replace with project tests'
```

### Reference

[Further explanation](https://docs.github.com/en/actions) · [Back to contents](#table-of-contents)

## 4. Secrets and variables

Secrets hold sensitive values; variables hold non-sensitive configuration. Scope and event restrictions matter.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Secrets and variables"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Use a disposable dummy value via prompt, never commit it. Avoid printing secrets; masking is not a security boundary. Fork PRs normally lack repository secrets.

```bash
gh secret set PRACTICE_TOKEN
```

### Reference

[Further explanation](https://docs.github.com/en/actions/security-for-github-actions) · [Back to contents](#table-of-contents)

## 5. CODEOWNERS

Path patterns request owners for review; required owner approval needs separate protection configuration.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["CODEOWNERS"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Illustrative CODEOWNERS entry; replace OWNER with eligible user or team. Last matching pattern wins. Place file in supported location such as .github/CODEOWNERS.

```text
/src/ @OWNER
```

### Reference

[Further explanation](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners) · [Back to contents](#table-of-contents)

## 6. Merge queues

Queue validates proposed integrations against an evolving target branch before merging.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Merge queues"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Replace PR number. Required Actions workflows must support merge_group when using a queue. Availability and configuration vary.

```bash
gh pr checks 123
```

### Reference

[Further explanation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue) · [Back to contents](#table-of-contents)

## 7. PR merge strategies

Merge commit preserves branch ancestry; squash creates one combined commit; GitHub rebase merge creates new commit IDs on base.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["PR merge strategies"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Inspect PR before choosing allowed strategy. Do not merge without authorization; squash may leave original branch commits outside base ancestry.

```bash
gh pr view 123
```

### Reference

[Further explanation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges) · [Back to contents](#table-of-contents)

## 8. Releases

GitHub releases attach notes and assets to tags; tags themselves are Git refs.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Releases"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Inspect releases. Draft a release from an existing verified tag; publish only after artifact validation.

```bash
gh release list
```

### Reference

[Further explanation](https://docs.github.com/en/repositories/releasing-projects-on-github) · [Back to contents](#table-of-contents)

## 9. Environments

Deployment environments can scope secrets and require approvals or branch restrictions.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Environments"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Inspect settings in a sandbox. A job references an environment by name; protections depend on plan and configuration.

```bash
gh api repos/OWNER/REPO/environments
```

### Reference

[Further explanation](https://docs.github.com/en/actions/deployment/targeting-different-environments) · [Back to contents](#table-of-contents)

## 10. Security

Dependabot, code scanning and secret scanning address different risks; availability depends on repository settings and plan.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Security"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Inspect security settings with authorized access. Rotate exposed credentials immediately; deleting a commit does not revoke a secret.

```bash
gh api repos/OWNER/REPO
```

### Reference

[Further explanation](https://docs.github.com/en/code-security) · [Back to contents](#table-of-contents)

## 11. Authentication

HTTPS tokens or credential managers and SSH keys authenticate Git operations; authorization remains separate.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Authentication"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Use only your own account. SSH test can return nonzero despite successful authentication because GitHub does not provide shell access. Never share private keys.

```bash
gh auth status
ssh -T git@github.com
```

### Reference

[Further explanation](https://docs.github.com/en/authentication) · [Back to contents](#table-of-contents)

## 12. GitHub CLI

gh manages GitHub resources while git manages repository history.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["GitHub CLI"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Authenticate using gh auth login and run in a GitHub clone. Read before invoking write commands.

```bash
gh pr list
gh issue list
gh run list
```

### Reference

[Further explanation](https://cli.github.com/manual/) · [Back to contents](#table-of-contents)

## 13. Webhooks

GitHub delivers event payloads to configured endpoints; verify signatures before processing.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["Webhooks"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Header name, not a command. Verify HMAC-SHA256 over raw request body with webhook secret and constant-time comparison; deduplicate delivery IDs.

```text
X-Hub-Signature-256
```

### Reference

[Further explanation](https://docs.github.com/en/webhooks) · [Back to contents](#table-of-contents)

## 14. REST and GraphQL APIs

REST uses resource endpoints; GraphQL requests selected fields. Both require appropriate authorization and pagination.

```mermaid
flowchart TD
 A["Inspect current state"] --> B{"Prerequisites satisfied?"}
 B -->|Yes| C["REST and GraphQL APIs"]
 B -->|No| D["Prepare or stop"]
 C --> E["Verify result"]
```

### Example and prerequisites

Replace placeholders. Handle rate limits, pagination and errors; use least privilege and avoid exposing tokens.

```bash
gh api repos/OWNER/REPO
gh api graphql -f query='{ viewer { login } }'
```

### Reference

[Further explanation](https://docs.github.com/en/rest) · [Back to contents](#table-of-contents)

