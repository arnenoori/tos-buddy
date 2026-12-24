// node svgs.js : every svgl logo, old inline markup vs new <img>, in the tile's 80px box with tailwind preflight
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');const D=__dirname+'/svgl/repo/static/library';
(async()=>{const b=await chromium.launch();const files=fs.readdirSync(D).filter(f=>f.endsWith('.svg'));
const css='*{box-sizing:border-box;border:0 solid}body{margin:0;color:#111}img,svg{display:block;vertical-align:middle}img{max-width:100%;height:auto}.o{width:80px;height:80px;margin:60px;float:left}.i{width:100%;height:100%;display:flex;align-items:center;justify-content:center;max-width:100%;max-height:100%}img{max-width:100%;max-height:100%}';
const p=await b.newPage({viewport:{width:200,height:200}});
const out=[];
for(const f of files){const s=fs.readFileSync(path.join(D,f),'utf8');if(s.length>400000)continue;
 const r={f};
 for(const m of ['old','new']){await p.setContent(`<style>${css}</style><div class=o><div class=i>${m=='old'?s:`<img src="data:image/svg+xml,${encodeURIComponent(s)}">`}</div></div>`);
 r[m]=await p.evaluate(async()=>{const i=document.querySelector('img'),e=i||document.querySelector('.i svg');if(i){await i.decode().catch(()=>{});if(!i.naturalWidth&&!i.width)return 'BROKEN'}if(!e)return 'none';const q=e.getBoundingClientRect();return Math.round(q.width)+'x'+Math.round(q.height)+(i&&!i.naturalWidth?' natural0':'')});
 r[m+'png']=(await p.screenshot()).length}
 out.push(r)}
const broken=out.filter(r=>/BROKEN|natural0|none|^0x|x0/.test(r.new));
console.log('total',out.length,'broken new',broken.length,broken.slice(0,20).map(r=>r.f+' old '+r.old+' new '+r.new));
const blank=(await (async()=>{await p.setContent('');return (await p.screenshot()).length})());
console.log('blank in new only',out.filter(r=>r.newpng<=blank+20&&r.oldpng>blank+60).map(r=>r.f+' '+r.old+' '+r.new));
const smaller=out.filter(r=>{const a=r.old.split('x').map(Number),c=r.new.split('x').map(parseFloat);return Math.max(...c)<Math.min(80,Math.max(...a))*0.8});
console.log('much smaller in new',smaller.length,smaller.slice(0,20).map(r=>r.f+' '+r.old+' '+r.new));
console.log('old overflowed 80 box',out.filter(r=>r.old.split('x').some(n=>+n>81)).length,'new overflowed',out.filter(r=>r.new.split('x').some(n=>parseFloat(n)>81)).length);
await b.close()})()
