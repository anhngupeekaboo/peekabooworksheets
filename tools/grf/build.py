"""Sinh trang bài tập GRF tự soạn từ tools/grf/starters_a.py, starters_b.py, starters_c.py (nội dung) → grf-starters-*-dayN/bai-K/.
Dùng: python3 tools/grf/build.py starters_b [ngày ...]   (không ghi tên file = starters_a, không ghi ngày = tất cả)
Mỗi bài: (tên, loại, biểu tượng, hướng dẫn, [khối], {tên_audio: [(giọng, câu), ...]}). Khối: xem grf/g.js."""
import sys,os,re,json,html,glob,shutil,asyncio,subprocess,tempfile,importlib
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));sys.path.insert(0,os.path.dirname(__file__))
MOD=sys.argv.pop(1) if len(sys.argv)>1 and re.match(r'[a-z]+_[a-z]$',sys.argv[1]) else 'starters_a'
_m=importlib.import_module(MOD);DAYS,BOOK,SLUG=_m.DAYS,_m.BOOK,_m.SLUG
V=os.environ.get('GRF_V','1')
VOICE={'N':'en-US-GuyNeural','G':'en-GB-MaisieNeural','B':'en-US-AnaNeural','W':'en-GB-SoniaNeural','M':'en-GB-RyanNeural'}
def count(bs):
    n=0
    for b in bs:
        if b['t']=='read':n+=count(b['parts'])
        elif b['t'] in('bank','cloze') and 'text' in b:n+=sum(len(re.findall(r'\[[^\]]+\]',l)) for l in b['text'])
        elif b['t']=='match':n+=len(b['pairs'])
        elif b['t'] not in('note','audio','flash','pairs','scene'):n+=len(b['items'])
    return n
def pics(o,s):
    if isinstance(o,dict):
        for k,v in o.items():
            if k=='p' and isinstance(v,str):s.add(v)
            elif k=='cards':s.update(c[0] for c in v)
            elif k=='pairs' and not o.get('txt'):s.update(c[0] for c in v)
            elif k=='items' and o.get('t')=='sort':s.update(c[0] for c in v if len(c)>2)
            else:pics(v,s)
    elif isinstance(o,(list,tuple)):
        for v in o:pics(v,s)
    return s
async def tts(lines,out):
    import certifi
    ca=os.environ.get('SSL_CERT_FILE') or os.path.expanduser('~/.ccr/ca-bundle.crt')
    if os.path.exists(ca):certifi.where=lambda:ca
    import edge_tts
    with tempfile.TemporaryDirectory() as d:
        async def one(i,v,t):await edge_tts.Communicate(t,VOICE[v],rate='-12%').save(f'{d}/{i}.mp3')
        await asyncio.gather(*(one(i,v,t) for i,(v,t) in enumerate(lines)))
        inp=[];f=''
        for i in range(len(lines)):inp+=['-i',f'{d}/{i}.mp3'];f+=f'[{i}:a]apad=pad_dur=0.7[a{i}];'
        f+=''.join(f'[a{i}]' for i in range(len(lines)))+f'concat=n={len(lines)}:v=0:a=1'
        subprocess.run(['ffmpeg','-loglevel','error','-y',*inp,'-filter_complex',f,'-ac','1','-b:a','48k',out],check=True)
def DAY(d):return 'Review '+str(d)[1:] if str(d)[0]=='r' else f'Day {d}'  # dayr9 = Review 9
def page(day,k,n,e):
    t,kind,ic,desc,bs=e[:5];c=count(bs);T=html.escape(t,quote=False);sub=f'{c} câu' if c else kind
    three='<ul style="margin:6px 0 0"><li><b>First Attempt:</b> làm hết rồi bấm Nộp bài, web hiện điểm và câu đúng/sai, chưa hiện đáp án.</li><li><b>Retry:</b> chỉ làm lại những câu sai.</li><li><b>Final Review:</b> hiện đáp án đúng.</li></ul>' if c else ''
    prev='<a href="../">← Danh sách bài</a>' if k==1 else f'<a href="../bai-{k-1}/">← Bài {k-1}</a>'
    nxt='<a href="../">Danh sách bài →</a>' if k==n else f'<a href="../bai-{k+1}/">Bài {k+1} →</a>'
    return f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bài {k} · {T} · {BOOK} · {DAY(day)} · PEEKABOO</title>
