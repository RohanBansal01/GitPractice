// Target interaction regressions that route-level layout audits cannot establish.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const base = '/GitPractice/';
// Verify theme persistence across a real navigation reload, not only a DOM attribute change.
test('README and native theme switch', async ({page}) => {
  await page.goto(base+'introduction/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.getByRole('heading', {name:'Project Overview',exact:false}).first()).toBeVisible();
  const theme = page.getByRole('button',{name:'Dark theme',exact:true});
  await theme.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.getByRole('button',{name:'Light theme',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
});
// Completion must survive reload; external practice resources remain reachable without a simulator.
test('progress persists and practice links resolve', async ({page}) => {
  await page.goto(base+'basic-commands/');
  await page.getByRole('button',{name:'Mark lesson complete'}).click();
  await page.reload();
  await expect(page.getByRole('button',{name:'Completed · Undo'})).toBeVisible();
  await page.goto(base+'resources/interactive-platforms/');
  await expect(page).toHaveURL(/\/resources\/interactive-platforms\/$/);
  await expect(page.locator('h1')).toContainText('Interactive Git Learning Platforms');
});
// Retain the axe report for diagnosis and fail on serious or critical findings.
test('mobile layout and accessibility report', async ({page}, info) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto(base);
  await expect(page.locator('h1')).toBeVisible();
  const overflow = await page.evaluate(()=>document.documentElement.scrollWidth > innerWidth+2);
  expect(overflow).toBe(false);
  const results = await new AxeBuilder({page}).analyze();
  await info.attach('accessibility-report',{body:JSON.stringify(results.violations,null,2),contentType:'application/json'});
  expect(results.violations.filter(v=>v.impact==='critical'||v.impact==='serious').map(v=>v.id)).toEqual([]);
});

// Exercise the landing page at narrow and desktop widths before following its primary learning action.
test('premium learning page navigation and responsive layout', async ({page}, info) => {
  await page.goto(base);
  await expect(page.getByRole('heading',{level:1})).toHaveText('Master Git. Understand GitHub.');
  await expect(page.locator('.gp-landing')).toBeVisible();
  await expect(page.getByRole('link',{name:/try the playground|interactive git playground/i})).toHaveCount(0);
  await expect(page.locator('.hero .actions a')).toHaveCount(1);
  for (const width of [320,390,768,1440]) {
    await page.setViewportSize({width,height:900});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+2)).toBe(true);
  }
  await page.screenshot({path:info.outputPath('learning-desktop.png'),fullPage:true});
  await page.setViewportSize({width:390,height:844});
  await page.screenshot({path:info.outputPath('learning-mobile.png'),fullPage:true});
  const results = await new AxeBuilder({page}).analyze();
  await info.attach('learning-accessibility',{body:JSON.stringify(results.violations,null,2),contentType:'application/json'});
  expect(results.violations.filter(v=>v.impact==='critical'||v.impact==='serious').map(v=>v.id)).toEqual([]);
  await page.getByRole('link',{name:'Start learning',exact:true}).click();
  await expect(page).toHaveURL(/\/basic-commands\/$/);
});

// Keep the complete project guide reachable independently of the landing page.
test('root homepage retains access to the full README', async ({page}) => {
  await page.goto(base);
  await page.getByRole('link',{name:'Read the complete project guide',exact:false}).click();
  await expect(page).toHaveURL(/\/introduction\/$/);
  await expect(page.getByRole('heading',{name:'Project Overview',exact:false}).first()).toBeVisible();
});

// Detect missing local scripts or styles on direct navigation; ignore canceled requests during navigation.
test('cold navigation renders styled lessons without refresh', async ({page},info) => {
  const failures = [];
  page.on('response',r=>{if(r.url().startsWith('http://127.0.0.1:4321') && ['stylesheet','script'].includes(r.request().resourceType()) && r.status()>=400) failures.push(r.url()+': '+r.status());});
  page.on('requestfailed',r=>{if(r.url().startsWith('http://127.0.0.1:4321') && ['stylesheet','script'].includes(r.resourceType())) {const error=r.failure()?.errorText; if(error!=='net::ERR_ABORTED') failures.push(r.url()+': '+error);}});
  for (const route of ['', 'basic-commands/', 'real-world-scenarios/', 'github-tricks/', 'resources/interactive-platforms/']) {
    await page.goto(base+route);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('h1')).toBeVisible();
    const style = await page.evaluate(()=>({font:getComputedStyle(document.body).fontFamily,accent:getComputedStyle(document.documentElement).getPropertyValue('--sl-color-accent').trim()}));
    expect(style.font).not.toMatch(/^"?Times New Roman/i);
    expect(style.accent).not.toBe('');
    await expect(page.getByRole('link',{name:'@RohanBansal01',exact:true})).toBeVisible();
    if(route==='real-world-scenarios/') await page.screenshot({path:info.outputPath('lesson-desktop.png'),fullPage:false});
  }
  expect(failures).toEqual([]);
});
// Compare heading and header geometry to catch sticky-header overlap.
test('homepage heading is not covered by header', async ({page})=>{
  for(const width of [390,1440]){
    await page.setViewportSize({width,height:900});
    await page.goto(base);
    const heading=await page.locator('h1').boundingBox();
    const header=await page.locator('header.header').boundingBox();
    expect(heading.y).toBeGreaterThanOrEqual(header.y+header.height-1);
  }
});

