"""Thẻ chuyển từ Wordwall (OW.flash): tách từ, loại từ, định nghĩa tiếng Anh và nghĩa tiếng Việt vốn viết chung một dòng.
MV_OW: định nghĩa viết lại ngắn và dễ hơn cho trình độ Movers."""
import re, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

VI = re.compile(r'[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]', re.I)
MV_OW={ # GRF Movers A: dinh nghia cho dung trinh do A1
'bus':'A big car that carries lots of people','boat':'You travel on water in this','lizard':'A small animal with four legs and a long tail','bike':'It has two wheels and you ride it','film':'A story that you watch at the cinema or on TV',
'machine':'A thing that does a job for people, like a washing machine','treasure':'Gold, money and other things that pirates look for','guitar':'You play music on this with your fingers','bottle':'You put water or juice in this',
'rainbow':'Lots of colours in the sky after rain','circus':'A show with clowns and people who do exciting things','story':'You read this in a book, or someone tells it to you','river':'A long line of water that goes to the sea',
'page':'One side of the paper in a book','balcony':'A small place outside an upstairs window where you can sit or stand','back':'The part of your body behind your stomach','kangaroo':'A big animal from Australia with strong legs. It can jump well',
'pasta':'Food like spaghetti. People eat it with sauce','roof':'The top part of a house, outside','patient':'A person who is ill and sees a doctor or a nurse','wear':'To have clothes on your body','in front of':'Not behind; before someone or something',
'read':'To look at words and understand them','give':'To put something in another person’s hand so they can have it','eat':'To put food in your mouth','tennis':'Two or four people hit a ball over a net in this game','sail a boat':'To move on the water in a boat',
'listen to music / a cd':'To hear songs that you like','look at a website on the internet':'To read things online','town':'A place where people live and work. It is smaller than a city','town centre':'The middle part of a town','playground':'A place outside where children play',
'funfair':'A place with rides and games where people have fun','square':'An open place in the middle of a town','supermarket':'A big shop where you buy food and things for your home','sports centre':'A place where people go to do sports',
'badminton':'A game that you play with rackets. You hit a small light thing over a net','mouse':'A very small animal with a long tail. Cats like to catch it','cupboard':'You put plates, cups or food in this. It has doors','glass':'You drink water or juice from this',
'egg':'A chicken makes this and we eat it','headphones':'You wear these on your ears to listen to music','strong':'A strong person can carry heavy things','ground':'The part of the world that we walk on, outside','shell':'The hard part on the outside of a snail or a sea animal',
'driver':'A person who drives a car, a bus or a train','coat':'You wear this over your clothes when it is cold','green':'The colour of grass and leaves','tree':'A very tall plant. Birds live in it','trousers':'You wear these on your legs',
'long':'Not short','tall':'Not short. A giraffe is very …','good at':'When you can do something well','bad at':'When you can’t do something well','careful':'When you think about what you do, so you don’t fall or get hurt','break one\'s leg':'To hurt your leg very badly, so you can’t walk on it',
'toothpaste':'You put this on your toothbrush to clean your teeth','towel':'You use this to make your body dry','plant':'A green living thing that grows in the ground or in a pot','map':'A picture that shows where roads, rivers and towns are',
'cage':'A home with bars for a bird or an animal','mat':'A small thing that you put on the floor and stand on','window':'You can look outside through this','market':'A place, often outside, where people buy and sell things','ticket':'A small piece of paper. You buy it to go on a train or to see a film',
'lift':'You go up and down a building in this','holiday':'A time when you don’t go to school or work','which':'We use this word to say more about a thing or an animal','who':'We use this word to say more about a person','where':'We use this word to say more about a place',
'red':'The colour of strawberries and tomatoes','headache':'When your head hurts','toothache':'When one of your teeth hurts','basketball':'In this game, players throw a ball into a high net','table tennis':'You play this game on a table with small bats and a small ball','plant~trồng':'To put a flower or a tree in the ground so it can grow',
'station':'A place where trains stop and people get on or off','swim':'To move in water with your arms and legs','skirt':'Girls and women wear this. It is not a dress and not trousers','sleep':'To close your eyes and rest at night','roller skates':'Boots with small wheels under them','shorter':'Not as tall or not as long as another person or thing','the shortest':'Not as tall or as long as all the others',
'purple':'You make this colour with red and blue','blanket':'Something warm that you put on your bed','biggest':'Bigger than all the others','drawing':'A picture that you make with a pencil or a pen'}
KEEP=re.compile(r"^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|T-shirt|CD|PE)")
POS={'n':'noun','v':'verb','adj':'adjective','adv':'adverb','phr':'phrase','prep':'preposition','np':'noun phrase','vp':'verb phrase','n. phr':'noun phrase','n. pl.':'plural noun','adj/adv':'adjective / adverb','adj./adv.':'adjective / adverb','adj. phrase':'phrase','v phrase':'phrase','adv. phr':'phrase','adv./prep.':'adverb / preposition','pv':'phrasal verb','phr. v':'phrasal verb','exp':'expression'}

