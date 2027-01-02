import json,re,os,shutil,glob,html,sys
sys.path.insert(0,'/tmp/w55/tools/ieltskhoa'); import en
K={x['p']:x for x in json.load(open('/tmp/w55/tools/ieltskhoa/kho.json'))}
P=json.load(open('/tmp/w/plan49.json')); I={}
for f in glob.glob('/tmp/w/x16/info-*.json'): I.update(json.load(open(f)))
shutil.rmtree('/tmp/w/m2',ignore_errors=True); shutil.copytree('/tmp/w/s2','/tmp/w/m2')
DAY={k:json.load(open(f'/tmp/w/liveday/{k}.json')) for k in('65','70')}; log=[]
HEAD=re.search(r'</script>(<link rel="stylesheet" href="https://fonts.*?)</head>',open('/tmp/w/s2/ielts-70-day9-ve-nha/bai-8/index.html').read().replace('\n',''))[1]
def ten(p):
    t=K[p]['t']; a,b=t.split(' – ',1); return (a+' · four parts' if 'Full Test' in a else b), K[p]['k']
def live(s):   # trang dựng mới → đúng khuôn trang đang chạy
    for a,b in en.HTML: s=re.sub(a,b,s)
    s=s.replace('window.VI_DICT=Object.fromEntries(V.map(v=>[v[0],v[3]]));','')
    if '__wsPin' not in s: s=s.replace('<script src="../../lookup/lookup.js"','<script>window.__wsPin=1</script><script src="../../lookup/lookup.js"',1)
    s=s.replace('<html lang="en">','<html lang="en" class="bl">',1); s=re.sub(r'((?:assets|theme)/[\w.-]+\.(?:css|js))\?v=\d+',r'\1?v=c2',s)
    s=s.replace('lookup/lookup.js"','lookup/lookup.js?v=c2"'); s=s.replace('</head>',HEAD+'</head>',1); return s
def row(u,k,t): return f'<a href="{u}" class="rw"><b>{"🎧" if k=="L" else "📖"}</b><span>{html.escape(t)}<small>{"Listening" if k=="L" else "Reading"}</small></span><i>›</i></a>\n'
for k,d,v in P:
    f=f'ielts-{k}-day{d}-ve-nha'; h=f'/tmp/w/m2/{f}/index.html'; s=open(h).read(); i=s.index('<section class="s3">'); j=s.index('</section>',i); S=s[i:j]
    A=re.findall(r'<a href="[^"]+" class="rw">.*?</a>\n?',S); old=[a for a in A if 'href="bai-' not in a]; assert len(old)==1 and A[-1]==old[0],(f,A)
    if v==['MOI']: n=I[f]['n']; new=[(f'bai-{n}/','L' if I[f]['t']=='listen' else 'R',I[f]['title'])]; X=[f'/{f}/bai-{n}/']
    else: new=[('..'+p,ten(p)[1],ten(p)[0]) for p in v]; X=v
    S=S.replace(old[0],''.join(row(*x) for x in new)); N=len(A)-1+len(new)
    S=re.sub(r'Do these \w+ lessons on different days\.',f'Do these {["","","two","three","four","five"][N]} lessons on different days.',S); open(h,'w').write(s[:i]+S+s[j:])
    day=next(y for y in DAY[k]['days'] if y['n']==d); ox=[y for y in day['x'] if not y.startswith(f'/{f}/')]; assert len(ox)==1,(f,day['x'])
    day['x']=[y for y in day['x'] if y.startswith(f'/{f}/')]+X; log.append((k,d,ox[0],X))
    if v==['MOI']:
        q=f'/tmp/w/m2/{f}/bai-{n}'; assert not os.path.exists(q); shutil.copytree(f'/tmp/w/x16/{f}/bai-{n}',q); g=q+'/index.html'; open(g,'w').write(live(open(g).read())) if 0 else None
        t=live(open(f'/tmp/w/x16/{f}/bai-{n}/index.html').read()); open(g,'w').write(t)
        p=f'/tmp/w/m2/{f}/print/index.html'; s=open(p).read(); assert s.count('<section class="ip"')==n-1,(f,n,s.count('<section class="ip"'))
        sec=open(f'/tmp/w/x16/{f}/in.html').read(); m=re.findall(r'<label title="[^"]*"><input type="checkbox" name="p" value="\d+" checked><span>\d+</span></label>',s); assert len(m)==n-1
        s=s.replace(m[-1],m[-1]+f'<label title="{html.escape(I[f]["full"])}"><input type="checkbox" name="p" value="{n}" checked><span>{n}</span></label>')
        s=s.replace('\n</div>\n<div id="ih"></div>','\n'+sec+'\n</div>\n<div id="ih"></div>',1); assert s.count('<section class="ip"')==n,f; open(p,'w').write(s)
for k in DAY: json.dump(DAY[k],open(f'/tmp/w/m2-{k}.json','w'),ensure_ascii=False)
json.dump(log,open('/tmp/w/log49.json','w'),ensure_ascii=False,indent=0); print(len(log),'chỗ')
# trùng giữa các khóa
from collections import Counter,defaultdict
W=defaultdict(list)
for k in ('4045','4550','5055','55','60','65','70'):
    for y in (DAY.get(k) or json.load(open(f'/tmp/w/liveday/{k}.json')))['days']:
        for p in y.get('x',[]): W[p].append(f'{k}:{y["n"]}')
print('trùng:',{p:v for p,v in W.items() if len(v)>1})
