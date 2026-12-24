# scripts from web/scripts, unchanged, against next dev
cat > .env.local <<X
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:4129
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiJ9.e30.x
X
curl -s -X POST -H 'content-type: application/json' http://127.0.0.1:4129/rest/v1/websites -d '[{"url":"http://site1.example","site_name":"One"},{"url":"http://site2.example","site_name":"Two"},{"url":"http://site3.example","site_name":"Three"},{"url":"http://site4.example","site_name":"Four"},{"url":"http://site5.example","site_name":"Five"},{"url":"http://site6.example","site_name":"Six"}]'
time venv/bin/python ../web/scripts/cleanup_database.py 2>&1 | tail; echo "-- second run, limit does not matter any more:"; venv/bin/python ../web/scripts/cleanup_database.py
echo '--- summaryTos'; curl -s -i -H 'content-type: application/json' -d '{"url":"http://site1.example/x"}' http://127.0.0.1:3000/api/summaryTos | tail -3
