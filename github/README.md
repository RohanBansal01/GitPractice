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
 P[Push or PR update] --> R[Branch protection checks] --> A{Allowed?}
 A -->|Yes| M[Update ref]
 A -->|No| B[Reject]
```

### Internal behavior and edge cases

Rules may require status checks, approvals and up-to-date branches. Administrators may have bypass rights; inspect effective policy.

### Example and prerequisites

Replace OWNER/REPO, authenticate gh and use a repository you administer. Read existing rules before changing them.

```bash
gh api repos/OWNER/REPO/branches/main/protection
```

### Reference

[Branch protection reference](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches) · [Back to contents](#table-of-contents)

## 2. Rulesets

Rulesets apply rules to matching refs and may layer with other rulesets and branch protection.

```mermaid
flowchart TD
 R[Matching rulesets] --> E[Effective restrictions]
 B[Branch protection] --> E
 E --> U[Ref update decision]
```

### Internal behavior and edge cases

Multiple matching rulesets can apply. Evaluate mode and bypass actors depend on plan and configuration.

### Example and prerequisites

Inspect enforcement and bypass actors; test in a sandbox before applying organization-wide rules.

```bash
gh api repos/OWNER/REPO/rulesets
```

### Reference

[Rulesets reference](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets) · [Back to contents](#table-of-contents)

## 3. Actions

Workflows respond to events; jobs run on runners and steps execute commands or actions.

```mermaid
flowchart TD
 E[Event] --> W[Workflow] --> J[Job on runner] --> S[Steps] --> C[Check result]
```

### Internal behavior and edge cases

Jobs run independently unless linked by needs. Use explicit minimal permissions and pin third-party actions to trusted commit IDs. The sample is only a smoke check.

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

[Actions reference](https://docs.github.com/en/actions) · [Back to contents](#table-of-contents)

## 4. Secrets and variables

Secrets hold sensitive values; variables hold non-sensitive configuration. Scope and event restrictions matter.

```mermaid
flowchart TD
 S[Secret store] --> J[Authorized job]
 V[Variables] --> J
 J --> L[Logs: avoid secret output]
```

### Internal behavior and edge cases

Use environment-scoped secrets for deployments when appropriate. Do not execute untrusted PR code with privileged secrets.

### Example and prerequisites

Use a disposable dummy value via prompt, never commit it. Avoid printing secrets; masking is not a security boundary. Fork PRs normally lack repository secrets.

```bash
gh secret set PRACTICE_TOKEN
```

### Reference

[Secrets and variables reference](https://docs.github.com/en/actions/security-for-github-actions) · [Back to contents](#table-of-contents)

## 5. CODEOWNERS

Path patterns request owners for review; required owner approval needs separate protection configuration.

```mermaid
flowchart TD
 P[Changed path] --> M[Last matching ownership pattern] --> R[Review request]
 B[Protection rule] --> A[Required owner approval]
```

### Internal behavior and edge cases

Ownership and required approval are distinct. Protect CODEOWNERS itself and ensure owners have appropriate access.

### Example and prerequisites

Illustrative CODEOWNERS entry; replace OWNER with eligible user or team. Last matching pattern wins. Place file in supported location such as .github/CODEOWNERS.

```text
/src/ @OWNER
```

### Reference

[CODEOWNERS reference](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners) · [Back to contents](#table-of-contents)

## 6. Merge queues

Queue validates proposed integrations against an evolving target branch before merging.

```mermaid
flowchart TD
 P[Approved PR] --> Q[Queue] --> G[Merge group] --> C{Checks pass?}
 C -->|Yes| M[Merge]
 C -->|No| R[Remove or retry]
```

### Internal behavior and edge cases

Required workflows need merge_group support. Queue validates a proposed integration, not merely the isolated PR head.

### Example and prerequisites

Replace PR number. Required Actions workflows must support merge_group when using a queue. Availability and configuration vary.

```bash
gh pr checks 123
```

### Reference

[Merge queues reference](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue) · [Back to contents](#table-of-contents)

## 7. PR merge strategies

Merge commit preserves branch ancestry; squash creates one combined commit; GitHub rebase merge creates new commit IDs on base.

```mermaid
flowchart TD
 F[Feature commits] --> M[Merge commit]
 F --> S[Squashed commit]
 F --> R[Replayed commits]
```

### Internal behavior and edge cases

Choose strategy according to history and release policy. Squash does not preserve original commit ancestry; rebase merge changes IDs.

### Example and prerequisites

Inspect PR before choosing allowed strategy. Do not merge without authorization; squash may leave original branch commits outside base ancestry.

```bash
gh pr view 123
```

### Reference

[PR merge strategies reference](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges) · [Back to contents](#table-of-contents)

## 8. Releases

GitHub releases attach notes and assets to tags; tags themselves are Git refs.

```mermaid
flowchart TD
 T[Git tag] --> R[GitHub release] --> A[Assets and notes]
