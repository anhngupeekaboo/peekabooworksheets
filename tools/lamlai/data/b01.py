"""Movers Test 1–3, Reading & Writing: Movers C Day 22, 24, 26 và Movers B3 Day 14, 16, 18"""
P = {}
def add(day, b3, n, bl): P[f"movers-c-day{day}/bai-{n}"] = bl; P[f"movers-b3-day{b3}/bai-{n}"] = bl
T = "../tranh/%s.jpg"
def pic(n): return T % n
def slug(w): return w.replace("a ", "", 1).replace(" ", "-") if w.startswith("a ") else w.replace(" ", "-")
def bank(pre, ws): return {"bank": ws, "img": [pic(pre + slug(w)) for w in ws]}
def side(n, alt): return f'<img class="lside big" src="{pic(n)}" alt="{alt}">'
def top(n, alt): return f'<img class="ltop" src="{pic(n)}" alt="{alt}">'
def ask(who, q, *o): return [f"<b>{who}:</b> {q}", *o]
P1 = "Look at the pictures and read. Tap a word, then tap the gap."
P2 = "Read and choose the best answer."
P3 = "Read the story. Tap a word from the box, then tap the gap."
P4 = "Read the text. Choose the right word for each gap: <b>A, B or C</b>."
P5 = "Read the story. Complete the sentences with <b>1, 2 or 3 words</b> from the story."
P6 = "Look at the picture. Complete the sentences and answer the questions."

