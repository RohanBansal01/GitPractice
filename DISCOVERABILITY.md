# Publishing and discovery

## Repository settings (maintainer action)

Open the repository About settings and set the description:

Git & GitHub learning guide from beginner to advanced: commands, cheat sheets, GitHub tricks, branching, rebasing, internals, workflows, diagrams and hands-on labs.

Topics: git github git-tutorial github-tutorial git-commands github-tricks git-cheatsheet version-control learn-git git-guide git-workflow github-actions devops software-engineering developer-tools git-internals git-branching interview-preparation beginner-friendly documentation

Enable Settings → Pages → Source → GitHub Actions before merging. After deployment, set the About website to https://rohanbansal01.github.io/GitPractice/ and verify the site. Upload a 1280 × 640 social preview under Settings → General. A suggested design is in social-preview.svg; export to PNG before uploading.

## Local build

Install Python 3.12 and Node.js 22, then run:

```bash
python scripts/build_starlight.py
cd website
npm install
npm run dev
# Production build:
npm run build
```

The generated site contains a sitemap and consolidated llms-full.txt. The root llms.txt links to original Markdown sources. Update its index and the build inventory when adding lessons. The project-path robots.txt is informational; only the host-root robots.txt governs crawler access. GitHub controls crawling on github.com.

## Search and community

Verify ownership in Google Search Console and Bing Webmaster Tools and submit the deployed sitemap. Use actual search impressions, referral traffic and GitHub stars as measurements. Share useful original lessons with relevant communities and invite corrections. Never buy stars, spam links or claim guaranteed AI rankings. The llms.txt convention is optional, not a universal indexing protocol.

## Release checklist

Review CI, check site navigation, Mermaid rendering, metadata and source links, then publish a curriculum release with actual changes and known limitations. Do not claim verification before it is performed.

## Published discovery checks

The Starlight build publishes robots.txt at the project path with the sitemap-index.xml URL. This is informational, not a host-level crawler policy. Submit the sitemap index directly to search consoles. Verify canonical URLs and page descriptions in generated HTML before deployment. Search inclusion and AI recommendations are not guaranteed; no verification tokens are fabricated.

See [quality assurance](quality-assurance.md) and the [UI acceptance protocol](website/UI-ACCEPTANCE.md) before publishing.
