"""GRF KET A: bài ôn sau Mock Test 4, 5, 6 (Day 7–8, 9–10, 17–18, 19–20, 27–28, 29–30).
VOCAB[đề][phần] = các dòng "từ|loại từ|định nghĩa tiếng Anh|nghĩa tiếng Việt|câu ví dụ"
TITLE[đề][phần] = tên bài hiện trên trang Day;  NOTICE[đề] = 6 mẩu tin của Reading Part 1 (gõ lại, không dùng ảnh chụp)
Lời nghe, bài đọc, câu hỏi, giải thích lấy từ test.json của đề (ngoài kho công khai) lúc dựng trang."""

TITLE = {
    4: {'L1': 'Five short conversations', 'L2': 'School nature trip', 'L3': 'Jazz dance classes', 'L4': 'Five short recordings', 'L5': 'School sports day',
        'R1': 'Notices and messages', 'R2': 'My museum visit', 'R3': 'A fantastic business idea', 'R4': 'The clearest lake in the world',
        'R5': 'An email from Rachel', 'R6': 'An email to Andi', 'R7': 'A story – The treasure map'},
    5: {'L1': 'Five short conversations', 'L2': 'Stadium tour', 'L3': 'A badminton match', 'L4': 'Five short recordings', 'L5': 'Jobs',
        'R1': 'Notices and messages', 'R2': 'Holidays in France', 'R3': 'Bye Bye Plastic Bags', 'R4': 'Philo T. Farnsworth',
        'R5': 'Emails about a hockey match', 'R6': 'An email to Chris', 'R7': 'A story – The concert'},
    6: {'L1': 'Five short conversations', 'L2': 'School walking trip', 'L3': 'A school trip to a museum', 'L4': 'Five short recordings', 'L5': 'School sports teams',
        'R1': 'Notices and messages', 'R2': 'Life on a farm', 'R3': 'A young cheesemaker', 'R4': 'Sally Ride',
        'R5': 'An email from Jason', 'R6': 'An email to Casey', 'R7': 'A story – The letter'},
}

# giọng đọc: N người dẫn, G bé gái, B bé trai, W cô / mẹ / bà, M thầy / bố
VOICE_OF = {'': 'N', 'Girl': 'G', 'Boy': 'B', 'Man': 'M', 'Woman': 'W', 'Dad': 'M', 'Mum': 'W', 'Aunt': 'W', 'Granny': 'W', 'Teacher': 'W',
            'Miriam': 'G', 'Louisa': 'G', 'Kirsty': 'G', 'Gemma': 'G', 'Jeanine': 'G', 'Jessica': 'G', 'Lily': 'G',
            'Zac': 'B', 'Sam': 'B', 'Nathan': 'B', 'Jonathan': 'B', 'Johnny': 'B', 'Carlos': 'B'}
VOICE_FIX = {(6, 'L4', 'Teacher'): 'M'}   # "a teacher talking to his class"