// Verify exclusive mode state, section navigation and reset to the default mode on reload.
test('lesson studio defaults to guided reading and keeps modes exclusive',async ({page})=>{
 await page.goto(base+'basic-commands/');
 const studio=page.locator('[data-studio]').first();
 const focus=studio.getByRole('button',{name:'Focus mode'});
 const step=studio.getByRole('button',{name:'Step-by-step mode'});
 await expect(step).toHaveAttribute('aria-pressed','true');
 await expect(focus).toHaveAttribute('aria-pressed','false');
 await expect(studio.locator('[data-section-status]')).toContainText('Section 1');
 await expect(page.locator('.studio-step-hidden').first()).toBeHidden();
 await step.click();
 await expect(step).toHaveAttribute('aria-pressed','true');
 await page.getByRole('button',{name:'Next section'}).click();
 await expect(studio.locator('[data-section-status]')).toContainText('Section 2');
 await page.getByRole('button',{name:'Previous section'}).click();
 await expect(studio.locator('[data-section-status]')).toContainText('Section 1');
 await focus.click();
 await expect(focus).toHaveAttribute('aria-pressed','true');
 await expect(step).toHaveAttribute('aria-pressed','false');
 await expect(page.locator('body')).toHaveClass(/studio-focus/);
 await expect(page.locator('.studio-step-hidden')).toHaveCount(0);
 await focus.click();
 await expect(focus).toHaveAttribute('aria-pressed','true');
 await step.click();
 await expect(step).toHaveAttribute('aria-pressed','true');
 await expect(focus).toHaveAttribute('aria-pressed','false');
 await expect(page.locator('body')).not.toHaveClass(/studio-focus/);
 await page.reload();
 await expect(step).toHaveAttribute('aria-pressed','true');
});

// Exercise lesson and resource layouts across breakpoints and capture both mobile themes.
test('responsive lessons have no duplicate heading borders or page overflow', async ({page}, info) => {
  for (const width of [320,375,390,430,768,1440]) {
    await page.setViewportSize({width,height:844});
    for (const route of ['basic-commands/','resources/interactive-platforms/','github-tricks/']) {
      await page.goto(base+route);
      await expect(page.locator('h1')).toBeVisible();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+2)).toBe(true);
      expect(await page.locator('a[href="/GitPractice/playground/"]').count()).toBe(0);
      expect(await page.locator('.sl-markdown-content h2').evaluateAll(nodes=>nodes.every(h=>getComputedStyle(h).borderTopWidth==='0px'))).toBe(true);
    }
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto(base+'basic-commands/');
  for(const theme of ['light','dark']){
    await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
    await page.getByRole('button',{name:'Focus mode'}).click();
    const heading=page.getByRole('heading',{name:'4. Repository Status Explained',exact:true});
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toBeVisible();
    await page.screenshot({path:info.outputPath('mobile-lesson-'+theme+'.png')});
  }
});

// Seed stale progress entries to verify filtering and the absence of controls on excluded routes.
test('completion ignores obsolete and non-lesson routes', async ({page}) => {
  await page.goto(base+'basic-commands/');
  await page.evaluate(()=>localStorage.setItem('gitpractice-completed-v1',JSON.stringify(['/GitPractice/playground','/GitPractice/security'])));
  await page.reload();
  await expect(page.locator('[data-progress]')).toHaveText(/^0 \/ \d+ lessons$/);
  await page.getByRole('button',{name:'Mark lesson complete'}).click();
  await expect(page.locator('[data-progress]')).toHaveText(/^1 \/ \d+ lessons$/);
  await page.getByRole('button',{name:'Completed · Undo'}).click();
  await expect(page.locator('[data-progress]')).toHaveText(/^0 \/ \d+ lessons$/);
  for(const route of ['security/','resources/interactive-platforms/','introduction/','learn/','404.html']) {
    await page.goto(base+route);
    await expect(page.locator('[data-complete]')).toHaveCount(0);
    await expect(page.locator('[data-studio]')).toHaveCount(0);
  }
});