# ---------- Test 1 ----------
add(22, 14, 2, [
 {"h": "Part 1"}, {"rub": P1}, {"ex": "This person is very funny. → <b>a clown</b>"},
 bank("w-", ["a whale", "earache", "a kitten", "a hospital", "a teacher", "football", "a doctor"]),
 {"rows": ["You go and see this <b>person</b> when you are not well. [[a doctor~~Khi không khỏe em đi gặp <b>bác sĩ</b>. Chú ý chữ “person” (người).]]",
  "This is a baby cat. [[a kitten~~<b>kitten</b> = mèo con (baby cat).]]", "You have this when your ears hurt. [[earache~~ear (tai) + ache (đau) = <b>earache</b>: đau tai.]]",
  "You go to this <b>place</b> when you are not well. [[a hospital~~Chú ý chữ “place” (nơi chốn): <b>bệnh viện</b>.]]", "You kick a ball with your feet to play this sport. [[football~~<b>kick a ball</b> = đá bóng, nên là môn <b>football</b>.]]"]},
 {"h": "Part 2"}, {"rub": P2}, {"pics": [[pic("p2"), "Paul is telling his friend Daisy about a film he saw at the cinema."]]},
 {"ex": "<b>Daisy:</b> Hi Paul, did you enjoy the cinema? – <b>Paul:</b> Yes, I did."},
 {"mcq": [
  ask("Daisy", "Did you see the new film about lions in the jungle?", "Yes, I saw a film about pirates.", "*No, I saw a film about pirates.", "Yes, I can.", "~Paul xem phim cướp biển, không phải phim sư tử, nên trả lời <b>No</b>."),
  ask("Daisy", "What’s the name of the film?", "*It’s called <i>Pirate Island</i>.".replace("<i>", "").replace("</i>", ""), "It’s about pirates who find some treasure.", "It was funny.", "~Hỏi <b>tên</b> phim nên trả lời “It’s called…”."),
  ask("Daisy", "Was the film exciting?", "*Yes, it was.", "Yes, I did.", "Yes, it can.", "~Hỏi <b>Was</b> the film…? thì trả lời Yes, it <b>was</b>."),
  ask("Daisy", "Did you go with your friend Vicky?", "No, she’s eight years old now.", "*No, she couldn’t come today.", "Yes, she can play the guitar.", "~Paul giải thích vì sao Vicky không đi cùng: bạn ấy <b>không đến được</b>."),
  ask("Daisy", "Did you go by bus?", "*No, we went by train.", "No, we went on Tuesday.", "No, we can’t.", "~Hỏi về <b>phương tiện</b> (by bus) nên trả lời <b>by train</b>."),
  ask("Daisy", "How often do you go to the cinema?", "I go with my mother.", "I go by bus.", "*I go every weekend.", "~<b>How often</b> hỏi mức độ thường xuyên: <b>every weekend</b>.")]},
])
add(22, 14, 3, [
 {"h": "Part 3"}, {"rub": P3}, bank("t-", ["cold", "tallest", "trousers", "arms", "shouted", "trees", "ate", "jumped"]),
 {"p": "<h4>Vicky and her mum</h4><p>Last Tuesday, it was very sunny. Vicky went to the park with her mum. They rode their <b>bikes</b> and took a picnic. When they got to the park, Vicky played football with some children. Then Vicky and her mum [[ate~~<b>ate</b> sandwiches and <b>drank</b> juice: ăn và uống ở quá khứ.]] their cheese sandwiches and drank some orange juice.</p>"
  "<p>“I want to climb [[trees~~<b>climb trees</b> = trèo cây.]] now,” said Vicky.</p><p>“What a good idea!” said Mum.</p><p>“I want to climb the [[tallest~~Sau “the” là so sánh nhất: <b>the tallest tree</b> = cây cao nhất.]] tree!” said Vicky.</p>"
  "<p>“Be careful, Vicky,” said Mum. “That tree is very tall.”</p><p>Vicky climbed up the tallest tree, but she couldn’t climb down again. She [[shouted~~Vicky kêu cứu “Help me” nên là <b>shouted</b> = hét lên.]] “Help me, please, Mum!”</p>"
  "<p>Mum stood under the tree and Vicky jumped into her [[arms~~<b>jumped into her arms</b> = nhảy vào vòng tay mẹ.]].</p><p>“Thank you, Mum. I can climb up trees, but I can’t climb down again!”</p>"},
 {"mcq": [["Choose the best name for the story.", "*Vicky’s exciting day at the park", "Vicky can’t play football", "Vicky and Mum ride bikes", "~Tên hay nhất nói về <b>cả câu chuyện</b>. Hai tên còn lại chỉ là một chi tiết nhỏ hoặc sai."]]},
])
add(22, 14, 4, [
 {"rub": "<b>Part 4.</b> " + P4},
 {"split": [[{"p": "<h4>Sandwiches</h4>" + side("p4", "A sandwich") + "<p>You make a sandwich with bread. You can put cheese, fish, meat or salad <b>in</b> sandwiches. Children sometimes take sandwiches ((*to|on|under~~<b>take something to school</b> = mang đến trường.)) school with them. People sometimes eat sandwiches when they have a picnic.</p>"
  "<p>In 1762, a man called Mr Sandwich ((eating|*ate|eats~~Năm 1762 là quá khứ nên dùng <b>ate</b>.)) the first sandwich, which had meat in it. He was hungry but he ((don’t|doesn’t|*didn’t~~Chuyện quá khứ, câu phủ định dùng <b>didn’t</b> want.)) want to stop playing a game with his friends. He wanted to eat his dinner between bread. The word “sandwich” comes from ((her|*his|their~~Mr Sandwich là đàn ông nên dùng <b>his</b> name.)) name.</p>"
  "<p>Now, there are Sandwich Days in some countries ((*when|which|who~~Nói về <b>ngày</b> (Days) nên dùng <b>when</b>.)) lots of people eat sandwiches all day.</p>"}], []]},
])
add(22, 14, 5, [
 {"rub": "<b>Part 5.</b> " + P5},
 {"split": [[{"p": "<h4>Jane and Mr Sam</h4>" + top("p5a", "Jane and her parents have a picnic")
  + "<p>Last week, Jane went for a drive with her parents. They put a big picnic in the car. Dad drove and Jane listened to music. They got to the forest and they went for a long walk. <i data-e=\"1\">Jane saw a small pink house by a river.</i></p><p>“Whose house is that?” asked Jane. “I don’t know,” said Mum.</p>"
  "<p>They stopped and ate their picnic. <i data-e=\"2\">Then they sat under a tree and Jane listened to Mum who told her a story.</i></p><p>“There was a little girl called Jane who went for a walk in a forest and saw a nice bear called Mr Sam…”</p><p>Jane was very tired. She closed her eyes and slept. She started to dream.</p>"
  + top("p5b", "Jane talks to a bear") + "<p><i data-e=\"3\">“Hello, Jane,” said a nice big brown bear, “my name is Mr Sam.”</i></p><p>“I know,” answered Jane. “My mum told me about you.”</p><p><i data-e=\"4\">“Would you like to see my house?” asked Mr Sam.</i></p><p>“Yes, please,” said Jane.</p><p>Mr Sam showed Jane his small pink house, which was next to a river.</p><p>“What a great house!” said Jane.</p>"
  "<p>They went inside and had some cake and milk. Mr Sam gave Jane his old scarf to wear because she was cold. It was purple and white.</p><p><i data-e=\"5\">“You can take my old scarf home, Jane,” said Mr Sam.</i> “It’s a present.”</p><p>“Thank you,” said Jane. “I love it.”</p>"
  + top("p5c", "Jane wakes up") + "<p><i data-e=\"6\">Then Jane woke up and said to her mother, “Where did Mr Sam go?”</i></p><p>“Mr Sam isn’t here, Jane. He’s only in a story.”</p><p>Jane told her mum that she went to Mr Sam’s small house in the forest.</p><p>“It was a dream,” said Mum. “Come on, let’s go home.”</p>"
  "<p>Jane was sad because she liked Mr Sam. Then she saw the purple and white scarf, which was round her neck. She looked at the forest again and <i data-e=\"7\">saw the nice big brown bear behind a tree</i>.</p><p>“Goodbye, Mr Sam,” Jane said very quietly. “Thank you again for the beautiful scarf.”</p><p>Mr Sam smiled at her and waved goodbye.</p>"}],
 [{"ex": "Jane and her parents went for a drive last <b>week</b>. They took <b>a big picnic</b> with them."},
  {"rows": ["There was a {{small pink house|pink house|small house|house~~“Jane saw a <b>small pink house</b> by a river.”}} next to a river in the forest.",
   "They sat under a tree and Mum told Jane {{a story|story~~“Mum who told her <b>a story</b>”.}}.",
   "Jane had a dream and talked to a bear who was called {{Mr Sam|Mr. Sam~~“my name is <b>Mr Sam</b>”.}}.",
   "Mr Sam took Jane to see {{his house|his small pink house|his pink house|his small house~~“Would you like to see my house?” – nhà của Mr Sam: <b>his house</b>.}}, which was next to a river.",
   "Mr Sam told Jane that she could take {{his old scarf|his scarf|the old scarf|the scarf~~“You can take my old scarf home” – my đổi thành <b>his</b>.}} home.",
   "When Jane {{woke up~~“Then Jane <b>woke up</b>…”}}, she asked for Mr Sam and her mum said he was only a bear in a story.",
   "But Jane saw Mr Sam {{behind a tree|behind the tree~~“saw the nice big brown bear <b>behind a tree</b>”.}} and said goodbye to him."]}]]},
])
add(22, 14, 6, [
 {"rub": "<b>Part 6.</b> " + P6},
 {"split": [[{"p": top("p6", "A picture of a park")}], [
  {"ex": "There are four children in the <b>park</b>. · How many dogs are there? <b>two</b>"},
  {"rows": ["The boy who is wearing a scarf is eating a {{cake|burger|hamburger|sandwich|cupcake|muffin|bread|bun~~Bạn trai quàng khăn đang ăn <b>cake</b>.}}.", "There are six ducks in the {{lake|water|pond~~Sáu con vịt bơi trong <b>lake</b> (hồ).}}.",
   "What is the man with the grey moustache doing?<br>{{He’s reading a book.|He is reading a book|reading a book|He’s reading|He is reading|reading|sitting|He’s sitting on a bench|He is sitting on a bench~~Hỏi “doing” nên trả lời bằng <b>is + V-ing</b>.}}",
   "What colour are the girls’ kites?<br>{{They’re red and yellow.|They are red and yellow|red and yellow|yellow and red|They are yellow and red|They’re yellow and red|red and orange|They are red and orange|They’re red and orange~~Một con diều đỏ, một con diều vàng: <b>red and yellow</b>.}}"]},
  {"free": 2, "t": "Now write two sentences about the picture.", "s": ["There are two brown dogs on the grass.", "The old man is sitting on a bench."]}]]},
])