NOTICE = {
    4: ["📌 Bored with computer games?<br>Looking for a different hobby?<br><b>Join us at chess club!</b><br>Fridays @ 16.00 in room 16.",
        "📱 Zoe<br>Have you got an extra T-shirt I can borrow for gym class? I've forgotten mine and it's too late to go back home.<br>Tilda",
        "📌 <b>BREAD ISN'T GOOD FOR DUCKS!</b><br><i>Bird food available at visitor centre<br>£1 per bag</i>",
        "✉️ <small>To: Josh · From: Ms. Wilson</small><br>Josh<br>Sorry to hear you're not well. If you aren't able to play in the big match next week, let me know soon.<br>Ms. Wilson",
        "📱 Mum<br>The 4 p.m. bus is delayed and won't arrive for another hour. If I can't get a lift with anyone, I'll walk home.<br>Eric",
        "✉️ <small>From: Mrs Brown · To: All students · Subject: Theatre trip</small><br>Anyone who's already on the list for this trip but hasn't paid, please give me £15.00 by 3 p.m."],
    5: ["📱 Ben<br>I'll see you at the tennis centre later for our game.<br>Did you say you booked for 5 or 6 o'clock?<br>Martine",
        "📌 <b>New in store!</b><br><b>Great adventure stories for young adults</b><br><b>See ‘Teenage Books’: 1st Floor</b>",
        "📌 <b>ABC Study App</b><br>• Keep details in one place – including date to finish homework<br>• No in-app advertisements<br>• Share work with teachers and classmates",
        "📌 <b>Greenhill Castle</b><br>Guided tour 10 a.m.<br>(not included in ticket price)<br>12 people only",
        "✉️ <small>To: Hockey Team · From: Mr Blake</small><br>If you're not at the stadium at 6 p.m. today for practice, you won't be able to play in Saturday's match.",
        "📱 Lucy<br>Grandma gave me the Race video game for my birthday, but I've already got it. Would you like it? I haven't used it.<br>Daniel"],
    6: ["📌 <b>Learn to draw and paint with this fantastic app!<br>Perfect for beginners – kids or adults<br>First 8 weeks free, then £3 per month</b>",
        "📱 Mark<br>I've got to finish my art project for Mrs Green tonight so I can't go to badminton club. Next week will be fine.<br>Steven",
        "📌 <b>School groups booked on museum tours must wait here while their teachers see receptionist.</b>",
        "📱 Isabel<br>How about swimming at the lake tomorrow morning? Mum can take us. We'll be back before dinner. Ask your mother and ring me.<br>Sue",
        "📱 Patrick<br>I've finished that book I borrowed from you. Do you want me to return it now, or can I lend it to my brother?<br>Henry",
        "✉️ <small>To: Music students · From: Mr Boyd</small><br>Workers will finish painting the music room on Friday after school, so we can have band practice there on Monday."],
}