// Use actual keyboard input on an overflowing code block rather than testing tabindex alone.
test('overflowing terminal blocks support keyboard scrolling', async ({page}) => {
  await page.setViewportSize({width:390,height:900});
  await page.goto('/GitPractice/repository-management/');
  await page.evaluate(()=>document.fonts.ready);
  await page.getByRole('button',{name:'Focus mode'}).click();
  const blocks=page.locator('.sl-markdown-content pre');
  await expect.poll(async()=>blocks.evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length && n.scrollWidth>n.clientWidth+1).length)).toBeGreaterThan(0);
  const index=await blocks.evaluateAll(nodes=>nodes.findIndex(n=>n.getClientRects().length && n.scrollWidth>n.clientWidth+1));
  const block=blocks.nth(index);
  await expect(block).toHaveAttribute('tabindex','0');
  await block.focus();
  await expect(block).toBeFocused();
  await block.evaluate(n=>n.scrollLeft=0);
  await page.keyboard.press('ArrowRight');
  await expect.poll(()=>block.evaluate(n=>n.scrollLeft)).toBeGreaterThan(0);
});


// Ensure section navigation transfers focus to the newly visible heading.
test('guided reading moves keyboard focus to the next section',async({page})=>{
  await page.goto(base+'basic-commands/');
  await expect(page.getByRole('button',{name:'Step-by-step mode'})).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{name:'Next section'}).click();
  await expect(page.locator('[data-studio]')).toHaveCount(1);
  await expect(page.locator('[data-section-status]')).toContainText('Section 2');
  expect(await page.evaluate(()=>document.activeElement?.matches('h2, .sl-heading-wrapper'))).toBe(true);
});
// Exercise a short landscape viewport with enlarged root text without page-level overflow.
test('landscape and enlarged text retain readable layout',async({page})=>{
  await page.setViewportSize({width:844,height:390});
  await page.goto(base+'basic-commands/');
  await page.evaluate(()=>document.documentElement.style.fontSize='125%');
  await expect(page.locator('h1')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBe(true);
});

// Verify the diagram/source toggle and theme refresh without requiring manual initial rendering.
 test('Mermaid diagrams render automatically and source remains optional', async ({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto(base+'gitpractice-roadmap/');
  const group=page.locator('.gp-diagram-group').first();
  await expect(group.locator('.mermaid svg:visible')).toBeVisible({timeout:30000});
  await expect(group.locator('[data-gp-diagram-source]')).toBeHidden();
  await group.getByRole('button',{name:'View source',exact:true}).click();
  await expect(group.locator('[data-gp-diagram-source]')).toBeVisible();
  await group.getByRole('button',{name:'View diagram',exact:true}).click();
  await expect(group.locator('.mermaid svg:visible')).toBeVisible();
  await page.evaluate(()=>document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'light':'dark');
  await page.waitForFunction(()=>!document.documentElement.hasAttribute('data-gp-diagrams-pending'));
  await expect(group.locator('.mermaid svg:visible')).toBeVisible();
 });

// Use a separate script-disabled context to verify static SVG publication.
 test('published diagrams are visible without JavaScript', async ({browser})=>{
  const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
  try {
    const page=await context.newPage();
    await page.goto('http://127.0.0.1:4321/GitPractice/advanced-curriculum/');
    await expect(page.locator('[data-gp-prerendered] .mermaid svg:visible').first()).toBeVisible();
    await expect(page.locator('[data-gp-diagram-source]:visible')).toHaveCount(0);
  } finally { await context.close(); }
 });


// Compare shared tokens across route types and ensure reduced motion leaves the
// decorative graph fully drawn without changing lesson selection or navigation.
test('shared visual tokens and reduced motion remain consistent across routes', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const theme of ['dark','light']) {
    let baseline;
    for (const route of ['', 'basic-commands/', 'resources/interactive-platforms/']) {
      await page.goto(base+route);
      await page.getByRole('button',{name:theme === 'dark' ? 'Dark theme' : 'Light theme',exact:true}).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
      const tokens = await page.evaluate(() => {
        const style = getComputedStyle(document.documentElement);
        return ['--sl-color-bg','--gp-panel','--gp-radius-control','--gp-motion-standard'].map(name=>style.getPropertyValue(name).trim());
      });
      expect(tokens.every(Boolean)).toBe(true);
      if (baseline) expect(tokens).toEqual(baseline);
      else baseline = tokens;
      if (!route) {
        const path = page.locator('.gp-graph svg > path');
        await expect(path).toHaveCSS('animation-name','none');
        await expect(path).toHaveCSS('stroke-dashoffset','0px');
      }
      if (route === 'basic-commands/') {
        await expect(page.getByRole('button',{name:'Step-by-step mode'})).toHaveAttribute('aria-pressed','true');
        await expect(page.getByRole('button',{name:'Focus mode'})).toHaveAttribute('aria-pressed','false');
      }
    }
  }
});


