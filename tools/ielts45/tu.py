"""Từ đã học ở các Unit trước, để ôn lại: old('reputation', 'journey') -> danh sách dòng từ vựng."""
import data_u1, data_u2
W = {}
def add(*days):
    for d in days:
        for x in d['cls']:
            if x['t'] == 'flash': W.update({v[0]: v for v in x['vocab']})
add(*data_u1.DAYS, *data_u2.DAYS)
def old(*w): return [W[x] for x in w]
