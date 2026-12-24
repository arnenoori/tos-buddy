// Local stand-in for the database REST API, made-up data only. COUNT=n rows, EMPTY=1 for none.
import http from 'node:http'
const names=['Acorn Mail','Blue Finch','Cobalt Pay','Driftwood','Ember Notes','Fernway','Gable','Harbor Bank','Inkwell','Juniper Travel','Kestrel','Lumen Photos','Marlow','Northbeam','Otter Music','Pebble','Quill','Rook Games','Saltbox','Tallow','Umber','Velvet Shop','Wren','Yarrow Health','Zephyr']
const cats=['Technology','Finance','Social','Entertainment','Shopping','Health']
const n=+(process.env.COUNT||200)
const svg=(i)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" rx="14" fill="hsl(${i*47%360} 60% 45%)"/><path d="${'M12 40L32 14L52 40Z '.repeat(60)}" fill="#fff"/></svg>`
const websites=process.env.EMPTY?[]:Array.from({length:n},(_,i)=>{const nm=names[i%25]+(i>=25?` ${Math.floor(i/25)+1}`:'');return{id:i+1,url:`https://${nm.toLowerCase().replaceAll(' ','')}.example`,site_name:nm,last_crawled:'2026-11-02T10:00:00',created_at:'2026-11-02T10:00:00',updated_at:'2026-11-02T10:00:00',category:cats[i%6],view_counter:0,website_description:`${nm} helps people get everyday things done online, on phone and desktop.`,logo_svg:i%4==3?null:svg(i)}})
const sc='json\n'+JSON.stringify({summary:{DataCollection:'They collect your name, email, device details and how you use the service, and share some of it with advertising partners.',UserRights:'You can download or delete your data from account settings. Deletion can take up to 90 days.',LimitationsOfLiability:'If something goes wrong, the most they will pay is what you paid them in the last 12 months.',CancellationAndTermination:'You can cancel at any time, but the current month is not refunded. They can close your account without notice.'},potentialDangers:['Disputes go to private arbitration, so you give up the right to sue in court.','Terms can change without telling you directly.','Your content may be used to promote the service.'],overallAssessment:'Slightly unfavorable to the user. Data sharing is broad and the arbitration clause limits what you can do in a dispute.'})
const tos=websites.filter(w=>w.id!==2).map(w=>({id:w.id,website_id:w.id,simplified_content:sc,tos_url:w.url+'/terms',file_path:'x.txt',created_at:'2026-11-02T10:00:00',updated_at:'2026-11-02T10:00:00',version:1}))
http.createServer((q,r)=>{
 const u=new URL(q.url,'http://x');const cors={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*','access-control-expose-headers':'*'}
 if(q.method==='OPTIONS'){r.writeHead(204,cors);return r.end()}
 let t=u.pathname.split('/').pop();let rows=t==='websites'?websites:t==='terms_of_service'?tos:[]
 for(const[k,v]of u.searchParams){if(['select','order','limit','offset'].includes(k))continue
  if(v.startsWith('eq.'))rows=rows.filter(x=>String(x[k])===v.slice(3))
  if(v.startsWith('ilike.'))rows=rows.filter(x=>String(x[k]).toLowerCase().includes(v.slice(6).replaceAll('%','').toLowerCase()))}
 if(u.searchParams.get('order')?.startsWith('site_name'))rows=[...rows].sort((a,b)=>a.site_name.localeCompare(b.site_name))
 const total=rows.length;const l=u.searchParams.get('limit');if(l)rows=rows.slice(0,+l)
 const s=u.searchParams.get('select');if(s&&s!=='*')rows=rows.map(x=>Object.fromEntries(s.split(',').map(k=>[k.trim(),x[k.trim()]])))
 const h={...cors,'content-type':'application/json','content-range':`0-${rows.length}/${total}`}
 console.log(q.method,q.url)
 if((q.headers.accept||'').includes('pgrst.object')){if(rows.length!==1){r.writeHead(406,h);return r.end(JSON.stringify({code:'PGRST116',message:'JSON object requested, multiple (or no) rows returned',details:null,hint:null}))}r.writeHead(200,h);return r.end(JSON.stringify(rows[0]))}
 r.writeHead(200,h);r.end(q.method==='HEAD'?'':JSON.stringify(rows))
}).listen(+process.env.PORT)