<link rel="icon" href="../assets/logo-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@600;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/peek.css?v=1">
<link rel="stylesheet" href="../assets/day6.css?v=1">
<link rel="stylesheet" href="../assets/bank.css?v=1">
<link rel="stylesheet" href="../assets/ow.css?v=1">
<link rel="stylesheet" href="../../grf/g.css?v={V}">
<script src="../assets/peek.js?v=1"></script>
<script src="../assets/day6.js?v=1"></script>
<script src="../assets/bank.js?v=1"></script>
<script src="../../grf/g.js?v={V}"></script>
</head>
<body>
<div class="zbar"><a class="home" href="../">🏠 {BOOK} · {DAY(day)}</a><div class="zoom" aria-label="Phóng to thu nhỏ"><button id="zout" type="button" aria-label="Thu nhỏ">−</button><span id="zv">100%</span><button id="zin" type="button" aria-label="Phóng to">+</button><button id="zreset" type="button" aria-label="Về 100%" style="font-size:14px">↺</button></div></div>
<div class="page">
<header class="top"><div class="hd"><div><span class="brand"><i>🐰</i>PEEKABOO · {BOOK.upper()} · DAY {day}</span><h1>Bài {k} · {T}</h1><p class="sub">{sub}</p></div><div class="mascot" aria-hidden="true">{ic}</div></div></header>
<main class="wrap">
<section class="card wide"><h2><span class="tag">{kind}</span> {T}</h2><div class="rub"><p>👉 {desc}</p>{three}</div><div id="m"></div><div id="fm"></div></section>
<nav class="nav">{prev}{nxt}</nav>
<p style="text-align:center;color:#9a8a6a;font-size:14px;margin-top:14px">PEEKABOO ENGLISH CENTER · Hotline 0888 545 159</p>
</main></div>
<script>
G.page({json.dumps(bs,ensure_ascii=False)});
</script>
<script src="../../lookup/lookup.js" defer></script>
</body>
</html>
'''
def main():
    want=sys.argv[1:] or list(DAYS);lpf=os.path.join(os.environ.get('LP_SRC', '/mnt/project-files/lesson-plan-src'),'pages',SLUG+'.html');lp=open(lpf).read();miss={}
    for key in want:
        d=DAYS[key];jobs=[]
        for s in pics(d['bai'],set()):
            if s[0] in '#*=':continue
            b=re.sub(r'\*\d+$','',s)
            if not os.path.exists(f'{R}/grf/pics/{b}.webp'):miss.setdefault(b,set()).add(key)
        for fo in d['folders']:
            D=f'{R}/{SLUG}-{fo}';part=isinstance(d['bai'],dict);n=len(glob.glob(D+'/bai-*')) if part else len(d['bai']);cards=''
            for k,e in (d['bai'].items() if part else enumerate(d['bai'],1)):  # dict = chỉ thay vài bài, giữ các bài khác
                P=f'{D}/bai-{k}';os.makedirs(P,exist_ok=True);open(f'{P}/index.html','w').write(page(d['day'],k,n,e))
                for a,l in (e[5] if len(e)>5 else {}).items():
                    o=f'{P}/audio/{a}.mp3'
                    if not os.path.exists(o):os.makedirs(P+'/audio',exist_ok=True);jobs.append((l,o))
                c=count(e[4]);span=e[1]+(f' · {c} câu' if c else '')
                cards+=f'<a href="bai-{k}/">{e[2]} Bài {k} · {html.escape(e[0],quote=False)}<span>{span}</span></a>\n'
                pat=re.compile(r'(<a href="\.\./'+re.escape(f'{SLUG}-{fo}/bai-{k}/')+r'"[^>]*>)[^<]*(</a>)')
                lp,z=pat.subn(lambda m:m.group(1)+f'{e[2]} Bài {k} · {html.escape(e[0],quote=False)} · {span}'+m.group(2),lp)
                if not z:print('! không thấy trong lesson plan:',fo,k)
            if part:
                h=open(D+'/index.html').read()
                for k,e in d['bai'].items():
                    c=count(e[4]);h,z=re.subn(rf'<a href="bai-{k}/">.*?</a>',lambda m:f'<a href="bai-{k}/">{e[2]} Bài {k} · {html.escape(e[0],quote=False)}<span>{e[1]}{f" · {c} câu" if c else ""}</span></a>',h,flags=re.S);assert z==1,(fo,k)
                open(D+'/index.html','w').write(h)
                if not any('assets/lw' in open(x).read() for x in glob.glob(D+'/bai-*/index.html')):shutil.rmtree(f'{D}/assets/lw',ignore_errors=True)
                continue
            for x in glob.glob(D+'/bai-*'):
                if int(x.rsplit('-',1)[1])>n:print('! bài thừa',x)
            h=open(D+'/index.html').read();h=re.sub(r'(<p class="sub">.*?</p>\n).*?(\n</main>)',lambda m:m.group(1)+cards+m.group(2),h,flags=re.S);h=re.sub(r'Day r(\d+)',r'Review \1',h);open(D+'/index.html','w').write(h)
            for x in('lw','img','pics'):shutil.rmtree(f'{D}/assets/{x}',ignore_errors=True)
            if os.path.exists(D+'/assets/day4.js'):os.remove(D+'/assets/day4.js');os.remove(D+'/assets/day4.css')
        async def run():
            for i in range(0,len(jobs),4):await asyncio.gather(*(tts(*j) for j in jobs[i:i+4]))
        if jobs:asyncio.run(run())
        B_=d['bai'].values() if isinstance(d['bai'],dict) else d['bai'];print(key,len(B_),'bài',[count(e[4]) for e in B_])
    open(lpf,'w').write(lp)
    subprocess.run([sys.executable,f'{R}/tools/lp_lock.py'],check=True)  # mã hoá vào lesson-plan/
    subprocess.run([sys.executable,f'{R}/kids/_src/lpweb_extra.py','--days'],check=True)  # tên bài ở nút Giao bài (office/days.json)
    for m,k in sorted(miss.items()):print('THIẾU TRANH',m,sorted(k))
if __name__=='__main__':main()
