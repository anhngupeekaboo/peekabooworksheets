"""Vẽ các hình SVG cố định: đồ để tô màu (hat, jumper, belt, sock, shirt) và phòng học."""
import os
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../img/')
C = {'none':'#ffffff','red':'#ef3e3e','blue':'#2f7df6','yellow':'#ffd21f','green':'#27b355','pink':'#ff86b8','orange':'#ff8f1f','purple':'#9a55e0','black':'#3b3b45','brown':'#99602f'}
S = {
 'hat': '<path d="M85 205Q85 70 180 70t95 135z" {f}/><path d="M85 175h190l4 32H81z" fill="#fff"/><path d="M25 215q155-50 310 0 5 45-155 45T25 215z" {f}/>',
 'jumper': '<path d="m125 55-75 40-35 170 52 12 25-95v138h176V182l25 95 52-12-35-170-75-40q-55 35-110 0z" {f}/><path d="M92 288h176M125 55q55 35 110 0" fill="none"/><path d="M92 185h176M92 215h176" fill="none" stroke-dasharray="14 14"/>',
 'belt': '<rect x="10" y="140" width="340" height="76" rx="14" {f}/><rect x="60" y="118" width="100" height="120" rx="14" fill="#ffe9a8"/><rect x="84" y="146" width="52" height="64" rx="6" {f}/><path d="M110 178h60" stroke-width="12"/><g fill="#fff" stroke-width="5"><circle cx="215" cy="178" r="8"/><circle cx="255" cy="178" r="8"/><circle cx="295" cy="178" r="8"/></g>',
 'sock': '<path d="M120 30h120v155l75 70q30 45-15 70-35 20-70-10l-95-85q-15-15-15-40z" {f}/><path d="M120 30h120v48H120z" fill="#fff"/><path d="M150 38v32M180 38v32M210 38v32" stroke-width="6"/>',
 'shirt': '<path d="m120 45-85 45-22 100 50 14 25-40v160h184V164l25 40 50-14-22-100-85-45-60 45z" {f}/><path d="m120 45 60 45 60-45-18-14h-84z" fill="#fff"/><path d="M180 92v230" fill="none"/><g fill="#fff" stroke-width="5"><circle cx="198" cy="140" r="7"/><circle cx="198" cy="200" r="7"/><circle cx="198" cy="260" r="7"/></g>',
}
for n, b in S.items():
    for c, h in C.items():
        open(O + f'{n}-{c}.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360"><g stroke="#2b2b45" stroke-width="10" stroke-linejoin="round" stroke-linecap="round">{b.replace("{f}", chr(102)+"ill=" + chr(34) + h + chr(34))}</g></svg>')
open(O + 'lop-hoc.svg', 'w').write('''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><path fill="#fff3d6" d="M0 0h800v400H0z"/><path fill="#f3cf9d" d="M0 400h800v200H0z"/><path d="M0 400h800" stroke="#d9a868" stroke-width="8"/><g stroke="#2b2b45" stroke-width="6" stroke-linejoin="round"><rect x="250" y="30" width="330" height="100" rx="10" fill="#3f8f6b"/><path d="M285 75h110M285 98h70" stroke="#fff" stroke-width="7" stroke-linecap="round"/><rect x="640" y="35" width="125" height="120" rx="8" fill="#bfe6ff"/><path d="M702 35v120M640 95h125"/><rect x="20" y="222" width="340" height="16" rx="5" fill="#e2a45c"/><rect x="620" y="250" width="130" height="16" rx="5" fill="#e2a45c"/><path d="M310 385v150M640 385v150" stroke-width="22"/><path d="M310 385v148M640 385v148" stroke="#c98545" stroke-width="11"/><rect x="265" y="358" width="420" height="30" rx="8" fill="#e2a45c"/></g></svg>''')
