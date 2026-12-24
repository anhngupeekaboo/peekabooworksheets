"""Dựng video mẫu B3 In the Morning (có logo + mascot Peekaboo). Chạy: python3 _src/b3_video.py [ảnh_hi_res_dir]"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from video import make_video
from b3_morning import PRES, SK, TOPIC
HI = sys.argv[1] if len(sys.argv) > 1 else '/home/user/sk/img/b3/hi'
CYCLE = ['e02', 'e03', 'e01', 'e04']
slides = []
for k, (i, t, f) in enumerate(PRES):
    img = os.path.join(SK, TOPIC, 'img', 'poster.png') if f == 'poster.png' else os.path.join(HI, f)
    if f == 'poster.png' and os.path.exists('/home/user/sk/img/b3/poster.png'): img = '/home/user/sk/img/b3/poster.png'
    m = {'v-hello': 'e14', 'v-q': 'e13', 'v-bye': 'e07'}.get(i, CYCLE[k % 4])
    slides.append((i, img, m))
if __name__ == '__main__':
    make_video(slides, os.path.join(SK, TOPIC, 'audio'), os.path.join(SK, TOPIC, 'video', 'in-the-morning.mp4'))
    print('ok')
