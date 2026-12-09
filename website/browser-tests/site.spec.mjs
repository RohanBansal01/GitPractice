import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const base = '/GitPractice/';
test('README and native theme switch', async ({page}) => {
  await page.goto(base+'introduction/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.getByRole('heading', {name:'Project Overview',exact:false}).first()).toBeVisible();
  const theme = page.locator('starlight-theme-select select').first();
  await theme.selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await theme.selectOption('light');
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
});
test('progress persists and practice links resolve', async ({page}) => {
  await page.goto(base+'basic-commands/');
  await page.getByRole('button',{name:'Mark lesson complete'}).click();
  await page.reload();
  await expect(page.getByRole('button',{name:'Completed · Undo'})).toBeVisible();
  await page.getByRole('link',{name:'Open Git playground'}).click();
  await expect(page.locator('h1')).toContainText('Interactive Git playground');
  await page.getByRole('button',{name:'Stage changes'}).click();
  await page.getByRole('button',{name:'Commit',exact:true}).click();
  await expect(page.locator('[data-output]')).toContainText('Commit created');
});
test('mobile layout and accessibility report', async ({page}, info) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto(base);
  await expect(page.locator('h1')).toBeVisible();
  const overflow = await page.evaluate(()=>document.documentElement.scrollWidth > innerWidth+2);
  expect(overflow).toBe(false);
  const results = await new AxeBuilder({page}).analyze();
  await info.attach('accessibility-report',{body:JSON.stringify(results.violations,null,2),contentType:'application/json'});
  console.log('Accessibility findings:',results.violations.map(v=>v.id));
});

test('premium learning page navigation and responsive layout', async ({page}, info) => {
  await page.goto(base);
  await expect(page.getByRole('heading',{level:1})).toHaveText('Great developers master their tools.');
  await expect(page.locator('.gp-landing')).toBeVisible();
  for (const width of [320,390,768,1440]) {
    await page.setViewportSize({width,height:900});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+2)).toBe(true);
  }
  await page.screenshot({path:info.outputPath('learning-desktop.png'),fullPage:true});
  await page.setViewportSize({width:390,height:844});
  await page.screenshot({path:info.outputPath('learning-mobile.png'),fullPage:true});
  const results = await new AxeBuilder({page}).analyze();
  await info.attach('learning-accessibility',{body:JSON.stringify(results.violations,null,2),contentType:'application/json'});
  await page.getByRole('link',{name:'Start learning',exact:true}).click();
  await expect(page).toHaveURL(/\/course\/$/);
});

test('root homepage retains access to the full README', async ({page}) => {
  await page.goto(base);
  await page.getByRole('link',{name:'Read the complete project guide',exact:false}).click();
  await expect(page).toHaveURL(/\/introduction\/$/);
  await expect(page.getByRole('heading',{name:'Project Overview',exact:false}).first()).toBeVisible();
});

test('cold navigation renders styled lessons without refresh', async ({page},info) => {
  const failures = [];
  page.on('response',r=>{if(r.url().startsWith('http://127.0.0.1:4321') && ['stylesheet','script'].includes(r.request().resourceType()) && r.status()>=400) failures.push(r.url()+': '+r.status());});
  page.on('requestfailed',r=>{if(r.url().startsWith('http://127.0.0.1:4321') && ['stylesheet','script'].includes(r.resourceType())) {const error=r.failure()?.errorText; if(error!=='net::ERR_ABORTED') failures.push(r.url()+': '+error);}});
  for (const route of ['', 'basic-commands/', 'real-world-scenarios/', 'github-tricks/', 'playground/']) {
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
test('homepage heading is not covered by header', async ({page})=>{
  for(const width of [390,1440]){
    await page.setViewportSize({width,height:900});
    await page.goto(base);
    const heading=await page.locator('h1').boundingBox();
    const header=await page.locator('header.header').boundingBox();
    expect(heading.y).toBeGreaterThanOrEqual(header.y+header.height-1);
  }
});

test('lesson studio supports guided reading and restores full content',async ({page})=>{
 await page.goto(base+'basic-commands/');
 const studio=page.locator('[data-studio]').first();
 await expect(studio).toBeVisible();
 await studio.getByRole('button',{name:'Focus mode'}).click();
 await expect(page.locator('body')).toHaveClass(/studio-focus/);
 await studio.getByRole('button',{name:'Focus mode'}).click();
 await expect(studio.getByRole('button',{name:'Step-by-step mode'})).toBeEnabled();
 await studio.getByRole('button',{name:'Step-by-step mode'}).click();
 await expect(page.locator('.studio-step-hidden').first()).toBeHidden();
 await page.getByRole('button',{name:'Next section'}).click();
 await expect(studio.locator('[data-section-status]')).toContainText('Section 2');
 await page.getByRole('button',{name:'Previous section'}).click();
 await expect(studio.locator('[data-section-status]')).toContainText('Section 1');
 await studio.getByRole('button',{name:'Step-by-step mode'}).click();
 await expect(page.locator('.studio-step-hidden')).toHaveCount(0);
});

test('start learning opens interactive course and saves quiz progress',async ({page})=>{
 await page.goto(base);
 await page.getByRole('link',{name:'Start learning',exact:true}).click();
 await expect(page).toHaveURL(/\/course\/$/);
 await page.getByRole('button',{name:'Run simulation'}).click();
 await expect(page.locator('[data-course] [data-output]')).toContainText('Initialized');
 await page.locator('[data-choices]').getByRole('button',{name:'git init',exact:true}).click();
 await expect(page.locator('[data-course] [data-progress]')).toHaveText('1 of 5 completed');
 await page.getByRole('button',{name:'Next lesson'}).click();
 await expect(page.locator('[data-title]')).toHaveText('Inspect your workspace');
 await page.reload();
 await expect(page.locator('[data-course] [data-progress]')).toHaveText('1 of 5 completed');
});
