/** Laboratory regression budgets for representative routes, not field Core Web Vitals. */
import {test,expect} from '@playwright/test';
// Attach route-specific diagnostics before enforcing navigation and layout-shift budgets.
test('laboratory performance evidence',async({page,browserName},info)=>{
  test.skip(browserName!=='chromium','Chromium performance observer coverage');
  // Install observers before page scripts so initial rendering shifts are included.
  await page.addInitScript(()=>{
    window.gpMetrics={lcp:null,cls:0,interactionSamples:[],shifts:[]};
    let sessionStart=0,lastShift=0,sessionValue=0;
    // Track the largest CLS session window rather than summing unrelated shifts.
    for(const type of ['largest-contentful-paint','layout-shift','event']){
      if(!PerformanceObserver.supportedEntryTypes.includes(type))continue;
      new PerformanceObserver(list=>{
        for(const e of list.getEntries()){
          if(type==='largest-contentful-paint')window.gpMetrics.lcp=e.startTime;
          if(type==='layout-shift'&&!e.hadRecentInput){
            window.gpMetrics.shifts.push({value:e.value,time:e.startTime,sources:e.sources.map(s=>({node:s.node?.nodeName,cls:s.node?.getAttribute?.('class'),id:s.node?.id,previous:s.previousRect.toJSON(),current:s.currentRect.toJSON()}))});
            // A CLS session ends after a one-second gap or five seconds from its first shift.
            if(sessionValue && e.startTime-lastShift<1000 && e.startTime-sessionStart<5000)sessionValue+=e.value;
            else {sessionStart=e.startTime;sessionValue=e.value;}
            lastShift=e.startTime;window.gpMetrics.cls=Math.max(window.gpMetrics.cls,sessionValue);
          }
          if(type==='event'&&e.interactionId)window.gpMetrics.interactionSamples.push(e.duration);
        }
      }).observe({type,buffered:true,...(type==='event'?{durationThreshold:16}:{})});
    }
  });
  for(const width of [390,1440]){
    await page.setViewportSize({width,height:900});
    for(const route of ['','basic-commands/','github-tricks/','internals/']){
      const response=await page.goto('/GitPractice/'+route);
      expect(response?.ok()).toBe(true);
      await page.waitForFunction(()=>!document.documentElement.hasAttribute('data-gp-diagrams-pending'),{},{timeout:60000});
      await page.waitForTimeout(1500);
      await page.keyboard.press('Tab');
      const data=await page.evaluate(()=>({ ...window.gpMetrics,navigation:performance.getEntriesByType('navigation')[0]?.toJSON(),resources:performance.getEntriesByType('resource').length}));
      // Preserve evidence before assertions so failed budgets retain route-specific diagnostics.
      await info.attach('lab-'+width+'-'+(route.replaceAll('/','-')||'home'),{body:JSON.stringify(data,null,2),contentType:'application/json'});
      expect.soft(data.navigation?.duration,route+' @ '+width).toBeLessThan(10000);
      if(data.cls>0.10) console.error('CLS evidence',route,width,JSON.stringify(data.shifts));
      expect.soft(data.cls,route+' @ '+width).toBeLessThanOrEqual(0.10);
      // Report experience target misses alongside the enforced CLS gate.
      if (data.cls > 0.1 || (data.lcp !== null && data.lcp > 2500)) {
        console.warn('Core Web Vitals lab target missed', route, width, JSON.stringify({cls:data.cls,lcp:data.lcp}));
      }
    }
  }
});
