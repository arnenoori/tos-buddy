import {readFileSync} from 'node:fs';import {parsePublicUrl} from '../web/app/lib/safe-url';
let bad=0,diff=0,n=0;for(const l of readFileSync(import.meta.dir+'/../web/scripts/data/populate_initial_sites.txt','utf8').split('\n').map(s=>s.trim()).filter(Boolean)){n++;
let old;try{const p=new URL(l);old=p.protocol+'//'+p.hostname}catch{try{const p=new URL('https://'+l);old=p.protocol+'//'+p.hostname}catch{old=null}}
let nw;try{nw=parsePublicUrl(/^[a-z][\d+.a-z-]*:\/\//i.test(l)?l:'https://'+l).origin}catch{nw=null}
if(old!==nw){diff++;console.log(l,old,nw)}}console.log(n,'sites',diff,'differ');