def split(w, b):
    m=re.match(r'^(.*?)\s*\((n|v|adj|adv|adv\. phr|phr|prep|phr\. ?v|n\. phr|v\. phr|np|[a-z. /]{1,14})\.?\)\s*$',w)
    pos=''
    if m: w,pos=m[1],m[2]
    d=vi=None
    cand=[]
    for s in (r'\s+[—–|/-]+\s+',r'\s*;\s+',r'\s*—\s*',r'\s*\|\s*',r'\s*\n\s*',r'\.\s+',r'\s*:\s+',r'\s*,\s+'):
        for x in re.finditer(s,b):
            l,r=b[:x.start()].strip(),b[x.end():].strip()
            if l and r and bool(VI.search(l))!=bool(VI.search(r)):cand.append((l,r))
        if cand:break
    p=re.match(r'^(.*?)\s*\((.*)\)\.?$',b,re.S)
    if p and VI.search(p[2]) and not VI.search(p[1]):d,vi=p[1],p[2]
    elif cand:
        l,r=cand[0]
        d,vi=(l,r) if VI.search(r) else (cand[-1][1],cand[-1][0])

    if not (d and vi):  # nghĩa Việt không có dấu (Len, Dao, Vé…)
        p = re.match(r'^(.*?)\s*\(([^()]*)\)$', b)
        if p: d, vi = p[1], p[2]
        else:
            x = re.split(r'\s+[—–|-]\s+', b, maxsplit=1); d, vi = x if not x[0].startswith('va-li') else x[::-1]
    return w, pos, d.strip(), vi.strip()

def clean(f, w, b):
    from apply import key
    movers = 'grf-movers' in f
    w, p, d, vi = split(w.strip(), b)
    if p=='at someone':w,p='wave at someone',''
    m=re.match(r'^(.*?) \((n\., U|relative \w+)\)$',w)
    if m:w=m[1];p='noun' if 'U' in m[2] else m[2]
    if w=="(don’t) like" or w.startswith('(don'):
        w,p,d,vi="(don’t) like",'v','to enjoy, or not enjoy, something','(Không) thích'
    if w=='quarter to five':vi='Bốn giờ bốn mươi lăm (4:45), năm giờ kém mười lăm'
    if w=='weather' and 'không đếm' in vi:vi='Thời tiết'
    if w=='indoor':vi='Trong nhà'
    if w=='mountain':d=d.split(', often used')[0]
    if w=='Yoghurt (Yogurt)':w='yoghurt'
    m=re.match(r'^(draw|concert|instrument|computer games|sports|read|tent|film|song): (.*)$',d)
    if m:d={'draw pictures':'to make pictures with a pencil or a pen','go to concerts':'to go and listen to music and singing at a show','play an instrument':'to make music with an instrument, for example a piano or a violin','play computer games':'to play games on your computer','play sports':'to do games and activities such as football, tennis and swimming','read books':'to look at the words in books and understand what they mean','sleep in a tent':'to sleep in a small shelter made of cloth when you are camping','watch films':'to watch stories shown in moving pictures at a cinema or on television','listen to songs':'to hear pieces of music with words that someone sings'}[w]
    if w[0].isupper() and not KEEP.match(w):w=w[0].lower()+w[1:]
    if movers:
        k=key(w);kk=k+'~trồng' if k=='plant' and 'rồng' in vi and p.startswith('v') else k
        if kk in MV_OW:d=MV_OW[kk]
    d=d[0].upper()+d[1:] if movers else d[0].lower()+d[1:]
    vi=vi[0].lower()+vi[1:] if not re.match('Chủ nhật|TV',vi) else vi
    return dict(w=w,p=POS.get(p,p),d=d,vi=vi)
