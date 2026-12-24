import {createRequire} from 'module';const {chromium}=createRequire('/')('playwright')
const x='/home/user/tos-buddy/chrome_extension'
const c=await chromium.launchPersistentContext('',{channel:'chromium',args:[`--disable-extensions-except=${x}`,`--load-extension=${x}`],viewport:{width:400,height:600}})
let w=c.serviceWorkers()[0]||await c.waitForEvent('serviceworker',{timeout:8000});const id=w.url().split('/')[2]
await c.route('https://acornmail.example/**',r=>r.fulfill({contentType:'text/html',body:'<title>(3) Acorn Mail</title>hi'}))
await c.route('https://unknown.example/**',r=>r.fulfill({contentType:'text/html',body:'<title>Unknown</title>hi'}))
const p=await c.newPage();p.on('console',m=>console.log('popup:',m.text().slice(0,120)));await p.goto(`chrome-extension://${id}/popup.html`);await p.screenshot({path:'shots/extension-start.png'})
const t=await c.newPage()
for(const s of['acornmail','unknown']){await t.goto(`https://${s}.example/`);await t.bringToFront();await p.evaluate(()=>document.getElementById('sendUrl').click());await p.waitForTimeout(1200);await p.screenshot({path:`shots/extension-${s}.png`,fullPage:true});console.log(s,(await p.innerText('main')).slice(0,200))}
const before=await p.evaluate(()=>performance.getEntriesByType('resource').length);await p.evaluate(()=>document.getElementById('addWebsite').click());await p.waitForTimeout(500);console.log('add:',await p.innerText('#confirmationMessage'),'requests made',await p.evaluate(()=>performance.getEntriesByType('resource').length)-before)
await c.close()