# ---------- Test 2 ----------
add(24, 16, 2, [
 {"h": "Part 1"}, {"rub": P1}, {"ex": "This is hair that men sometimes have above their mouth. → <b>a moustache</b>"},
 bank("w-", ["tea", "teeth", "a picnic", "juice", "a library", "a neck", "a supermarket"]),
 {"rows": ["You can find lots of books in this place. [[a library~~Nơi có nhiều sách: <b>thư viện</b>.]]", "You use these white things inside your mouth when you eat food. [[teeth~~<b>teeth</b> = răng (số nhiều của tooth).]]",
  "You can buy food and other things in this place. [[a supermarket~~<b>supermarket</b> = siêu thị, nơi mua đồ ăn.]]", "This part of the body is between the head and the shoulders. [[a neck~~Giữa đầu và vai là <b>cổ</b>.]]",
  "This hot drink is made with leaves which sometimes come in a bag. [[tea~~Đồ uống nóng làm từ lá (leaves): <b>trà</b>.]]"]},
 {"h": "Part 2"}, {"rub": P2}, {"pics": [[pic("p2"), "Peter is talking to his mother about his first day at a new school."]]},
 {"ex": "<b>Mum:</b> How was your first day at school, Peter? – <b>Peter:</b> It was good."},
 {"mcq": [
  ask("Mum", "What’s your new teacher called?", "She’s got long brown hair.", "She wore a green sweater.", "*Her name is Mrs Field.", "~<b>What’s … called?</b> hỏi tên, nên trả lời <b>Her name is…</b>"),
  ask("Mum", "Do you like her?", "*Yes, she’s very nice.", "Yes, she can walk.", "Yes, please.", "~Peter thích cô vì cô <b>rất tốt</b>."),
  ask("Mum", "Is she old?", "No, she’s nice.", "Yes, she’s young.", "*No, she’s young.", "~old (già) trái nghĩa với <b>young</b> (trẻ), nên trả lời <b>No, she’s young</b>."),
  ask("Mum", "Are there a lot of new children in your class?", "Yes, there is.", "No, there isn’t.", "*No, there aren’t.", "~Hỏi <b>Are there</b>…? thì trả lời với <b>are / aren’t</b>."),
  ask("Mum", "Did you sit next to your friend Jim?", "*No, I couldn’t because he’s in another class.", "Yes, I have.", "No, I’m not.", "~Hỏi <b>Did</b>, trả lời ở quá khứ và nêu lý do: Jim học lớp khác."),
  ask("Mum", "Do you want something to eat?", "Yes, please. I’m thirsty!", "*Yes, please. I’m hungry!", "No, I didn’t.", "~<b>eat</b> (ăn) đi với <b>hungry</b> (đói). thirsty = khát.")]},
])
add(24, 16, 3, [
 {"h": "Part 3"}, {"rub": P3}, bank("t-", ["horses", "tired", "drove", "smiled", "sunny", "ride", "spider", "sang"]),
 {"p": "<h4>Mary, Jim and Uncle Sam</h4><p>Last Saturday, Mary and Jim went for a drive in the <b>countryside</b> with their uncle Sam. It was a [[sunny~~Trước “day” cần tính từ chỉ thời tiết: <b>a sunny day</b>.]] day. They saw a beautiful forest and a big mountain. Then they came to a farm.</p>"
  "<p>“Let’s go and see the farm,” said Uncle Sam. “I think it’s open.”</p><p>The farmer [[smiled~~<b>smile at somebody</b> = mỉm cười với ai.]] at them when he saw them. “Would you like to see some animals?” he asked.</p><p>“Yes, please,” said the children.</p>"
  "<p>Mary gave some food to the chickens and Jim gave some water to the cows. Then they all went for a [[ride~~<b>go for a ride</b> on horses = đi cưỡi ngựa.]] on some brown horses.</p><p>“I like all the animals,” said Mary. “But I like [[horses~~Mary thích nhất một loài vật: các bạn vừa cưỡi <b>horses</b>.]] best.”</p><p>“Me too,” said Jim.</p>"
  "<p>Then they had to go home. They said goodbye to the farmer. They were [[tired~~<b>tired but happy</b> = mệt nhưng vui.]] but very happy.</p>"},
 {"mcq": [["Choose the best name for the story.", "The children go for a drive", "Chickens are the best", "*A busy day at the farm", "~Cả câu chuyện kể về <b>một ngày bận rộn ở nông trại</b>."]]},
])
add(24, 16, 4, [
 {"rub": "<b>Part 4.</b> " + P4},
 {"split": [[{"p": "<h4>Bears</h4>" + side("p4", "Two bears") + "<p>Bears are big, strong animals <b>which</b> eat both meat and plants. They are in different colours and some are big and ((*some|any|all~~<b>some are big and some are small</b> = một số to, một số nhỏ.)) are small.</p>"
  "<p>They have hair ((in|under|*on~~Lông mọc <b>trên</b> cơ thể: <b>on</b> their bodies.)) their bodies.</p><p>Sometimes, they can be loud and angry. ((Because|Than|*But~~Hai ý trái nhau (hung dữ nhưng thông minh) nên dùng <b>But</b>.)) they are clever and are good at hiding too. They have four legs but they can stand on ((my|*their|his~~Bears = they nên dùng <b>their</b>.)) two back legs when they have to. They can climb and run quickly.</p>"
  "<p>Bears often ((*live|lived|living~~Sự thật chung ở hiện tại, chủ ngữ số nhiều: <b>live</b>.)) in forests or mountains and some live in very cold places in the snow.</p>"}], []]},
])
add(24, 16, 5, [
 {"rub": "<b>Part 5.</b> " + P5},
 {"split": [[{"p": "<h4>Let’s find the treasure!</h4>" + top("p5a", "A lorry at Fred’s house")
  + "<p>Last Tuesday was an exciting day for Fred and his family. A big lorry came to their old house and took all their things to a new house, which was in a village near the sea. <i data-e=\"1\">Fred and his parents drove in their car with their dog Ben.</i> When they got to their new house, Fred ran upstairs to his new bedroom.</p>"
  "<p>Fred was very happy because his new bedroom was the best room in the house. It was on the top floor and <i data-e=\"2\">he could see the sea from his window</i>. He took all his things out of the boxes and put them in his new room.</p>"
  + top("p5b", "Fred finds a map") + "<p><i data-e=\"3\">Then Fred was surprised to see something white on the wall of his bedroom.</i> He took it down and looked at it carefully.</p><p>“What do you think it is, Ben?” Fred asked his dog.</p><p><i data-e=\"4\">Then Fred understood that it was a map of the garden.</i> There was a big letter “X” on the map.</p><p>“It’s a treasure map,” said Fred. “I want to find the treasure! Come on, Ben, let’s go and look in the garden.”</p>"
  + top("p5c", "Fred and Ben in the garden") + "<p>In the garden, Fred looked at the “X” on the map and <i data-e=\"5\">found the correct place under a big tree and next to a plant</i>. But Fred couldn’t see any treasure. <i data-e=\"6\">Ben put his nose on the ground and looked under the plant. Then the clever dog found an old box</i> and showed Fred.</p><p>“Well done, Ben, you found it!” Fred said.</p>"
  "<p>On the box, Fred read the words, “A present for the new boy of the house from the old boy of the house”. Fred opened the box very slowly and <i data-e=\"7\">saw that there were lots of old comics and toys inside</i>. What a great box of treasure!</p>"}],
 [{"ex": "Fred and his family had <b>an exciting day</b> last Tuesday. Their new house is <b>in a village</b> near the sea."},
  {"rows": ["Fred, his parents and their {{dog Ben|dog|dog, Ben~~“drove in their car with their <b>dog Ben</b>”.}} drove to their new house.",
   "From his new bedroom window, Fred {{could see|saw~~“he <b>could see</b> the sea from his window”.}} the sea.", "Fred found a white thing {{on the wall~~“something white <b>on the wall</b> of his bedroom”.}} of his bedroom.",
   "It was {{a map of|map of~~“it was <b>a map of</b> the garden”.}} the garden, which had an “X” on it for treasure.", "Fred found the right place in the garden under a big tree and {{next to|near~~“under a big tree and <b>next to</b> a plant”.}} a plant.",
   "Ben found an old box under {{the plant|a plant~~“looked under <b>the plant</b>. Then the clever dog found an old box”.}}.", "Inside the box were many old {{comics and toys|toys and comics~~“lots of old <b>comics and toys</b> inside”.}}."]}]]},
])
add(24, 16, 6, [
 {"rub": "<b>Part 6.</b> " + P6},
 {"split": [[{"p": top("p6", "A picnic in the countryside")}], [
  {"ex": "The woman who is wearing a green shirt is drinking some <b>orange juice</b>. · How many cows are there? <b>three</b>"},
  {"rows": ["The woman who has got glasses is wearing a red {{dress~~Cô đeo kính mặc <b>red dress</b> (váy đầm đỏ).}}.", "The biggest bird is eating a {{sandwich|cake|piece of cake|piece of bread~~Con chim to nhất ngậm một miếng <b>sandwich</b>.}}.",
   "What is the girl in the blue dress doing?<br>{{She’s pointing at the bird.|She is pointing at the bird|She’s pointing at the birds|She is pointing at the birds|She’s pointing at a bird|She is pointing at a bird|pointing at the bird|pointing at the birds|pointing at a bird|She’s pointing|She is pointing|pointing|She’s pointing to the birds|She is pointing to the birds|She’s standing|She is standing~~<b>point at</b> = chỉ tay vào. Hỏi “doing” nên trả lời bằng is + V-ing.}}",
   "What food have they got in their picnic?<br>{{They’ve got sandwiches and cake.|They have got sandwiches and cake|They have sandwiches and cake|sandwiches and cake|sandwiches and cakes|cake and sandwiches|cakes and sandwiches|They have got sandwiches and cakes|They’ve got sandwiches and cakes|They have got cake and sandwiches|They’ve got cake and sandwiches~~Trên tấm trải có <b>sandwiches</b> và <b>cake</b>.}}"]},
  {"free": 2, "t": "Now write two sentences about the picture.", "s": ["There are red apples in the tree.", "The little girl is eating a sandwich."]}]]},
])

