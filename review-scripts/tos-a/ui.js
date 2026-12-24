const {chromium}=require('playwright');const fs=require('fs');(async()=>{
await fetch('http://127.0.0.1:4113/_reset');const L=__dirname+'/svgl/repo/static/library/';
for(const f of ['github-light.svg','spotify.svg','discord.svg','figma.svg'])if(fs.existsSync(L+f))await fetch('http://127.0.0.1:4113/rest/v1/websites',{method:'POST',body:JSON.stringify({url:'http://'+f,site_name:f,created_at:'2024-01-01',logo_svg:fs.readFileSync(L+f,'utf8')})});
const b=await chromium.launch();
for(const w of process.env.FORM?[]:[1440,390])for(const [n,port] of [['old',4115],['new',4111]])for(const path of ['/','/websites','/add-a-website']){
 const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('console',m=>m.type()=='error'&&errs.push(m.text().slice(0,140)));
 await p.route('**/*googletagmanager*',r=>r.abort());
 await p.goto(`http://localhost:${port}${path}`,{waitUntil:'load',timeout:60000});await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0)});await p.waitForTimeout(700);
 const im=await p.evaluate(()=>[...document.images].map(i=>{const r=i.getBoundingClientRect();return i.currentSrc.replace(/^http:..[^/]*/,'').slice(0,60)+' '+[r.x,r.y,r.width,r.height].map(Math.round)+' nat'+i.naturalWidth+(i.complete&&i.naturalWidth?'':' BROKEN')}));
 console.log(n,w,path,'\n  '+im.join('\n  '),'\n  ERR',errs.filter(e=>!/ERR_FAILED/.test(e)));
 await p.screenshot({path:`${__dirname}/ui-${n}-${w}${path.replace('/','_')}.png`,fullPage:true});
 await p.close()}
// form
for(const [n,port] of [['new',4111]]){const p=await b.newPage({viewport:{width:1440,height:900}});await p.route('**/*googletagmanager*',r=>r.abort());await p.goto(`http://localhost:${port}/add-a-website`);await p.waitForTimeout(1500);
 for(const v of ['','nope nope','localhost','http://10.0.0.1','http://hang.test:81','http://a1.test']){await p.fill('#website',v);await p.click('button:has-text("Send")');await p.waitForTimeout(300);await p.waitForFunction(()=>[...document.querySelectorAll('button')].some(x=>/^Sen[dt]$/.test(x.textContent.trim())),null,{timeout:40000}).catch(()=>{});await p.waitForTimeout(400);
 console.log(n,JSON.stringify(v),JSON.stringify(await p.evaluate(()=>document.querySelector('form').parentElement.innerText.replace(/\s+/g,' ').slice(-150))));
 if(v=='http://10.0.0.1')await p.screenshot({path:`${__dirname}/form-${n}.png`})}}
await b.close()})()
