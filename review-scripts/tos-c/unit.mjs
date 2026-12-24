import {readFileSync} from 'node:fs';import http from 'node:http'; import net from 'node:net'; import {once} from 'node:events'; import {execSync} from 'node:child_process';
import {startPublicProxy} from './js/public-proxy.mjs'; import * as s from './js/safe-url.mjs'; import * as r from './js/rate-limit.mjs';
let bad=0; process.on('unhandledRejection',e=>{bad++;console.log('UNHANDLED REJ',e?.message)}); process.on('uncaughtException',e=>{bad++;console.log('UNCAUGHT',e?.message)});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const rt=process.versions.bun?'bun':'node'; console.log('==',rt);
// spellings
for(const u of ['http://2130706433','http://0x7f.1','http://0177.0.0.1','http://127.1','http://127.0.0.1.','http://①②⑦.0.0.1','http://[::1]','http://[::]','http://[::ffff:127.0.0.1]','http://[::ffff:7f00:1]','http://[64:ff9b::7f00:1]','http://[64:ff9b:1::a00:1]','http://[fe80::1]','http://[fc00::1]','http://[fec0::1]','http://[ff02::1]','http://[2002:7f00:1::]','http://[2001:0:1::1]','http://[::127.0.0.1]','http://[::ffff:0:127.0.0.1]','http://0','http://100.100.100.200','http://168.63.129.16','file:///etc/passwd','http://a@11.1.1.1','http://11.1.1.1:8080','ftp://11.1.1.1','http://localhost','http://LOCALHOST.','http://private.test','http://mixed.test','http://foo.localhost','http://127.0.0.1%2f@x']){
 let ok; try{const p=s.parsePublicUrl(u); ok=await s.resolvePublicAddress(p.hostname)}catch{ok=null} if(ok)console.log('ALLOWED!',u,ok)}
console.log('spellings done; public v6:', await s.resolvePublicAddress('[2600::1]').catch(e=>e.message));
// site
const raw=net.createServer(c=>{c.on('error',()=>{});c.once('data',d=>{const p=String(d).split(' ')[1];
 if(p=='/redir')return c.end('HTTP/1.1 302 x\r\nLocation: http://127.0.0.1/\r\n\r\n');
 if(p=='/redir2')return c.end('HTTP/1.1 302 x\r\nLocation: http://private.test/\r\n\r\n');
 if(p=='/redir3')return c.end('HTTP/1.1 302 x\r\nLocation: http://[bad\r\n\r\n');
 if(p=='/loop')return c.end('HTTP/1.1 302 x\r\nLocation: /loop\r\n\r\n');
 if(p=='/slow'){c.write('HTTP/1.1 200 OK\r\n\r\n');const t=setInterval(()=>c.write('x'),200);c.on('close',()=>clearInterval(t));return}
 if(p=='/big'){c.write('HTTP/1.1 200 OK\r\n\r\n');const b=Buffer.alloc(1<<20);const go=()=>{while(!c.destroyed&&c.write(b));};c.on('drain',go);go();return}
 if(p=='/101')return c.write('HTTP/1.1 101 Switching\r\nUpgrade: websocket\r\nConnection: upgrade\r\n\r\nhi');
 if(p=='/100')return c.end('HTTP/1.1 100 Continue\r\n\r\nHTTP/1.1 200 OK\r\nContent-Length: 2\r\n\r\nok');
 if(p=='/badstatus')return c.end('HTTP/1.1 999 x\r\n\r\n');
 if(p=='/status0')return c.end('HTTP/1.1 000 x\r\n\r\n');
 if(p=='/badhdr')return c.end('HTTP/1.1 200 OK\r\nA: \x01\x02\r\n\r\nx');
 if(p=='/hdr8')return c.end(Buffer.from('HTTP/1.1 200 \xff\r\nA: \xe9\r\nContent-Length: 1\r\nTransfer-Encoding: chunked\r\n\r\nx','latin1'));
 if(p=='/garbage')return c.end('nope'); if(p=='/cut')return c.end('HTTP/1.1 200 OK\r\nContent-Length: 99\r\n\r\nx');
 if(p=='/rst'){c.write('HTTP/1.1 200 OK\r\nContent-Length: 99\r\n\r\nx');setTimeout(()=>c.resetAndDestroy(),20);return}
 if(p=='/hang')return; c.end('HTTP/1.1 200 OK\r\nContent-Length: 2\r\n\r\nhi')})}); raw.listen(80,'11.1.1.1'); await once(raw,'listening');
