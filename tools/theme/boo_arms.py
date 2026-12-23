# Vẽ lại tay mascot Boo (tay thon từ hai bên thân, bàn tay tròn có ngón cái). Chạy sau boo.py: python3 boo_arms.py <thư mục svg gốc> theme/img
import re,math,glob,sys
src=sys.argv[1]; dst=sys.argv[2]
for f in glob.glob(src+'/boo-*.svg'):
    s=open(f).read(); ARMS=[]
    def rep(m):
        x,y,cx,cy,dx,dy=map(float,re.findall(r'-?\d+(?:\.\d+)?',m.group(1)))
        ex,ey=x+dx,y+dy
        left = x<100
        sx,sy=(45,138) if left else (155,138)
        # nếu tay nằm thấp sát thân thì vai thấp hơn
        if ey>165: sy=146
        mx,my=(sx+ex)/2,(sy+ey)/2
        out=-1 if left else 1
        kx,ky=mx+out*9,my+7
        if ey<sy-10: kx,ky=mx+out*12,my+4   # giơ tay lên
        d=f"M{sx} {sy}Q{kx:.0f} {ky:.0f} {ex:.0f} {ey:.0f}"
        ang=math.degrees(math.atan2(ey-ky,ex-kx))
        # ngón cái: lệch lên trên theo hướng vuông góc
        px,py=-math.sin(math.radians(ang)),math.cos(math.radians(ang))
        if py>0: px,py=-px,-py
        tx,ty=ex+px*7.5-math.cos(math.radians(ang))*1.5,ey+py*7.5-math.sin(math.radians(ang))*1.5
        g=m.group(2)
        ARMS.append(f'<g class="{g}"><path d="{d}" fill="none" stroke="#B8860B" stroke-width="14" stroke-linecap="round"/><path d="{d}" fill="none" stroke="#FBE784" stroke-width="9" stroke-linecap="round"/></g>')
        return (f'<g class="{g}"><ellipse cx="{tx:.1f}" cy="{ty:.1f}" rx="4.4" ry="3.3" transform="rotate({ang-50:.0f} {tx:.1f} {ty:.1f})" fill="#FBE784" stroke="#B8860B" stroke-width="2.4"/>'
                f'<ellipse cx="{ex:.0f}" cy="{ey:.0f}" rx="8.5" ry="7.2" transform="rotate({ang:.0f} {ex:.0f} {ey:.0f})" fill="#FBE784" stroke="#B8860B" stroke-width="2.4"/></g>')
    s2,n=re.subn(r'<g class="([^"]*)"><path d="(M[^"]*)" fill="none" stroke="#B8860B" stroke-width="21"[^>]*/><path d="[^"]*" fill="none" stroke="#FBE784" stroke-width="15"[^>]*/></g>',
                 lambda m: rep(type('M',(object,),{'group':lambda self,i:[None,m.group(2),m.group(1)][i]})()), s)
    i=s2.index('fill="#FBE784"/>')+len('fill="#FBE784"/>')
    s2=s2[:i]+''.join(ARMS)+s2[i:]
    print(f, n)
    open(dst+'/'+f.split('/')[-1],'w').write(s2)
