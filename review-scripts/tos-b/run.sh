#!/bin/bash
# usage: unshare -n -m bash run.sh <appdir> <dev|start>  : own network, public address 9.9.9.9 on loopback, real crawl
R=$(cd $(dirname $0);pwd); export HTTPS_PROXY= HTTP_PROXY= https_proxy= http_proxy= ALL_PROXY= all_proxy= NODE_EXTRA_CA_CERTS=
python3 $R/net.py
cp /etc/hosts $R/hosts; for i in 1 2 3 4 5 6 7; do echo "9.9.9.9 site$i.example www.acme.com" >> $R/hosts; done; mount --bind $R/hosts /etc/hosts
export NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:4129 NEXT_PUBLIC_SUPABASE_ANON_KEY=x ANTHROPIC_API_KEY=x OPENAI_API_KEY=x ANTHROPIC_BASE_URL=http://127.0.0.1:4129 NEXT_TELEMETRY_DISABLED=1
export CRAWLEE_DEFAULT_BROWSER_PATH=/opt/pw-browsers/chromium
node $R/fake.js >$R/n-fake.log 2>&1 & node $R/sites/srv.js >$R/n-site.log 2>&1 &
cd $1; node node_modules/next/dist/bin/next $2 -p 3000 >$R/n-app-$2.log 2>&1 & 
sleep 6; cd $R; bash $R/$3; curl -s http://127.0.0.1:4129/dump > $R/n-dump.json
kill $(jobs -p)
