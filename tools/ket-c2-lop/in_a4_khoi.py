"""Khối trang in dùng chung cho in_a4.py và in_de.py."""
import re


def b(s, cls='', **k):
    """một khối không cắt đôi; k=1: giữ cùng trang với khối sau; br=1: sang trang mới"""
    return f'<div class="b {cls}"{" data-k" if k.get("k") else ""}{" data-br" if k.get("br") else ""}>{s}</div>'


def dau(mau, tag, ten, lenh='', br=0, note=''):
    return b(f'<div class="sec {mau}"><span class="tg">{tag}</span><b>{ten}</b></div>' + (f'<p class="ins">{lenh}</p>' if lenh else '') + (f'<p class="ins2">{note}</p>' if note else ''), k=1, br=br)


def opt(o, cls=''): return f'<ul class="o {cls}">' + ''.join(f'<li><i>{"ABCDEFGH"[i]}</i><span>{x}</span></li>' for i, x in enumerate(o)) + '</ul>'


def cau(n, q, o, cls=''): return b(f'<span class="n">{n}</span><div>{f"<p class=q>{q}</p>" if q else ""}{opt(o, cls)}</div>', 'cq')


def dien(t, dem, key=0):
    """[[từ|cách viết khác]] thành chỗ trống có số, hoặc từ in đậm trong đáp án"""
    def f(m):
        dem[0] += 1; w = m[1].split('|')[0]
        return f'<u class="kq"><sup>{dem[0]}</sup>{w}</u>' if key else f'<span class="gap"><sup>{dem[0]}</sup><s></s></span>'
    return re.sub(r'\[\[([^\]]+)\]\]', f, t)


def tu(seg): return [m.split('|')[0] for m in re.findall(r'\[\[([^\]]+)\]\]', ' '.join(t for g in seg for _, t in g))]


def dictation(seg, bank, ten, key=0):
    d = [0]; w = tu(seg)
    assert sorted(w) == sorted(bank), (set(w) ^ set(bank))
    r = [] if key else [b('<div class="wb"><b>Word bank</b><div>' + ''.join(f'<span>{x}</span>' for x in bank) + '</div></div>')]
    for i, g in enumerate(seg, 1):
        r.append(b(f'<h4>{ten} {i + 15 if ten == "Question" else i}</h4>' + ''.join(f'<p>{f"<b class=sp>{s}</b>" if s else ""}<span>{dien(t, d, key)}</span></p>' for s, t in g), 'dt' + (' tg' if g[0][0] else '')))
    return r
