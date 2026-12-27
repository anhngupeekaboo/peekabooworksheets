"""Họ từ và collocation ở mặt sau thẻ, lấy từ hai cột cuối của dòng từ vựng trong bài soạn (mk.py)."""
import mk

def of(words):
    out = {}
    for w in words:
        if w in mk.FAM:
            f, c = (([y.strip() for y in x.split(' = ')] for x in t.split(' · ')) if t else [] for t in mk.FAM[w])
            out[w] = [[x[0].rsplit(' ', 1) + [x[1]] for x in f], [list(x) for x in c]]
            assert all(len(x) == 3 for x in out[w][0]) and all(len(x) == 2 for x in out[w][1]), w
    return out
