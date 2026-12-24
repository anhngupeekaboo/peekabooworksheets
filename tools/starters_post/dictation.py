"""Listening dictation page (Day 15 format): audio clip per question, dialogue with
multiple-choice gaps written as [opt1|opt2*|opt3] (* marks the answer)."""
import html, json, os, re, subprocess

WHO = {'M': ('👨', 'Man', 'a'), 'F': ('👩', 'Woman', 'a'), 'G': ('👧', 'Girl', 'b'), 'B': ('👦', 'Boy', 'b')}
NUM = ['one', 'two', 'three', 'four', 'five']


def segment(asr_json, part):
    """Return [(start, end)] for example + questions 1-5 of the first playing."""
    segs = json.load(open(asr_json))
    t = lambda s: s['t'].strip().lower()
    again = next(i for i, s in enumerate(segs) if 'again' in t(s) and 'listen' in t(s))
    first = segs[:again]
    marks = []
    for n in NUM:
        i = next(i for i, s in enumerate(first) if re.match(n + r'\b', t(s)))
        marks.append(i)
    ex_i = next(i for i, s in enumerate(first) if 'example' in t(s)) + 1
    see = next(i for i, s in enumerate(first) if i > ex_i and 'can you see' in t(s))
    out = [(first[ex_i]['s'], first[see - 1]['e'])]
    for k, i in enumerate(marks):
        end_i = (marks[k + 1] if k < 4 else again) - 1
        out.append((first[i]['s'], first[end_i]['e']))
    return out


def cut(src, a, b, dst):
    a = max(0, a - 0.4)
    b = b + 0.7
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{a:.2f}', '-to', f'{b:.2f}', '-i', src, '-ac', '1', '-ar', '32000',
                    '-b:a', '56k', '-af', 'afade=t=in:d=0.15,areverse,afade=t=in:d=0.3,areverse', dst], check=True)


def full(src, dst):
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-ac', '1', '-ar', '32000', '-b:a', '56k', dst], check=True)


