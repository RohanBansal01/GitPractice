# GitHub tricks and developer productivity

[Repository home](README.md) · [Advanced curriculum](advanced-curriculum.md)

A practical reference for discovering less obvious GitHub features. Uppercase names are placeholders. Use authorized repositories and verify current feature availability.

## Table of contents

1. [Repository URL tools](#repository-url-tools)
2. [URL recipes](#url-recipes)
3. [Navigation and forms](#navigation-and-forms)
4. [Search recipes](#search-recipes)
5. [Repository and review operations](#repository-and-review-operations)
6. [Actions and security](#actions-and-security)
7. [Markdown and profiles](#markdown-and-profiles)
8. [CLI and API recipes](#cli-and-api-recipes)
9. [Advanced Git productivity](#advanced-git-productivity)
10. [Cloud development and AI](#cloud-development-and-ai)
11. [Verification and retired features](#verification-and-retired-features)
12. [Additional power-user recipes](#additional-power-user-recipes)
13. [Runnable examples and verification](#runnable-examples-and-verification)

## Repository URL tools

Start with https://github.com/RohanBansal01/GitPractice. These alternatives accept the same owner/repository path. Third-party services may cache, transmit or analyze source code; use public repositories only unless your organization explicitly approves the service. Never paste credentials into an untrusted site.

| Destination | Purpose |
|---|---|
| [github.dev](https://github.dev/RohanBansal01/GitPractice) | Official browser editor; no local terminal |
| [github1s.com](https://github1s.com/RohanBansal01/GitPractice) | Browser-based source browsing |
| [gitdiagram.com](https://gitdiagram.com/RohanBansal01/GitPractice) | AI-generated architecture overview, not authoritative dependency analysis |
| [gitingest.com](https://gitingest.com/RohanBansal01/GitPractice) | Text representation of repository files; inspect exclusions |
| [gitmcp.io](https://gitmcp.io/RohanBansal01/GitPractice) | Repository context for MCP clients |
| [deepwiki.com](https://deepwiki.com/RohanBansal01/GitPractice) | Generated documentation |
| [gitreverse.com](https://gitreverse.com/RohanBansal01/GitPractice) | Repository reconstruction prompt |
| [forgithub.com](https://forgithub.com) | Discovery directory; availability may vary |

```mermaid
flowchart TD
 A[Repository URL] --> B[Browser editor]
 A --> C[Source text]
 A --> D[Generated architecture]
 A --> E[AI context]
 D --> F[Verify against source]
 E --> F
```

[Back to contents](#table-of-contents)

## URL recipes

Append these paths to a repository URL. Replace uppercase placeholders; URL-encode query values.

| Path | Purpose |
|---|---|
| /pull/123.diff | Combined PR diff |
| /pull/123.patch | Patch representation |
| /pull/123/files?w=1 | Hide whitespace changes |
| /commit/SHA?diff=split | Request split diff |
| /compare/A...B | Merge-base comparison |
| /compare/A...B.patch | Patch for comparison |
| /compare/main...OTHER_OWNER:main | Compare across forks |
| /compare/SHA~5...SHA | Compare against an ancestor |
| /blob/REF/PATH#L10-L20 | Line range |
| /blob/REF/README.md?plain=1#L10 | Markdown source line |
| /blame/REF/PATH | Line attribution |
| /find/BRANCH | File finder |
| /archive/refs/heads/BRANCH.tar.gz | Branch archive |
| /archive/refs/tags/TAG.zip | Tag archive |
| /releases/latest/download/ASSET | Latest release asset with matching name |
| /commits/BRANCH/PATH.atom | File history feed |
| /releases.atom | Release feed |
| /tags.atom | Tag feed |
| /discussions.atom | Discussion feed, where supported |

[Try a source line](https://github.com/RohanBansal01/GitPractice/blob/master/README.md?plain=1#L10). Press y before sharing a permanent reference. Raw files use raw.githubusercontent.com/OWNER/REPO/REF/PATH. A commit SHA fixes content identity, not network availability or caching. Date-based comparisons using REF@{DATE} are undocumented and should not be relied on in automation.

Local Git distinguishes git diff A B (tip comparison) from git diff A...B (merge base to B). A patch can be inspected before applying with git am in a disposable branch; never apply unknown patches blindly.

[Back to contents](#table-of-contents)

## Navigation and forms

| Shortcut or gesture | Use |
|---|---|
| ? | Context-specific keyboard help |
| t | Find a file |
| y | Permanent file URL |
| . | Browser editor |
| > | Editor in new tab, where supported |
| b | Blame view |
| l | Label filter in supported lists |
| r | Quote selected text in a reply |
| Alt + Up | Focus hovercard where supported |
| Ctrl + . | Saved replies in supported editors |
| Ctrl + G | Review suggestion where supported |
| g then c / i / p / a / s | Code / Issues / Pull requests / Actions / Security |
| Shift + T | Toggle log timestamps where supported |
| e | Archive selected project items; use carefully |
| Alt + click | Context-dependent bulk collapse or filter gestures |

Keyboard bindings vary by OS, focus and accessibility settings. Consult the shortcut dialog rather than assuming all bindings work everywhere. Disable character shortcuts in [accessibility settings](https://github.com/settings/accessibility).

Prefill issue forms with /issues/new?title=Bug&body=Steps&labels=bug; compare pages may accept quick_pull, title and template parameters; release forms may accept tag, title and prerelease. Commit history accepts author, since and until filters. Permissions, enabled features and form configuration determine which values apply.

[Official shortcuts](https://docs.github.com/en/get-started/accessibility/keyboard-shortcuts).

[Back to contents](#table-of-contents)

## Search recipes

Use the GitHub search bar or the repository issue list.

| Query | Meaning |
|---|---|
| symbol:NewClient | Find definitions |
| /sparse.*index/ | Regex code search |
| /(?-i)True/ | Case-sensitive regex |
| path:/src/**/*.java | Path glob |
| content:README.md | Match content |
| NOT is:fork | Exclude forks in supported code search |
| is:issue is:open -linked:pr | Open issues without a linked PR; not necessarily unclaimed |
| reason:completed | Completed issues |
| reason:"not planned" | Issues closed without planned work |
| user-review-requested:@me | Direct review requests |
| no:label no:assignee no:milestone | Missing triage metadata |
| type:Bug | Issue type where configured |
| field.Priority:High | Project field where supported |
| archived:false | Exclude archived repositories in supported search |
| interactions:>20 | Filter engagement |
| sort:reactions-+1 | Sort by positive reactions |
| topics:>3 | Repository topic count |
| size:1000..2000 | Repository size in KB |
| org:ORG props.production:true | Organization custom property where supported |
| parent:SHA | Commit parent search |
| merge:true | Merge commit search |

Search syntax depends on the search surface. Code search is indexed and incomplete; absence of a result is not proof of absence. Label comma lists express alternatives while repeated label qualifiers can require both. API search is capped and may return incomplete results.

[Code search syntax](https://docs.github.com/en/search-github/github-code-search/understanding-github-code-search-syntax) · [Search documentation](https://docs.github.com/en/search-github).

[Back to contents](#table-of-contents)

## Repository and review operations

A wiki has a separate Git repository: git clone https://github.com/OWNER/REPO.wiki.git (requires an initialized accessible wiki). A repository archive does not include its wiki.

```bash
git ls-remote origin 'refs/pull/123/*'
git fetch origin refs/pull/123/head
git worktree add --detach ../review-123 FETCH_HEAD
```

Inspect untrusted PR code before executing it. PR merge refs are synthetic and may be absent; head refs are not writable by ordinary pushes.

CODEOWNERS uses last matching rule; the base branch determines ownership and owners need appropriate access. Rulesets can combine with branch protection. Required workflows must handle merge_group when using merge queues. Avoid path-filtering a required workflow into a permanently pending check. Closing keywords in PRs normally act when merged into the default branch. Draft PRs defer normal review requests.

Release notes can be configured with .github/release.yml. Pages custom domains and Jekyll processing depend on deployment mode; .nojekyll can disable Jekyll in branch publishing. Secret gists are unlisted, not private. Immutable release behavior must be checked before publishing or deleting tags.

See [GitHub workflows](github/README.md) and [review guidelines](docs/pull-request-guidelines.md).

[Back to contents](#table-of-contents)

## Actions and security

| Symptom | Investigation |
|---|---|
| Workflow did not trigger | GITHUB_TOKEN-triggered events generally do not start another workflow; dispatch exceptions exist |
| Boolean input behaves unexpectedly | Prefer typed inputs context over string event inputs |
| Checkout denied | Explicit permissions may remove unspecified permissions; grant contents: read |
| Scheduled job stopped | Check inactivity policy and enablement |
| Cache misses | Inspect branch scope, key and trigger trust |
| Matrix output overwritten | Use distinct output names or artifacts |
| Output omitted | Check secret-redaction warnings |
| workflow_run checks wrong revision | Explicitly select trusted triggering SHA |

Use ACTIONS_STEP_DEBUG for troubleshooting. Write a Markdown summary to GITHUB_STEP_SUMMARY in a Bash step. Manual dispatch supports typed inputs; concurrency can cancel or serialize work depending on configuration. Check current documentation before using newer queue or background-step syntax. actionlint, zizmor and act can assist locally but do not reproduce every hosted runner behavior.

```yaml
permissions:
  contents: read
steps:
  - name: Display title as data
    env:
      TITLE: ${{ github.event.pull_request.title }}
    run: printf '%s\n' "$TITLE"
```

Never execute untrusted PR code with privileged pull_request_target credentials. Treat event fields as data, pin third-party actions to reviewed full commit SHAs, and separate deployment secrets from untrusted builds. Dependabot secrets differ from Actions secrets. Review push protection, secret scanning, private vulnerability reporting, CodeQL and OIDC policies in the actual repository settings. Rotate exposed credentials immediately.

Public identity endpoints: github.com/USERNAME.keys and github.com/USERNAME.gpg expose public keys, not proof of authorization. Verify fingerprints independently before trusting them. github.com/USERNAME.png?size=100 requests an avatar. For release attestations, verify the expected signer repository/workflow, not just existence of an attestation.

[Actions security](https://docs.github.com/en/actions/security-for-github-actions).

[Back to contents](#table-of-contents)

## Markdown and profiles

See the existing [Markdown guide](docs/github-markdown.md) for foundations. Additional rendering recipes:

| Feature | Syntax or location |
|---|---|
| Alerts | Blockquote marker [!NOTE], [!TIP], [!IMPORTANT], [!WARNING], [!CAUTION] |
| Collapsible details | HTML details and summary; blank line before Markdown body |
| Keyboard keys | HTML kbd |
| Footnotes | Reference [^note] and definition |
| Math | math fenced block |
| Mermaid version | mermaid fenced block containing info |
| Maps and models | geojson, topojson and stl fences where supported |
| Nested fences | Use a longer outer fence |
| Task lists | Markdown checkboxes |
| Tables | Escape literal pipe characters |
| Heading links | Duplicate slugs get numeric suffixes |
| Review suggestions | suggestion fence in a diff review comment |

GitHub sanitizes HTML; scripts and arbitrary CSS are not supported. Rendering differs between comments, files and wikis. Use the rendered preview to check alerts, links, images and footnotes.

A public USERNAME/USERNAME repository can display a profile README. Organization profiles use .github/profile/README.md. A public .github repository can supply community defaults. README discovery may prioritize .github over root and docs. Use relative links for portable documentation, and picture/source elements for theme-dependent images.

Dynamic badges can read JSON via Shields.io; encode the source URL and query. Never put secrets into badge URLs. A stale proxied image may require refreshing its source or cache; camo PURGE behavior is not a guaranteed API. Contribution visibility depends on linked author email, branch, repository and privacy rules. Scheduled profile generators can stop after inactivity. Check social preview and topic limits in current settings.

[GitHub writing documentation](https://docs.github.com/en/get-started/writing-on-github).

[Back to contents](#table-of-contents)

## CLI and API recipes

Install GitHub CLI, authenticate with gh auth login, and run these read-only examples from an authorized repository. Commands use Bash quoting; PowerShell may require different quoting. In Git Bash avoid leading slash API endpoints that trigger MSYS path conversion.

```bash
gh api 'repos/{owner}/{repo}'
gh api -X GET search/issues -f q='is:open repo:RohanBansal01/GitPractice'
gh api --cache 1h user
gh api --paginate --slurp 'repos/{owner}/{repo}/issues'
gh api rate_limit
gh api 'repos/{owner}/{repo}/community/profile'
gh api 'repos/{owner}/{repo}/dependency-graph/sbom'
gh api meta
gh api versions
gh pr list --json number,title,url
gh pr checks 12
gh pr diff 12
gh run list
gh cache list
gh codespace list
gh api graphql -f query='{viewer{login} rateLimit{cost remaining}}'
```

-f supplies strings; -F can convert typed values and expand placeholders. Fields may change the default HTTP method to POST, so specify GET for read queries. --input sends a body; fields may become query parameters. Bracket notation handles nested arrays. Pagination yields multiple pages; --slurp wraps pages for subsequent processing. Quote brace placeholders literally so gh can resolve them. Use --jq or --template for formatted output; tablerow requires tablerender. GH_FORCE_TTY controls terminal formatting.

Other useful commands (some change state): gh pr checkout, gh run rerun --failed, gh run view --log-failed, gh alias set, gh alias list, gh alias import, gh extension install, gh extension upgrade, gh secret set, gh ruleset check, gh issue develop. Inspect --help first; pin and review extensions. Pending checks are not failures. Fine-grained token capabilities differ from classic tokens.

REST tree queries can use ?recursive=1; check truncated. Compare, search and event endpoints have limits; follow pagination headers. Statistics endpoints may return 202 while computing. Use explicit supported API versions and respect primary and secondary rate limits. GraphQL contribution calendars use contributionsCollection; query cost and node limits differ from REST. Do not assume token lengths or hard-code rate-limit budgets.

[CLI manual](https://cli.github.com/manual/) · [REST API](https://docs.github.com/en/rest) · [GraphQL API](https://docs.github.com/en/graphql).

[Back to contents](#table-of-contents)

## Advanced Git productivity

These commands are independent examples; substitute real refs and use disposable clones.

```bash
git clone --filter=blob:none URL
git clone --depth=1 URL
git rev-list --objects --all --missing=print
git range-diff BASE OLD_TIP NEW_TIP
git bisect run ./test.sh
git log --show-signature
```

Partial clone requires server support; treeless clones can be expensive for interactive history exploration. Shallow clones usually imply single-branch; unshallowing alone does not necessarily expand the fetch refspec. --no-tags can persist in remote configuration. Check git help clone for newer --revision and git help backfill for availability.

SSH signing uses gpg.format=ssh and a signing key; local verification requires a trusted allowed-signers file. Do not automatically trust downloaded public keys. Blame ignore-revs files require valid full object IDs; check version support for optional-path syntax. Rebase --update-refs can move additional branches; inspect before use. Force-with-lease can be affected by background fetches; explicit expected object IDs provide a clearer guard. Bisect run exit 125 skips a candidate. See [debugging](debugging/README.md), [internals](internals/README.md) and [repository management](repository-management/README.md).

[Back to contents](#table-of-contents)

## Cloud development and AI

Codespaces compute and storage can accrue charges. Closing a browser tab is not the same as stopping a codespace. Inspect idle timeout, retention, prebuilds and unpushed changes. gh codespace stop -c NAME stops a selected environment; gh codespace create creates a potentially billable resource. Dev container lifecycle hooks include onCreateCommand, updateContentCommand and postCreateCommand; prebuild and secret availability differ by phase. Do not embed secrets in images.

[Codespaces documentation](https://docs.github.com/en/codespaces).

Copilot configuration may include .github/copilot-instructions.md, path-scoped .github/instructions files, AGENTS.md, custom agents and reusable prompts. Support varies by client and feature. Cloud agent setup and code-review setup are separate concerns; inspect the current supported workflow schema. Review agent changes and required checks; AI comments do not replace human approval. MCP toolsets and read-only access should be scoped to the task; treat repository content as untrusted input. Avoid exposing secrets or granting broad write access.

Copilot CLI commands, model availability, billing, custom agent configuration, plugins, Spaces and network endpoints change frequently. Use current help and official docs rather than fixed model lists or prices. Legacy gh copilot suggest/explain commands should not be assumed to exist.

[Copilot documentation](https://docs.github.com/en/copilot) · [GitHub changelog](https://github.blog/changelog/).

[Back to contents](#table-of-contents)

## Verification and retired features

Do not rely on old blog posts for stargazer or watcher endpoints, hosted profile-stat generators, legacy Copilot extensions or CLI commands. Check availability and current official documentation before use. Undocumented URL parameters and third-party sites can change without notice.

```mermaid
flowchart TD
 A[Discover a shortcut] --> B{Official documentation?}
 B -->|Yes| C[Check prerequisites]
 B -->|No| D[Test in public sandbox]
 C --> E[Verify expected result]
 D --> E
 E --> F[Record limitations]
```

This guide is an independently written reference organized by practical tasks. Example URLs and commands are illustrative; they have not all been live-tested. Existing automated Git labs cover only their stated exercises, not these hosted features. See [quality assurance](quality-assurance.md) for validation scope. For a daily workflow, open a PR diff with whitespace hidden, pin a source permalink, inspect checks with gh, and review changes in a disposable worktree before running code.

[Back to contents](#table-of-contents)

## Additional power-user recipes

These examples supplement the existing sections. Check installed CLI help and feature availability before use.

| Recipe | Purpose or limitation |
|---|---|
| gh pr checks 123 --required | Inspect required checks; pending may return a distinct exit code |
| gh pr diff 123 --name-only | List changed paths |
| git worktree add --detach ../review-123 FETCH_HEAD | Separate review worktree after fetching PR head |
| gh api 'repos/{owner}/{repo}/git/trees/master?recursive=1' | Inventory tree; check truncated flag |
| gh api graphql -f query='{rateLimit(dryRun:true){cost}}' | Inspect query-cost behavior; dry-run is not a data fetch |
| gh api 'users/USERNAME/ssh_signing_keys' | Inspect public signing keys, not automatic trust |
| gh cache list --sort size_in_bytes --order desc | Inspect cache size |
| gh ruleset check BRANCH | Inspect applicable rules |
| gh run view RUN_ID --log-failed | Read failed job logs |
| gh run rerun RUN_ID --failed | Re-execute failed jobs; changes run state |
| gh secret set -f .env | Upload secrets only after reviewing file and target |
| gh secret set KEY --app dependabot | Select separate secret store |
| gh extension install OWNER/REPO --pin TAG | Review extension source before installation |
| git fetch origin pull/123/head:pr-123 | Create a local PR review branch |
| git ls-remote origin 'refs/pull/*/head' | Inspect advertised PR refs |
| git clone --filter=tree:0 --depth=1 URL | Specialized shallow treeless clone |
| git rebase --update-refs main | May move multiple local branches |
| git push --force-with-lease --force-if-includes origin feature | History rewrite; coordinate first |
| git config gpg.format ssh | Select SSH signing for this repository |
| git config gpg.ssh.allowedSignersFile FILE | Configure independently trusted signers |

For GitHub Markdown, try a Mermaid info block to inspect the renderer version, a math fence for equations, and a four-backtick outer fence to demonstrate nested code blocks. Compare rendered files with issue comments rather than assuming identical behavior. For profiles, use a picture element with light/dark sources and a static JSON endpoint badge. Review the current contribution eligibility rules before diagnosing missing commits.

For automation, use workflow summaries, typed dispatch inputs, explicit permissions, merge_group triggers for required merge-queue checks and unique matrix artifacts. For API clients, handle 202 responses, pagination, conditional requests, secondary throttling and incomplete search results. For Codespaces, inspect core-hour consumption, storage, lifecycle hooks and retention before creating environments. For Copilot, consult current documentation for path-scoped instructions, agent setup, review setup, model retirement, billing, plugins and MCP access; these details change independently of Git releases.

[Back to contents](#table-of-contents)

## Runnable examples and verification

| Example | Destination |
|---|---|
| Diff | [PR 13 diff](https://github.com/RohanBansal01/GitPractice/pull/13.diff) |
| Patch | [PR 13 patch](https://github.com/RohanBansal01/GitPractice/pull/13.patch) |
| Whitespace | [PR files](https://github.com/RohanBansal01/GitPractice/pull/13/files?w=1) |
| Raw source | [README](https://raw.githubusercontent.com/RohanBansal01/GitPractice/master/README.md) |
| Blame | [README blame](https://github.com/RohanBansal01/GitPractice/blame/master/README.md) |

Search surfaces: code (`language:java symbol:ProductService`), issues (`is:issue is:open no:assignee`), PRs (`is:pr is:open review-requested:@me`), repositories (`language:java stars:>100`), commits (`repo:RohanBansal01/GitPractice merge:true`). Select the corresponding search type.

```bash
gh api repos/RohanBansal01/GitPractice --jq '{name: .name, stars: .stargazers_count}'
gh pr diff 13 --repo RohanBansal01/GitPractice --name-only
```

Expected: repository name and numeric star count; then changed file paths. Requires authenticated CLI and network access. Optional persistent local alias: `gh alias set myprs 'pr list --author @me'`; remove with `gh alias delete myprs`.

GitHub.dev is official; all other listed URL tools are independent third-party services. Authentication, retention and availability must be checked with each provider. No individual live verification date is claimed. Generated diagrams and documentation are not authoritative; inspect source. GitMCP requires a compatible client and explicitly approved access. GitIngest output can contain sensitive data even from public repos. Browser editing does not provide a Codespaces terminal. Git rebase --update-refs requires Git 2.38; SSH signing requires 2.34.

[Back to contents](#table-of-contents)

## Related learning

- [docs/git github shortcuts](docs/git-github-shortcuts.md)
- [resources/git tools](resources/git-tools.md)

[Back to top](#github-tricks-and-developer-productivity)
