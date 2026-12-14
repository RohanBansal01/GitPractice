// Discover routes from dist so new lessons automatically receive responsive and accessibility coverage.
import { test, expect } from '@playwright/test';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
const base='/GitPractice/';
/**
 * Discover generated index pages recursively, using URL-style prefixes independent of OS paths.
 * @param {string} dir - Current directory in the published tree.
 * @param {string} prefix - Accumulated route prefix.
 * @returns {string[]} Relative routes, including the empty homepage route.
 */
function routes(dir='dist',prefix='') {
  return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?routes(join(dir,e.name),prefix+e.name+'/'):e.name==='index.html'?[prefix]:[]);
}
const full=process.env.FULL_UI_AUDIT==='1';
for(const route of routes().sort()) {
  test('route audit: '+(route||'home'),async({page},info)=>{
    test.setTimeout(300000);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    // Routine runs cover mobile and desktop; full audits expand widths and browser engines.
    for(const width of full?[320,375,390,430,768,1024,1440,1920]:[390,1440]){
      await page.setViewportSize({width,height:900});
      const response=await page.goto(base+route, {waitUntil:'load'});
      expect([200,304]).toContain(response?.status());
      await expect(page.locator('h1')).toHaveCount(1);
      // Validate published canonical URLs independently of search-engine indexing.
      const canonical = page.locator('head link[rel="canonical"]');
      await expect(canonical).toHaveCount(1);
      await expect(canonical).toHaveAttribute('href', 'https://rohanbansal01.github.io/GitPractice/'+route);
      // Use the document title API; locator text matching excludes head content.
      await expect(page).toHaveTitle(/\S/);
      // Audit the entire lesson, including sections hidden by the default guided mode.
      const focus=page.locator('[data-studio] [data-focus]').first();
      if(await focus.count())await focus.click();
      for(const theme of ['light','dark']){
        await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
        await page.evaluate(async()=>{await document.fonts.ready;});
        await page.waitForFunction(()=>!document.documentElement.hasAttribute('data-gp-diagrams-pending'));
        // Each source frame must have exactly one visible SVG and one static wrapper per theme.
        const sources=page.locator('pre[data-language="mermaid"], pre:has(> code.language-mermaid), pre[data-lang="mermaid"]');
        const count=await sources.count();
        await expect(page.locator('.gp-diagram-group .mermaid svg:visible')).toHaveCount(count);
        await expect(page.locator('[data-gp-prerendered]')).toHaveCount(count);
        await expect(page.locator('.gp-diagram-group .mermaid:visible')).toHaveCount(count);
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBe(true);
        await expect(page.locator('a[href="/GitPractice/playground/"]')).toHaveCount(0);
        await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
        await page.evaluate(()=>window.scrollTo(0,0));
        if([390,1440].includes(width)) {
          const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
          await info.attach('axe-'+width+'-'+theme,{body:JSON.stringify(result.violations,null,2),contentType:'application/json'});
          expect.soft(result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
        }
        if([390,1440].includes(width)) await page.screenshot({path:info.outputPath(width+'-'+theme+'.png'),fullPage:false,animations:'disabled'});
      }
    }
    expect(errors).toEqual([]);
  });
}
