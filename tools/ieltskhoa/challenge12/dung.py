"""Chèn bài Build your writing vào 12 Day Challenge: vá trên bản đang chạy trên web (/tmp/w/s4) -> /tmp/w/m4"""
import os, sys, re, html, shutil, json
os.environ['KHOA']='4'; sys.path[:0]=['/tmp/w55/tools/ieltskhoa','/tmp/w/xd']
import build as Z, inprint as P
from bai import B as BAI
from en import check
NAME={'4045':'IELTS 4.0–4.5','4550':'IELTS 4.5–5.0','5055':'IELTS 5.0–5.5'}; OUT={}
e=html.escape
for (k,d),x in BAI.items():
    f=f'ielts-{k}-day{d}-ve-nha'; src=f'/tmp/w/s4/{f}'; dst=f'/tmp/w/m4/{f}'
    shutil.rmtree(dst,ignore_errors=True); shutil.copytree(src,dst)
    hub=open(f'{src}/index.html').read()
    rows=re.findall(r'<a href="bai-(\d+)/" class="rw">.*?</a>\n',hub); order=[int(r) for r in rows]  # thứ tự bài đang có (kể cả Extra)
    new=max(order)+1
    wr=next(n for n in order if '<span>Writing – ' in re.search(rf'<a href="bai-{n}/" class="rw">.*?</a>',hub)[0])
    pos=order.index(wr); od2=order[:pos]+[new]+order[pos:]
    title=f'Build your writing – {x["x"]}'
    # các khối
    bl=[]
    if x.get('task'): bl.append(dict(b='text',html=x['task']))
    if x.get('chart'): bl.append(dict(b='chart',chart=x['chart']))
    gaps=re.findall(r'\[\[(.+?)\]\]',x['cz']); assert len(gaps)==12==len(set(map(str.lower,gaps))),(k,d,len(gaps),gaps)
    bl+= [dict(b='set',tag='Step 2',title='Build sentences · 10 questions',qs=x['qs']),
          dict(b='cloze',tag='Step 3',title='Put two body paragraphs together · 12 gaps',text=x['cz'],bank=sorted(gaps,key=str.lower)),
          dict(x['w'],b='write',tag='Your turn')]
    assert len(x['qs'])==10 and sum(s[2] for s in x['w']['steps'])<=x['w']['min']
    body=js=''; ctx={'say':[]}
    for n,b in enumerate(bl):
        h,s=Z.block(b,f'k{n}',ctx); body+=h; js+=s
    for s in x['w']['model'],: assert len(re.sub('<[^>]+>',' ',s).split())>=x['w']['min'],(k,d,len(re.sub('<[^>]+>',' ',s).split()))
    K=[]; ph=''.join(P.block(b,K) for b in bl)
    ky=''.join(f'<div class="b ky"><b>{P.e(a)}</b> '+' '.join(f'<span><b>{n}</b> {P.e(v)}</span>' for n,v in l)+'</div>' for a,l in K)
    # thông tin từng bài
    tpl=open(f'{src}/bai-{wr}/index.html').read()
    stp=re.search(r'<ol class="stp".*?</ol>',tpl,re.S)[0]
    info={int(a):(t,lab) for a,t,lab in re.findall(r'<a href="\.\./bai-(\d+)/" title="([^"]*)"[^>]*><b>\d+</b>([^<]*)</a>',stp)}
    assert set(info)==set(order),(info,order)
    info[new]=(e(title),'Writing')
    N=len(od2)
    def stpf(cur):
        i0=od2.index(cur)
        return re.match(r'<ol[^>]*>',stp)[0]+''.join(f'<li class="{"c" if i==i0 else "d" if i<i0 else ""}"><a href="../bai-{n}/" title="{info[n][0]}"{" aria-current=page" if i==i0 else ""}><b>{i+1}</b>{info[n][1]}</a></li>' for i,n in enumerate(od2))+'</ol>'
    def navf(cur):
        i=od2.index(cur)
        a=('../','← All lessons') if i==0 else (f'../bai-{od2[i-1]}/',f'← Part {i}')
        b=('../','🎉 Finished! All lessons →') if i==N-1 else (f'../bai-{od2[i+1]}/',f'Next: {info[od2[i+1]][0]} →')
        return f'<nav class="nav"><a href="{a[0]}">{a[1]}</a><a href="{b[0]}">{b[1]}</a></nav>'
    def fix(s,cur):
        i=od2.index(cur)+1
        s,a=re.subn(r'<title>Part \d+ · ',f'<title>Part {i} · ',s,count=1); 
        s,b=re.subn(r'<ol class="stp".*?</ol>',lambda m:stpf(cur),s,count=1,flags=re.S)
        s,c=re.subn(r'<nav class="nav">.*?</nav>',lambda m:navf(cur),s,count=1,flags=re.S)
        s,g=re.subn(r"\.\./print/\?p=\d+",f'../print/?p={i}',s)
        assert a==b==c==1 and g>=1,(f,cur,a,b,c,g); return s
    chg=[]
    for i,n in enumerate(order):
        p=f'{dst}/bai-{n}/index.html'; s=open(p).read()
        # kiểm khung: dựng lại theo thứ tự cũ phải giống nguyên bản (trừ bài Extra có cách ghi riêng)
        t=fix(s,n)
        if t!=s: open(p,'w').write(t); chg.append(n)
    # trang mới từ khuôn bài Writing
    t=tpl; old=info[wr][0]
    t=re.sub(r'<title>.*?</title>',lambda m:f'<title>Part 0 · {e(title)} · {NAME[k]} · Day {d} · Homework · PEEKABOO</title>',t,count=1)
    t=re.sub(r'<header class="hd">.*?</header>',lambda m:f'<header class="hd"><img src="../../theme/boo/write.png" alt=""><div><h1>{e(title)}</h1><p>{e(x["sub"])}</p></div></header>',t,count=1,flags=re.S)
    a=t.index('<main class="wrap">')+len('<main class="wrap">'); b=t.index('<nav class="nav">')
    t=t[:a]+f'\n<p class="sy">💬 {e(x["say"])}</p>\n'+body+t[b:]
    a=t.index("document.getElementById('prt')"); a=t.index('\n',a)+1; b=t.index('</script>',a)
    t=t[:a]+js+t[b:]
    t=fix(t,new); os.makedirs(f'{dst}/bai-{new}'); open(f'{dst}/bai-{new}/index.html','w').write(t)
    # trang Day
    row=f'<a href="bai-{new}/" class="rw"><b>0</b><img src="../theme/boo/write.png" alt=""><span>{e(title)}<small>{e(x["sub"])}</small></span><i>›</i></a>\n'
    s=hub; w=re.search(rf'<a href="bai-{wr}/" class="rw">',s).start(); s=s[:w]+row+s[w:]
    c=[0]
    def num(m):
        c[0]+=1; return m[0] if not m[2].isdigit() else m[1]+str(c[0])+m[3]
    s=re.sub(r'(<a href="bai-\d+/" class="rw"><b>)([^<]*)(</b>)',num,s); open(f'{dst}/index.html','w').write(s)
    # trang in
    s=open(f'{src}/print/index.html').read(); q=pos+1
    def up(m): n=int(m[2]); return m[1]+str(n+1 if n>=q else n)+m[3]
    s=re.sub(r'(<section class="ip" data-n=")(\d+)(")',up,s); s=re.sub(r'(<section class="ip" data-n="\d+"><h2>)(\d+)(\. )',up,s)
    def lab(m): n=int(m[2]); n=n+1 if n>=q else n; return f'{m[1]}{n}{m[3]}{n}{m[4]}'
    s,cnt=re.subn(r'(<input type="checkbox" name="p" value=")(\d+)(" checked><span>)\d+(</span>)',lab,s); assert cnt==len(order),(f,cnt)
    lb=f'<label title="{e(title)}"><input type="checkbox" name="p" value="{q}" checked><span>{q}</span></label>'
    i=s.index(f'value="{q+1}" checked>'); i=s.rindex('<label',0,i); s=s[:i]+lb+s[i:]
    i=s.index(f'<section class="ip" data-n="{q+1}">'); s=s[:i]+f'<section class="ip" data-n="{q}"><h2>{q}. {P.e(title)}</h2>{ph}<div class="key">{ky}</div></section>\n'+s[i:]
    open(f'{dst}/print/index.html','w').write(s)
    OUT[f]=dict(new=new,pos=q,title=title,writing=html.unescape(info[wr][0]),old=order,chg=chg)
    print(f,'bài mới',new,'đứng thứ',q,'| trang vá',chg)
json.dump(OUT,open('/tmp/w/xd/out.json','w'),ensure_ascii=False,indent=1)
for n in ('theme','assets','lookup','app'):
    if os.path.isdir(f'/tmp/w/s4/{n}') and not os.path.isdir(f'/tmp/w/m4/{n}'): shutil.copytree(f'/tmp/w/s4/{n}',f'/tmp/w/m4/{n}')
