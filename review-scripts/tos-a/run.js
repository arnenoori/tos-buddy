// node run.js PORT host...   (host,host = in parallel)
(async()=>{const [port,...hs]=process.argv.slice(2);const g=(p,t)=>fetch(`http://127.0.0.1:${p}${t}`).then(r=>r.json());
for(const h of hs){await g(4113,'/_reset');await g(4112,'/_hits');const t=Date.now();
const rs=await Promise.all(h.split(',').map(x=>fetch(`http://127.0.0.1:${port}/api/findTos`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({url:x.startsWith('https')?x:'http://'+x})}).then(async r=>r.status+' '+(await r.text()).slice(0,90))));
const ms=Date.now()-t;if(process.env.WAIT)await new Promise(r=>setTimeout(r,+process.env.WAIT));const db=await g(4113,'/_db');
console.log(`== ${h} ${ms}ms`,rs.join(' ; '),'\n hits',(await g(4112,'/_hits')).join(' '),'\n sites',JSON.stringify(db.websites.filter(w=>w.id!=900||h.includes('existing')).map(w=>[w.site_name,w.tos_url])),'\n tos',JSON.stringify(db.terms_of_service.map(w=>[w.tos_url,w.file_path,w.updated_at.slice(17)])))}})()
