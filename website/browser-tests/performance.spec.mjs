import {test,expect} from '@playwright/test';
test('laboratory performance evidence',async({page,browserName},info)=>{
  test.skip(browserName!=='chromium','Chromium performance observer coverage');
  await page.addInitScript(()=>{
    window.gpMetrics={lcp:null,cls:0,interactionSamples:[]};
    let sessionStart=0,lastShift=0,sessionValue=0;
    for(const type of ['largest-contentful-paint','layout-shift','event']){
      if(!PerformanceObserver.supportedEntryTypes.includes(type))continue;
      new PerformanceObserver(list=>{
        for(const e of list.getEntries()){
          if(type==='largest-contentful-paint')window.gpMetrics.lcp=e.startTime;
          if(type==='layout-shift'&&!e.hadRecentInput){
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
      await page.waitForTimeout(1500);
      await page.keyboard.press('Tab');
      const data=await page.evaluate(()=>({ ...window.gpMetrics,navigation:performance.getEntriesByType('navigation')[0]?.toJSON(),resources:performance.getEntriesByType('resource').length}));
      expect(data.navigation?.duration).toBeLessThan(15000);
      expect(data.cls).toBeLessThanOrEqual(0.25);
      await info.attach('lab-'+width+'-'+(route.replaceAll('/','-')||'home'),{body:JSON.stringify(data,null,2),contentType:'application/json'});
    }
  }
});
