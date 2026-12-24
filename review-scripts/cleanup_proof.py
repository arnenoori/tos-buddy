# Runs cleanup_database.py twice against an in-memory database, with a server that refuses the first run.
import os, sys, types, runpy
os.environ.update(NEXT_PUBLIC_SUPABASE_URL='x', NEXT_PUBLIC_SUPABASE_ANON_KEY='x')
db = {'websites': [{'id': 1, 'url': 'https://a.example'}], 'terms_of_service': []}
class Q:
    def __init__(s, t): s.t, s.f, s.new = t, [], None
    def select(s, *_): return s
    def eq(s, k, v): s.f.append((k, v)); return s
    def insert(s, r): s.new = r; return s
    def execute(s):
        if s.new: db[s.t].append(s.new)
        return types.SimpleNamespace(data=[r for r in db[s.t] if all(r[k] == v for k, v in s.f)])
calls = []
def post(url, json): calls.append(json['url']); return types.SimpleNamespace(status_code=429, text='Too many requests')
sys.modules['supabase'] = types.SimpleNamespace(create_client=lambda *a: types.SimpleNamespace(table=Q), Client=object)
sys.modules['dotenv'] = types.SimpleNamespace(load_dotenv=lambda **k: None)
sys.modules['requests'] = types.SimpleNamespace(post=post)
for _ in range(2): runpy.run_path(sys.argv[1], run_name='__main__')
print('crawls asked for in two runs:', len(calls), '| blank rows left:', len(db['terms_of_service']))
