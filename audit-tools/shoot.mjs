import {createRequire} from 'module';const {chromium}=createRequire('/')('playwright')
const b=await chromium.launch();const routes={home:'/',websites:'/websites',detail:'/Acorn%20Mail','detail-no-summary':'/Blue%20Finch','add-a-website':'/add-a-website','404':'/nope'}
await Promise.all([[390,844,'mobile'],[1440,900,'desktop']].map(async([w,h,d])=>{const c=await b.newContext({viewport:{width:w,height:h}});await c.route(/googletagmanager/,r=>r.abort())
 for(const[k,p]of Object.entries(routes)){const g=await c.newPage();const e=[];g.on('console',m=>m.type()==='error'&&e.push(m.text().slice(0,160)));g.on('pageerror',x=>e.push('PE '+x.message.slice(0,160)))
 await g.goto('http://localhost:3000'+p,{waitUntil:'load'});await g.waitForTimeout(700)
 const o=await g.evaluate(()=>({sw:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,title:document.title,lang:document.documentElement.lang,bodyFont:getComputedStyle(document.querySelector('p')||document.body).fontFamily,fonts:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+f.weight),unl:[...document.querySelectorAll('button,a')].filter(x=>!x.textContent.trim()&&!x.getAttribute('aria-label')&&!x.querySelector('img[alt]')).length,brokenImg:[...document.images].filter(i=>i.complete&&!i.naturalWidth).length,desc:document.querySelector('meta[name=description]')?.content}))
 console.log(d,k,JSON.stringify(o),[...new Set(e)].join(' | '));await g.screenshot({path:`shots/${k}-${d}.png`,fullPage:!(k==='websites'),});await g.close()}}))
await b.close()
