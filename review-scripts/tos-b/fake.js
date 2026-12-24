// fake supabase (4129, or argv[2]) + anthropic at /v1/messages
const http=require('http');const now='2026-01-01T00:00:00Z';
const db={websites:[
 {id:1,url:'https://github.com',site_name:'GitHub',category:'Technology',website_description:'Code',view_counter:0,created_at:now,logo_svg:'<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><circle cx="20" cy="20" r="18" fill="red"/></svg>'},
 {id:2,url:'https://nologo.com',site_name:'Nologo',category:'News',view_counter:0,created_at:now,logo_svg:null},
 {id:3,url:'https://vb.com',site_name:'ViewboxOnly',category:'News',view_counter:0,created_at:now,logo_svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M2 2h20v20H2z" fill="currentColor"/></svg>'}],
 terms_of_service:[{id:1,website_id:1,updated_at:now,created_at:now,tos_url:'https://github.com/tos',simplified_content:JSON.stringify({summary:{DataCollection:'d'},potentialDangers:['x'],overallAssessment:'ok'})}]};
process.on('uncaughtException',e=>console.log(e));
http.createServer((q,r)=>{let b='';q.on('data',c=>b+=c);q.on('end',()=>{
 const u=new URL(q.url,'http://x');r.setHeader('access-control-allow-origin','*');r.setHeader('access-control-allow-headers','*');r.setHeader('access-control-allow-methods','*');r.setHeader('content-type','application/json');
 if(q.method==='OPTIONS')return r.end();
 if(q.method!=='GET')console.log(q.method,u.pathname,b.slice(0,160));
 if(u.pathname==='/dump')return r.end(JSON.stringify(db,null,1));
 if(u.pathname==='/v1/messages')return r.end(JSON.stringify({id:'m',type:'message',role:'assistant',content:[{type:'text',text:'```{"summary":{"DataCollection":"fake"},"overallAssessment":"fine"}```'}],usage:{}}));
 if(u.pathname.startsWith('/storage'))return r.end(JSON.stringify({Key:'k',path:u.pathname.split('/').pop(),Id:'1'}));
 const t=db[u.pathname.split('/').pop()];if(!t){r.statusCode=404;return r.end('{"message":"nf"}')}
 let rows=t.filter(x=>[...u.searchParams].every(([k,v])=>v.startsWith('eq.')?String(x[k])===v.slice(3):v.startsWith('ilike.')?String(x[k]).toLowerCase().includes(v.slice(6).replaceAll('%','').toLowerCase()):true));
 if(q.method==='POST'){const a=[].concat(JSON.parse(b));a.forEach(x=>t.push({id:t.length+1,...x}));r.statusCode=201;return r.end()}
 if(q.method==='PATCH'){rows.forEach(x=>Object.assign(x,JSON.parse(b)));r.statusCode=204;return r.end()}
 if((q.headers.accept||'').includes('vnd.pgrst.object')){if(rows.length!==1){r.statusCode=406;return r.end('{"message":"not single"}')}return r.end(JSON.stringify(rows[0]))}
 const l=u.searchParams.get('limit');if(l)rows=rows.slice(0,l);r.end(JSON.stringify(rows))})}).listen(process.argv[2]||4129,'0.0.0.0');
