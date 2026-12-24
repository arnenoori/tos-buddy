for i in 1 2 3 4 5 6 7; do curl -s -m 60 -w ' %{http_code} %{time_total}s\n' -H 'content-type: application/json' -d "{\"url\":\"http://site$i.example\"}" http://127.0.0.1:3000/api/findTos; done
