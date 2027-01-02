import json,re,html,os,hashlib
L=json.load(open('/tmp/w/log49.json')); X={(x['c'],x['d']):x for x in json.load(open('/tmp/w/xem49/bai.json'))['d']}
K={x['p']:x for x in json.load(open('/tmp/w55/tools/ieltskhoa/kho.json'))}; I={}
import glob
for f in glob.glob('/tmp/w/x16/info-*.json'): I.update(json.load(open(f)))
src={'65':os.environ['L65'],'70':os.environ['L70']}
ten=lambda p:(lambda t:(t.split(' – ',1)[0] if 'Full Test' in t else t.split(' – ',1)[1]))(K[p]['t'])
e=lambda t:html.escape(t,quote=False); os.makedirs('/tmp/w/pk49/app',exist_ok=True)
for k in src:
    s=open(src[k]).read(); H=json.load(open(f'/tmp/w/app49/kho-{k}.json')); n=0
    for kk,d,o,new in L:
        if kk!=k: continue
        i=re.search(rf'<td class=day>DAY<br>{d}</td>',s).start(); j=s.index('<summary>Extra practice:',i); z=s.index('</details>',j); nx=s.find('<td class=day>',i+5); assert nx<0 or z<nx,(k,d)
        B=s[j:z]; li=re.findall(r'<li>.*?</li>',B); ot=e(ten(o)); hit=[x for x in li if x[6:-5].split(' ',0)[0].endswith(ot) or ot in x]
        if len(hit)!=1: print('dùng mục cuối',k,d,ot,li[-1]); hit=[li[-1]]
        assert hit[0]==li[-1],(k,d)
        r=''
        for p in new:
            if '-ve-nha/' in p: q=I[p.split('/')[1]]; r+=f"<li>{'🎧' if q['t']=='listen' else '📖'} {e(q['title'])}</li>"
            else: r+=f"<li>{'🎧' if K[p]['k']=='L' else '📖'} {e(ten(p))}</li>"
        B2=B.replace(hit[0],r); c=len(li)-1+len(new); B2=re.sub(r'Extra practice: \d+ lessons',f'Extra practice: {c} lessons',B2); s=s[:j]+B2+s[z:]; n+=1
        for p in new:
            if '-ve-nha/' in p:
                f=p.split('/')[1]; q=I[f]; kb='L' if q['t']=='listen' else 'R'
                a=f'<li><a href="/{f}/bai-{q["n"]-1}/"'; i2=s.index(a); m=s.index('</li>',i2)+5; assert s[m:m+5]=='</ol>',(f,s[m:m+40])
                s=s[:m]+f'<li><a href="/{f}/bai-{q["n"]}/" target=_blank rel=noopener>{e(q["title"])}</a></li>'+s[m:]
                ix=max(t for t,x in enumerate(H) if x['p'].startswith(f'/{f}/')); pv=H[ix]; assert pv['p']==f'/{f}/bai-{q["n"]-1}/',pv
                H.insert(ix+1,{**pv,'p':p,'t':f"Day {d} · {q['title']}",'k':kb})
    open(f'/tmp/w/pk49/pki-lesson-plan-{k}.html','w').write(s); print(k,n,len(H))
    json.dump(H,open(f'/tmp/w/pk49/app/kho-{k}.json','w'),ensure_ascii=False,separators=(',',':'))
    json.dump(json.load(open(f'/tmp/w/m2-{k}.json')),open(f'/tmp/w/pk49/app/days-{k}.json','w'),ensure_ascii=False,separators=(',',':'))
