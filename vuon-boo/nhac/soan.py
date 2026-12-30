"""🎵 5 bản nhạc nền Tết của Vườn Boo, soạn riêng cho Peekaboo (giai điệu tự viết, ngũ cung; tiếng đàn, sáo, chuông, trống do máy tổng hợp). Không dùng bài hát hay bản thu của ai.
   Chạy: python3 soan.py <thư mục wav>, rồi ffmpeg đổi sang mp3."""
import sys, wave
import numpy as np
from scipy.signal import lfilter, fftconvolve, butter, sosfilt
R = 44100
rng = np.random.default_rng(2027)
NC = [0, 2, 4, 7, 9]                       # đô rê mi sol la
def cao(goc, d): return goc + 12 * (d // 5) + NC[d % 5]
def hz(m): return 440 * 2 ** ((m - 69) / 12)
nho = {}
def dan(m, dai=2.4, sang=.55):             # đàn tranh: dây gảy Karplus-Strong
    k = ('d', m, dai, sang)
    if k not in nho:
        f = hz(m); n = int(R * dai); P = R / f - .5; N = int(P); fr = P - N
        x = np.zeros(n); b = rng.uniform(-1, 1, N); b = lfilter([1 - sang * .6], [1, -sang * .6], b); x[:N] = b - b.mean()
        g = .5 ** (1 / (f * min(1.1, 180 / f + .35)))
        a = np.zeros(N + 3); a[0] = 1; a[N] = -g * .5 * (1 - fr); a[N + 1] = -g * .5; a[N + 2] = -g * .5 * fr
        y = lfilter([1], a, x); y *= np.minimum(1, np.arange(n)[::-1] / (R * .1)); nho[k] = y / np.abs(y).max()
    return nho[k]
def sao(m, giay, tu=None):                 # sáo trúc: có luyến và rung
    n = int(R * (giay + .12)); t = np.arange(n) / R
    f = np.full(n, hz(m)); 
    if tu is not None: k = int(R * .07); f[:k] = np.geomspace(hz(tu), hz(m), k)
    f = f * (1 + .006 * np.sin(2 * np.pi * 5.2 * t) * np.clip((t - .18) / .3, 0, 1)); p = 2 * np.pi * np.cumsum(f) / R
    y = np.sin(p) + .28 * np.sin(2 * p) + .12 * np.sin(3 * p) + .03 * np.sin(4 * p)
    h = sosfilt(butter(2, [hz(m) * .9, min(hz(m) * 3, 15000)], 'band', fs=R, output='sos'), rng.normal(0, 1, n)); y += .05 * h
    e = np.minimum(1, t / .05) * np.clip((giay + .1 - t) / .1, 0, 1); return y * e * .6
def chuong(m, dai=2.2):
    t = np.arange(int(R * dai)) / R; f = hz(m); return sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * d) for a, k, d in [(1, 1, 2.6), (.45, 2, 4), (.25, 3.01, 6), (.12, 5.4, 11)]) * .6
def tram(m, giay):
    t = np.arange(int(R * (giay + .2))) / R; f = hz(m); return (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 2.2) * np.minimum(1, t / .008) * np.clip((giay + .2 - t) / .1, 0, 1)
def trong(to=1.):
    t = np.arange(int(R * .5)) / R; return (np.sin(2 * np.pi * (62 * t + 26 * (1 - np.exp(-t * 26)) / 26 * 3)) * np.exp(-t * 9) + .25 * rng.normal(0, 1, len(t)) * np.exp(-t * 90)) * to
def vanh():                                # gõ vành trống
    t = np.arange(int(R * .09)) / R; return (np.sin(2 * np.pi * 820 * t) + .6 * np.sin(2 * np.pi * 1330 * t)) * np.exp(-t * 70) * .6
def mo(f=1050):
    t = np.arange(int(R * .12)) / R; return np.sin(2 * np.pi * f * t) * np.exp(-t * 48)
def choe(dai=.5):
    n = int(R * dai); t = np.arange(n) / R; return sosfilt(butter(3, 5200, 'high', fs=R, output='sos'), rng.normal(0, 1, n)) * np.exp(-t * 9 / dai * .5) * .35
