const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const w of [1280,390]){for(const p of ['/','/websites','/GitHub','/Nologo','/add-a-website','/not-found','/nope','/layout']){const o=[];
for(const port of [4122,4121]){const c=await b.newPage({viewport:{width:w,height:900}});const e=[];c.on('response',r=>{if(r.status()>=400)e.push(r.status()+' '+r.url())});c.on('pageerror',x=>e.push('ERR '+x.message.slice(0,150)));c.on('console',m=>m.type()==='error'&&e.push(m.text().slice(0,120)));
await c.route(/googletagmanager/,r=>r.abort());
await c.goto('http://127.0.0.1:'+port+p);await c.waitForTimeout(1200);
const i=await c.evaluate(()=>({imgs:[...document.images].map(i=>{const r=i.getBoundingClientRect();return [i.currentSrc.slice(21,75),i.naturalWidth,Math.round(r.width)+'x'+Math.round(r.height)]}),h:document.documentElement.scrollHeight,t:document.body.innerText.length}));
await c.screenshot({path:`s${port}-${w}${p.replace(/\//g,'_')}.png`,fullPage:true});o.push(JSON.stringify({h:i.h,t:i.t,imgs:i.imgs,e}));await c.close()}
console.log(w,p,'\n  old',o[0],'\n  new',o[1])}}
await b.close()})()
