"""FCE A: bài 6 Listening của từng cụm bài tập (tools/fce/build_ws.py).
Mỗi cụm một bài nghe tự soạn theo chủ đề của 2 buổi, dùng lại từ và phrasal verbs trên thẻ của cụm đó.
Section A: 4 câu chọn A, B, C nghe cả bài. Section B: nghe từng đoạn, điền từ còn thiếu ([[đáp án|cách viết khác]]).
voices: vai nào đọc giọng nào (bảng VOICE trong build_ws.py). Đổi lời thoại hoặc giọng thì chạy lại: python3 tools/fce/build_ws.py --audio"""

LISTEN = {
    (1, 2): dict(
        title='Three teenagers talk about a festival in their town', kind='Three short talks',
        voices={'Maya': 'G', 'Leo': 'B', 'Sara': 'G2'},
        segs=[
            [['Maya', 'Every summer our town [[celebrates]] the day it was founded. It’s a [[tradition]] that goes back more than a hundred years. This year I was [[involved]] in the dance show. '
                      'The practice was really [[demanding]], but performing in front of the whole community was thrilling. I’m already looking forward to next year.']],
            [['Leo', 'I only [[found out]] about the festival the day before, so I [[turned up]] late and missed the parade. The main square was so [[crowded]] that I couldn’t see the stage. '
                     'In the end I found a quiet spot in the shade and listened to the bands from there. It made me want to [[take up]] the drums.']],
            [['Sara', 'I didn’t perform, but I wanted to [[contribute]] something, so I helped at the food stalls. More than two hundred people [[participated]] this year, '
                      'which is a real [[achievement]] for a small town. For me, the biggest [[advantage]] of the festival is that you meet up with neighbours you hardly ever talk to.']],
        ],
        mcq=[
            ('Who missed part of the festival?', ['Maya', 'Leo', 'Sara'], 1, 'Leo says: “I turned up late and missed the parade.”'),
            ('Who thinks the festival brings local people together?', ['Maya', 'Leo', 'Sara'], 2, 'Sara says: “the biggest advantage of the festival is that you meet up with neighbours you hardly ever talk to.”'),
            ('Who performed in front of an audience?', ['Maya', 'Leo', 'Sara'], 0, 'Maya says: “I was involved in the dance show” and “performing in front of the whole community was thrilling.”'),
            ('Why did Leo listen to the bands from a quiet spot?', ['It was too hot in the main square.', 'He couldn’t see the stage from the square.', 'His friends were already sitting there.'], 1,
             'Leo says: “The main square was so crowded that I couldn’t see the stage.” He doesn’t mention the heat or his friends.'),
        ]),
    (3, 4): dict(
        title='Two friends talk about an argument', kind='A conversation',
        voices={'Ella': 'G', 'Tom': 'B'},
        segs=[
            [['Ella', 'You look upset, Tom. What’s wrong?'],
             ['Tom', 'I’ve [[fallen out with]] Jake. He told the whole class about my exam results, and it made me feel really [[insecure]].'],
             ['Ella', 'That doesn’t sound like Jake. In general, he’s someone you can [[rely on]].']],
            [['Tom', 'I know. We’ve been in the same [[circle]] of friends for years, and I’ve always [[looked up to]] him.'],
             ['Ella', 'Then you should [[talk it over]] with him. If you don’t [[deal with]] it now, the [[consequence]] could be losing a good friend.'],
             ['Tom', 'But what if he just laughs at me?']],
            [['Ella', 'He won’t. Jake has a [[tendency]] to speak before he thinks, but he’s kind by nature.'],
             ['Tom', 'OK. I’ll [[approach]] him at lunch and bring it up.'],
             ['Ella', 'Good. I bet you’ll [[make up with]] him by the end of the day, and you’ll both feel [[relieved]].'],
             ['Tom', 'Thanks, Ella. I feel less anxious already.']],
        ],
        mcq=[
            ('Why is Tom upset with Jake?', ['Jake got better exam results than him.', 'Jake shared something private about him.', 'Jake has left their group of friends.'], 1,
             'Tom says: “He told the whole class about my exam results.”'),
            ('What is Ella’s opinion of Jake?', ['He is usually a reliable person.', 'He often lets his friends down.', 'He never thinks about other people.'], 0,
             'Ella says: “In general, he’s someone you can rely on.”'),
            ('What does Ella warn Tom about?', ['Jake might laugh at him.', 'He might lose a friendship if he does nothing.', 'Their other friends will take sides.'], 1,
             'Ella says: “If you don’t deal with it now, the consequence could be losing a good friend.” It is Tom, not Ella, who worries that Jake might laugh.'),
            ('What does Tom decide to do?', ['speak to Jake at lunchtime', 'wait for Jake to say sorry', 'ask Ella to talk to Jake for him'], 0,
             'Tom says: “I’ll approach him at lunch and bring it up.”'),
        ]),
    (5, 6): dict(
        title='An interview with a teenage explorer', kind='An interview',
        voices={'Interviewer': 'M', 'Amy': 'G'},
        segs=[
            [['Interviewer', 'Amy, you’re only sixteen, but you’ve just walked across a [[remote]] part of Iceland. Where did the idea come from?'],
             ['Amy', 'From my family [[roots]], really. My great-grandfather was an [[explorer]], and I think I [[inherited]] his love of adventure. I’m also very stubborn, which helps!']],
            [['Interviewer', 'How did the trip begin?'],
             ['Amy', 'We [[set out]] in June. Initially, I couldn’t [[keep up with]] the adults in the group, and I lost a lot of [[confidence]].'],
             ['Interviewer', 'So what kept you going?'],
             ['Amy', 'Pure [[determination]]. And our guide was so cheerful that nobody could stay miserable for long.']],
            [['Interviewer', 'Was there a moment when you wanted to stop?'],
             ['Amy', 'Yes, when we [[ran into]] a snowstorm on day five. We stayed in our tents for [[protection]] until it was safe to [[get through]] the valley.'],
             ['Interviewer', 'And what’s next for you?'],
             ['Amy', 'I’d like to give talks in schools. If my story is [[inspiring]] for just one student, I’ll be happy.']],
        ],
        mcq=[
            ('Why did Amy decide to make the journey?', ['She shares a love of adventure with someone in her family.', 'Her school organised the trip for her class.', 'A guide invited her to join his group.'], 0,
             'Amy says: “My great-grandfather was an explorer, and I think I inherited his love of adventure.”'),
            ('How did Amy feel at the beginning of the trip?', ['proud of how fit she was', 'less sure of herself than before', 'bored by the slow pace'], 1,
             'Amy says: “I couldn’t keep up with the adults in the group, and I lost a lot of confidence.”'),
            ('What did the group do during the snowstorm?', ['They carried on walking through the valley.', 'They waited in a safe place.', 'They went back to the start.'], 1,
             'Amy says: “We stayed in our tents for protection until it was safe to get through the valley.”'),
            ('What does Amy hope to do next?', ['cross another country on foot', 'write a book about the trip', 'tell young people about her experience'], 2,
             'Amy says: “I’d like to give talks in schools.”'),
        ]),
    (7, 8): dict(
        title='Four people talk about the places where they live', kind='Four short recordings',
        voices={'Girl': 'G', 'Boy': 'B', 'Presenter': 'W', 'Man': 'M'},
        segs=[
            [['Girl', 'We used to live in a flat near the city centre, but last month we moved to a village on the [[outskirts]]. At first I thought it was in the middle of nowhere. '
                      'It’s actually very [[picturesque]], though, and the neighbours are so friendly that I [[fitted in]] straight away.']],
            [['Boy', 'My cousin lives in a [[rural]] area with a tiny [[population]]. There are no leisure facilities at all, not even a cinema. '
                     'He says the fresh air [[makes up for]] it, but I don’t agree with him. I’d be bored within a week.']],
            [['Presenter', 'And now some local news. The old factory in the [[industrial]] part of town will open again next month as an [[exhibition]] centre. '
                           'It’s a great [[opportunity]] for young artists to show off their work, and entry will be free for students.']],
            [['Man', 'When I was young, this was a quiet [[residential]] street. Now there’s so much traffic that the council has put up [[warning]] signs. '
                     'People need to be more aware of the problem and [[cut down on]] short car journeys. Honestly, most of us could walk.']],
        ],
        mcq=[
            ('You hear a girl talking about her new home. What surprised her?', ['how far it is from the city', 'how small the village is', 'how quickly she felt at home'], 2,
             'The girl says: “the neighbours are so friendly that I fitted in straight away.” She only thought it was in the middle of nowhere “at first”.'),
            ('You hear a boy talking about the place where his cousin lives. What is the boy’s opinion?', ['He envies his cousin’s healthy lifestyle.', 'He would find life there dull.', 'He thinks more people should move there.'], 1,
             'The boy says: “I don’t agree with him. I’d be bored within a week.”'),
            ('You hear part of a local radio programme. What is the news about?', ['a new use for an old building', 'a factory that is closing down', 'a free art course for students'], 0,
             'The presenter says: “The old factory … will open again next month as an exhibition centre.” Only the entry is free for students.'),
            ('You hear a man talking about his street. What does he want people to do?', ['drive more carefully', 'use their cars less often', 'move to a quieter area'], 1,
             'The man says: “People need to … cut down on short car journeys. Honestly, most of us could walk.”'),
        ]),
    (9, 10): dict(
        title='Two friends talk about life in a village', kind='A conversation',
        voices={'Nina': 'G', 'Ben': 'B'},
        segs=[
            [['Nina', 'So this is where you [[grew up]], Ben! It’s such a [[sleepy]] little place.'],
             ['Ben', 'I know. When I was younger, it [[irritated]] me that there was nothing to do. The majority of my friends lived miles away.'],
             ['Nina', 'But you had so much [[freedom]]. In the city, my parents never let me go out alone.']],
            [['Ben', 'That’s true. We used to [[hang out]] by the river all day, and nobody worried about us.'],
             ['Nina', 'It sounds [[magical]]. I’m [[astonished]] that you want to leave.'],
             ['Ben', 'Well, I have to be [[realistic]]. There’s no college here, and the bus to town takes over an hour.']],
            [['Nina', 'Have you told your parents?'],
             ['Ben', 'Yes. It took a while to [[convince]] them, but they listened [[patiently]]. My first [[attempt]] at living alone will be next September.'],
             ['Nina', 'I bet you’ll [[end up]] coming back here one day.'],
             ['Ben', 'Maybe. This place is unique, after all.']],
        ],
        mcq=[
            ('How did Ben feel about the village when he was younger?', ['annoyed that there were so few things to do', 'afraid to go out on his own', 'proud of living somewhere special'], 0,
             'Ben says: “it irritated me that there was nothing to do.”'),
            ('What does Nina say about growing up in the city?', ['She had few friends who lived near her.', 'She had less independence than Ben.', 'She was often bored at home.'], 1,
             'Nina says: “you had so much freedom. In the city, my parents never let me go out alone.”'),
            ('Why does Ben want to leave the village?', ['He has fallen out with his parents.', 'He needs to continue his education.', 'He has always preferred city life.'], 1,
             'Ben says: “There’s no college here, and the bus to town takes over an hour.”'),
            ('What does Nina predict?', ['Ben will return to the village in the future.', 'Ben will find it hard to live alone.', 'Ben’s parents will change their minds.'], 0,
             'Nina says: “I bet you’ll end up coming back here one day.”'),
        ]),
    (11,): dict(
        title='A girl tells the story of her first expedition', kind='A story',
        voices={'': 'G'},
        segs=[
            [['', 'Last year my uncle, who is an [[archaeologist]], invited me to join an [[expedition]] to the [[jungle]] in Mexico. His team was looking for a temple from the ninth [[century]]. '
                  'I thought we would find [[treasure]] on the first day. I soon realised that real life is slower than a film.']],
            [['', 'For a week we found nothing. The heat [[exhausted]] everyone, and the insects never stopped [[bothering]] us. '
                  'One afternoon I walked off alone, and my uncle [[told me off]] in front of the whole team. I was so embarrassed that I nearly [[burst out]] crying.']],
            [['', 'The next morning I [[picked up]] a flat stone near our camp. I didn’t [[recognise|recognize]] the marks on it, but my uncle did. “Look out!” he shouted, because I almost dropped it. '
                  'It was part of the temple wall. I was [[terrified]] that I had damaged it. Luckily, it was fine, and today the stone is in a museum.']],
        ],
        mcq=[
            ('What did the girl expect at the start of the trip?', ['to be bored most of the time', 'to make a discovery very quickly', 'to learn how films are made'], 1,
             'She says: “I thought we would find treasure on the first day.”'),
            ('Why did her uncle tell her off?', ['She went off without the team.', 'She broke some equipment.', 'She complained about the heat.'], 0,
             'She says: “One afternoon I walked off alone, and my uncle told me off in front of the whole team.”'),
            ('How did she find the stone?', ['by following an old map', 'by digging with the team', 'by chance, close to the camp'], 2,
             'She says: “The next morning I picked up a flat stone near our camp.” She didn’t even recognise the marks on it.'),
            ('How did she feel when she almost dropped the stone?', ['afraid that she had broken it', 'proud of what she had found', 'annoyed with her uncle'], 0,
             'She says: “I was terrified that I had damaged it.”'),
        ]),
    (16, 17): dict(
        title='An interview with a young songwriter', kind='An interview',
        voices={'Interviewer': 'M', 'Zoe': 'G'},
        segs=[
            [['Interviewer', 'Zoe, you’re the [[lead singer]] of a school band, and now you’ve written the songs for a school musical. How did you [[get into]] music?'],
             ['Zoe', 'Through my grandmother. She played in an [[orchestra]], so I grew up with [[classical]] music. I only discovered guitars when I was twelve.']],
            [['Interviewer', 'Writing a whole musical is a huge job. What was the hardest part?'],
             ['Zoe', 'The [[lyrics]]. The tunes came easily, but I [[put in]] hours every evening trying to find the right words. '
                     'In the end our drama teacher, who was the [[director]], helped me to [[focus on]] the story instead of clever rhymes.']],
            [['Interviewer', 'And how did the first night go?'],
             ['Zoe', 'The final [[rehearsal]] was a disaster. A microphone broke and half the [[cast]] forgot their lines. But on the night the [[audience]] loved the show, and that’s what matters.'],
             ['Interviewer', 'Do you hope to become a [[professional]] musician?'],
             ['Zoe', 'I’d love to, but I know that only a few people make it. I’ll carry on writing songs whatever happens.']],
        ],
        mcq=[
            ('How did Zoe first become interested in music?', ['through a member of her family', 'through guitar lessons at the age of twelve', 'through joining her school band'], 0,
             'Zoe says: “Through my grandmother. She played in an orchestra, so I grew up with classical music.”'),
            ('What did Zoe find most difficult about writing the musical?', ['composing the tunes', 'writing the words of the songs', 'working with the director'], 1,
             'Zoe says the hardest part was “the lyrics. The tunes came easily, but I put in hours every evening trying to find the right words.”'),
            ('What does Zoe say about the first night?', ['The actors forgot their lines.', 'A technical problem spoiled the show.', 'The people watching enjoyed it.'], 2,
             'The problems happened at the final rehearsal. Zoe says: “on the night the audience loved the show.”'),
            ('How does Zoe feel about her future in music?', ['sure that she will be famous', 'realistic about her chances', 'ready to stop writing songs'], 1,
             'Zoe says: “I know that only a few people make it. I’ll carry on writing songs whatever happens.”'),
        ]),
    (18, 19): dict(
        title='A student reviews a new film on school radio', kind='A talk',
        voices={'': 'B'},
        segs=[
            [['', 'Welcome to Film Club. This week’s [[review]] is about a new [[thriller]] called Night Train. The film [[is based on]] a true story from the 1950s. '
                  'The [[plot]] is simple: a young detective has to find a thief before the train reaches the border.']],
            [['', 'What makes the film special is the main [[character]]. She isn’t a typical [[hero]]. She makes mistakes and has trouble trusting people, so she feels very relatable. '
                  'The [[soundtrack]] is [[outstanding]] too. It builds the tension without ever being too loud.']],
            [['', 'I do have to [[criticise|criticize]] one thing. The [[special effects]] in the final scene look cheap, and that almost [[put me off]]. Don’t [[give up]] on the film, though. '
                  'The last ten minutes are full of twists and turns, and the acting is exceptional. I’d give it four stars out of five. If you enjoy clever detective stories, don’t miss it.']],
        ],
        mcq=[
            ('What does the speaker say about the story of Night Train?', ['It is difficult to follow.', 'It takes place in several countries.', 'It comes from real events.'], 2,
             'He says: “The film is based on a true story from the 1950s.” He also says the plot is simple.'),
            ('Why does the speaker like the main character?', ['She seems like a real person.', 'She is braver than most heroes.', 'She trusts everybody she meets.'], 0,
             'He says: “She makes mistakes and has trouble trusting people, so she feels very relatable.”'),
            ('What does the speaker criticise?', ['The music is too loud.', 'Some of the visual effects are poor.', 'The acting is weak in the last scene.'], 1,
             'He says: “The special effects in the final scene look cheap.” The soundtrack is never too loud and the acting is exceptional.'),
            ('What is the speaker’s overall opinion of the film?', ['It is good in spite of one weakness.', 'It is not worth watching to the end.', 'It is the best film of the year.'], 0,
             'He criticises only the special effects, tells listeners not to give up on the film and gives it “four stars out of five”.'),
        ]),
    (20, 21): dict(
        title='A brother and sister talk about TV and a school concert', kind='A conversation',
        voices={'Dan': 'B', 'Lily': 'G'},
        segs=[
            [['Dan', 'What are you watching, Lily? Not that [[soap opera]] again!'],
             ['Lily', 'It’s better than your reality TV show. That’s so [[predictable]]. You always know who’s going to win.'],
             ['Dan', 'At least it’s [[entertaining]]. Anyway, tonight I’d rather watch the film with [[subtitles]] that Mum recorded.']],
            [['Lily', 'The Korean one? I saw it at the cinema. It’s really [[gripping]], and the ending is so [[moving]] that half the audience was crying.'],
             ['Dan', 'Don’t tell me what happens! By the way, are you still singing in the [[choir]] concert on Friday?'],
             ['Lily', 'Yes, I’ve got a [[duet]] with Marco. I’m so nervous.']],
            [['Dan', 'You’ll be fine. What are you singing?'],
             ['Lily', 'A [[cover version]] of an old pop song. The [[tune]] is really [[catchy]], but the harmony is hard to [[work out]].'],
             ['Dan', 'Just don’t knock over the microphone like last year!'],
             ['Lily', 'Very funny. If I forget the words, I’ll just whistle.']],
        ],
        mcq=[
            ('What does Lily think of Dan’s favourite programme?', ['You can easily guess what will happen.', 'It is funnier than her soap opera.', 'It goes on for too long.'], 0,
             'Lily says: “That’s so predictable. You always know who’s going to win.”'),
            ('What does Lily say about the Korean film?', ['It is hard to follow without subtitles.', 'The end made people emotional.', 'She watched it at home with her mum.'], 1,
             'Lily says: “the ending is so moving that half the audience was crying.” She saw it at the cinema.'),
            ('How does Lily feel about the concert on Friday?', ['anxious about performing', 'confident about her singing', 'bored with the practice'], 0,
             'Lily says: “I’ve got a duet with Marco. I’m so nervous.”'),
            ('What does Lily find difficult about the song?', ['learning the main melody', 'remembering all the words', 'fitting the two voices together'], 2,
             'Lily says: “The tune is really catchy, but the harmony is hard to work out.” Harmony is the way two voices sound together.'),
        ]),
    (22, 23): dict(
        title='A girl phones her dad from the airport', kind='A phone call',
        voices={'Dad': 'M', 'Katie': 'G'},
        segs=[
            [['Dad', 'Hi, Katie! Are you at the airport yet?'],
             ['Katie', 'Yes, we [[set off]] at five to avoid the [[rush hour]]. I’m in the [[departure lounge]] now, but I can’t find my [[boarding pass]].'],
             ['Dad', 'Check your coat pocket. You always put things there.'],
             ['Katie', 'Oh, here it is! You know me too well.']],
            [['Dad', 'Is all your [[luggage]] checked in?'],
             ['Katie', 'Yes. The flight is an hour late, though, so the airline is giving everyone free [[refreshments]].'],
             ['Dad', 'That’s something. What’s the plan when you land?'],
             ['Katie', 'A coach takes us to our [[accommodation]]. It’s a hostel near the old town, so it’ll be easy to [[get around]] on foot.']],
            [['Dad', 'And what will you do in the evenings?'],
             ['Katie', 'Tomorrow we’re going [[sightseeing]], and then we’ll [[eat out]]. After that, I’d honestly prefer to [[stay in]] and play [[board games]] with the others.'],
             ['Dad', 'You take after your mother. She never liked going out late either.'],
             ['Katie', 'I’ll call you when we arrive. Bye, Dad!']],
        ],
        mcq=[
            ('Why did Katie leave home so early?', ['Her flight was early in the morning.', 'She wanted to miss the heavy traffic.', 'She had to meet her friends first.'], 1,
             'Katie says: “we set off at five to avoid the rush hour.”'),
            ('What problem does Katie have at the airport?', ['She thinks she has lost a travel document.', 'Her luggage is too heavy.', 'She can’t find the rest of her group.'], 0,
             'Katie says: “I can’t find my boarding pass.” It is in her coat pocket.'),
            ('What are passengers given because of the delay?', ['a seat on another flight', 'some of their money back', 'something to eat and drink'], 2,
             'Katie says: “the airline is giving everyone free refreshments.”'),
            ('What would Katie like to do on most evenings of the trip?', ['spend time indoors with her friends', 'try a different restaurant every night', 'explore the old town after dark'], 0,
             'Katie says: “I’d honestly prefer to stay in and play board games with the others.” They will eat out only tomorrow.'),
        ]),
    (24,): dict(
        title='An interview with a man who repaired an old house', kind='An interview',
        voices={'Presenter': 'W', 'Tom': 'M'},
        segs=[
            [['Presenter', 'Tom, you’ve just bought a house that was empty for twenty years. What was it like when you first saw it?'],
             ['Tom', 'Terrible! The [[fence]] had fallen down, the [[hedge]] was three metres high and the wooden [[shutters]] were hanging off the windows. '
                     'But the walls and the roof were in good repair, so I wasn’t worried.']],
            [['Presenter', 'Did you do the work yourself?'],
             ['Tom', 'Some of it. I painted every room, so we didn’t need a [[decorator]]. But I paid an [[electrician]] and a [[plumber]], because mistakes with wires and water are dangerous. '
                     'My brother [[helped out]] at weekends too.']],
            [['Presenter', 'What’s your favourite part of the house now?'],
             ['Tom', 'The [[loft]]. It used to be full of rubbish, and now it’s my daughter’s bedroom. She loves the little [[staircase]] that leads up to it.'],
             ['Presenter', 'Any regrets?'],
             ['Tom', 'Only one. The heating [[broke down]] in January, and we had to [[put up with]] the cold for two weeks. Still, I would never [[go back]] to our old flat.']],
        ],
        mcq=[
            ('Why wasn’t Tom worried when he first saw the house?', ['The garden was easy to tidy.', 'The main structure was in good condition.', 'The house was very cheap.'], 1,
             'Tom says: “the walls and the roof were in good repair, so I wasn’t worried.”'),
            ('Which job did Tom do himself?', ['the painting', 'the electrical work', 'the work on the water pipes'], 0,
             'Tom says: “I painted every room, so we didn’t need a decorator. But I paid an electrician and a plumber.”'),
            ('What is the loft used for now?', ['storing old things', 'Tom’s office', 'a bedroom'], 2,
             'Tom says: “It used to be full of rubbish, and now it’s my daughter’s bedroom.”'),
            ('What went wrong in the winter?', ['The roof started to leak.', 'There was no heating for a while.', 'The family had to move back to their flat.'], 1,
             'Tom says: “The heating broke down in January, and we had to put up with the cold for two weeks.”'),
        ]),
}
