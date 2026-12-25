"""Dựng các Day "chữa bài về nhà + luyện đề Movers" (Day 3, 6, 9, ...) → kids/<cấp>/day<N>/, cùng khung với Day ôn (tools/onday).
KEEP1 trong file dữ liệu: các Day đã có bài 1 dựng từ nơi khác (kids/_src/wwkids.py); bài 1 và file PDF giữ nguyên, bài mới đánh số từ 2.
Dùng: python3 tools/moversday/build.py movers_a [day ...]   (cần edge-tts, ffmpeg khi có lời đọc mới)"""
import asyncio, copy, hashlib, importlib, importlib.util, json, os, re, shutil, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..')); sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(ROOT, 'tools', 'movers24'))
sp = importlib.util.spec_from_file_location('m24', os.path.join(ROOT, 'tools', 'movers24', 'build.py'))
M = importlib.util.module_from_spec(sp); sp.loader.exec_module(M); P = M.P
VOICE = {'N': 'en-US-GuyNeural', 'G': 'en-GB-MaisieNeural', 'B': 'en-US-AnaNeural', 'W': 'en-GB-SoniaNeural', 'M': 'en-GB-RyanNeural'}


def code(L): return hashlib.sha1(json.dumps([L, VOICE]).encode()).hexdigest()[:12]
async def speak(jobs):
    ca = os.path.expanduser('~/.ccr/ca-bundle.crt')
    import certifi
    if os.path.exists(ca): certifi.where = lambda: ca
    import edge_tts
    sem = asyncio.Semaphore(8)
    async def one(v, t, f):
        async with sem:
            for k in range(5):
                try: await edge_tts.Communicate(t, VOICE[v], rate='-10%').save(f); return
                except Exception: await asyncio.sleep(2 * (k + 1))
            raise SystemExit('lỗi audio: ' + t)
    async def job(L, out):
        with tempfile.TemporaryDirectory() as d:
            U = sorted({x[:2] for x in L}); await asyncio.gather(*(one(*x, f'{d}/{i}.mp3') for i, x in enumerate(U)))   # câu lặp lại chỉ đọc một lần
            inp = [z for v, t, _ in L for z in ('-i', f'{d}/{U.index((v, t))}.mp3')]
            f = ''.join(f'[{i}:a]silenceremove=stop_periods=-1:stop_duration=0.35:stop_threshold=-45dB,apad=pad_dur={x[2]}[a{i}];' for i, x in enumerate(L)) + ''.join(f'[a{i}]' for i in range(len(L))) + f'concat=n={len(L)}:v=0:a=1'
            await asyncio.to_thread(subprocess.run, ['ffmpeg', '-loglevel', 'error', '-y', *inp, '-filter_complex', f, '-ac', '1', '-b:a', '48k', out], check=True)
    await asyncio.gather(*(job(*j) for j in jobs))


