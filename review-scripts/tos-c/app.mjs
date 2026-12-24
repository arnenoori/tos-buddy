import http from 'node:http'; import net from 'node:net'; import {spawn,execSync} from 'node:child_process'; import {once} from 'node:events';
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const mode=process.argv[2]; const T=process.argv[3]||'60000';
const rows=[]; const writes=[]; let llm=0,llmDelay=+(process.argv[4]||0); const files=new Set();
http.createServer((q,r)=>{let b='';q.on('data',d=>b+=d);q.on('end',async()=>{const u=new URL(q.url,'http://x');const J=(o,s=200)=>{r.writeHead(s,{'content-type':'application/json'});r.end(JSON.stringify(o))};
 if(u.pathname=='/v1/messages'){llm++;await sleep(llmDelay);return J({content:[{type:'text',text:'```{"summary":"by llm","category":"cat"}```'}]})}
 if(u.pathname.startsWith('/storage')){const f=decodeURIComponent(u.pathname);if(files.has(f))return J({message:'exists',error:'Duplicate',statusCode:'409'},400);files.add(f);writes.push(['upload',f,b.length]);return J({Key:f,path:f,Id:1})}
 if(q.method=='GET'){let m=rows;for(const[k,v]of u.searchParams)if(v.startsWith('eq.'))m=m.filter(x=>String(x[k])===v.slice(3));if((q.headers.accept||'').includes('object'))return m.length==1?J(m[0]):J({message:'no'},406);return J(m)}
 writes.push([q.method,u.pathname+u.search,b.slice(0,300)]); if(q.method=='POST'&&u.pathname.endsWith('websites')){const o=JSON.parse(b);o.id=rows.length+1;rows.push(o)} r.writeHead(q.method=='POST'?201:204).end()})}).listen(4139,'127.0.0.1');
let canary=[]; http.createServer((q,r)=>{canary.push(q.headers.host+q.url);r.end('SECRET terms of service')}).listen(80,'127.0.0.1');
const tlsCanary=net.createServer(c=>{canary.push('tcp443');c.destroy()}).listen(443,'127.0.0.1');
http.createServer((q,r)=>{canary.push('4138 '+q.url);r.end('x')}).listen(4138,'127.0.0.1');
const seen=[]; const H=(q,r)=>{seen.push(q.headers.host+q.url);r.setHeader('content-type','text/html');
 if(q.url=='/terms')return r.end('<title>Terms</title><body>terms of service text</body>');
 if(q.url=='/slow'||q.headers.host=='slow.test'&&q.headers['user-agent']!='tosbuddy'){r.write('<body>x');return}
 if(q.url=='/tos-redir'){r.writeHead(302,{location:'http://127.0.0.1/tos-secret'});return r.end()}
 if(q.headers.host=='evil.test')return r.end(`<title>Google | x</title><a href="http://127.0.0.1/terms">terms</a><a href="/tos-redir">tos</a><a href="http://private.test/terms">terms</a><a href="file:///etc/passwd?terms">terms</a><a href="http://site.test/terms">terms</a>
 <iframe src="http://localhost/f"></iframe><iframe src="http://private.test/f2"></iframe><img src="http://127.0.0.1:4138/i"><script>fetch('http://127.0.0.1/a',{mode:'no-cors'});new WebSocket('ws://127.0.0.1/ws');new WebSocket('wss://127.0.0.1/ws');fetch('http://[::1]/',{mode:'no-cors'});fetch('http://127.0.0.1:4139/rest/v1/websites',{mode:'no-cors'});open('http://localhost/pop');navigator.sendBeacon('http://localhost/b');const p=new RTCPeerConnection({iceServers:[{urls:'turn:127.0.0.1:80?transport=tcp',username:'a',credential:'b'}]});p.createDataChannel('a');p.createOffer().then(o=>p.setLocalDescription(o));</script>`);
 r.end('<title>Site</title><a href="/terms">Terms</a>')};
