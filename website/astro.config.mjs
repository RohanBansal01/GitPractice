import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
export default defineConfig({
  site: 'https://rohanbansal01.github.io',
  // Keep this project Pages prefix aligned with generation scripts, tests and published URLs.
  base: '/GitPractice/',
  build: { inlineStylesheets: 'always' },
  integrations: [starlight({
    title: 'GitPractice',
    favicon: '/GitPractice/favicon.svg',
    description: 'Learn Git and GitHub from fundamentals to production workflows.',
    social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/RohanBansal01/GitPractice' }],
    customCss: ['./src/styles/custom.css'],
    sidebar: [
      { label: 'Overview', items: [{ label: 'Home', link: '/' }, { label: 'README — Introduction', link: '/introduction/' }] },
      { label: 'Start learning', items: ['basic-commands','gitpractice-roadmap','branching','git-workflow'] },
      { label: 'Core Git', items: ['rebasing','stashing','conflicts','disaster-recovery','git-internals'] },
      { label: 'Advanced learning', items: ['advanced-curriculum','advanced-git','debugging','repository-management','internals','github','real-world-scenarios'] },
      { label: 'Developer toolkit', items: ['github-tricks','docs','docs/engineering-foundations','docs/engineering-vocabulary','docs/git-github-shortcuts','docs/git-tools-industry-guide','docs/github-markdown','docs/pull-request-guidelines','docs/tickets-and-issue-tracking'] },
      { label: 'Resources', items: ['resources','resources/cheat-sheets','resources/git-tools','resources/interactive-platforms','resources/official-documentation','resources/youtube-playlists','quality-assurance'] },
      { label: 'Project and community', items: ['contributing','security','code_of_conduct','discoverability','agents'] }
    ],
    head: [{tag:'meta',attrs:{property:'og:type',content:'website'}},{tag:'meta',attrs:{name:'author',content:'Rohan Bansal'}}],
    components: { ContentPanel: './src/components/ContentPanel.astro', ThemeSelect: './src/components/ThemeSelect.astro', Footer: './src/components/Footer.astro' }
  })]
});
