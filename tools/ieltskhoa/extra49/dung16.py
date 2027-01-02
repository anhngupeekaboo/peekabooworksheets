# KHOA=6|7 python3 dung16.py <ngày,…> : dựng bài đề thi mới (bai-N thêm cuối), ra /tmp/w/x16/<thư mục>/bai-N + khối in
import os,sys,re,json,asyncio,subprocess,shutil
H='/tmp/w55/tools/ieltskhoa'; sys.path.insert(0,H); os.chdir('/tmp/w55'); sys.argv=sys.argv[:2]
days=[int(x) for x in sys.argv[1].split(',')]; K={'6':'65','7':'70'}[os.environ['KHOA']]
import build as b, bvn, inprint, en
def doc(f):
    B={};cur=None
    for l in open(f).read().strip().split('\n'):
        if l.startswith('--- '): k,_,h=l[4:].partition(' '); cur=B[k]={'h':h,'l':[]}
        elif l.strip(): cur['l'].append(l.strip())
    return B
OUT='/tmp/w/x16'; jobs,joins,info=[],[],{}
for d in b.DAYS:
    if d['day'] not in days: continue
    f=f"{K}-{d['day']}"; B=doc(f'/tmp/w/moi16/{f}.txt'); t='listen' if 'lnew' in B else 'read'
    x=bvn.moi(B['lnew' if t=='listen' else 'rnew'],t); (bvn.nghe if t=='listen' else bvn.doc_)(x,B)
    x['title']=x['title'].replace('Extra listening – ','Exam listening – ').replace('Extra reading – ','Exam reading – ')
    items=d['hw']+[x]; n=x['no']=len(items); ctx={'say':[],'meta':''}
    body,js=b.body_of(x,d,'hw',ctx); sub=x.get('sub') or ctx['meta']
    fo=b.folder(d,'hw'); p=f'{OUT}/{fo}/bai-{n}'; shutil.rmtree(f'{OUT}/{fo}',ignore_errors=True); os.makedirs(p+'/audio')
    shutil.copytree(f'/tmp/w55/{fo}/assets',f'{OUT}/{fo}/assets')
    open(p+'/index.html','w').write(b.page(d,'hw',n,x,items,body,js,sub))
    jobs+=[(s,b.F if k%2 else b.M,f'{p}/{g}','-10%') for k,(g,s) in enumerate(ctx['say'])]
    if t=='listen': b.lines_audio(jobs,joins,p+'/audio','full',x['audio'],.6,b.RATE(d,x))
    for nm,L in bvn.clips(x): b.lines_audio(jobs,joins,p+'/audio',nm,L,.5,b.RATE(d,x))
    pr=inprint.part_html({**d,'hw':items},'hw',lambda y:'Words' if y['t']=='flash' else b.info(y)[1])
    sec=pr[pr.index(f'<section class="ip" data-n="{n}">'):].strip(); open(f'{OUT}/{fo}/in.html','w').write(sec)
    info[fo]={'n':n,'t':t,'title':x['title'].split(' – ',1)[1],'full':x['title'],'cu':len(d['hw'])}
json.dump(info,open(f'{OUT}/info-{K}-{days[0]}.json','w'),ensure_ascii=False,indent=1)
if os.environ.get('TIENG','1')=='1':
    os.makedirs('/tmp/i45_tts',exist_ok=True); os.environ.setdefault('SSL_CERT_FILE',os.path.expanduser('~/.ccr/ca-bundle.crt')); asyncio.run(b.PC.tts_jobs(jobs))
    for j in joins: b.concat(*j)
print(info,len(jobs),'câu')