const n0=0; http.createServer(H).listen(80,'11.1.1.1'); http.createServer(H).listen(80,'11.1.1.2');
net.createServer(c=>{c.on('error',()=>{});c.once('data',()=>c.write('HTTP/1.1 101 x\r\nUpgrade: websocket\r\nConnection: upgrade\r\n\r\n'))}).listen(80,'11.1.1.3');
const app=spawn('node',['node_modules/next/dist/bin/next','start','-p','4131'],{cwd:process.env.D+'/../web/app',env:{...process.env,T_CRAWL:T,NEXT_PUBLIC_SUPABASE_URL:'http://127.0.0.1:4139',NEXT_PUBLIC_SUPABASE_ANON_KEY:'x',ANTHROPIC_API_KEY:'x',OPENAI_API_KEY:'x',ANTHROPIC_BASE_URL:'http://127.0.0.1:4139'}});
let log='';app.stdout.on('data',d=>log+=d);app.stderr.on('data',d=>log+=d);app.on('exit',c=>console.log('APP EXIT',c));
for(let i=0;i<60&&!/Ready/.test(log);i++)await sleep(500);
const post=(url,from='127.0.0.1',h={})=>new Promise(res=>{const t=Date.now();const b=JSON.stringify({url});const q=http.request({host:'127.0.0.1',port:4131,localAddress:from,path:'/api/findTos',method:'POST',agent:false,headers:{'content-type':'application/json','content-length':Buffer.byteLength(b),...h}},r=>{let o='';r.on('data',d=>o+=d);r.on('end',()=>{const l=`POST ${url} from ${from} -> ${r.statusCode} ${o} ${Date.now()-t}ms`;console.log(l);res(l)})});q.on('error',e=>{console.log(url,from,'client gave up',e.message);res()});q.setTimeout(+(h.t||100000),()=>q.destroy(new Error('no answer in '+h.t)));q.end(b)});
const chrome=()=>execSync("ps -eo pid,args --no-headers | grep -E 'chrom|headless_shell' | grep -c -- '--proxy-server=http://127.0.0.1' || true").toString().trim();
const mine=()=>{const all=execSync('ps -eo pid,ppid,args --no-headers').toString().split('\n').map(l=>l.trim().match(/^(\d+)\s+(\d+)\s+(.*)/)).filter(Boolean);const s=new Set([String(app.pid)]);let g=1;while(g){g=0;for(const[,p,pp]of all)if(s.has(pp)&&!s.has(p)){s.add(p);g=1}}return all.filter(([,p,,a])=>s.has(p)&&/chrom|headless/.test(a)).length};
if(mode=='guard'){await post('http://site.test');await post('http://evil.test');console.log('canary',canary,'\nseen',seen,'\nwrites',JSON.stringify(writes,null,1),'\nbrowsers left',mine());}
if(mode=='stuck'){await Promise.all([post('http://up1.test','127.0.0.2',{t:14000}),post('http://up2.test','127.0.0.3',{t:14000})]);console.log('-- both visitors have left; new visitor:');await sleep(+T+3000);await post('http://site.test','127.0.0.9');}
if(mode=='slow'){await post(process.argv[5]||'http://slow.test');for(const w of [1000,4000,8000,15000]){await sleep(w);console.log('browsers left after',w,mine(),'llm',llm,'writes',writes.length)}await post('http://site.test','127.0.0.5');await sleep(1000);console.log('browsers',mine());console.log(JSON.stringify(writes))}
if(mode=='forged'){for(let i=0;i<7;i++)await post('http://nx'+i+'.test','127.0.0.1',{'x-forwarded-for':'8.8.8.'+i,'x-vercel-forwarded-for':'8.8.8.'+i})}
if(process.env.LOG)console.log(log.slice(-+process.env.LOG));app.kill();await sleep(500);process.exit(0)
