const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox']});
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 // No requests to live external services are necessary for these tests.
 await page.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:8765/')?r.continue():r.abort());
 await page.goto('http://127.0.0.1:8765/');await page.waitForURL('**/portal-v2.html');
 await page.locator('#main-nav button').first().waitFor();
 assert.equal(await page.locator('#main-nav button').count(),7);
 assert.equal(await page.locator('#roles button').count(),6);
 assert.equal(await page.locator('#quick a').count(),6);assert.equal(await page.locator('#news a').count(),3);
 for(const q of ['jadwal','tesis','SK','evaluasi PBM','beasiswa']){await page.locator('#search').fill(q);assert.ok(await page.locator('#results a').count()>0,q);}
 await page.locator('#search').fill('zzzzzz');assert.equal(await page.locator('#results a').count(),0);
 await page.locator('#home-button').click();
 for(let i=0;i<7;i++){await page.locator('#main-nav button').nth(i).click();assert.ok(await page.locator('#results a').count()>0);}
 await page.locator('#home-button').click();
 for(let i=0;i<6;i++){await page.locator('#roles button').nth(i).click();assert.ok(await page.locator('#results a').count()>0);await page.locator('#back-home').click();}
 await page.locator('#programs button').nth(2).click();assert.equal(await page.locator('#quick a').count(),6);
 await page.locator('#lang-en').click();assert.match(await page.locator('#hero-title').innerText(),/Graduate/);
 await page.locator('#search').fill('dissertation');assert.ok(await page.locator('#results a').count()>0);
 await page.locator('#home-button').click();await page.locator('#programs button').first().click();await page.locator('#lang-id').click();
 await page.locator('#documents').click();await page.locator('#year-filter').selectOption('2026');
 assert.ok(await page.locator('#results a').count()>0);
 await page.locator('#home-button').click();
 for(const width of [360,768,1440]){await page.setViewportSize({width,height:900});const scroll=await page.evaluate(()=>document.documentElement.scrollWidth);assert.ok(scroll<=width,'Horizontal overflow '+width+' / '+scroll);}
 assert.deepEqual(errors,[]);
 // Previously bookmarked homepage and tracked home URLs must land in the new portal.
 for(const suffix of ['#home','?utm_source=test#home','?utm_source=test']){await page.goto('http://127.0.0.1:8765/'+suffix);await page.waitForURL(u=>u.pathname==='/portal-v2.html');assert.equal(await page.locator('#main-nav button').count(),7);}
 // Explicit old homepage and existing deep links remain available.
 await page.goto('http://127.0.0.1:8765/?legacy=1#home');await page.locator('#home').waitFor({state:'attached'});assert.match(page.url(),/\?legacy=1#home$/);
 // Legacy path must remain local and must not navigate to portal-v2.
 await page.goto('http://127.0.0.1:8765/#kurikulum');await page.locator('#kurikulum').waitFor({state:'attached'});assert.match(page.url(),/#kurikulum$/);
 await page.goto('http://127.0.0.1:8765/?legacy=1');assert.match(page.url(),/\?legacy=1$/);
 console.log('PASS: homepage routing, 7 categories, 6 roles, search, filters, S3, bilingual, widths 360, 768, 1440, legacy hash/query compatibility.');
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
