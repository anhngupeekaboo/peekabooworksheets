"""Listening Part 3: lời thoại cho 3 game và 2 worksheets. Mỗi clip một giọng."""
BINGO=[('B','feeling nervous','My heart was beating so fast before I went on stage. I kept thinking I’d forget my lines.'),
('G','changing a plan','We were going to have a picnic, but it started pouring with rain, so we went bowling instead.'),
('I','saying sorry','I really shouldn’t have shouted at you yesterday. It was completely my fault.'),
('W','giving advice','If I were you, I’d talk to your teacher about it. She’s usually very helpful.'),
('M','making a complaint','I’ve been waiting for forty minutes, and nobody has even brought us a menu!'),
('G','missing someone','The house feels so quiet since my brother moved to Canada. I still lay the table for four.'),
('B','feeling proud','When they called my sister’s name and she walked up to collect the prize, I couldn’t stop smiling.'),
('W','refusing an invitation','That’s so kind of you, but I’m afraid I’ve already got something on this Saturday.'),
('I','learning a lesson','I left everything until the last night, and I’ll never do that again.')]
MATCH=[('My neighbours',[('W','They are like relatives to me.','They’ve lived next door since before I was born, so they’re practically family.'),
('B','I hardly know them.','We say hello on the stairs, but I couldn’t even tell you their names.'),
('G','They helped us when we had a problem.','When our car broke down, Mr Hill drove us all the way to the airport at four in the morning.'),
('I','They make too much noise.','It’s the drums I can’t stand. Every evening, just as I sit down to study!')]),
('My hobby',[('G','A relative got me interested in it.','My grandad gave me his old camera when I was nine, and that’s how it all began.'),
('M','I earn some money from it.','I’ve sold eleven of my paintings online, so now I can pay for my own materials.'),
('B','I haven’t got time for it at the moment.','I used to train four times a week, but with exams coming up, I’ve had to stop for a while.'),
('W','I enjoy the company most.','What I love most isn’t the climbing itself. It’s the jokes and the food we share afterwards.')])]
EXTRA=[('G','When my best friend suggested joining the choir, I said no at first, because I’ve never thought of myself as a singer. In the end, I went along just to keep her company. Now I’m the one who never misses a practice, and she’s given up!',
 ['I became keener on it than my friend.','I have always wanted to sing.','I stopped going to practice.','I joined in order to meet new people.'],
 ['','“I’ve never thought of myself as a singer.”','It was her friend who gave up.','She went “just to keep her company.”']),
('I','Everybody told me the festival would be too expensive, and the tickets weren’t cheap. But I’d saved up, so that wasn’t a problem. What I wasn’t ready for was the mud! I ruined my favourite trainers, and I had to borrow boots from a stranger.',
 ['I was not prepared for the conditions.','I couldn’t afford the ticket.','I lost something I had borrowed.','I went with a group of strangers.'],
 ['','He had “saved up, so that wasn’t a problem.”','He borrowed boots, but he doesn’t say he lost them.','He borrowed boots from one stranger.']),
('B','Our street party is usually organised by Mrs Khan, but she was away this year. My dad offered to do it, and he forgot to ask the council to close the road! So we moved everything into our garden. It was a bit of a squeeze, but people said it was the best one yet.',
 ['The event went well in spite of a problem.','I organised the event myself.','The event was cancelled.','Fewer people came than usual.'],
 ['','His dad organised it.','They moved it into the garden.','“A bit of a squeeze” means it was crowded.']),
('W','I’d been looking forward to the trip for weeks, and the museum itself was fine. But we only had an hour there, because the coach got stuck in traffic. I’d just found the room with the dinosaurs when the teacher said it was time to go.',
 ['I would have liked to stay longer.','I found the museum boring.','I got lost in the museum.','I didn’t want to go on the trip.'],
 ['','“The museum itself was fine.”','She found the dinosaur room. She wasn’t lost.','She had been “looking forward to the trip for weeks.”'])]
OPTS=['We didn’t like each other at first.','We live far away from each other.','My friend helped me to become more confident.','We have very different personalities.','My friend and I had a serious argument.','My friend taught me a useful skill.','We met through our parents.','My friend always tells me the truth.']
# (giọng, đáp án, câu nào là chứng cứ, câu bẫy, chữ cái của bẫy, vì sao, các câu)
SPK=[('B','A',[0],2,'D','He first thought Jack was arrogant.',['Jack sat next to me on my first day at secondary school, and I thought he was really arrogant.','He didn’t say a word to me all morning!','It turned out that he was just shy.','A week later, we were put in the same football team, and we’ve been friends ever since.']),
('G','D',[1,2],3,'E','She is quiet and organised. Mia is loud and never plans.',['People are always surprised that Mia and I get on so well.','She’s the loudest person in any room, while I’d rather sit in a corner with a book.','She never plans anything, and I write lists for everything.','We hardly ever argue, though.','I suppose we balance each other.']),
('W','H',[2,4],3,'E','Ben says what he really thinks, good or bad.',['If I ask most of my friends about my drawings, they say they’re lovely.','Not Ben!','He’ll tell me the hands look strange or the colours are wrong.','It can hurt a bit, but we’ve never fallen out over it.','When he says something is good, I know he really means it.']),
('G','B',[1,2],0,'G','Sofia moved to Spain, a three-hour flight away.',['Sofia and I met in the playground when we were four, long before our parents knew each other.','Two years ago, her family moved to Spain, which is a three-hour flight away.','We can’t see each other very often, but we talk online every Sunday.','In some ways, we’re closer than before.']),
('I','C',[5],3,'F','He hated speaking in public. Now he enjoys it.',['I used to hate speaking in front of people.','My voice shook, and I forgot everything.','Then Amir made me join the drama club with him.','He didn’t teach me any tricks.','He just sat in the front row and smiled.','Last month I gave a talk to two hundred people, and I actually enjoyed it!'])]
