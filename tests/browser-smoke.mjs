// Run from the repository root: npm install --no-save playwright && npx playwright install chromium && node tests/browser-smoke.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { chromium } from 'playwright';
const js=readFileSync(new URL('../index.js',import.meta.url));
const css=readFileSync(new URL('../style.css',import.meta.url));
const html='<!doctype html><html style="--SmartThemeBlurTintColor:#241c23;--SmartThemeChatTintColor:#251c24;--SmartThemeUserMesBlurTintColor:#42303a;--SmartThemeBotMesBlurTintColor:#33252f;--SmartThemeBodyColor:#f3e3ed;--SmartThemeQuoteColor:#dca3bb;--SmartThemeEmColor:#cab4c3;--SmartThemeUnderlineColor:#e0b0c5;--SmartThemeBorderColor:#735467;--SmartThemeShadowColor:rgba(0,0,0,.4)"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/style.css"><style id="custom-style">body{margin:0;background:#241c23;color:var(--SmartThemeBodyColor)} #extensions_settings{max-width:380px;margin:0 auto;padding:8px;box-sizing:border-box} .fixture{background:#33252f;color:#f3e3ed} .priority{color:#f3e3ed!important} .priority{color:#222} :root{--cs-paper:#f8f8f3;--cs-ink:#354e63;--cs-pigment:#688eae;--cs-banner:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22/%3E")} .ornament::before{content:"";display:block;width:60px;height:20px;background:var(--cs-pigment);mask:var(--cs-banner)} .paper{background:var(--cs-paper);color:var(--cs-ink);border-image:linear-gradient(#abc,#def) 1}</style></head><body><div id="extensionsMenu"></div><select id="themes"><option>Fixture</option></select><div id="extensions_settings"></div><div class="priority" id="priority">priority</div><div id="outside" class="message-paint">outside</div><div class="paper ornament">art</div><div id="chat"><style>.message-paint{color:#e0d0e0}</style><div class="mes" is_user="true"><div id="inline" class="message-paint" style="color: #e0d0e0; width: 123px;">message</div></div></div><script src="/index.js"></script></body></html>';
const server=createServer((req,res)=>{if(req.url==='/index.js'){res.setHeader('content-type','application/javascript');res.end(js);}else if(req.url==='/style.css'){res.setHeader('content-type','text/css');res.end(css);}else{res.setHeader('content-type','text/html');res.end(html);}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({headless:true});
let count=0;
function check(v,m){assert.ok(v,m);count++;}
const errors=[];
try{
 const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce',acceptDownloads:true});
 page.on('pageerror',e=>errors.push(String(e)));
 page.on('console',m=>{if(m.type()==='error'&&m.text().includes('[Theme Flip]'))errors.push(m.text());});
 page.on('dialog',d=>d.accept());
 await page.goto('http://127.0.0.1:'+server.address().port);
 await page.locator('#tf_mode_light').waitFor();
 await page.waitForTimeout(1700);
 const value=()=>page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--SmartThemeBlurTintColor').trim());
 const inline=()=>page.locator('#inline').getAttribute('style');
 const original=await value(),originalInline=await inline();
 const outside=await page.locator('#outside').evaluate(e=>getComputedStyle(e).color);
 const source=await page.locator('#custom-style').textContent();
 await page.locator('#tf_mode_light').click();
 await page.waitForFunction(()=>!!document.getElementById('theme-flip-style'));
 check(await value()!==original,'light changes root');
 check(await inline()!==originalInline,'inline changed');
 check(await page.locator('#outside').evaluate(e=>getComputedStyle(e).color)===outside,'chat overlay not global');
 const first=await value();
 for(let i=0;i<5;i++)await page.evaluate(()=>window.themeFlip.refresh());
 check(await value()===first,'repeated refresh stable');
 check(await page.locator('#custom-style').textContent()===source,'source unchanged');
 const overlay=await page.locator('#theme-flip-style').textContent();
 check(overlay.includes('--cs-paper:')&&overlay.includes('--cs-ink:')&&overlay.includes('--cs-pigment:'),'artistic variables');
 await page.locator('#tf_tab_settings').click();
 await page.locator('#tf_chat').uncheck();
 check(await inline()===originalInline,'chat disabled restores exact inline');
 await page.locator('#tf_chat').check();
 check(await inline()!==originalInline,'chat re-enabled');
 await page.locator('#tf_exclude').fill('#inline');
 await page.locator('#tf_exclude').press('Tab');
 await page.waitForTimeout(650);
 check(await inline()===originalInline,'exclusion restores inline');
 await page.locator('#tf_exclude').fill('');
 await page.locator('#tf_exclude').press('Tab');
 await page.waitForTimeout(650);
 check(await inline()!==originalInline,'removing exclusion recolors');
 await page.locator('#tf_tab_palettes').click();
 await page.locator('#tf_palettes [data-palette="0"]').click();
 await page.waitForTimeout(550);
 check(await page.locator('#tf_palette_name').textContent()==='Black Cherry','palette selected');
 await page.locator('#tf_pr_name').fill('Browser fixture');
 await page.locator('#tf_pr_save').click();
 check(await page.locator('#tf_pr_list .tf-chip').count()===1,'save preset');
 await page.locator('#tf_pr_list [data-action="favorite"]').click();
 check(await page.evaluate(()=>window.themeFlip.loadPresets()[0].fav)===true,'favorite persists');
 await page.locator('#tf_pr_list .tf-pr-more summary').click();
 await page.locator('#tf_pr_list [data-action="duplicate"]').click();
 check(await page.locator('#tf_pr_list .tf-chip').count()===2,'duplicate');
 await page.locator('#tf_pr_search').fill('not found');
 check(await page.locator('#tf_pr_list .tf-chip').count()===0,'search');
 await page.locator('#tf_pr_search').fill('');
 for(const width of [320,390,1280]){
  await page.setViewportSize({width,height:900});
  for(const tab of ['studio','palettes','settings']){
   await page.locator('#tf_tab_'+tab).click();
   check(await page.locator('#tf_panel_'+tab).isVisible(),'visible tab '+tab);
   check(await page.locator('#tf_advanced').evaluate(e=>e.scrollWidth<=e.clientWidth+3),'no panel overflow '+width+' '+tab);
  }
 }
 await page.locator('#tf_tab_palettes').click();
 await page.locator('#tf_panel_palettes details').filter({has:page.locator('#tf_css_overlay')}).locator('summary').click();
 const download=page.waitForEvent('download');await page.locator('#tf_css_overlay').click();check((await download).suggestedFilename().endsWith('.css'),'CSS download');
 const backup=page.waitForEvent('download');await page.locator('#tf_pr_backup').click();check((await backup).suggestedFilename().endsWith('.json'),'backup download');
 await page.locator('#tf_tab_settings').click();await page.locator('#tf_reset').click();
 check(await value()===original,'reset root exact');
 check(await inline()===originalInline,'reset inline exact');
 check(await page.locator('#theme-flip-style').count()===0,'reset overlay removed');
 check(await page.evaluate(()=>window.themeFlip.loadPresets().length)===2,'reset keeps library');
 check(errors.length===0,'browser errors: '+errors.join('; '));
 console.log(count+' Chromium fixture checks passed');
}finally{await browser.close();await new Promise(r=>server.close(r));}
