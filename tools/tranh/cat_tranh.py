"""Cắt một tờ tranh lưới thành từng tranh vuông cho grf/pics.
Dùng: python3 tools/tranh/cat_tranh.py to.png COTxHANG ten1 ten2 ... ('-' để bỏ ô). Tờ tranh nằm sát mép trên file."""
import sys,os
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB');C,R=map(int,sys.argv[2].split('x'));names=sys.argv[3:]
asp=float(os.environ.get('ASP','0')) or {(3,2):1.5,(4,3):4/3}[(C,R)]
w=im.width;h=min(im.height,int(w/asp));out=os.path.join(os.path.dirname(__file__),'../../grf/pics')
g=im.crop((0,0,w,h)).convert('L').point(lambda v:0 if v>235 else 1)
def cut(mid,span,axis,lo,hi):
    best=None
    for p in range(int(mid-span),int(mid+span),3):
        s=sum(g.crop((p,lo,p+4,hi) if axis=='x' else (lo,p,hi,p+4)).histogram()[1:]);k=(s,abs(p-mid))
        if best is None or k<best[0]:best=(k,p+2)
    if best[0][0]:print('! nét vẽ chạm đường cắt',axis,best)
    return best[1]
ys=[0]+[cut(h*r/R,h/R*.22,'y',0,w) for r in range(1,R)]+[h]
for r in range(R):
    lo,hi=ys[r],ys[r+1];xs=[0]+[cut(w*c/C,w/C*.22,'x',lo,hi) for c in range(1,C)]+[w]
    for c in range(C):
        n=names[r*C+c]
        if n=='-':continue
        cell=im.crop((xs[c],lo,xs[c+1],hi));p=cell.crop(cell.convert('L').point(lambda v:0 if v>238 else 255).getbbox())
        S=max(p.size)+int(max(p.size)*.06);cv=Image.new('RGB',(S,S),'white');cv.paste(p,((S-p.width)//2,(S-p.height)//2))
        cv.point(lambda v:255 if v>=246 else v).resize((480,480),Image.LANCZOS).save(f'{out}/{n}.webp',quality=80,method=6)