def render_dictation(spec, n, p, T15, header):
    pid = f'p{p["part"]}'
    lis = os.path.join(spec.OUT, 'assets/listening')
    os.makedirs(lis, exist_ok=True)
    names = ['ex'] + [f'q{i}' for i in range(1, 6)]
    if p.get('clipfiles'):  # ready-made clips (example + 5 questions)
        for src, nm in zip(p['clipfiles'], names):
            dst = os.path.join(lis, f'{pid}-{nm}.mp3')
            if not os.path.exists(dst):
                full(src, dst)
    else:
        clips = p.get('clips') or segment(p['asr'], p['part'])
        for (a, b), nm in zip(clips, names):
            dst = os.path.join(lis, f'{pid}-{nm}.mp3')
            if not os.path.exists(dst):
                cut(p['audio'], a, b, dst)
    if not os.path.exists(os.path.join(lis, f'{pid}-full.mp3')):
        full(p['audio'], os.path.join(lis, f'{pid}-full.mp3'))

    D, k = [], 0
    secs = []
    for si, s in enumerate(p['segs']):
        lines = []
        for who, text in s['lines']:
            emo, lab, side = WHO[who]
            opts_html = ''
            out = ''
            pos = 0
            for m in re.finditer(r'\[([^\]]+)\]', text):
                out += html.escape(text[pos:m.start()])
                pos = m.end()
                k += 1
                opts = m.group(1).split('|')
                ans = next(o for o in opts if o.endswith('*'))[:-1]
                opts = [o.rstrip('*') for o in opts]
                D.append({'k': k, 'ans': ans, 'opts': opts})
                out += f'<span class="gap" id="g{k}"><span class="no">{k}</span><span class="gw">…</span></span>'
                opts_html += f'<div class="opts" role="group" aria-label="Chỗ trống {k}"><span class="on">{k}</span>' + ''.join(
                    f'<button class="opt" type="button" data-k="{k}" data-w="{html.escape(o)}" aria-pressed="false"><b>{"ABC"[j]}</b>{html.escape(o)}</button>'
                    for j, o in enumerate(opts)) + '</div>'
            out += html.escape(text[pos:])
            lines.append(f'<div class="ln {side}"><span class="who">{emo}<small>{lab}:</small></span>{out}{opts_html}</div>')
        ex = si == 0
        sq = f'<span class="sq">{html.escape(s["sq"])}</span>' if s.get('sq') else ''
        abc = f'<img class="abc" src="../assets/img/{s["abc"]}.jpg" alt="Tranh A, B, C" loading="lazy">' if s.get('abc') else ''
        lab = 'Example' if ex else f'{si}'
        secs.append(
            f'<section class="card seg" id="s{si}"><div class="sh"><span class="sn{" ex" if ex else ""}">{"⭐ Example" if ex else f"Question {si}"}</span>{sq}</div>{abc}\n'
            f'<div class="player"><span class="lab">🎧 Đoạn {lab}</span><audio controls preload="none" src="../assets/listening/{pid}-{names[si]}.mp3"></audio><button class="rate" type="button" data-r="0.8">🐢 0.8×</button></div>\n'
            f'<div class="dlg">{"".join(lines)}</div><div class="key hidden" data-key>🎯 Đáp án đề: {html.escape(s["key"])}</div></section>\n')
    total = len(D)
    pic = p.get('img')
    task = (f'<section class="card"><div class="task{"" if pic else " noimg"}"><div>\n'
            f'<span class="tl">Listening Part {p["part"]}</span><p class="tq">{html.escape(p["tq"])}</p>\n'
            f'<div class="rub"><p>📝 <b>Cách làm:</b> Nghe từng đoạn audio (đặt ngay trên đoạn hội thoại). Mỗi đoạn có <b>chỗ trống</b> – chọn từ đúng <b>A, B hoặc C</b> ở dưới chỗ trống.</p>\n'
            f'<p>✅ Lần 1: làm hết {total} chỗ trống rồi bấm <b>Nộp bài</b>. Lần 2: sửa câu sai. Lần 3: xem đáp án + đáp án đề {html.escape(spec.TESTNAME)}.</p><p>🎯 Dạng bài đề thi: {html.escape(p["form"])}</p></div>\n'
            f'<div class="player"><span class="lab">🔊 Cả Part {p["part"]} (bản gốc)</span><audio controls preload="none" src="../assets/listening/{pid}-full.mp3"></audio></div>\n'
            '<p style="margin:6px 0 0;font-size:15px;color:#7a6a48">Tên: <input id="name" style="border:3px solid var(--y2);border-radius:12px;padding:6px 10px;font:inherit;font-size:16px;max-width:240px" placeholder="Tên của em"></p>\n'
            + (f'</div><div><img class="zimg" src="../assets/img/{pic}.jpg" alt="Tranh Listening Part {p["part"]}"><p style="text-align:center;margin:4px 0 0;font-size:14px;color:#9a8a6a">👆 Chạm để phóng to tranh</p></div></div></section>'
               if pic else '</div></div></section>'))
    t = open(os.path.join(T15, 'bai-4/index.html'), encoding='utf-8').read()
    i = t.index('<main class="wrap">') + len('<main class="wrap">\n')
    j = t.index('<section class="card res hidden"')
    t = t[:i] + task + ''.join(secs) + t[j:]
    sub = f'{spec.TESTNAME} · {p["form"]} · {total} chỗ trống trắc nghiệm'
    t = header(t, spec, n, p['title'], sub, None)
    t = re.sub(r'^const D=\[.*?\];', 'const D=' + json.dumps(D, ensure_ascii=False) + ';', t, count=1, flags=re.M)
    t = t.replace('Mock Test 6', spec.TESTNAME)
    img = f'assets/img/{pic or p["segs"][1].get("abc")}.jpg'
    return t, f'{p["form"]} · {total} chỗ trống · audio từng đoạn', img, []