class Ban:
    def __init__(s, bpm, nhip): s.b = 60 / bpm; s.L = np.zeros((int(R * (nhip * s.b + 5)), 2)); s.nhip = nhip
    def dat(s, y, nhip, am, lech=0.):
        i = int(R * nhip * s.b); y = y[:len(s.L) - i]; s.L[i:i + len(y), 0] += y * am * np.sqrt((1 - lech) / 2) * 1.414; s.L[i:i + len(y), 1] += y * am * np.sqrt((1 + lech) / 2) * 1.414
    def xong(s, ten):
        n = int(R * 1.7); t = np.arange(n) / R; o = np.zeros_like(s.L)
        for c in (0, 1):
            ir = rng.normal(0, 1, n) * np.exp(-t * 4.2); ir = sosfilt(butter(1, [250, 5200], 'band', fs=R, output='sos'), ir); ir /= np.sqrt((ir ** 2).sum()); o[:, c] = s.L[:, c] + .2 * fftconvolve(s.L[:, c], ir)[:len(s.L)]
        het = int(R * (s.nhip * s.b + 2.2)); o = o[:het]; o[-int(R * 1.8):] *= np.linspace(1, 0, int(R * 1.8))[:, None] ** 1.5
        rms = np.sqrt((o ** 2).mean()); o = np.tanh(o / rms * .1 * 1.15) / 1.15; o = o / max(1, np.abs(o).max() / .89)
        w = wave.open(ten, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((o * 32767).astype('<i2').tobytes()); w.close(); return len(o) / R
def cau(s):                                # "bậc:trường độ" , "-" là lặng
    r = []; 
    for x in s.replace('|', ' ').split():
        d, l = x.split(':'); r.append((None if d == '-' else int(d), float(l)))
    return r
HOA = {'I': (0, [0, 2, 3, 5]), 'vi': (-1, [-1, 0, 2, 4]), 'V': (-2, [-2, 1, 3, 6]), 'ii': (1, [1, 4, 6, 8]), 'iii': (2, [2, 3, 4, 7])}
def hat(b, C, goc, tu, kieu, am, lech=0., ho=0):
    t = tu; truoc = None
    for d, l in C:
        if d is not None:
            m = cao(goc, d) + ho; g = l * b.b
            if kieu == 'dan':
                b.dat(dan(m), t, am, lech)
                if l >= 1.5:                # vê dây, nét đàn tranh
                    for k in range(1, int(l * 2)): b.dat(dan(m if k % 2 == 0 else cao(goc, d + 1) + ho, 1.2), t + .5 * k, am * .3, lech)
            elif kieu == 'sao': b.dat(sao(m, g * .96, cao(goc, truoc) + ho if truoc is not None and abs(truoc - d) == 1 else None), t, am, lech)
            else: b.dat(chuong(m), t, am, lech)
        truoc = d; t += l
    return t
def dem(b, H, goc, tu, kieu, am):
    for i, h in enumerate(H):
        g, A = HOA[h]; t = tu + i * 4
        b.dat(tram(cao(goc - 24, g), 1.8 * b.b), t, am * 1.5); b.dat(tram(cao(goc - 24, g) + (7 if h in ('I', 'vi') else 0), 1.4 * b.b), t + 2, am * 1.1)
        if kieu == 'rai':
            for k, j in enumerate([0, 1, 2, 3, 2, 1, 2, 1]): b.dat(dan(cao(goc - 12, A[j]), 1.4, .75), t + k * .5, am * (.62 if k % 4 else .8), -.45)
        elif kieu == 'cham':
            for k in (1, 3): [b.dat(dan(cao(goc - 12, A[j]), 1., .75), t + k + .02 * j, am * .55, -.45) for j in (1, 2, 3)]
        elif kieu == 'thua':
            for k, j in enumerate([0, 2, 3, 2]): b.dat(dan(cao(goc - 12, A[j]), 2.2, .8), t + k, am * .6, -.4)
def go(b, tu, o, mau, am):
    for i in range(o):
        for k, c in enumerate(mau[i % len(mau)]):
            t = tu + i * 4 + k * 4 / len(mau[i % len(mau)])
            if c == 'T': b.dat(trong(), t, am * 1.5)
            elif c == 't': b.dat(trong(.55), t, am * 1.2)
            elif c == 'v': b.dat(vanh(), t, am * .55, .3)
            elif c == 'm': b.dat(mo(), t, am * .5, .35)
            elif c == 'n': b.dat(mo(780), t, am * .45, -.3)
            elif c == 'x': b.dat(choe(), t, am * .5, .2)
            elif c == 'X': b.dat(choe(1.3), t, am * .8, -.2)
def bai(ten, bpm, goc, A, B, HA, HB, vai, nen, goA, goB, doan='AABA', dao=''):
    A, B = cau(A), cau(B); o = len(HA); assert abs(sum(l for _, l in A) - o * 4) < 1e-6, (ten, 'A', sum(l for _, l in A)); assert abs(sum(l for _, l in B) - len(HB) * 4) < 1e-6, (ten, 'B', sum(l for _, l in B))
    vao = 2; b = Ban(bpm, (vao + sum(o if d == 'A' else len(HB) for d in doan)) * 4); dem(b, ['I', HA[-2]], goc, 0, nen, .5); go(b, 0, vao, goA, .55); t = vao * 4
    for i, d in enumerate(doan):
        C, H = (A, HA) if d == 'A' else (B, HB); k, h2 = vai[i]
        hat(b, C, goc, t, k, {'dan': .95, 'sao': .42, 'chuong': .6}[k], .15, 12 if k == 'chuong' else 0)
        if h2: hat(b, C, goc, t, h2, {'dan': .42, 'sao': .2, 'chuong': .24}[h2], -.3, 12 if h2 != 'dan' else -12)
        dem(b, H, goc, t, nen, .5); go(b, t, len(H), goB if d == 'B' else goA, .6); t += len(H) * 4
    b.dat(chuong(cao(goc, 5) + 12, 3), t, .4); b.dat(dan(cao(goc, 0), 3), t, .7); b.dat(dan(cao(goc, 5), 3), t + .08, .6)
    return b.xong(f'{sys.argv[1]}/{ten}.wav')
BAI = [
 # 1. Xuân về: tươi, đàn tranh dẫn
 ('1-xuan-ve', 112, 67, '3:.5 5:.5 6:1 7:1 6:.5 5:.5 | 3:1.5 4:.5 5:2 | 4:.5 5:.5 6:1 4:1 3:.5 2:.5 | 3:3 -:1 | 3:.5 5:.5 6:1 7:1 8:.5 7:.5 | 6:1.5 7:.5 5:2 | 4:.5 3:.5 2:1 3:1 1:.5 2:.5 | 0:3 -:1',
  '8:1 8:.5 7:.5 6:1 7:1 | 8:2 9:1 8:1 | 7:1 7:.5 6:.5 5:1 6:1 | 7:3 -:1 | 9:1 8:.5 7:.5 8:1 6:1 | 7:1 6:.5 5:.5 6:2 | 4:1 5:.5 6:.5 5:.5 4:.5 3:1 | 3:3 -:1',
  'I I vi V I I V I'.split(), 'iii I I V vi iii vi V'.split(), [('dan', None), ('dan', 'chuong'), ('sao', 'dan'), ('dan', 'sao')], 'cham', ['m-n-m-nn', 'm-n-mmn-'], ['T-v-t-vv', 'T-v-tvv-']),
 # 2. Chợ Tết: rộn ràng, sáo dẫn
 ('2-cho-tet', 126, 62, '5:1 5:.5 6:.5 7:1 5:1 | 8:1 7:.5 6:.5 7:2 | 6:1 6:.5 7:.5 6:.5 5:.5 4:1 | 5:.5 4:.5 3:1 4:2 | 5:1 5:.5 6:.5 7:1 8:1 | 9:1 8:.5 7:.5 8:2 | 7:.5 6:.5 5:1 6:1 4:1 | 5:3 -:1',
  '3:.5 3:.5 4:.5 5:.5 3:1 5:1 | 6:1 5:.5 6:.5 7:2 | 8:.5 8:.5 7:.5 6:.5 5:1 7:1 | 6:3 -:1 | 4:.5 4:.5 5:.5 6:.5 4:1 6:1 | 7:1 6:.5 7:.5 8:2 | 9:.5 8:.5 7:.5 6:.5 5:.5 6:.5 4:1 | 5:3 -:1',
  'I iii vi V I vi V I'.split(), 'I iii I V vi iii V I'.split(), [('sao', None), ('sao', 'dan'), ('dan', 'chuong'), ('sao', 'dan')], 'cham', ['T-vvt-vv', 'T-vvtvtv'], ['m-nnm-nm', 'm-nnmnmm']),
 # 3 đến 5: bản soạn lại cùng kiểu với bài 1 và 2 (cô chọn): nhịp tươi, đàn tranh và sáo thay nhau, gõ mõ nhẹ
 # 3. Hội xuân: đàn tranh và sáo đối đáp
 ('3-hoi-xuan', 116, 65, '5:1 7:.5 6:.5 5:1 3:1 | 4:.5 5:.5 6:1 5:2 | 7:1 8:.5 7:.5 6:1 5:1 | 6:3 -:1 | 5:1 7:.5 6:.5 5:1 3:1 | 4:.5 5:.5 6:1 8:2 | 7:.5 6:.5 5:1 4:.5 3:.5 4:1 | 5:3 -:1',
  '8:1 7:.5 8:.5 9:1 8:1 | 7:1.5 6:.5 5:2 | 6:1 5:.5 6:.5 7:1 6:1 | 4:3 -:1 | 8:1 7:.5 8:.5 9:1 10:1 | 9:1 8:.5 7:.5 8:2 | 7:1 6:.5 5:.5 6:.5 4:.5 3:1 | 5:3 -:1',
  'I V I V I vi V I'.split(), 'iii I V vi iii vi V I'.split(), [('dan', None), ('sao', 'dan'), ('dan', 'chuong'), ('sao', 'dan')], 'cham', ['m-n-m-nn', 'T-n-tmn-'], ['T-v-t-vv', 'T-vvt-v-']),
 # 4. Hoa đào: tươi mà nhẹ, đàn tranh dẫn
 ('4-hoa-dao', 108, 69, '3:1 4:.5 5:.5 7:1 5:1 | 6:.5 5:.5 4:1 3:2 | 2:.5 3:.5 5:1 4:.5 3:.5 2:1 | 1:3 -:1 | 3:1 4:.5 5:.5 7:1 8:1 | 7:.5 6:.5 5:1 6:2 | 5:.5 4:.5 3:1 2:.5 1:.5 2:1 | 0:3 -:1',
  '5:1.5 6:.5 7:1 5:1 | 8:1 7:.5 6:.5 7:2 | 6:1.5 5:.5 4:1 6:1 | 5:3 -:1 | 8:1.5 7:.5 6:1 5:1 | 6:1 5:.5 4:.5 3:2 | 2:1 3:.5 4:.5 5:.5 4:.5 2:1 | 3:3 -:1',
  'I V I V I vi V I'.split(), 'I iii vi I vi V iii V'.split(), [('dan', None), ('dan', 'sao'), ('sao', 'dan'), ('dan', 'chuong')], 'cham', ['m---n-m-', 'm-n-mmn-'], ['T-v-t-v-', 'T-v-tvv-']),
 # 5. Rước Tết: rộn ràng, sáo dẫn
 ('5-ruoc-tet', 124, 60, '7:.5 7:.5 8:1 7:.5 6:.5 5:1 | 6:.5 6:.5 7:1 6:2 | 5:.5 5:.5 6:1 5:.5 4:.5 3:1 | 4:3 -:1 | 7:.5 7:.5 8:1 7:.5 8:.5 9:1 | 10:1 9:.5 8:.5 7:2 | 8:.5 7:.5 6:1 7:.5 6:.5 4:1 | 5:3 -:1',
  '10:1 9:.5 8:.5 9:1 7:1 | 8:1 7:.5 6:.5 7:2 | 5:.5 6:.5 7:1 8:1 6:1 | 7:3 -:1 | 10:1 9:.5 8:.5 9:1 7:1 | 8:.5 7:.5 6:1 5:2 | 4:.5 5:.5 6:1 7:.5 6:.5 4:1 | 5:3 -:1',
  'I V I V I I V I'.split(), 'vi iii I I iii vi V I'.split(), [('sao', None), ('dan', 'sao'), ('sao', 'chuong'), ('sao', 'dan')], 'cham', ['T-vvt-vv', 'T-vvtvt-'], ['m-nnm-nm', 'm-nnmnm-']),
]
if __name__ == '__main__':
    for x in [x for x in BAI if len(sys.argv) < 3 or x[0][0] in sys.argv[2]]: print(x[0], round(bai(*x), 1), 'giây')