# ---------- Test 3 ----------
add(26, 18, 2, [
 {"h": "Part 1"}, {"rub": P1}, {"ex": "This is a big, strong animal that comes from the cat family. → <b>a lion</b>"},
 bank("w-", ["a panda", "a scarf", "a puppy", "socks", "a bedroom", "a coat", "a basement"]),
 {"rows": ["You wear this on your neck when it is cold. [[a scarf~~Quàng ở <b>neck</b> (cổ) khi lạnh: <b>khăn quàng</b>.]]", "This animal is a baby dog. [[a puppy~~<b>puppy</b> = chó con (baby dog).]]", "You go to this room in a house to sleep. [[a bedroom~~Phòng để ngủ: <b>phòng ngủ</b>.]]",
  "You wear these on your feet. [[socks~~“these” là số nhiều, mang ở chân: <b>vớ</b>.]]", "You go downstairs to get to this part of a house under the ground. [[a basement~~Phần nhà dưới mặt đất: <b>tầng hầm</b>.]]"]},
 {"h": "Part 2"}, {"rub": P2}, {"pics": [[pic("p2"), "Fred is asking his friend Sally about her day."]]},
 {"ex": "<b>Fred:</b> Where did you go today, Sally? – <b>Sally:</b> I went to Mary’s party."},
 {"mcq": [
  ask("Fred", "Was it a good party?", "*Yes, it was great.", "Yes, I am.", "Yes, it did.", "~Hỏi <b>Was it</b>…? thì trả lời Yes, it <b>was</b>…"),
  ask("Fred", "Were there lots of children there?", "No, there isn’t.", "*No, there were only eight children.", "Yes, it was sunny.", "~Hỏi <b>Were there</b>…? trả lời với <b>there were</b>: chỉ có 8 bạn."),
  ask("Fred", "What did you do?", "Yes, it was good.", "No, I didn’t.", "*We played games and climbed trees in the garden.", "~<b>What did you do?</b> hỏi đã làm gì, nên kể các hoạt động."),
  ask("Fred", "Did Mary like the present you gave her?", "Yes, I did.", "*Yes, she did.", "Yes, she has.", "~Hỏi <b>Did Mary</b>…? thì trả lời Yes, <b>she did</b>."),
  ask("Fred", "Did Mary have a nice cake?", "*Yes, she had a lemon cake.", "Yes, I have.", "Yes, please.", "~Quá khứ của have là <b>had</b>: she had a lemon cake."),
  ask("Fred", "Was Mary’s grandmother there?", "No, she couldn’t.", "*Yes, she was.", "She doesn’t know.", "~Hỏi <b>Was</b>…? thì trả lời Yes, she <b>was</b>.")]},
])
add(26, 18, 3, [
 {"h": "Part 3"}, {"rub": P3}, bank("t-", ["bottles", "hot", "headache", "hat", "gave", "drink", "threw", "doctor"]),
 {"p": "<h4>Jim and Daisy</h4><p>Yesterday it was sunny and very hot. Jim and Daisy went to the park and played football. Then Jim stopped the game and <b>sat</b> on the grass.</p><p>“What’s the matter, Jim?” asked Daisy.</p>"
  "<p>“I don’t know,” answered Jim. “But I have a [[headache~~<b>have a headache</b> = bị đau đầu. Cuối bài Jim nói “My head is better now”.]] and I’m very thirsty.”</p><p>Daisy took her friend to her house because Daisy’s mother was a [[doctor~~Bạn bị bệnh nên đưa đến gặp mẹ là <b>bác sĩ</b>.]].</p>"
  "<p>When Daisy’s mum saw the children, she [[gave~~<b>give somebody something</b>, quá khứ là <b>gave</b>: đưa cho các bạn hai ly nước.]] them two big glasses of water. “Did you take your hats and some [[bottles~~<b>bottles of water</b> = các chai nước.]] of water with you to the park?” she asked.</p><p>“No, we didn’t,” said Daisy.</p>"
  "<p>Daisy’s mum said, “When it’s very hot you must [[drink~~Sau <b>must</b> dùng động từ nguyên mẫu: <b>drink</b> lots of water.]] lots of water and you have to wear a hat.” “My head is better now,” said Jim. “But I don’t want to play in the sun again today.”</p>"},
 {"mcq": [["Choose the best name for the story.", "*Playing in hot weather", "Jim goes to the doctor", "Daisy plays football", "~Câu chuyện dạy em cách <b>chơi khi trời nóng</b>: uống nước và đội mũ."]]},
])
add(26, 18, 4, [
 {"rub": "<b>Part 4.</b> " + P4},
 {"split": [[{"p": "<h4>Fishing</h4>" + side("p4", "A man is fishing") + "<p>Fishing is something that lots of different people <b>do</b>. Many people enjoy fishing as a hobby – sometimes they ((took|*take|taking~~Thói quen ở hiện tại (sometimes), chủ ngữ they: <b>take</b>.)) the fish home to eat and sometimes they put them back ((*in|on|behind~~<b>in the water</b> = trong nước.)) the water. Some people go fishing as their work and some people go fishing as a sport to see who can get the ((big|bigger|*biggest~~Sau “the”, so sánh nhiều người: so sánh nhất <b>the biggest</b>.)) fish.</p>"
  "<p>Fish are good to eat. But we must ((are|*be|being~~Sau <b>must</b> dùng nguyên mẫu: <b>must be careful</b>.)) careful not to take too ((any|*many|every~~<b>too many</b> + danh từ số nhiều = quá nhiều.)) fish from the sea because in some parts of the world, there are not a lot of fish now.</p>"}], []]},
])
add(26, 18, 5, [
 {"rub": "<b>Part 5.</b> " + P5},
 {"split": [[{"p": "<h4>The Old Pirates</h4>" + top("p5a", "Peter’s pirate party")
  + "<p>Last Thursday was Peter’s birthday. He had a big party and invited all his friends. <i data-e=\"1\">They all wore pirates’ clothes and played pirate games.</i> Peter had a big birthday cake, which had two pirates on it. Peter got lots of presents but <i data-e=\"2\">his favourite was a book, which was called The Old Pirates</i>.</p>"
  + top("p5b", "Peter reads in the garden") + "<p><i data-e=\"3\">After his party, Peter sat in the garden and started to read his new book.</i> It was an exciting story about two good pirates. Their names were Black Beard and Brown Beard. Black Beard was taller than Brown Beard and Brown Beard was stronger than Black Beard. They sailed the sea and found lots of treasure. But <i data-e=\"4\">the pirates were old and they wanted to stop being pirates and live quietly in a nice house</i> with a small garden with beautiful flowers.</p>"
  "<p><i data-e=\"5\">“What a great book!” said Peter.</i> “I’m enjoying it. I want Black Beard and Brown Beard to find a nice place to live.”</p>"
  + top("p5c", "Two men with beards") + "<p>Then a loud lorry stopped outside the house opposite. <i data-e=\"6\">Peter looked at the lorry and saw two men.</i> They carried big boxes into the house. Both men had beards. The man with the black beard was taller than the man with the brown beard. The man with the brown beard was stronger than the man with the black beard. The two men smiled and waved at Peter. Then they walked into their nice house, which had a small garden with beautiful flowers.</p><p><i data-e=\"7\">“I think the pirates from my book found their new house,” said Peter.</i></p>"}],
 [{"ex": "It was <b>Peter’s birthday</b> last Thursday. Peter invited <b>all his friends</b> to a big party."},
  {"rows": ["All the children {{wore~~“They all <b>wore</b> pirates’ clothes” (quá khứ của wear).}} pirates’ clothes and played pirate games.", "Peter’s favourite present was {{a book|book~~“his favourite was <b>a book</b>”.}} called <i>The Old Pirates</i>.",
   "Peter read his new book in {{the garden|his garden~~“Peter sat in <b>the garden</b> and started to read”.}}.", "The pirates wanted to {{live quietly|live~~“and <b>live quietly</b> in a nice house”.}} in a nice house.",
   "Peter thought that the new book was {{great|exciting|a great book~~“What a <b>great</b> book!”}}.", "Peter saw {{two men|2 men~~“saw <b>two men</b>… Both men had beards”.}} with beards outside the house opposite.",
   "Peter thought that the two men were {{the pirates|pirates|the old pirates~~“I think <b>the pirates</b> from my book found their new house”.}} from his book."]}]]},
])
add(26, 18, 6, [
 {"rub": "<b>Part 6.</b> " + P6},
 {"split": [[{"p": top("p6", "People at a bus station")}], [
  {"ex": "There are two green <b>buses</b>. · What’s the weather like? <b>It’s cloudy.</b>"},
  {"rows": ["The smallest boy is holding a {{helicopter|toy helicopter|toy~~Bạn nhỏ nhất cầm một chiếc <b>helicopter</b> (trực thăng) đồ chơi.}}.", "The woman with long brown hair is giving the baby a bottle of {{milk~~Em bé uống <b>milk</b> (sữa).}}.",
   "How many boys are there behind the woman with the baby?<br>{{There are three boys.|There are three|three|three boys|3|There are 3 boys|3 boys|There are 3~~Có <b>ba</b> bạn trai đứng phía sau.}}",
   "What’s the tallest boy doing?<br>{{He’s eating a banana.|He is eating a banana|eating a banana|He’s eating|He is eating|eating|a banana~~Bạn cao nhất đang ăn chuối. Hỏi “doing” nên trả lời bằng <b>is + V-ing</b>.}}"]},
  {"free": 2, "t": "Now write two sentences about the picture.", "s": ["The woman in the pink jacket is talking on the phone.", "There are two buses at the bus station."]}]]},
])
