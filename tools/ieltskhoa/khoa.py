"""Cấu hình từng khóa: KHOA=4 python3 tools/ieltskhoa/build.py. Khóa 1–3 (72 Day) vẫn ở tools/ielts45, không dùng file này."""
import os
N = int(os.environ.get('KHOA', '4'))
C = {4: dict(slug='ielts-55-day', name='IELTS 5.5–6.0', dir='k4'),
     5: dict(slug='ielts-60-day', name='IELTS 6.0–6.5', dir='k5')}[N]
SLUG, NAME, DIR = C['slug'], C['name'], C['dir']
