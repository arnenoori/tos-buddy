// Median of 5 cold loads per route, 390x844, 1.6 Mbps, 150 ms delay, CPU 4x slower. node perf.mjs [base]
import {createRequire} from 'module';const {chromium}=createRequire('/')('playwright')
const B=process.argv[2]||'http://localhost:3000',N=5,med=a=>a.sort((x,y)=>x-y)[a.length>>1]
const b=await chromium.launch()
for(const p of['/','/websites','/Acorn%20Mail','/add-a-website']){const R=[]
 for(let i=0;i<N;i++){const c=await b.newContext({viewport:{width:390,height:844}});await c.route(/googletagmanager/,r=>r.abort());const g=await c.newPage();const s=await c.newCDPSession(g);await s.send('Network.enable');await s.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:2e5,uploadThroughput:94e3});await s.send('Emulation.setCPUThrottlingRate',{rate:4})
 const by={};const ty={};s.on('Network.responseReceived',e=>ty[e.requestId]=e.type);s.on('Network.loadingFinished',e=>{const t=ty[e.requestId];by[t]=(by[t]||0)+e.encodedDataLength})
 await g.addInitScript(()=>{window.L=0;window.C=0;new PerformanceObserver(l=>l.getEntries().forEach(e=>window.L=e.startTime)).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)window.C+=e.value})).observe({type:'layout-shift',buffered:true})})
 await g.goto(B+p,{waitUntil:'load'});await g.waitForTimeout(700)
 R.push({...(await g.evaluate(()=>({ttfb:performance.getEntriesByType('navigation')[0].responseStart,fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,lcp:L,cls:C}))),js:by.Script/1024,img:(by.Image||0)/1024,font:(by.Font||0)/1024,html:by.Document/1024,css:by.Stylesheet/1024});await c.close()}
 console.log(p,Object.keys(R[0]).map(k=>`${k} ${med(R.map(r=>r[k]||0)).toFixed(k==='cls'?3:0)}`).join('  '))}
await b.close()