const tls=net.createServer(c=>{c.on('error',()=>{});c.on('data',d=>c.write(d))}); tls.listen(443,'11.1.1.1'); await once(tls,'listening');
for(const p of ['/','/redir','/redir2','/redir3','/loop','/big','/slow','/cut','/rst','/garbage','/101','/hang']){const t=Date.now();const o=await Promise.race([s.fetchPublicText('http://site.test'+p).then(x=>'ok '+x.length,e=>'ERR '+e.message),sleep(12500).then(()=>'NEVER SETTLES')]);console.log('fetch',p,o,Date.now()-t+'ms')}
// proxy
const P=await startPublicProxy(); const port=+new URL(P.url).port;
const ask=(txt,wait=600,then)=>new Promise(res=>{const c=net.connect(port,'127.0.0.1');let o='';c.on('data',d=>o+=d.toString('latin1'));c.on('error',e=>o+='<'+e.code+'>');c.on('close',()=>o+='<close>');c.write(txt);if(then)setTimeout(()=>then(c),wait/2);setTimeout(()=>{c.destroy();res(JSON.stringify(o.slice(0,90)))},wait)});
for(const p of ['/','/101','/100','/badstatus','/status0','/badhdr','/hdr8','/garbage','/cut','/rst','/hang'])console.log('proxy',p,await ask(`GET http://site.test${p} HTTP/1.1\r\nHost: private.test\r\n\r\n`));
for(const l of ['GET / HTTP/1.1','GET http://[bad HTTP/1.1','GET https://site.test/ HTTP/1.1','GET http://private.test/ HTTP/1.1','CONNECT x HTTP/1.1','CONNECT site.test HTTP/1.1','CONNECT :443 HTTP/1.1','CONNECT a@127.0.0.1:443 HTTP/1.1','CONNECT 0x7f.1:443 HTTP/1.1','CONNECT private.test:443 HTTP/1.1','CONNECT site.test:0443 HTTP/1.1','CONNECT 11.1.1.3:443 HTTP/1.1','OPTIONS * HTTP/1.1','GET http://site.test/ HTTP/1.1\r\nUpgrade: websocket\r\nConnection: Upgrade','GET http://site.test/ HTTP/1.1\r\nExpect: 100-continue','GET http://site.test/ HTTP/1.1\r\nExpect: foo','POST http://site.test/ HTTP/1.1\r\nTransfer-Encoding: chunked\r\nX: \xe9','JUNK'])console.log(JSON.stringify(l),await ask(l+(l.includes('\r\nX')||1?'\r\nHost: q\r\n\r\n':'')));
console.log('rst mid', await ask('GET http://site.test/slow HTTP/1.1\r\nHost: x\r\n\r\n',400,c=>c.resetAndDestroy()));
console.log('rst connect', await ask('CONNECT site.test:443 HTTP/1.1\r\n\r\n',400,c=>c.resetAndDestroy()));
{const c=net.connect(port,'127.0.0.1');c.on('error',()=>{});c.write('CONNECT site.test:443 HTTP/1.1\r\n\r\n');setImmediate(()=>c.resetAndDestroy())}
await sleep(300);
const est=()=>readFileSync('/proc/net/tcp','utf8').split('\n').filter(l=>/0101010B:(0050|01BB) 0[14]/.test(l.slice(20,40))).length;
console.log('upstream conns after clients left',est());
// tunnels after close
const c=net.connect(port,'127.0.0.1');c.on('error',()=>{});c.write('CONNECT site.test:443 HTTP/1.1\r\n\r\n');await sleep(200);
const h=net.connect(port,'127.0.0.1');h.on('error',()=>{});h.write('GET http://site.test/slow HTTP/1.1\r\nHost: x\r\n\r\n');await sleep(200);
console.log('before close',est()); P.close(); await sleep(300); console.log('after proxy.close() with client alive',est(),'tunnel destroyed:',c.destroyed||c.readableEnded);
let echoed=false;c.on('data',()=>echoed=true);if(!c.destroyed)c.write('ping');await sleep(200);console.log('tunnel still carries data after close:',echoed);c.destroy();h.destroy();
// cap
const Q=await startPublicProxy();const q=net.connect(+new URL(Q.url).port,'127.0.0.1');let n=0;q.on('data',d=>n+=d.length);q.on('error',()=>{});q.write('GET http://site.test/big HTTP/1.1\r\nHost: x\r\n\r\n');await once(q,'close');console.log('cap MB',(n/1048576).toFixed(1));Q.close();
// limiter
const L=r.createRateLimiter({limit:2,maxClients:2,windowMs:1000});console.log('limiter',L('a',0),L('a',1),L('a',2),L('b',3),L('c',4),L('a',5));
process.env.VERCEL='1';for(const a of ['1.2.3.4','::ffff:1.2.3.4','::ffff:102:304','2600:1:2:3:4::1','2600:1:2:3::','::1','fe80::1%eth0','2600:0001:2:3::9',undefined,'garbage'])console.log('client',a,r.getClient({headers:{'x-vercel-forwarded-for':a},socket:{remoteAddress:'9.9.9.9'}}));
await sleep(200);console.log('bad',bad);process.exit(0)
