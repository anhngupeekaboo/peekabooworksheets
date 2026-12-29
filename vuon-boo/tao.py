#!/usr/bin/env python3
"""Tạo ngân hàng câu Lì xì từ vựng: vuon-boo/tu.txt -> vuon-boo/cau.json. Chạy lại sau khi sửa tu.txt.
tu.txt: từ|nghĩa|hình|nhóm|định nghĩa dễ|định nghĩa khó|câu có chỗ trống.
Mỗi câu một mã cố định "<kiểu>:<số thứ tự từ>", nên thêm từ mới thì thêm ở CUỐI file, đừng đổi thứ tự (mã đã làm của bé được lưu trên máy chủ)."""
import json, os, random, re, sys
D = os.path.dirname(os.path.abspath(__file__)); G = os.path.dirname(D)
TU = [l.rstrip('\n').split('|') for l in open(D + '/tu.txt', encoding='utf-8') if l.strip()]
# nhóm dễ lẫn với nhau: không lấy làm đáp án sai của câu đọc hiểu (định nghĩa, điền chỗ trống)
LAN = [set('fn'), set('dpe'), set('dh'), set('gy'), set('gc'), set('hy'), set('eyt'), set('ov'), set('dt')]
KIEU = {'Kids': ['hinh', 'nghe', 'dungsai'], 'Starters': ['hinh', 'nghe', 'de', 'chu'], 'Movers': ['noi', 'de', 'hinh', 'chu', 'nghe'],
        'Flyers': ['kho', 'dien', 'noi', 'nghia', 'chu'], 'KET': ['kho', 'dien', 'nghia', 'viet', 'xep'], 'PET': ['dien', 'viet', 'nghia', 'kho', 'xep']}
def lan(a, b): return a == b or any(a in s and b in s for s in LAN)
# cặp dễ nhầm dù khác nhóm hoặc hình giống nhau
CAM = [{'lucky money', 'red envelope', 'present', 'coin'}, {'kumquat tree', 'flowers', 'apricot blossom', 'peach blossom', 'bamboo'}, {'lantern', 'candle', 'moon', 'sun', 'fireworks'}, {'family', 'grandma', 'grandpa', 'baby'},
       {'noodles', 'soup', 'rice'}, {'market', 'house', 'temple'}, {'calendar', 'clock'}, {'hat', 'kite'}, {'broom', 'sponge'}, {'chopsticks', 'noodles', 'rice'}, {'cake', 'sticky rice cake', 'sweet'}, {'cake', 'candle'}, {'dress', 'shoe', 'hat'}, {'horse', 'goat', 'lion', 'dragon'}]
def cam(a, b): return any(a in s and b in s for s in CAM)
def main():
    ra = {'tu': [], 'cau': {}}
    for t in TU:
        w, vi, h, n, de, kho, dien = t
        if h[0] == '=': assert os.path.exists(f'{G}/theme/fc/i/{h[1:]}.webp'), h
        ra['tu'].append([w, vi, h, de, kho, dien])
    ten = [t[0] for t in TU]; assert len(set(ten)) == len(ten)
    for cap, ks in KIEU.items():
        L = []
        for vong in range(len(ks)):
            for i, t in enumerate(TU):
                k = ks[(i + vong) % len(ks)]; r = random.Random(f'{cap}{k}{t[0]}')
                doc = k in ('de', 'kho', 'dien', 'nghia')
                S = [j for j, u in enumerate(TU) if j != i and not cam(t[0], u[0]) and (not lan(t[3], u[3]) if doc else True)]
                assert len(S) >= 2, (t[0], k)
                if k == 'nghia': S = [j for j in S if abs(len(TU[j][5]) - len(t[5])) < 45] or S
                L.append([k, i] + r.sample(S, 2))
        # xáo theo từng vòng để 5 câu một ngày có đủ kiểu và chủ đề, mỗi ngày 5 từ khác nhau
        X = []
        for v in range(len(ks)):
            P = L[v * len(TU):(v + 1) * len(TU)]; R = random.Random(cap + str(v)); R.shuffle(P)
            while X and {q[1] for q in X[-4:]} & {q[1] for q in P[:4]}: R.shuffle(P)
            X += P
        ra['cau'][cap] = X
    for noi in ('/cau.json', '/may-chu/cau.json'): json.dump(ra, open(D + noi, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))   # bản thứ hai chép lên máy chủ
    return ra
if __name__ == '__main__':
    ra = main(); L = 0
    for c, X in ra['cau'].items():
        assert len({(k, i) for k, i, *_ in X}) == len(X)
        for d in range(0, len(X) - 4, 5):
            if len({q[1] for q in X[d:d + 5]}) < 5: L += 1
        print(c, len(X), 'câu,', len(X) // 5, 'ngày')
    print('ngày có từ lặp:', L)
    for t in TU:
        w, vi, h, n, de, kho, dien = t; g = w.rstrip('s')
        assert dien.count('____') == 1, w
        for x in (de, kho, dien):
            if re.search(r'\b' + re.escape(g) + r's?\b', x, re.I): print('LỘ ĐÁP ÁN', w, '|', x)
            for y in g.split():
                if len(y) > 3 and re.search(r'\b' + re.escape(y), x, re.I): print('lộ một phần', w, '|', x)
        m = re.search(r'\b(an?) ____', dien)
        if m and (m[1] == 'an') != (w[0] in 'aeiou'): print('a/an', w)
        if w.endswith('s') and m: print('số nhiều sau a', w)
        if len(kho) > 85 or len(de) > 75: print('dài', w)
