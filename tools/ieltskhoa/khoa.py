"""Cấu hình từng khóa: KHOA=4 python3 tools/ieltskhoa/build.py. Khóa 1–3 (72 Day) vẫn ở tools/ielts45, không dùng file này."""
import os
N = int(os.environ.get('KHOA', '4'))
C = {4: dict(slug='ielts-55-day', name='IELTS 5.5–6.0', dir='k4'),
     5: dict(slug='ielts-60-day', name='IELTS 6.0–6.5', dir='k5'),
     6: dict(slug='ielts-65-day', name='IELTS 6.5–7.0', dir='k6'),
     7: dict(slug='ielts-70-day', name='IELTS 7.0–7.5', dir='k7')}[N]
SLUG, NAME, DIR = C['slug'], C['name'], C['dir']

# giọng đọc thêm của hai khóa này: đủ giọng Anh, Úc, New Zealand, Bắc Mỹ
GIONG = {'Sam': 'en-US-AndrewNeural', 'Mia': 'en-AU-NatashaNeural', 'Guide': 'en-AU-WilliamNeural', 'Professor': 'en-US-ChristopherNeural', 'Lecturer': 'en-US-AriaNeural',
         'Caller': 'en-US-EmmaNeural', 'Clerk': 'en-NZ-MollyNeural', 'Host': 'en-GB-OliverNeural', 'Jack': 'en-US-GuyNeural', 'Oliver': 'en-US-GuyNeural', 'Zoe': 'en-US-JennyNeural', 'Leo': 'en-AU-WilliamNeural',
         'Kate': 'en-AU-NatashaNeural', 'Owner': 'en-GB-HollieNeural', 'Officer': 'en-NZ-MitchellNeural', 'Ella': 'en-GB-HollieNeural', 'Omar': 'en-GB-OliverNeural'}
CU = 'Marco Woman Man Teacher Student Captain Ada Announcer Anna Daniel Ben Lena Mai Tom Mrs Green Reporter Rosa Nam Lucy Lily'.replace('Mrs Green', 'Mrs_Green').split()
CO_GIONG = {x.replace('_', ' ') for x in CU} | set(GIONG) | {'Mrs Carver', 'Presenter', 'Nina'}