VOCAB = {4: {}, 5: {}, 6: {}}
VOCAB[4]['L1'] = '''blonde|adj|(of hair) pale yellow in colour|(tóc) vàng hoe|She's standing next to the girl with blonde hair.
engine|noun|the part of a car that makes it move|động cơ|The engine suddenly stopped.
give sb a lift|phrase|to take someone somewhere in your car|cho ai đi nhờ xe|She's giving us a lift to the cinema.
bake|verb|to cook food such as cakes or bread in an oven|nướng (bánh)|People have to bake cakes.
leaf (leaves)|noun|one of the flat green parts of a plant or tree|chiếc lá|There are different types of leaves in the park.
collect|verb|to find things and bring them together|thu thập, sưu tầm|I'll collect the leaves for my biology homework.
channel|noun|a television station|kênh (tivi)|That's a better idea than watching the music channel.'''
VOCAB[4]['L2'] = '''forest|noun|a large area of land covered with trees|rừng|We're going to the forest.
coach|noun|a comfortable bus for long journeys|xe khách|Our coach will leave school at 8:45.
guide|noun|a person who shows a place to visitors|hướng dẫn viên|We'll have a guide.
spell|verb|to say or write the letters of a word in the correct order|đánh vần|I'll spell that: P-I-L-S-E-Y.
popular|adj|liked by a lot of people|được nhiều người thích|The forest was even more popular.
shorts|noun|short trousers that end above the knee|quần đùi, quần soóc|If you wear shorts, you'll be too cold.
area|noun|a part of a town, a country or the world|khu vực|Try to find the horses which live in the area.'''
VOCAB[4]['L3'] = '''term|noun|one of the parts of the school year|học kì|We finish term soon.
advanced|adj|at a high level|trình độ cao|I'm advanced level in modern dance.
experience|noun|what you know because you have done something before|kinh nghiệm|I've got a bit of experience doing hip hop.
bracelet|noun|a piece of jewellery that you wear around your arm|vòng tay|Earrings or bracelets are dangerous.
improve|verb|to get better|tiến bộ, cải thiện|We'll film you to help you improve.
competition|noun|an event in which people try to win|cuộc thi|The school does jazz dance competitions.
take part in|phrase|to do an activity together with other people|tham gia|I'd like to take part in your shows.'''
VOCAB[4]['L4'] = '''in pairs|phrase|in groups of two people|theo cặp|Work in pairs and make a poster.
immediately|adv|now, without waiting|ngay lập tức|Please start immediately.
lend|verb|to give something to someone for a short time|cho mượn|I didn't like the book you lent me.
constantly|adv|all the time, without stopping|liên tục|It rained constantly.
energy|noun|the power that you need to move and be active|năng lượng|I needed lots of energy!
battery|noun|the thing that gives electricity to a phone or a clock|pin|My phone battery ran out.'''
VOCAB[4]['L5'] = '''racket|noun|the thing you hold to hit the ball in tennis or badminton|cái vợt|I've just got a new racket.
instead|adv|in the place of something else|thay vào đó|He's playing hockey instead.
runner|noun|a person who runs, especially in a race|người chạy, vận động viên chạy|He's a good runner.
pool|noun|a place filled with water where people swim|hồ bơi|We will see her in the pool!
volleyball|noun|a game in which two teams hit a ball over a high net with their hands|bóng chuyền|She's playing volleyball today.
glad|adj|happy and pleased about something|vui mừng|I'm glad about that.'''
VOCAB[4]['R1'] = '''variety|noun|many different kinds of something|nhiều loại khác nhau|They like playing a variety of games.
delayed|adj|later than planned|bị hoãn, trễ|The 4 p.m. bus is delayed.
borrow|verb|to take something from someone and give it back later|mượn|Have you got an extra T-shirt I can borrow?
hobby|noun|something that you enjoy doing in your free time|sở thích|Looking for a different hobby?
contact|verb|to phone or write to someone|liên lạc|You must contact me if your health doesn't improve.
space|noun|an empty place that someone can use|chỗ trống|There are a few spaces left on the trip.'''
VOCAB[4]['R2'] = '''directions|noun|information about how to get to a place|chỉ đường|We had to ask for directions.
exhibition|noun|a show of interesting things, for example in a museum|triển lãm|My favourite one was the dinosaur exhibition.
on my own|phrase|alone, without other people|một mình|This was my first visit on my own.
career|noun|a job that you do for a long part of your life|nghề nghiệp|There was an exhibition about an interesting career.
get lost|phrase|to not know where you are or how to find your way|bị lạc đường|We got lost on our way there.
amazed|adj|very surprised|kinh ngạc|I was amazed at how much I enjoyed the exhibitions.'''
VOCAB[4]['R3'] = '''instructions|noun|information that tells you how to do something|hướng dẫn|They found some instructions online.
jewellery|noun|things like rings and necklaces that people wear|đồ trang sức|There was a small toy or a piece of jewellery inside.
price|noun|the amount of money that you pay for something|giá cả|They agreed on a price.
success|noun|something that goes very well|sự thành công|The business is now a big success.
practise|verb|to do something many times so that you get better at it|luyện tập|They practised until their bath bombs were perfect.
local|adj|in the area near where you live|ở địa phương|They took them to a local market.'''
VOCAB[4]['R4'] = '''deep|adj|going a long way down from the top|sâu|The lake is 80 metres deep.
allowed|adj|If you are allowed to do something, you can do it.|được phép|Visitors are not allowed to swim there.
helicopter|noun|an aircraft with long blades on top that go round|trực thăng|It is possible to fly over the lake in a helicopter.
clear|adj|easy to see through|trong (nước)|The lake water is very clear.
bottom|noun|the lowest part of something|đáy|It is possible to see all the way to the bottom.
scientist|noun|a person who studies science|nhà khoa học|Scientists say that the water is very clear.'''
VOCAB[4]['R5'] = '''favourite|adj|liked more than all the others|yêu thích nhất|Seattle was my favourite place.
trip|noun|a journey to a place and back again|chuyến đi|The trip took us a very long time.
nearly|adv|almost, not completely|gần như|It's nearly 2000 km.
agree|verb|to have the same opinion as someone|đồng ý|My family liked Los Angeles best, but I didn't agree.
present|noun|something that you give to someone|món quà|I have a present for you!
chat|noun|a friendly talk|cuộc trò chuyện|Let's meet for a chat soon.'''
VOCAB[4]['R6'] = '''travel|verb|to go from one place to another|di chuyển, đi lại|We can travel there by bus.
explain|verb|to tell someone about something so that they understand it|giải thích|Explain how you will travel there.
cinema|noun|a place where you go to watch films|rạp chiếu phim|Do you want to go to the cinema with me?
cartoon|noun|a film with drawings, not real people|phim hoạt hình|There is a new cartoon film.
actor|noun|a person who acts in films or plays|diễn viên|My favourite actor is in a new film.
Best wishes|phrase|a friendly way to end an email or a letter|thân mến (lời kết thư)|Best wishes, Nam'''
VOCAB[4]['R7'] = '''treasure|noun|gold, silver and other things that are worth a lot of money|kho báu|They looked at a treasure map.
coin|noun|a small round piece of metal money|đồng xu|He found a bag of old coins.
map|noun|a drawing of a place that shows where things are|bản đồ|They found an old map in a box.
hole|noun|an empty space in something|cái lỗ, cái hốc|Tom put his hand into a hole in the tree.
follow|verb|to go where something shows you|đi theo|They followed the map to an old tree.
excited|adj|very happy because something good is happening|hào hứng, phấn khích|They were very excited!'''