```

### Internal behavior and edge cases

A release is hosting metadata, not a Git object. Verify tag target and asset integrity before publishing.

### Example and prerequisites

Inspect releases. Draft a release from an existing verified tag; publish only after artifact validation.

```bash
gh release list
```

### Reference

[Releases reference](https://docs.github.com/en/repositories/releasing-projects-on-github) · [Back to contents](#table-of-contents)

## 9. Environments

Deployment environments can scope secrets and require approvals or branch restrictions.

```mermaid
flowchart TD
 J[Deployment job] --> E[Environment] --> P{Protection satisfied?}
 P -->|Yes| D[Deploy]
 P -->|No| W[Wait or reject]
```

### Internal behavior and edge cases

Environment secrets become available according to protection rules. Approval is not a substitute for testing.

### Example and prerequisites

Inspect settings in a sandbox. A job references an environment by name; protections depend on plan and configuration.

```bash
gh api repos/OWNER/REPO/environments
```

### Reference

[Environments reference](https://docs.github.com/en/actions/deployment/targeting-different-environments) · [Back to contents](#table-of-contents)

## 10. Security

Dependabot, code scanning and secret scanning address different risks; availability depends on repository settings and plan.

```mermaid
flowchart TD
 D[Dependency alerts] --> T[Triage]
 C[Code scanning] --> T
 S[Secret scanning] --> T --> F[Remediate]
```

### Internal behavior and edge cases

Treat findings according to risk; rotate leaked credentials before history cleanup. Scanner coverage is not proof of security.

### Example and prerequisites

Inspect security settings with authorized access. Rotate exposed credentials immediately; deleting a commit does not revoke a secret.

```bash
gh api repos/OWNER/REPO
```

### Reference

[Security reference](https://docs.github.com/en/code-security) · [Back to contents](#table-of-contents)

## 11. Authentication

HTTPS tokens or credential managers and SSH keys authenticate Git operations; authorization remains separate.

```mermaid
flowchart TD
 C[Git client] --> H[HTTPS credentials]
 C --> S[SSH key]
 H --> A[GitHub authorization]
 S --> A
```

### Internal behavior and edge cases

Prefer scoped credentials, expiry and credential managers. Authentication proves identity; repository permissions determine allowed operations.

### Example and prerequisites

Use only your own account. SSH test can return nonzero despite successful authentication because GitHub does not provide shell access. Never share private keys.

```bash
gh auth status
ssh -T git@github.com
```

### Reference

[Authentication reference](https://docs.github.com/en/authentication) · [Back to contents](#table-of-contents)

## 12. GitHub CLI

gh manages GitHub resources while git manages repository history.

```mermaid
flowchart TD
 U[Developer] --> G[gh CLI] --> A[GitHub API]
 U --> L[git CLI] --> R[Local repository]
```

### Internal behavior and edge cases

Use `gh auth status` and `gh repo view` to confirm account and target before writes. GitHub CLI is not a replacement for local Git.

### Example and prerequisites

Authenticate using gh auth login and run in a GitHub clone. Read before invoking write commands.

```bash
gh pr list
gh issue list
gh run list
```

### Reference

[GitHub CLI reference](https://cli.github.com/manual/) · [Back to contents](#table-of-contents)

## 13. Webhooks

GitHub delivers event payloads to configured endpoints; verify signatures before processing.

```mermaid
flowchart TD
 E[GitHub event] --> P[Signed HTTP payload] --> V{Signature valid?}
 V -->|Yes| Q[Deduplicate and process]
 V -->|No| R[Reject]
```

### Internal behavior and edge cases

Validate raw bytes before parsing, use HTTPS and acknowledge quickly. Retry handling should be idempotent.

### Example and prerequisites

Header name, not a command. Verify HMAC-SHA256 over raw request body with webhook secret and constant-time comparison; deduplicate delivery IDs.

```text
X-Hub-Signature-256
```

### Reference

[Webhooks reference](https://docs.github.com/en/webhooks) · [Back to contents](#table-of-contents)

## 14. REST and GraphQL APIs

REST uses resource endpoints; GraphQL requests selected fields. Both require appropriate authorization and pagination.

```mermaid
flowchart TD
 C[API client] --> R[REST resources]
 C --> G[GraphQL selected fields]
 R --> P[Pagination and limits]
 G --> P
```

### Internal behavior and edge cases

GraphQL can return errors alongside data; inspect both. REST and GraphQL have distinct rate-limit accounting. See [GraphQL documentation](https://docs.github.com/en/graphql).

### Example and prerequisites

Replace placeholders. Handle rate limits, pagination and errors; use least privilege and avoid exposing tokens.

```bash
gh api repos/OWNER/REPO
gh api graphql -f query='{ viewer { login } }'
```

### Reference

[REST and GraphQL APIs reference](https://docs.github.com/en/rest) · [Back to contents](#table-of-contents)

## Related learning

- [git workflow](../git-workflow.md)
- [docs/pull request guidelines](../docs/pull-request-guidelines.md)
- [github tricks](../github-tricks.md)

[Back to top](#professional-github-workflows)
