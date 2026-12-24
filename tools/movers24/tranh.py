"""Tranh cho bài lộ trình 24 buổi. Tranh vẽ nằm ở grf/pics/<tên>.webp và luôn được ưu tiên.
EMO: biểu tượng dùng tạm khi chưa có tranh vẽ. Chỉ ghi từ mà biểu tượng nhìn vào là đoán đúng từ (không dùng hươu cao cổ cho "neck").
WORD: từ trong câu -> tên tranh."""
_E = '''scarf 1f9e3;helmet 26d1-fe0f;swimsuit 1fa71;boots 1f97e;cheese 1f9c0;pasta 1f35d;pancake 1f95e;salad 1f957;sandwich 1f96a;soup 1f372;vegetables 1f955;doctor 1f9d1-200d-2695-fe0f;medicine 1f48a
teacher 1f9d1-200d-1f3eb;hospital 1f3e5;farmer 1f9d1-200d-1f33e;clown 1f921;beach 1f3d6-fe0f;forest 1f333;island 1f3dd-fe0f;mountain 26f0-fe0f;star 1f31f;moon 1f319;rainbow 1f308;snow 2744-fe0f;sunny 2600-fe0f;cloudy 26c5
cold 1f927;headache 1f915;angry 1f620;afraid 1f628;bored 1f612;excited 1f929;surprised 1f632;tired 1f634;sail 26f5;dance 1f483;skate 26f8-fe0f;tooth 1f9b7;beard 1f9d4;coat 1f9e5;go-shopping 1f6cd-fe0f;walk-the-dog 1f415
listen-to-music 1f3a7;get-up 23f0;have-a-shower 1f6bf;go-to-bed 1f634;curly 1f9d1-200d-1f9b1;temperature 1f321-fe0f;pizza 1f355;milk 1f95b;juice 1f9c3;letter 2709-fe0f;snowman 2603-fe0f;bus-x 1f68c;train 1f686;basketball 1f3c0;tennis 1f3be
football 26bd;umbrella-rain 2614;rain 1f327-fe0f;present 1f381;camera 1f4f7;map 1f5fa-fe0f;burger 1f354;plane 2708-fe0f;market 1f3ea;hot 1f321-fe0f;leaf 1f342;parents 1f46a'''
import os
_I = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'theme', 'fc', 'i')
EMO = {}
for _x in _E.replace('\n', ';').split(';'):
    _w, _c = _x.rsplit(' ', 1)
    if os.path.exists(f'{_I}/{_c}.webp'): EMO[_w] = _c
_W = '''kitten;bears bear;parrot;rabbit;lion;lions lion;shoes;zoo giraffe;cousins family;family;aunt woman;uncle man;t-shirt;scarf;coat;dress;hat;cake;photos camera;butterfly;boots;pancakes pancake;sweater;park tree;water;bus;letter;vegetables;supermarket
hospital;soup;pasta;dentist;tea;bread;medicine;homework book;film;bike;home house;sharks shark;breakfast eating;keys;slept sleeping;dog;coffee;party cake;tv television;sea beach;holiday beach;dinner eating;pirate;grapes;swim swimming;bread;walk;moon;guitar
room bedroom;grandpa grandfather;grandma grandmother;glasses;book;mountain;ball;pizza;zoo giraffe;sleep sleeping;comics reading;football;car;piano;gymnastics;skating skate;dancing dance;garden;fishing;beach;riding riding-bike;basketball;camping;sailing sail;computer
library bookcase;picnic;map;hands hand;kitchen;fish;milk;window;farm cow;cows cow;picture drawing;swimming;fire;teeth tooth;bed;sandwich;uniform;nurse;helmet;doctor;bag;;playground;read reading;penguins penguin;market;music listen-to-music;spider;spiders spider
school backpack;tennis;baby;sings singing;run running;rides riding-bike;barking dog;cooks cook;cat;eats eating;door;box;tired;chess;jacket;clown;apples apple;juice;present;bath bathroom;puppy;pyjamas;umbrella;ice-cream;kite;apple;whale;farmer;kangaroo;driver;train
sunny;snowing snowman;rainbow;raining rain;sunglasses glasses;leg;foot;feet foot;arm;head;tooth;burgers burger;rain;snake;flowers flower;panda;singing;kitten;monkey;birthday cake;dolphins dolphin;plane;horse;chickens chicken;cook;tea;chocolate;bridge;phone;phoned phone;toy teddy
drawing;ride riding-bike;maths;dogs dog;shop;station train;cinema;baby;hurts;clothes shirt;bird;trees tree;tree;animal;eat eating;drinks;cry;brother boy;sister girl;girl;boy;dad father;mum mother;teacher'''
WORD = {}
for _x in _W.replace('\n', ';').split(';'):
    if _x: _a = _x.split(' '); WORD.setdefault(_a[0], _a[-1])
PEOPLE = set('woman man boy girl father mother grandfather grandmother family baby parents teacher'.split())