VOCAB[5]['L1'] = '''instead|adv|in the place of something else|thay vào đó|So I chose next Saturday instead.
actually|adv|used to say what is really true|thật ra|My birthday's actually on the 20th.
quarter past|phrase|fifteen minutes after the hour|… giờ 15 phút|Our teacher can't get there till quarter past.
book|verb|to buy a ticket or ask for a place before you go|đặt (vé, chỗ)|My dad booked them online.
extra|adj|more than usual|thêm, phụ trội|£2.25 extra? That's a lot.
pick sb up|phrase|to go and get someone, often in a car|đón ai|Who picked him up afterwards?'''
VOCAB[5]['L2'] = '''stadium|noun|a large place where people watch sports matches|sân vận động|We're going inside the stadium.
entrance|noun|the door or gate where you go into a place|lối vào|The café is next to this entrance.
staff|noun|the people who work in a place|nhân viên|Different members of staff wear different T-shirts.
scarf|noun|a piece of clothing that you wear around your neck|khăn quàng|It's a scarf.
exhibition|noun|a show of pictures or other interesting things|cuộc triển lãm|There's a special exhibition where you can see drawings.
mug|noun|a big cup with a handle|cái cốc có quai|You can buy a cap or a mug in the gift shop.'''
VOCAB[5]['L3'] = '''opposite|prep|on the other side of the road from something|đối diện|We get the bus opposite the petrol station.
trainers|noun|shoes that you wear for sport|giày thể thao|What about trainers?
instructions|noun|words that tell you what to do|lời hướng dẫn|His instructions are always clear.
feel sick|phrase|to feel that you want to bring food up from your stomach|buồn nôn, say xe|I feel sick reading on the bus.
petrol station|noun|a place where people buy petrol for their cars|trạm xăng|The shopping centre is opposite the petrol station.
size|noun|how big or small something is|kích cỡ|My brother's the same size as you.'''
VOCAB[5]['L4'] = '''painful|adj|making you feel pain|đau|It's really painful and I can't run.
prize|noun|something that you get when you win|giải thưởng|I won a prize last week.
consider|verb|to think carefully about doing something|cân nhắc|Have you ever considered getting a part in the play?
expensive|adj|costing a lot of money|đắt|I guess it is a bit expensive.
sunglasses|noun|dark glasses that you wear when it is sunny|kính râm|I had to wear sunglasses.
midday|noun|twelve o'clock in the middle of the day|buổi trưa (12 giờ)|She's fetching my brother at midday.'''
VOCAB[5]['L5'] = '''theatre|noun|a building where you go to see plays|nhà hát|He goes to the theatre a lot.
tour guide|noun|a person who shows visitors around a place|hướng dẫn viên du lịch|A tour guide shows people the town.
chef|noun|a person who cooks food in a restaurant or hotel|đầu bếp|A chef makes the meals in a hotel.
dentist|noun|a doctor who looks after people's teeth|nha sĩ|A dentist spends all day looking at people's teeth.
visitor|noun|a person who goes to see a place|du khách|The visitors will learn lots.
look after|phrase|to take care of someone or something|chăm sóc|He's going to help his dad look after all their animals.'''
VOCAB[5]['R1'] = '''advertisement|noun|a picture or film that tells people about something to buy|quảng cáo|There are no in-app advertisements.
guided tour|noun|a visit to a place with a person who tells you about it|chuyến tham quan có hướng dẫn|The guided tour starts at 10 a.m.
included|adj|being part of the price|được bao gồm|The tour is not included in the ticket price.
share|verb|to let other people see or use something of yours|chia sẻ|Share work with teachers and classmates.
practice|noun|a time when you do a sport or activity to get better at it|buổi tập|Be at the stadium at 6 p.m. today for practice.
adventure|noun|an exciting and unusual experience|cuộc phiêu lưu|We have great adventure stories for young adults.'''
VOCAB[5]['R2'] = '''campsite|noun|a place where people stay in tents|khu cắm trại|We spent two weeks at a campsite.
crowded|adj|full of people|đông đúc|The beach was very crowded.
attractive|adj|nice to look at|hấp dẫn, đẹp|We went to an attractive indoor market.
amazed|adj|very surprised|kinh ngạc|My school friends would be amazed!
course|noun|a set of lessons about one subject|khoá học|The best thing we did was a one-day cooking course.
artist|noun|a person who paints or draws pictures|hoạ sĩ, nghệ sĩ|My mum and dad are artists.'''
VOCAB[5]['R3'] = '''rubbish|noun|things that you throw away because you don't want them|rác|The sea brings in rubbish.
allow|verb|to say that someone can do something|cho phép|Plastic bags aren't allowed in Bali anymore.
journalist|noun|a person who writes news stories|nhà báo|Journalists started writing about the group.
tourist|noun|a person who visits a place on holiday|khách du lịch|Bali is very popular with tourists.
plastic|noun|a light, strong material that bags and bottles are made of|nhựa|One of the biggest problems was plastic bags.
island|noun|a piece of land with water all around it|hòn đảo|The sisters live on the island of Bali.'''
VOCAB[5]['R4'] = '''electricity|noun|the power that makes lights and machines work|điện|He was interested in science and electricity.
engineer|noun|a person who plans and builds machines, roads or bridges|kỹ sư|He won a competition for young engineers.
business|noun|a company that makes or sells things|công việc kinh doanh, công ty|He started his own business.
these days|phrase|now, at the present time|ngày nay|He is not very famous these days.
machine|noun|a thing with moving parts that does a job|máy móc|People were working on ideas for a machine to do this.
offer|verb|to say that you will give something to someone|đề nghị (trả, cho)|Another company offered him $1 million.'''
VOCAB[5]['R5'] = '''as soon as possible|phrase|as quickly as you can|càng sớm càng tốt|Please answer as soon as possible.
kind|adj|friendly and helpful to other people|tốt bụng|That's really kind of you.
extra|adj|more than you need or more than usual|thêm, dư ra|We have an extra ticket.
free|adj|not busy|rảnh|He's not free that day.
match|noun|a game between two teams or players|trận đấu|We've got tickets for the hockey match.
let sb know|phrase|to tell someone about something|báo cho ai biết|Let me know as soon as possible.'''
VOCAB[5]['R6'] = '''race|noun|a competition to see who is the fastest|cuộc đua|The cycle race is in City Park.
helmet|noun|a hard hat that keeps your head safe|mũ bảo hiểm|You need to bring your bike and a helmet.
bring|verb|to take something with you to a place|mang theo|What do I need to bring?
begin|verb|to start|bắt đầu|It begins at 9 o'clock in the morning.
snack|noun|a small amount of food that you eat between meals|đồ ăn nhẹ|Please bring a snack because it's a long race!
sports centre|noun|a building where people go to do different sports|trung tâm thể thao|The race is at the sports centre on Green Street.'''
VOCAB[5]['R7'] = '''concert|noun|a show where people play music or sing|buổi hoà nhạc|Two girls went to see a pop concert.
singer|noun|a person who sings|ca sĩ|They went to a concert by their favourite singer.
stage|noun|the place in a theatre or hall where people sing, act or dance|sân khấu|The singer asked the girls to come on the stage.
crowd|noun|a large group of people in one place|đám đông|The crowd shouted and clapped.
invite|verb|to ask someone to do something or go somewhere with you|mời|He invited the girls to sing with him.
nervous|adj|a little afraid or worried|hồi hộp, lo lắng|They were nervous but very happy.'''

