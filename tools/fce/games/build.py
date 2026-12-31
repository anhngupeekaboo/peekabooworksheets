import base64,os,sys
H=os.path.dirname(os.path.abspath(__file__));R=os.path.join(H,'../../..')
u=lambda p:'data:image/png;base64,'+base64.b64encode(open(os.path.join(R,p),'rb').read()).decode()
s=open(H+'/page.html',encoding='utf-8').read().replace('{{DATA}}',open(H+'/part1.js',encoding='utf-8').read()).replace('{{LOGO}}',u('assets/home/logo.png'))
for b in 'fce flash quiz idea write read cheer cute'.split(): s=s.replace('{{'+b+'}}',u(f'theme/boo/{b}.png'))
os.makedirs(sys.argv[1],exist_ok=True);open(sys.argv[1]+'/index.html','w',encoding='utf-8').write(s);print(len(s))
