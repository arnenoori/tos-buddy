process.on('uncaughtException',e=>console.error(e));
// 4112 fake sites + google (?q=), 4113 fake supabase, 4114 plain proxy for the OLD code
const http=require('http');
const T='Terms of Service. You agree to these terms and conditions. ';
const page=(t,b)=>`<html><head><title>${t}</title></head><body>${b}</body></html>`;
const hits=[];
const sites={
 // privacy listed first (usual footer order), then terms; both mention terms of service
 'footer.test':{'/':page('Footer | home','<a href="/privacy">Privacy</a> <a href="/terms">Terms</a>'),'/terms':page('Terms of Service',T),'/privacy':page('Privacy Policy','Privacy. See our Terms of Service')},
 'photos.test':{'/':page('Photos','x'.repeat(5)+Array.from({length:20},(_,i)=>`<a href="/photos/${i}">photo ${i}</a>`).join('')+'<a href="/legal/terms">Terms</a>'),'/legal/terms':page('Terms of Service',T)},
 'manyterms.test':{'/':page('M',Array.from({length:20},(_,i)=>`<a href="/terms/${i}">terms ${i}</a>`).join('')+'<a href="/tos">Terms of Service</a>'),'/tos':page('Terms of Service',T)},
 'redir.test':{'/':page('Redir','<a href="/terms">Terms</a>'),'/terms':'->http://legal.test/t','/t':'x'},
 'legal.test':{'/t':page('Legal terms',T)},
 'homeredir.test':{'/':'->http://www.homeredir.test/'},'www.homeredir.test':{'/':page('HR | x','<a href="/terms">Terms</a>'),'/terms':page('Terms',T)},
 'nolink.test':{'/':page('No Link | x','nothing')},'google-nolink.test':{'/terms':page('Terms',T)},
 'nothing.test':{'/':page('Nothing | x','nothing')},
 'empty.test':{'/':page('E','<a href="/terms">Terms</a>'),'/terms':page('Terms','Our conditions of use')},
 'slow.test':{'/':page('Slow','<a href="/terms">Terms</a>'),'/terms':page('Terms',T+' SLOWMODEL')},
 'a1.test':{'/':page('A1','<a href="/terms">Terms</a>'),'/terms':page('Terms',T)},'b1.test':{'/':page('B1','<a href="/terms">Terms</a>'),'/terms':page('Terms',T)},
 'multi.test':{'/':page('\n  Multi Co | home\n','<a href="/terms">Terms</a>'),'/terms':page('Terms',T)},
 'existing.test':{'/':page('Ex','<a href="/terms">Terms</a>'),'/terms':page('Terms',T)},
 'blocked.test':{'/':'403'},'google-blocked.test':{'/terms':page('Terms',T)},
 'hang.test':{'/':'hang'},'down.test':{},
 'shots.test':{'/':page('Shots',Array.from({length:20},(_,i)=>`<a href="/photos/${i}">photo ${i}</a>`).join('')+'<a href="/legal/terms">Terms</a>'),'/legal/terms':page('Terms of Service',T)},
 'rev.test':{'/':page('Rev','<a href="/terms">Terms</a> <a href="/privacy">Privacy</a>'),'/terms':page('Terms of Service',T),'/privacy':page('Privacy Policy','Privacy. See our Terms of Service')},
 'js.test':{'/':page('Js','<div id=a></div><script>setTimeout(()=>{a.innerHTML=\'<a href="/terms">Terms</a>\'},300)</script>'),'/terms':page('Terms',T)},
};
const site=(q,s)=>{const u=new URL(q.url,'http://'+q.headers.host);
 if(u.pathname==='/_hits'){s.end(JSON.stringify(hits));hits.length=0;return}
 if(u.searchParams.has('cx')||u.searchParams.has('q')){const h=new URL(u.searchParams.get('q').split(' ')[0]).hostname;hits.push('GOOGLE '+h);s.setHeader('content-type','application/json');return s.end(JSON.stringify(sites['google-'+h]?{items:[{link:`http://google-${h}/terms`}]}:{}))}
 if(u.pathname==='/favicon.ico'){s.statusCode=404;return s.end()}
 hits.push(u.hostname+u.pathname);const p=sites[u.hostname]?.[u.pathname];
 if(p==='hang')return; if(p==='403'){s.statusCode=403;return s.end('no')}
 if(p?.startsWith('->')){s.writeHead(302,{location:p.slice(2)});return s.end()}
 s.setHeader('content-type','text/html');if(!p)s.statusCode=404;s.end(p||'nf')};http.createServer(site).listen(4112);const fs=require('fs');require('https').createServer({key:fs.readFileSync(__dirname+'/k.pem'),cert:fs.readFileSync(__dirname+'/c.pem')},site).listen(4116);
let db={websites:[],terms_of_service:[],files:[]};let id=1;
http.createServer((q,s)=>{let b=[];q.on('data',c=>b.push(c)).on('end',()=>{b=Buffer.concat(b).toString();const u=new URL(q.url,'http://x');const J=(c,o)=>{s.writeHead(c,{'content-type':'application/json'});s.end(JSON.stringify(o))};
 if(u.pathname==='/_db'){J(200,db);return}
 if(u.pathname==='/_reset'){db={websites:[{id:900,url:'http://existing.test',site_name:'Existing Name'}],terms_of_service:[],files:[]};id=1;return J(200,1)}
 if(u.pathname.startsWith('/storage')){const f=u.pathname.split('/').slice(5).join('/')||u.pathname;if(db.files.includes(f))return J(400,{statusCode:'409',error:'Duplicate',message:'The resource already exists'});db.files.push(f);return J(200,{Key:'terms_of_service/'+f,path:f,Id:'1'})}
 const t=u.pathname.split('/').pop();const single=/pgrst.object/.test(q.headers.accept||'');
 const match=r=>[...u.searchParams].every(([k,v])=>!v.startsWith('eq.')||String(r[k])===v.slice(3));
 if(q.method==='POST'){let r=JSON.parse(b);r=Array.isArray(r)?r:[r];r.forEach(x=>{x.id=id++;db[t].push(x)});s.writeHead(201);return s.end()}
 if(q.method==='PATCH'){db[t].filter(match).forEach(x=>Object.assign(x,JSON.parse(b)));s.writeHead(204);return s.end()}
 const r=db[t].filter(match);if(single)return r.length===1?J(200,r[0]):J(406,{message:'not single'});J(200,r)})}).listen(4113);
http.createServer((q,s)=>{const u=new URL(q.url);const r=http.request({host:'127.0.0.1',port:4112,method:q.method,path:u.pathname+u.search,headers:{...q.headers,host:u.host}},x=>{s.writeHead(x.statusCode,x.headers);x.pipe(s)});r.on('error',()=>s.destroy());q.pipe(r)}).on('connect',(q,s)=>s.end('HTTP/1.1 403 F\r\n\r\n')).listen(4114);