def main():
    mod = importlib.import_module(sys.argv[1]); slug = sys.argv[1].replace('_', '-'); only = sys.argv[2:]; NM = slug.replace('-', ' ').title(); up = 3; done = []; caps = {}
    M.GV = 3; M.NAME = NM; P.NAME = {slug: NM}; P.lvname = lambda level: NM
    deep = lambda h: h.replace('../../', '../' * (up + 1))   # khung gốc dành cho trang sâu 2 cấp
    for day, (unit, title, words, parts) in mod.DAYS.items():
        if only and day not in only: continue
        out = f'kids/{slug}/day{day}'; full = os.path.join(ROOT, out); keep = getattr(mod, 'KEEP1', {}).get(day); f = 2 if keep else 1; N = len(parts) + f; rows = [(keep, 'Bảng công thức · 10 câu', 'gram')] if keep else []; pages = []
        cards = [{'a': {'t': w}, 'b': {'t': f'{d} – {vi}'}} for w, d, vi in words]
        pages.append(deep(P.ww_page(slug, day, f, N, 'Flashcards', 'flash', cards, len(cards)))); rows.append(('Flashcards', f'{len(cards)} thẻ', 'flash'))
        jobs = {}
        for n, (t, tag, boo, note, desc, bs, au) in enumerate(parts, f + 1):
            for L in au.values(): jobs[code(L)] = L
            def fix(o):
                if isinstance(o, list): return [fix(x) for x in o]
                if not isinstance(o, dict): return o.replace('{pics}', '../' * (up + 1) + 'grf/pics/') if isinstance(o, str) else o
                return {k: '../' * (up + 2) + 'grf/nghe/' + code(au[v]) if k == 'au' else fix(v) for k, v in o.items()}
            h = re.sub(r'<div class="rub">.*?</div>', f'<div class="rub"><p>{desc}</p></div>', M.g_page(day, n, N, t, tag, boo, desc, []), count=1, flags=re.S); i = h.index('G.page('); j = h.index('</script>', i); c = M.count(bs)
            pages.append(deep(h[:i]).replace(f'{tag} · 0 câu', f'{tag} · {c} câu') + 'G.page(' + json.dumps(fix(copy.deepcopy(bs)), ensure_ascii=False).replace('</', '<\\/') + ');\n' + deep(h[j:])); rows.append((t, f'{note} · {c} câu', boo))
        todo = [(L, p) for k, L in jobs.items() if not os.path.exists(p := os.path.join(ROOT, 'grf', 'nghe', k + '.mp3'))]
        if todo: asyncio.run(speak(todo))
        if keep:
            for n in range(2, 12): shutil.rmtree(f'{full}/bai-{n}', ignore_errors=True)
            b1 = f'{full}/bai-1/index.html'; h = open(b1, encoding='utf-8').read(); assert keep.split(' · ')[0] in h, day
            h = h.replace('"next": "../"', '"next": "../bai-2/"'); assert '"next": "../bai-2/"' in h; open(b1, 'w', encoding='utf-8').write(h)
        elif os.path.isdir(full): shutil.rmtree(full)   # thư mục do chính script này sinh
        for n, h in enumerate(pages, f):
            os.makedirs(f'{full}/bai-{n}'); open(f'{full}/bai-{n}/index.html', 'w', encoding='utf-8').write(h)
        h = P.hub(slug, day, title, rows).replace('<span class="y26">2026</span>', '').replace('<p>Lộ trình 2026 · giáo trình Prepare</p>', f'<p>Chữa bài về nhà Unit {unit} và luyện dạng đề {"Flyers" if "flyers" in slug else "Movers"}</p>')
        if keep:
            h = re.sub(r'<p>Chữa bài về nhà Unit [^<]*</p>', '<p>10 công thức ngữ pháp và luyện dạng đề Movers</p>', h); pdf = f'{slug}-day{day}.pdf'; assert os.path.exists(f'{full}/{pdf}')
            h = h.replace('▶ Bắt đầu</a></div>', f'▶ Bắt đầu</a><a class="ws-btn" href="{pdf}" download>Download worksheet (PDF)</a></div>')
        h = re.sub(r'(theme/boo/)\w+(\.png" alt=""></div>\n</div></header>)', rf'\g<1>{slug.split("-")[0]}\2', h); h = re.sub(r'(href|src)="\.\./', rf'\1="' + '../' * up, h); assert 'giáo trình Prepare' not in h
        open(f'{full}/index.html', 'w', encoding='utf-8').write(h); done.append(out); caps[out, f] = [w for w, _, _ in words if w[0].isupper()]; print(out, [r[1] for r in rows])
    r = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'flash', 'apply.py'), *done], capture_output=True, text=True, cwd=ROOT); print(r.stdout[-600:], r.stderr[-800:])
    for (out, n), W in caps.items():   # apply.py viết thường chữ đầu: trả lại chữ hoa cho Chinese, Mexican...; câu lệnh rút gọn
        f = os.path.join(ROOT, out, f'bai-{n}', 'index.html'); h = open(f, encoding='utf-8').read()
        h = re.sub(r'<div class="rub">.*?</div>', '<div class="rub"><p>Flip the cards and learn the words.</p></div>', h, count=1, flags=re.S)
        for w in W: h = h.replace(f'{{"w": "{w.lower()}"', f'{{"w": "{w}"'); assert f'{{"w": "{w}"' in h, w
        open(f, 'w', encoding='utf-8').write(h)


if __name__ == '__main__': main()
