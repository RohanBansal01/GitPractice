/**
 * Post-process a fresh Astro build using the same Mermaid renderer as the browser.
 * Run from website/ after installing Chromium. Rewrites dist HTML in place and
 * embeds both theme variants, retaining source controls. Rendering mismatches
 * fail publication; this script is not intended to run twice on the same build.
 */
import { chromium } from '@playwright/test';
import { parse, parseFragment, serialize } from 'parse5';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, dirname } from 'node:path';
import { spawn } from 'node:child_process';
const root='dist', origin='http://127.0.0.1:4322', base='/GitPractice/';
/**
 * Recursively discover generated index.html files.
 * @param {string} dir - Directory within the publication tree.
 * @returns {Promise<string[]>} Paths to generated route entry points.
 * @throws {Error} If directory traversal fails.
 */
async function files(dir) {
  // Only route entry points are rewritten; other published assets remain untouched.
  return (await Promise.all((await readdir(dir,{withFileTypes:true})).map(e=>e.isDirectory()?files(join(dir,e.name)):e.name==='index.html'?[join(dir,e.name)]:[]))).flat();
}
const server=spawn('npm',['run','preview','--','--host','127.0.0.1','--port','4322'],{stdio:'inherit',detached:true});
let browser;
try {
  for(let i=0;;i++){
    try {if((await fetch(origin+base)).ok)break;}catch{}
    if(i===120)throw new Error('Preview did not start');
    await new Promise(r=>setTimeout(r,500));
  }
  browser=await chromium.launch();
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  let total=0;
  for(const file of await files(root)){
    const html=await readFile(file,'utf8');
    const doc=parse(html);
    const frames=[];
    /**
     * Read an attribute from a parse5 node, including nodes without attributes.
     * @param {object} n - Parsed HTML node.
     * @param {string} k - Attribute name.
     * @returns {string|undefined} Attribute value when present.
     */
    const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;
    /**
     * Collect Mermaid source frames in document order for static replacement.
     * @param {object} n - Current parse5 node.
     * @param {object|null} frame - Enclosing Expressive Code wrapper, if any.
     * Appends matching frames to the route-local frames array.
     */
    function walk(n,frame){
      if((attr(n,'class')||'').split(/\s+/).includes('expressive-code'))frame=n;
      if(n.tagName==='pre'&&(attr(n,'data-language')==='mermaid'||attr(n,'data-lang')==='mermaid'||n.childNodes?.some(c=>c.tagName==='code'&&(attr(c,'class')||'').split(/\s+/).includes('language-mermaid'))))frames.push(frame||n);
      for(const c of n.childNodes||[])walk(c,frame);
    }
    walk(doc,null);
    // Remove duplicate learning studios before first paint, not after hydration.
    const studios=[];
    /**
     * Locate learning studio instances before hydration.
     * @param {object} n - Current parse5 node.
     * Appends matching nodes to studios in document order.
     */
    function collect(n){
      if(attr(n,'data-studio')!==undefined)studios.push(n);
      for(const c of n.childNodes||[])collect(c);
    }
    collect(doc);
    for(const n of studios.slice(1)){
      const parent=n.parentNode;
      parent.childNodes.splice(parent.childNodes.indexOf(n),1);
    }
    if(!frames.length){
      if(studios.length>1)await writeFile(file,serialize(doc));
      continue;
    }
    const route=relative(root,dirname(file)).split('\\').join('/');
    await page.goto(origin+base+(route?route+'/':''),{waitUntil:'load'});
    // Render every diagram with all lesson sections visible, regardless of the learner default.
    const focus=page.locator('[data-studio] [data-focus]').first();
    if(await focus.count())await focus.click();
    /**
     * Switch the preview theme and wait for Footer's pending-render marker to clear.
     * @param {'light'|'dark'} theme - Starlight theme value.
     * @returns {Promise<Array<{svg: string|undefined, html: string}>>} Ordered diagram snapshots.
     */
    async function capture(theme){
      await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
      await page.waitForFunction(()=>!document.documentElement.hasAttribute('data-gp-diagrams-pending'),{},{timeout:60000});
      return page.locator('.gp-diagram-group').evaluateAll(groups=>groups.map(g=>({svg:g.querySelector('.mermaid svg')?.outerHTML,html:g.outerHTML})));
    }
    // Source-frame order must match browser-rendered groups in both themes before replacing any frame.
    const light=await capture('light'),dark=await capture('dark');
    if(light.length!==frames.length||dark.length!==frames.length||[...light,...dark].some(x=>!x.svg))throw new Error('Diagram rendering failed: '+file);
    for(let i=0;i<frames.length;i++){
      const markup=await page.evaluate(({light,dark})=>{
        const t=document.createElement('template');t.innerHTML=light.html;
        const g=t.content.firstElementChild;
        g.dataset.gpPrerendered='';
        g.classList.remove('studio-step-hidden');
        const d=g.querySelector('.mermaid');
        d.innerHTML='';
        for(const [theme,svg] of [['light',light.svg],['dark',dark.svg]]){
          const variant=document.createElement('div');variant.dataset.gpDiagramTheme=theme;variant.innerHTML=svg;d.append(variant);
        }
        d.hidden=false;
        g.querySelector('[data-gp-diagram-source]').hidden=true;
        const button=g.querySelector('button.gp-diagram-toggle');button.hidden=false;button.textContent='View source';button.setAttribute('aria-expanded','false');
        return g.outerHTML;
      },{light:light[i],dark:dark[i]});
      const frame=frames[i],parent=frame.parentNode;
      const replacement=parseFragment(markup).childNodes[0];replacement.parentNode=parent;
      parent.childNodes.splice(parent.childNodes.indexOf(frame),1,replacement);
      total++;
    }
    // Reserve intrinsic image dimensions from the loaded page where available.
    const dimensions=await page.locator('img').evaluateAll(images=>images.filter(i=>i.naturalWidth&&i.naturalHeight).map(i=>[i.getAttribute('src'),[i.naturalWidth,i.naturalHeight]]));
    const sizes=new Map(dimensions);
    /**
     * Reserve layout space using intrinsic image dimensions captured in the preview.
     * @param {object} n - Current parse5 node.
     * Mutates matching image nodes only when both dimension attributes are absent.
     */
    function reserve(n){
      if(n.tagName==='img' && sizes.has(attr(n,'src')) && !attr(n,'width') && !attr(n,'height')){
        const [width,height]=sizes.get(attr(n,'src'));
        n.attrs.push({name:'width',value:String(width)},{name:'height',value:String(height)});
      }
      for(const c of n.childNodes||[])reserve(c);
    }
    reserve(doc);
    await writeFile(file,serialize(doc));
    console.log(file+': '+frames.length+' diagrams');
  }
  if(!total)throw new Error('No Mermaid diagrams generated');
  console.log('Pre-rendered '+total+' diagrams in both themes');
}finally{
  // Stop the detached preview process and browser even after a failed route.
  await browser?.close();
  try{process.kill(-server.pid,'SIGTERM');}catch{}
}
