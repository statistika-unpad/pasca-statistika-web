const {chromium}=require('playwright-core');const assert=require('node:assert/strict');const fs=require('node:fs');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox']});try{
const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
await page.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:8765/')?r.continue():r.abort());
await page.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded'});await page.locator('.pasca-nav-button').first().waitFor();
assert.equal(await page.locator('.pasca-nav-button').count(),7);assert.equal(await page.locator('.pasca-nav-panel a').count(),100);assert.equal(await page.locator('.campus-slide').count(),5);assert.equal(await page.locator('.program-front-card').count(),2);assert.equal(await page.locator('.pasca-quick a').count(),6);
await page.waitForLoadState('load');await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));assert.ok(await page.locator('#home').evaluate(el=>el.getBoundingClientRect().top<innerHeight));
fs.mkdirSync('preview-screenshots',{recursive:true});await page.screenshot({path:'preview-screenshots/home-desktop.png'});
for(let i=0;i<7;i++){await page.locator('.pasca-nav-button').nth(i).click();assert.equal(await page.locator('.pasca-nav-content:not([hidden])').count(),1);assert.ok(await page.locator('.pasca-nav-content:not([hidden]) a').count()>0);await page.keyboard.press('Escape');assert.equal(await page.locator('.pasca-nav-panel').isVisible(),false);}
await page.locator('.pasca-nav-button').nth(2).click();assert.ok(await page.locator('.pasca-nav-content[data-group=academic] a').first().evaluate(el=>{const r=el.getBoundingClientRect();return el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));}));await page.screenshot({path:'preview-screenshots/menu-akademik.png'});await page.locator('.pasca-nav-content[data-group=academic] a[href="#kurikulum"]').click();await page.waitForURL('**/#kurikulum');await page.locator('#kurikulum.active-panel').waitFor({state:'attached'});
await page.locator('[data-lang=en]').first().click();await page.waitForFunction(()=>document.querySelectorAll('.pasca-nav-button')[2].textContent==='Academics');await page.locator('[data-lang=id]').first().click();
await page.goto('http://127.0.0.1:8765/#home');await page.locator('.pasca-nav-button').first().waitFor();
for(const width of [390,768,1440]){await page.setViewportSize({width,height:900});assert.ok(await page.evaluate(()=>document.querySelector('#pasca-group-nav').scrollWidth<=innerWidth));}
await page.setViewportSize({width:390,height:844});await page.evaluate(()=>window.scrollTo(0,0));await page.locator('.pasca-nav-mobile').click();await page.locator('.pasca-nav-button').nth(2).click();assert.ok(await page.locator('.pasca-nav-content[data-group=academic]').isVisible());await page.screenshot({path:'preview-screenshots/menu-mobile.png'});
console.log('PASS original carousel, 7 nav groups, 100 links, quick links, academic deep link, language, responsive navigation.');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