// Exercise the visible control, native persistence and system preference together.
test('theme segments preserve automatic preference and exclusive selection', async ({page}) => {
  await page.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});
  await page.goto(base+'basic-commands/');
  const auto = page.getByRole('button',{name:'Automatic theme',exact:true});
  await auto.click();
  await expect(auto).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  await page.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.reload();
  await expect(auto).toHaveAttribute('aria-pressed','true');
  // Starlight renders separate responsive theme controls. Verify exclusivity
  // within each instance, including the instance hidden at this viewport.
  const controls = page.locator('.theme-control[data-gp-theme]');
  expect(await controls.count()).toBeGreaterThan(0);
  for (const control of await controls.all()) {
    await expect(control.locator('.gp-theme-segments button[aria-pressed=true]')).toHaveCount(1);
    await expect(control.locator('.gp-theme-segments button[data-theme-value=auto]')).toHaveAttribute('aria-pressed','true');
    await expect(control.locator('.gp-native-theme')).toHaveAttribute('hidden','');
  }
  await expect(page.locator('body')).toHaveCSS('background-color','rgb(16, 21, 30)');
});


// Check the decorative slide independently of native navigation state.
test('sidebar glass feedback respects theme and reduced motion', async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto(base+'branching/');
  for (const theme of ['Dark','Light']) {
    await page.getByRole('button',{name:theme+' theme',exact:true}).click();
    for (const selector of ['.sidebar-content a:visible','.right-sidebar a:visible']) {
      const link = page.locator(selector).first();
      await link.hover();
      await expect.poll(() => link.evaluate(el => getComputedStyle(el,'::before').opacity)).toBe('1');
      await expect.poll(() => link.evaluate(el => getComputedStyle(el,'::before').pointerEvents)).toBe('none');
    }
    await expect(page.locator('.sidebar-content a[aria-current=page]:visible')).toHaveCount(1);
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  const link = page.locator('.right-sidebar a:visible').first();
  await expect.poll(() => link.evaluate(el => getComputedStyle(el,'::before').transitionDuration)).toBe('0s');
});


// Guard against a full-width table shell containing a narrow internal grid.
test('desktop tables and TOC links use their available width', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base+'introduction/');
  const table = page.locator('.sl-markdown-content table').filter({ hasText: 'Learning goal' }).first();
  await expect(table).toBeVisible();
  const ratio = await table.evaluate(el => {
    const row = el.querySelector('tr');
    return row ? row.getBoundingClientRect().width / el.getBoundingClientRect().width : 0;
  });
  expect(ratio).toBeGreaterThan(0.95);
  const toc = page.locator('.right-sidebar starlight-toc');
  await expect(toc).toBeVisible();
  const coverage = await toc.evaluate(el => {
    const link = el.querySelector('a');
    return link ? link.getBoundingClientRect().width / el.getBoundingClientRect().width : 0;
  });
  expect(coverage).toBeGreaterThan(0.9);
});


// Explicit TOC navigation must update the semantic selection and glass state.
test('clicked desktop TOC heading becomes the only current link', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base+'introduction/');
  const toc = page.locator('.right-sidebar starlight-toc');
  for (const name of ['Project Overview', 'Repository Structure']) {
    const link = toc.getByRole('link', { name: new RegExp(name) });
    await link.click();
    await expect(link).toHaveAttribute('aria-current', 'true');
    await expect(toc.locator('a[aria-current="true"]')).toHaveCount(1);
    await expect.poll(() => link.evaluate(el => getComputedStyle(el).boxShadow)).not.toBe('none');
  }
});


// Keep the sidebar scrollable without displaying a second vertical track.
test('desktop TOC retains scrolling with hidden scrollbar', async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.goto(base+'docs/tickets-and-issue-tracking/');
  const sidebar = page.locator('.right-sidebar');
  await expect(sidebar).toBeVisible();
  await expect(sidebar).toHaveCSS('scrollbar-width','none');
  const moved = await sidebar.evaluate(el => {
    el.scrollTop = 100;
    return el.scrollTop > 0;
  });
  expect(moved).toBe(true);
});