VOCAB[6]['L1'] = '''geography|noun|the school subject about countries, mountains, rivers and weather|môn địa lí|I have to do a geography project on deserts.
desert|noun|a very dry place with a lot of sand and very little water|sa mạc|The Sahara is one of the largest deserts.
cafeteria|noun|a place in a school where you buy and eat lunch|căng tin|The cafeteria is serving pasta today.
chemistry|noun|the science subject about what things are made of|môn hoá học|We have a chemistry lesson after lunch.
classmate|noun|a person who is in the same class as you|bạn cùng lớp|I need to call my classmates.
article|noun|a piece of writing in a newspaper or magazine|bài báo|Grandpa gave me a magazine with an article about elephants.
fact|noun|something that is true|sự thật, dữ kiện|The article had some interesting facts.
instead|adv|in the place of something else|thay vào đó|Instead, she wants her friends to do different things.'''
VOCAB[6]['L2'] = '''journey|noun|when you travel from one place to another|chuyến đi, hành trình|The journey to the mountains isn't very long.
national park|noun|a large area of beautiful countryside that is protected|vườn quốc gia|We're going on a walking trip in a national park.
whole|adj|all of something|toàn bộ, cả|For the whole day it's £6.30.
nowhere|adv|not in any place|không có chỗ nào|There's nowhere to buy anything to eat.
noisy|adj|making a lot of sound|ồn ào|It'll be very noisy.
cost|verb|to have a price|có giá, tốn|It will cost £3.50 each to get into the park.'''
VOCAB[6]['L3'] = '''wake up|phrase|to stop sleeping|thức dậy|I woke up late and didn't have time for breakfast.
electricity|noun|the power that makes lights and machines work|điện|I knew that stuff about electricity already.
countryside|noun|land with fields and farms, away from towns|vùng nông thôn|I hope we go to the countryside.
prefer|verb|to like one thing more than another|thích hơn|I'd prefer to see some famous paintings.
castle|noun|a large, strong, old building with high walls|lâu đài|It's more interesting than visiting an old castle.
enough|adj|as much as you need|đủ|I didn't have enough money.'''
VOCAB[6]['L4'] = '''prize|noun|something that you get when you win|giải thưởng|It was given to me as a prize yesterday.
instrument|noun|something that you play to make music, like a guitar|nhạc cụ|The way you hold an instrument is important.
look forward to|phrase|to feel happy because something is going to happen|mong chờ|I'm really looking forward to my holiday.
camp|verb|to sleep in a tent|cắm trại|I'll have to camp in her garden.
compare|verb|to look at two things to see how they are different|so sánh|Work with a partner and compare what you wrote.
discuss|verb|to talk about something with other people|thảo luận|Then we'll discuss things as a class.
mushroom|noun|a small plant with a round top that you can often eat|nấm|It's the perfect time for collecting mushrooms.'''
VOCAB[6]['L5'] = '''team|noun|a group of people who play a sport together|đội|There are many sports teams at school.
racket|noun|the thing you hold to hit the ball in tennis|cái vợt|He's bought a racket and loves using that.
neighbour|noun|a person who lives near you|hàng xóm|Do you know my neighbour, Tina?
race|noun|a competition to see who is the fastest|cuộc đua|She wins lots of races.
join|verb|to become a member of a group or team|tham gia, gia nhập|I joined the football team.
surprised|adj|feeling that something is not what you thought|ngạc nhiên|I was surprised because he's tall enough to play basketball.'''
VOCAB[6]['R1'] = '''beginner|noun|a person who is starting to learn something|người mới bắt đầu|This app is perfect for beginners.
experience|noun|what you know because you have done something before|kinh nghiệm|You don't need experience of computer art.
receptionist|noun|a person who welcomes visitors in a hotel, office or museum|nhân viên lễ tân|Teachers must see the receptionist.
member of staff|phrase|a person who works in a place|nhân viên|Please speak to a member of staff.
immediately|adv|now, without waiting|ngay lập tức|Do you need your book back immediately?
lend|verb|to give something to someone for a short time|cho mượn|Can I lend it to my brother?
borrow|verb|to take something from someone and give it back later|mượn|I've finished the book I borrowed from you.'''
VOCAB[6]['R2'] = '''frightened|adj|afraid|sợ hãi|He was frightened of cows when he was little.
view|noun|what you can see from a place|quang cảnh|You can see beautiful views from every window.
repair|verb|to make something work again|sửa chữa|There are always machines to repair.
time off|phrase|time when you do not have to work|thời gian nghỉ|Farmers never get time off.
mechanic|noun|a person who repairs cars and machines|thợ máy|I'd like to be a mechanic.
feed|verb|to give food to a person or an animal|cho ăn|That's when I feed the chickens.'''
VOCAB[6]['R3'] = '''unusual|adj|different from what is normal|khác thường|Pat has an unusual hobby.
advice|noun|what someone says to help you decide what to do|lời khuyên|She listened to the workers' advice.
produce|verb|to make something|sản xuất, tạo ra|The young cow doesn't produce milk yet.
prize|noun|something that you get when you win|giải thưởng|They won a prize for their cheese.
customer|noun|a person who buys things|khách hàng|It helps customers find out about us.
recipe|noun|instructions that tell you how to cook something|công thức nấu ăn|She wants to post recipes online.
matter|verb|to be important|quan trọng|My studies matter more for now.'''
VOCAB[6]['R4'] = '''advertisement|noun|a notice that tells people about a job or something to buy|quảng cáo|She saw an advertisement in the newspaper.
physics|noun|the science subject about things like light, heat and movement|môn vật lí|She went to university to study physics.
astronaut|noun|a person who travels into space|phi hành gia|Six women were chosen to become astronauts.
especially|adv|more than others|đặc biệt là|She wanted more people, especially girls, to study science.
explore|verb|to travel around a new place to learn about it|khám phá|She wrote books about exploring space.
space|noun|the place far above the Earth where the stars and planets are|vũ trụ|Sally became the first American woman to fly into space.'''
VOCAB[6]['R5'] = '''campsite|noun|a place where people stay in tents|khu cắm trại|We got the best place on the campsite.
coach|noun|a person who teaches a sports team|huấn luyện viên|Tell the football coach I'm away.
tent|noun|a small house made of cloth that you sleep in when you camp|cái lều|My new tent is much better than my old one.
lucky|adj|having good things happen to you|may mắn|I was lucky my new tent stayed dry.
dry|adj|not wet|khô|My tent stayed dry all night.
at the moment|phrase|now|hiện tại, lúc này|I'm away at the moment.'''
VOCAB[6]['R6'] = '''start|verb|to begin|bắt đầu|The art group starts at 10 o'clock in the morning.
bring|verb|to take something with you to a place|mang theo|What do I need to bring?
paint|verb|to make a picture using colours and a brush|vẽ bằng màu|We are going to paint.
cost|verb|to have a price|có giá, tốn|It costs £5.
free|adj|costing no money|miễn phí|The paper is free.
pencil|noun|a thing that you use for writing and drawing|bút chì|You need to bring some pencils.'''
VOCAB[6]['R7'] = '''letter|noun|a message that you write on paper and send to someone|lá thư|Anna wrote a letter to her grandmother.
postbox|noun|a box in the street where you put letters to send them|hòm thư|She walked to the postbox.
post|verb|to send a letter or a card|gửi (thư)|She walked to the postbox and posted it.
armchair|noun|a soft, comfortable chair with sides for your arms|ghế bành|Her grandmother read the letter in her armchair.
envelope|noun|a paper cover that you put a letter in|phong bì|She put the letter in an envelope.
smile|verb|to make a happy face|mỉm cười|When her grandma got the card, she smiled.'''
