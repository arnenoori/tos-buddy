const http=require('http');http.createServer((q,r)=>{console.log('SITE',q.headers.host,q.url);r.setHeader('content-type','text/html');
if(q.url==='/')return r.end('<title>Acme | home</title><a href="/terms">Terms</a> <a href="/photos">photos</a><a href="/privacy">Privacy</a>');
r.end('<title>Terms of service</title><p>Terms of service. You agree.</p>')}).listen(80,'0.0.0.0')
