"""Gói lên web của 12 bài: trang + app/kho, days + lesson plan. Chạy lại được; đọc bản gốc mới lấy từ server."""
import json,re,os,shutil,html
O=json.load(open('/tmp/w/xd/out.json')); G='/tmp/w/pk12'; shutil.rmtree(G,ignore_errors=True); os.makedirs(G+'/web/app')
DJ='/tmp/w/liveday'; n=0
for k in ('4045','4550','5055'):
    d=json.load(open(f'{DJ}/{k}.json')); kho=json.load(open(f'/tmp/w/app49/kho-{k}.json')); s=open(f'/tmp/w/lp-{k}.html').read()
    for f,o in O.items():
        if not f.startswith(f'ielts-{k}-'): continue
        D=re.search(r'day(\d+)',f)[1]; p=f'/{f}/bai-{o["new"]}/'; w=next(x for x in kho if x['t']==f'Day {D} · {o["writing"]}')
        i=kho.index(w); assert not any(x['p']==p for x in kho); kho.insert(i,dict(w,p=p,t=f'Day {D} · {o["title"]}'))
        day=next(x for x in d['days'] if any(w['p'] in str(y) for y in x['u'])); j=next(j for j,y in enumerate(day['u']) if w['p'] in str(y)); y=day['u'][j]
        new=json.loads(json.dumps(y,ensure_ascii=False).replace(w['p'],p)); 
        if isinstance(new,dict): new['t']=new['t'].replace(o['writing'],o['title'])
        elif isinstance(new,list): new=[v.replace(o['writing'],o['title']) if isinstance(v,str) else v for v in new]
        day['u'].insert(j,new); n+=1
        if n==1: print('days:',y,'->',new)
        E=html.escape(o['writing'],quote=False); T=html.escape(o['title'],quote=False)
        a=f'<li><a href="{w["p"]}" target=_blank rel=noopener>'; assert s.count(a)==1,(f,s.count(a)); s=s.replace(a,f'<li><a href="{p}" target=_blank rel=noopener>{T}</a></li>'+a)
        m=[x for x in re.finditer(r'✏️ Unit homework:</span> ([^<]*)',s) if E in x[1].split('; ')]; assert len(m)==1,(f,len(m))
        s=s[:m[0].start(1)]+m[0][1].replace(E,T+'; '+E)+s[m[0].end(1):]
        shutil.copytree(f'/tmp/w/m4/{f}',f'{G}/web/{f}',ignore=lambda a,b:[x for x in b if x in('assets','audio')])
        # chỉ giữ tệp đã đổi
        for r,_,F in os.walk(f'{G}/web/{f}'):
            for x in F:
                q=f'{r}/{x}'; src=q.replace(f'{G}/web','/tmp/w/s4')
                if os.path.exists(src) and open(src,'rb').read()==open(q,'rb').read(): os.remove(q)
    for nm,x in ((f'days-{k}',d),(f'kho-{k}',kho)): open(f'{G}/web/app/{nm}.json','w').write(json.dumps(x,ensure_ascii=False,separators=(',',':') if 1 else None))
    open(f'{G}/pki-lesson-plan-{k}.html','w').write(s)
L=[os.path.join(r,x) for r,_,F in os.walk(G) for x in F]; print(n,'bài;',len(L),'tệp')
