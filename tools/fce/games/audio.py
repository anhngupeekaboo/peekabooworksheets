import asyncio,os,sys,subprocess,certifi
certifi.where=lambda:os.path.expanduser('~/.ccr/ca-bundle.crt')
import edge_tts
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import listening3 as L
V={'W':'en-GB-SoniaNeural','M':'en-GB-RyanNeural','G':'en-GB-LibbyNeural','B':'en-GB-ThomasNeural','I':'en-IE-ConnorNeural'}
def clips():
    yield from ((f'b{i}',v,t) for i,(v,_,t) in enumerate(L.BINGO))
    for r,(_,x) in enumerate(L.MATCH): yield from ((f'm{r}{i}',v,t) for i,(v,_,t) in enumerate(x))
    yield from ((f'x{i}',e[0],e[1]) for i,e in enumerate(L.EXTRA))
    yield from ((f's{i}',s[0],' '.join(s[6])) for i,s in enumerate(L.SPK))
async def main(out):
    os.makedirs(out,exist_ok=True);sem=asyncio.Semaphore(6)
    async def one(n,v,t):
        async with sem:
            for k in range(3):
                try: await edge_tts.Communicate(t.replace('’',"'"),V[v],rate='-5%').save(f'{out}/{n}.raw');break
                except Exception:
                    if k==2: raise
                    await asyncio.sleep(1)
        subprocess.run(['ffmpeg','-v','error','-y','-f','mp3','-i',f'{out}/{n}.raw','-ar','24000','-ac','1','-b:a','32k','-map_metadata','-1','-f','mp3',f'{out}/{n}.mp3'],check=True);os.remove(f'{out}/{n}.raw')
    await asyncio.gather(*(one(*c) for c in clips()))
if __name__=='__main__': asyncio.run(main(sys.argv[1]))
