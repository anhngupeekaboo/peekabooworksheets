import base64,json,os,sys
H=os.path.dirname(os.path.abspath(__file__));R=os.path.join(H,'../../..');sys.path.insert(0,H)
rd=lambda f:open(os.path.join(H,f),encoding='utf-8').read()
b64=lambda p,m:f'data:{m};base64,'+base64.b64encode(open(p,'rb').read()).decode()
def build(part,out,audio=None):
    if part=='p1':
        t,h='FCE Part 1: 3 games and 2 worksheets','Reading and Use of English Part 1';data,more=rd('part1.js'),''
        d='Practice page for B2 First Reading and Use of English Part 1. It has three word games, Bubble Pop, Sentence Auction and Word Detective, for one player or two teams, and two worksheets with explanations.'
    else:
        import listening3 as L
        t,h='FCE Listening Part 3: 3 games and 2 worksheets','Listening Part 3'
        d='Practice page for B2 First Listening Part 3, multiple matching. It has three listening games, Idea Bingo, Speaker Match and Extra Letters, and two worksheets with recordings, scripts and explanations.'
        D=dict(bingo=[[x[1],x[2]] for x in L.BINGO],match=[[a,[[y[1],y[2]] for y in b]] for a,b in L.MATCH],extra=[[x[1],x[2],x[3]] for x in L.EXTRA],opts=L.OPTS,spk=[[s[1],s[2],s[3],s[4],s[5],s[6]] for s in L.SPK])
        A={f[:-4]:b64(os.path.join(audio,f),'audio/mpeg') for f in sorted(os.listdir(audio)) if f.endswith('.mp3')}
        data='const DATA='+json.dumps(D,ensure_ascii=False)+';\nconst A='+json.dumps(A)+';';more=rd('l3.js')
    s=rd('page.html')
    for k,v in dict(DATA=data,MORE=more,PART=part,TITLE=t,H1=h,SEARCH=d,LOGO=b64(R+'/assets/home/logo.png','image/png')).items(): s=s.replace('{{'+k+'}}',v)
    for b in 'fce flash quiz idea write read cheer cute listen match'.split(): s=s.replace("'{{"+b+"}}'","'"+b64(f'{R}/theme/boo/{b}.png','image/png')+"'").replace('"{{'+b+'}}"','"'+b64(f'{R}/theme/boo/{b}.png','image/png')+'"')
    os.makedirs(out,exist_ok=True);open(out+'/index.html','w',encoding='utf-8').write(s);print(part,len(s))
if __name__=='__main__': build(*sys.argv[1:])
