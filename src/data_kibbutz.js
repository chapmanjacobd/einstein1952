/* ==========================================================================
   SABBATHS AT KIBBUTZ TEL OR — seven visits, each with a yard to explore
   and an evening meeting. "Beneath a Galilee Sky."
   ========================================================================== */
const KIBBUTZ_SCENES = [
  {
    kind: "kibbutz", id: "k1", visitNo: 1, act: "ACT I — THE OATH", actShort: "I",
    title: "The First Sabbath", dateline: "DECEMBER 1952 · KIBBUTZ TEL OR, GALILEE",
    caption1: "KIBBUTZ TEL OR, GALILEE. DECEMBER 1952.",
    caption2: "A government car has just deposited the President of Israel in the mud. The chickens do not vote.",
    hotspots: [
      {
        id: "k1-orchard", label: "ORCHARD", icon: "tree", x: 10, y: 72,
        title: "A Tree with a Committee",
        body: [
          "You are handed a spade and assigned to a row of young cypresses by the fish pond. A member named Rivka watches you dig. “The Jewish National Fund planted trees before there was a state,” she says. “Now we plant them because the state needs shade.”",
          "You ask who owns the orchard. She laughs: “Ask the orchard.” You work until your hands blister, and at lunch the cook gives you double bread without being asked."
        ],
        fx: { heart: 2, solidarity: 2, table: 1 }
      },
      {
        id: "k1-kitchen", label: "KITCHEN", icon: "pot", x: 34, y: 70,
        title: "Potatoes and the Rotation",
        body: [
          "You are put on potato duty with a schoolteacher, a watchmaker and a former partisan. Nobody is “the cook” for life: the rotation sheet says that next month the cook becomes the shoemaker and the shoemaker becomes the cook.",
          "You peel slowly. The watchmaker says, “Even the President can be rotated.” “Not until Thursday,” you say, and the whole kitchen laughs. A mountain of potatoes becomes lunch for three hundred people."
        ],
        fx: { solidarity: 3, table: 2, wonder: 1 }
      },
      {
        id: "k1-children", label: "CHILDREN’S HOUSE", icon: "cradle", x: 62, y: 71,
        title: "The Sleepers",
        body: [
          "At dusk you look through the window of the children’s house. Twenty children sleep in rows, not with their parents but with a night nurse who reads by a lamp. You ask if they are lonely.",
          "The nurse says, “They are never alone. That is not the same thing.” You write that sentence in your notebook, and later you cannot remember whether she said it or you did."
        ],
        fx: { children: 2, wonder: 2, heart: 1 }
      },
      {
        id: "k1-tower", label: "WATER TOWER", icon: "drop", x: 83, y: 30,
        title: "The View from the Tank",
        body: [
          "You climb the water tower with the pump mechanic to see the fence lights. Below, the kibbutz looks like a sentence written in the dark. On the far hill: the lights of an Arab village.",
          "“We buy eggs from them,” the mechanic says. “And sometimes we shoot at each other’s shadows. Depends on the month.” The tank hums under your hand like a large, patient animal."
        ],
        fx: { gate: 2, solidarity: 1, wonder: 1 }
      }
    ],
    meeting: {
      kicker: "THE EVENING MEETING", title: "The Einstein Tower", dateline: "DECEMBER 1952",
      body: [
        "After supper, the members vote on a proposal: rename the new water tower the “Einstein Tower” and sell tickets to a Saturday-night violin recital by the President, with the money for a clinic. The older members think it is vulgar. The younger ones think it is the first time anyone famous has ever come to Tel Or.",
        "The treasurer has already printed tickets. The tower has already been painted with a blank space where a name could go. Everyone looks at you with the particular patience of people who have been waiting for a celebrity to decide whether he is going to be a nuisance."
      ],
      advisor: "golda",
      advice: "Let them name the tower after you if it gets them a clinic. An honor that feeds nobody is just a bigger hat.",
      fact: {
        id: "k1", tag: "KIBBUTZ SABBATH · TRUE HISTORY", title: "The kibbutz in 1950 — and Einstein’s one visit",
        body: "In 1950, 214 kibbutzim were home to about 67,500 people — roughly 7.5% of Israel’s population. Members shared property and meals, rotated jobs (even managers took turns at dirty work), and raised children communally in children’s houses. Einstein had toured agricultural settlements during his only visit to Palestine, in February 1923; he called the pioneers “grimy but of earnest will and with tenacity,” predicted that “this communism will not last forever,” and added that it “will raise people of integrity.”",
        sources: [
          { label: "Jewish Virtual Library: The Kibbutz & Moshav", url: "https://jewishvirtuallibrary.org/history-and-overview-of-the-kibbutz-movement" },
          { label: "The Forward: Einstein’s only trip to the Holy Land", url: "https://forward.com/culture/535049/100-years-ago-albert-einstein-took-his-one-and-only-trip-to-the-holy-land-this-is-what-happened/" }
        ]
      },
      reframe: {
        attribution: "A young member, slipping you a note with your tea",
        text: "“You are tired of being a symbol. We understand. But a symbol can pay for a well. Let us use you, just this once, and then let us go back to work.”"
      },
      options: [
        {
          id: "a", kind: "THE TOWER & THE TICKETS", title: "Let them have their tower",
          text: "Agree to the name, the tickets and the recital. If your face can buy a clinic, the clinic is worth more than your dignity.",
          fx: { wonder: 4, state: 2, heart: -2, table: 6, solidarity: 3 },
          outcome: [
            "Tickets sell out in a day. The dining hall is so full that children sit on the window ledges. You play three short pieces with cold fingers and one wrong note that nobody mentions. The hat is passed; the hat is heavy; the clinic opens in the old laundry before spring.",
            "Everyone calls the tower “the Einstein.” The older members grumble that a water tank should have a number, not a personality. Then they line up for the clinic, and the grumbling becomes a kind of tribute.",
            "You are tired and slightly ridiculous and very useful. It is not the worst combination."
          ],
          headline: "EINSTEIN PLAYS TO PACKED DINING HALL; TOWER FUNDS CLINIC"
        },
        {
          id: "b", kind: "NO MONUMENTS", title: "No tower, no tickets",
          text: "Refuse both. “I came to work, not to be a monument. If you want a clinic, tax the oranges.”",
          fx: { wonder: -2, state: -1, heart: 1, solidarity: 3, table: -3 },
          outcome: [
            "There is an uncomfortable silence. Then someone laughs, and the meeting moves on to the chicken feed. The tower keeps its number; the tickets are never printed; the clinic is postponed until the regional council finds the money two years later.",
            "But the next morning nobody treats you like a monument. The cook saves you the good spade. The watchmaker shows you how to sharpen a hoe without cutting your thumb. You are simply another pair of hands, and your hands are not very good, and that is somehow restful."
          ],
          headline: "PRESIDENT TO KIBBUTZ: “I AM NOT A MONUMENT”"
        },
        {
          id: "c", kind: "THE FREE RECITAL", title: "Play for free, name nothing",
          text: "Offer to play on Saturday for whoever wants to come, free. But ask them not to rename the tower; the water does the work.",
          fx: { wonder: 3, heart: -1, table: 1, solidarity: 1, gate: 4 },
          outcome: [
            "The dining hall fills. You play for nothing, and the hat is passed anyway. At the end, a young member proposes that the money go to a clinic in the Arab village down the road, “since they have even less than we do.” The proposal passes by a show of hands so enthusiastic that the chairman has to ask for a recount.",
            "The tower remains the tower. The village clinic gets a doctor’s visit once a week. It is a strange little circuit of generosity: a violin in a dining hall, a water tower without a name, a doctor in a village that was not on the agenda.",
            "The older members are not sure whether this is Zionism or something else. They decide it is probably both."
          ],
          headline: "EINSTEIN PLAYS FOR FREE; KIBBUTZ SENDS HAT MONEY TO NEIGHBOURING VILLAGE"
        },
        {
          id: "d", kind: "THE WORKING MAN’S RECITAL", title: "The working man’s recital", frame: 2,
          text: "Play in the dining hall, but let the tower keep its plain name. Auction one violin lesson and two days of a professor’s time at the Sabbath table; split the proceeds between the Tel Or clinic and a school fund for the children’s house. Let the symbol work a double shift.",
          fx: { wonder: 5, state: 2, heart: -1, table: 4, children: 4, solidarity: 2, gate: 1 },
          outcome: [
            "You play on Saturday night; the hat goes round; then the auction begins. A citrus merchant from Tiberias pays far too much for a violin lesson he will never take, and a widowed teacher from the children’s house wins two days of “a professor’s time” and announces she will use them to teach the older children how to build a cloud chamber.",
            "The tower keeps its number. The clinic gets its roof and its medicine cabinet; the children’s house gets a science shelf and a small fund with your name on it only in the ledger. “A symbol working a double shift” is how the secretary describes it in the minutes. You cannot think of a better job description."
          ],
          headline: "THE WORKING MAN’S RECITAL: TOWER KEEPS ITS NUMBER, TEL OR GETS ITS CLINIC"
        }
      ]
    }
  },

  {
    kind: "kibbutz", id: "k2", visitNo: 2, act: "ACT I — THE OATH", actShort: "I",
    title: "The Children’s House", dateline: "JUNE 1953 · KIBBUTZ TEL OR, GALILEE",
    caption1: "KIBBUTZ TEL OR. JUNE 1953. THE BARLEY IS CUT.",
    caption2: "Twenty-three children sleep in the children’s house. The regional school has a librarian and a waiting list.",
    hotspots: [
      {
        id: "k2-laundry", label: "LAUNDRY", icon: "laundry", x: 10, y: 72,
        title: "Steam and the Women’s Question",
        body: [
          "The laundry is steamy and run by women who have been at it since five. One of them, a survivor from Poland named Lili, folds sheets with military precision. “They say the children’s house frees us to work,” she says. “Good. Then let someone else wash the sheets while I learn bookkeeping.”",
          "You write the word “rotation” in your notebook and underline it twice. Lili sees you do it and almost smiles."
        ],
        fx: { solidarity: 2, children: 1, wonder: 1 }
      },
      {
        id: "k2-infants", label: "INFANTS’ HOUSE", icon: "cradle", x: 34, y: 70,
        title: "The Four A.M. Shift",
        body: [
          "You arrive at the infants’ house with a mop because the rotation sheet says so. A nurse hands you a bottle and a baby who is convinced the world is ending. You walk the length of the room singing a Brahms lullaby off-key.",
          "The baby stops. “Relativity,” you whisper. “Everything depends on who is holding you.” The nurse says you have a future in childcare. You say you are too old for a second career."
        ],
        fx: { children: 2, heart: 1, solidarity: 1 }
      },
      {
        id: "k2-school", label: "SCHOOLROOM", icon: "school", x: 62, y: 71,
        title: "A Coat That Does Not Fit Yet",
        body: [
          "The older children have one teacher for twenty-nine of them and a borrowed librarian on Thursdays. A boy from Baghdad reads Hebrew aloud, then stops. “It is like a coat that does not fit yet,” he says.",
          "You tell him you are still trying on your Hebrew coat too. He looks at your wild hair and says, “Yours will never fit.” The class laughs; the boy laughs; he finishes the paragraph without stopping."
        ],
        fx: { children: 2, wonder: 1, heart: 1 }
      },
      {
        id: "k2-perimeter", label: "PERIMETER", icon: "guard", x: 83, y: 30,
        title: "Small Gears",
        body: [
          "At the fence you find a young guard from Bulgaria who has been on duty since midnight. He shows you the searchlight and the rusted rifle. “At home I was a watchmaker,” he says. “Here I watch for something else.”",
          "You ask what he misses. “Small gears,” he says. You promise to write to the settlement office about a workshop. He says the last official who promised him something was a clerk in Sofia, and look where that got him. You both laugh, and then you both stop."
        ],
        fx: { gate: 1, solidarity: 2, heart: 1 }
      }
    ],
    meeting: {
      kicker: "THE EVENING MEETING", title: "Who Raises the Children?", dateline: "JUNE 1953",
      body: [
        "After supper the members debate the children’s house. The regional school in Tiberias has better laboratories and a real librarian, but it means boarding for the older children. A young teacher, Dvora, wants to keep the children on the kibbutz and start a “question hour” — and she has written your name on the blackboard as the first guest.",
        "Some parents want the regional school. Some want their children home at night. Everyone wants the President to say which is more modern. The chairman taps his glass for order three times and then gives up and nods at you."
      ],
      advisor: "helen",
      advice: "You are not their father, Albert. But you are a teacher. Teachers should be careful about telling people how to hold their own children.",
      fact: {
        id: "k2", tag: "KIBBUTZ SABBATH · TRUE HISTORY", title: "Children’s houses and the “women’s question”",
        body: "Communal sleeping in children’s houses was a defining practice of early kibbutzim. Children lived, ate and slept apart from their parents, visiting them daily; the system was meant to free women for work and protect children from adult worries. It was also criticized for the same reasons. From the 1970s most kibbutzim abandoned it. The 1953 State Education Law, passed on 12 August, created state-secular and state-religious school streams, while ultra-Orthodox schools largely stayed outside the new system.",
        sources: [
          { label: "Wikipedia: Kibbutz", url: "https://en.wikipedia.org/wiki/Kibbutz" },
          { label: "Wikipedia: Streams Method in Israeli education", url: "https://en.wikipedia.org/wiki/Streams_Method_in_Israeli_education" }
        ]
      },
      reframe: {
        attribution: "Dvora, the teacher, in a note tucked into the class register",
        text: "“They do not need another examination. They need a reason to believe the future is theirs. Bring them a question, not a lecture.”"
      },
      options: [
        {
          id: "a", kind: "THE REGIONAL SCHOOL", title: "Send the older ones to Tiberias",
          text: "Back the boarding school. Better laboratories, better books, a real librarian. The children will come home on Thursdays.",
          fx: { children: 6, wonder: 2, state: 1, heart: -1, table: -2, solidarity: -3 },
          outcome: [
            "The vote goes narrowly for the regional school. On Thursday afternoons the bus brings home children with new words and city shoes; on Sunday mornings it takes them away again. The laboratory in Tiberias is indeed better; one of Tel Or’s children will publish her first paper there before she is eighteen.",
            "The children’s house is quieter. Dvora stays and starts a Saturday question hour for the younger ones anyway. The older children write letters home that are more polished and less confiding than before. Nobody calls this a mistake, exactly. It is a trade."
          ],
          headline: "TEL OR SENDS ITS ELDERS TO THE REGIONAL SCHOOL"
        },
        {
          id: "b", kind: "THE SHARED SHIFT", title: "Keep them home; share the teaching",
          text: "Keep the children on the kibbutz. Put every adult — including the President — on a teaching rotation. Ask the regional school to send its librarian once a week.",
          fx: { children: 4, wonder: 3, heart: -2, table: -1, solidarity: 5 },
          outcome: [
            "The rotation sheet now includes “Einstein, A. — nature of light, Thursday, ages 9–12.” The first lesson is chaos: twenty-nine children, one broken prism, and a teacher who has forgotten that nine-year-olds cannot sit still for an hour. The second lesson is better. By the fourth, a girl has built a pinhole camera out of a shoebox.",
            "Some lessons are disasters. The children learn that adults are not omniscient; the adults learn that children are not empty jars. The librarian comes on Thursdays and stays until the bus. At the end of the year, the regional school asks whether it can send some of its teachers to observe the question hour."
          ],
          headline: "EINSTEIN TEACHES LIGHT TO NINE-YEAR-OLDS"
        },
        {
          id: "c", kind: "NOT MY BUSINESS", title: "It is not the President’s business",
          text: "Tell them the state does not raise children; parents and members do. Offer to come back for the Sabbath and leave the decision to them.",
          fx: { solidarity: 2, children: -2, wonder: -2, heart: 1 },
          outcome: [
            "The meeting argues for two hours and votes to keep things as they are. Dvora’s question hour dies for lack of a guest. The children’s house continues as before, which is to say it continues to be understaffed, overcrowded and loved.",
            "You feel the way you feel when an experiment fails for lack of a clean lens. You have respected their autonomy and withheld your imagination. On the bus back to Jerusalem, you draft a letter to Dvora and then do not send it."
          ],
          headline: "TEL OR KEEPS ITS CHILDREN HOME; NO DECISION"
        },
        {
          id: "d", kind: "THE QUESTION BOX", title: "The question box", frame: 2,
          text: "Give them neither the city nor a slogan. Install a wooden question box in the children’s house. Each Friday, answer one question on the kibbutz radio; train the older children to teach the younger ones. Ask the Arab school in the next village to send questions too.",
          fx: { wonder: 6, state: 1, heart: -2, table: 1, children: 7, solidarity: 3, gate: 4 },
          outcome: [
            "The first question is: “If a train goes the speed of light, do the cows still need milking?” You answer by talking about clocks and cows for eleven minutes. The second is from a girl in the village school: “Why is the moon orange here and white in my grandmother’s stories?” You do not know, so you ask the children what they think, and they argue about dust and distance for an hour.",
            "By winter the Thursday question hour has a waiting list. The older children take turns teaching the younger ones; the librarian comes on Thursdays and stays until the bus; Dvora is promoted to “coordinator of questions,” a title the regional council refuses to recognize but the children love. The wooden box is refilled twice a week, and nobody has voted on whether it is modern."
          ],
          headline: "THE QUESTION BOX: TEL OR’S CHILDREN STUMP THE PRESIDENT"
        }
      ]
    }
  },

  {
    kind: "kibbutz", id: "k3", visitNo: 3, act: "ACT I — THE OATH", actShort: "I",
    title: "The Fence", dateline: "NOVEMBER 1953 · KIBBUTZ TEL OR, GALILEE",
    caption1: "KIBBUTZ TEL OR. NOVEMBER 1953. THE NEWS FROM QIBYA HAS REACHED THE FISH POND.",
    caption2: "The regional council wants a new perimeter fence. The village’s olive groves lie on the kibbutz side of the shortcut.",
    hotspots: [
      {
        id: "k3-workshop", label: "WORKSHOP", icon: "gear", x: 10, y: 72,
        title: "A Tractor Named After Nobody",
        body: [
          "The kibbutz mechanic, Yosef, is rebuilding a 1930s tractor with parts scavenged from a British army dump. He asks you to hold the lamp. “You know what a tractor is?” he says. “A horse that argues.”",
          "You hand him a wrench and think about the unified field: everything is connected, but mostly by rust."
        ],
        fx: { solidarity: 2, wonder: 1, heart: 1 }
      },
      {
        id: "k3-guard", label: "GUARD POST", icon: "guard", x: 34, y: 70,
        title: "Two Hours on the Night Watch",
        body: [
          "You take the two a.m. watch with a thermos of tea. A searchlight sweeps the orchard. The guard tells you his mother in Bulgaria warned him not to come; he came anyway.",
          "“What are we guarding?” you ask. “The right to complain about the food,” he says. You decide this is the most accurate definition of a state you have heard all year."
        ],
        fx: { solidarity: 2, gate: 1, heart: -1 }
      },
      {
        id: "k3-olive", label: "OLIVE PATH", icon: "leaf", x: 62, y: 72,
        title: "The Shortcut",
        body: [
          "At noon you walk the path that Arab villagers use to reach their groves. An old farmer, Abu Salim, is gathering olives with two grandsons. He offers you an olive. It is bitter. “Good,” he says. “The bitter ones make the best oil.”",
          "You ask about the new fence. He shrugs: “A fence is only a wall that has not yet decided to be a door.”"
        ],
        fx: { gate: 3, peace: 1, wonder: 1 }
      },
      {
        id: "k3-dining", label: "DINING HALL", icon: "pot", x: 84, y: 67,
        title: "The Empty Chair",
        body: [
          "At lunch a member reads aloud a letter from a cousin in Haifa calling for revenge for Qibya. Another member reads a letter from a teacher in Jerusalem calling it a massacre. Both letters are passed around with the bread. Nobody throws anything.",
          "The chairman says, “We will eat first. Then we will argue.” You think: this may be the most civilized political institution in the country."
        ],
        fx: { solidarity: 2, gate: 1, table: 1 }
      }
    ],
    meeting: {
      kicker: "THE EVENING MEETING", title: "The Shared Well", dateline: "NOVEMBER 1953",
      body: [
        "The regional council has approved a new perimeter fence, and the question is where to run it. The army wants it along the shortcut, which would cut the village off from its olive groves and from the kibbutz well in the dry months. Some members say security comes first. Others say the village has never harmed them.",
        "The young guard at the fence says he can watch a gate; he cannot watch a grudge. The chairman turns to you. You are the President of the whole country, but tonight you are a guest on a kibbutz with a map on the table and a decision to make."
      ],
      advisor: "dayan",
      advice: "Build the fence. Then put a gate in it, and put someone you trust on the gate. A fence with no gate is a prison; a gate with no fence is a rumour.",
      fact: {
        id: "k3", tag: "KIBBUTZ SABBATH · TRUE HISTORY", title: "Fences, neighbours and the military administration",
        body: "After 1948, the roughly 150,000 Arabs who remained in Israel lived under military administration until 1966; land and water rights were tightly controlled. Border kibbutzim lived with night watches, searchlights and fedayeen raids, and after Qibya in October 1953 reprisal raids multiplied. Einstein had argued for Jewish–Arab coexistence and was critical of nationalism on both sides; he saw the Hebrew University as a house of science for all peoples. A fence can be a border, a shield — or a way of not having to see the neighbours.",
        sources: [
          { label: "Wikipedia: Arab citizens of Israel", url: "https://en.wikipedia.org/wiki/Arab_citizens_of_Israel" },
          { label: "History.com: When Einstein Was Asked to Become President of Israel", url: "https://www.history.com/articles/albert-einstein-presidency-israel" }
        ]
      },
      reframe: {
        attribution: "Abu Salim, farmer from the next village, in a note delivered with an olive leaf",
        text: "“A wall between neighbours should have a door. Otherwise it is only a mirror.”"
      },
      options: [
        {
          id: "a", kind: "THE FENCE FIRST", title: "Fence it all; close the shortcut",
          text: "Back the army’s line. Build the fence, lock the gate at night, and let the village take the long road.",
          fx: { state: 4, peace: -3, wonder: -1, heart: -1, solidarity: 3, gate: -7 },
          outcome: [
            "The fence goes up in a week: wire, posts, a searchlight, a padlock. The olives are picked late that year; some rot on the trees. The guard spends his nights watching a gate that nobody uses. On the other side, the village remembers who voted for the shortcut.",
            "Security reports call the perimeter “adequate.” The political officer in Nazareth notes “increased local tension.” Abu Salim sends no more olives. In the spring, one of his grandsons is arrested for cutting the fence at night. It is hard to say which came first, the fence or the grandson."
          ],
          headline: "TEL OR CLOSES THE SHORTCUT"
        },
        {
          id: "b", kind: "THE OPEN PATH", title: "No fence on the path",
          text: "Leave the shortcut open. Post a volunteer night watch in the orchard instead. Trust the neighbours and take the risk.",
          fx: { peace: 5, wonder: 3, state: -3, solidarity: -2, gate: 7, table: -1 },
          outcome: [
            "The first nights are tense. The volunteers drink a great deal of tea and see many imaginary figures among the trees. Nothing happens for a week. Then a cow gets loose, and Abu Salim’s grandsons bring it back before breakfast, and one of them stays to help fix the pump.",
            "The regional council calls you naive. The army calls the kibbutz “a gap in the line.” The kibbutz keeps its shortcut. The olives are picked on time. Whether the gap is a vulnerability or the only reason the village has a reason to keep the peace is a question the map cannot answer."
          ],
          headline: "TEL OR LEAVES THE PATH OPEN"
        },
        {
          id: "c", kind: "THE ESCORTED GATE", title: "A gate with a guard",
          text: "Build the fence, but keep a stile at the shortcut; villagers pass during daylight under the guard’s eye. It is not trust and not a wall — it is a routine.",
          fx: { state: 4, peace: 2, wonder: 0, heart: -1, solidarity: 3, gate: 3 },
          outcome: [
            "The stile works. The guard learns the names of the grandsons; the grandsons learn that the guard takes his tea without sugar. Old women stop bringing olives as gifts for a while, then start again. The padlock is still on the main gate; the stile is open from six to six.",
            "Routine is not friendship, but it is not war either. The regional council calls it “a pragmatic compromise,” which is its highest praise. Abu Salim calls it “a fence that learned to bend a little.” You take that as a pass."
          ],
          headline: "A GATE WITH A GUARD AT TEL OR"
        },
        {
          id: "d", kind: "THE SHARED WELL", title: "The shared well", frame: 2,
          text: "Run the fence on the far side of the orchard, and deepen the kibbutz well so both communities can draw water. Hire Abu Salim’s sons to build the stone channel; put a plaque on it with both names — in Hebrew and Arabic.",
          fx: { state: 3, peace: 6, wonder: 5, heart: -1, table: 3, solidarity: 3, gate: 8 },
          outcome: [
            "The channel is finished before the first rain. The plaque reads “Well of the Two Sons.” It is a small well, as wells go; the ceremony is attended by more chickens than dignitaries. Abu Salim’s eldest son shakes your hand and says his father was right about doors.",
            "When the next border alert comes, Abu Salim telephones the kibbutz before the regional council does. Dayan sends a one-line note: “Now I know why they call you a president.” The fence still stands on the far side of the orchard. Nobody has tried to cut it. The water is one metre higher on both sides."
          ],
          headline: "THE WELL OF TWO SONS: TEL OR SHARES ITS WATER"
        }
      ]
    }
  },

  {
    kind: "kibbutz", id: "k4", visitNo: 4, act: "ACT II — THE TIGHTROPE", actShort: "II",
    title: "The Atomic Lab", dateline: "JANUARY 1954 · KIBBUTZ TEL OR, GALILEE",
    caption1: "KIBBUTZ TEL OR. JANUARY 1954. THE OLD CHICKEN COOP HAS A NEW SIGN.",
    caption2: "Three magenta blades on a blue door: the trefoil has existed since 1946. The chickens have moved next door and are not happy.",
    hotspots: [
      {
        id: "k4-orchard", label: "ORCHARD", icon: "tree", x: 10, y: 72,
        title: "The Glowing Lemon",
        body: [
          "The lab’s first field test is a tracer in one lemon tree: a pinch of phosphorus-32, a leaf, a Geiger counter. A member named Yitzhak refuses to eat anything from that row. “It will glow in the dark,” he says.",
          "You explain that the tracer is invisible and harmless in such tiny amounts, and that it tells the orchard which roots are drinking. “Then you eat the lemon,” he says. You do. It is a very good lemon."
        ],
        fx: { table: 2, wonder: 1, solidarity: 1, heart: 1 }
      },
      {
        id: "k4-kitchen", label: "KITCHEN", icon: "pot", x: 34, y: 70,
        title: "Atom Eggs",
        body: [
          "The chickens were not consulted about their former coop. They have moved into a shed beside the kitchen and are laying as usual. The cook, Sarah, holds up an egg: “Is it radioactive?”",
          "“Only if the chicken has been reading the bulletin,” you say. She laughs, then makes you hold the egg while she finishes the soup. You hold it carefully. It is an egg."
        ],
        fx: { table: 2, solidarity: 2, heart: 1 }
      },
      {
        id: "k4-children", label: "CHILDREN’S HOUSE", icon: "school", x: 62, y: 71,
        title: "The Cloud Chamber",
        body: [
          "You spend the afternoon building a cloud chamber with four children: dry ice, ethanol, a torch and a saucer. A white thread appears, then another. “That’s an electron,” you say. “Where does it come from?” asks a girl. “The sky,” you say. “Everything is falling through us.”",
          "For a moment nobody speaks. Then a boy asks if they can put a mouse in it. You say no. He asks if they can put a chicken in it. You say definitely no."
        ],
        fx: { children: 3, wonder: 2, heart: 1 }
      },
      {
        id: "k4-tower", label: "WATER TOWER", icon: "drop", x: 83, y: 30,
        title: "The Dry Well",
        body: [
          "The water tower is full; the village well is not. The kibbutz pump draws from the same underground seam. Down at the fence, Abu Salim’s youngest son is measuring the well with a knotted rope. He shows you the wet mark, two hand-spans below where it used to be.",
          "“The lab measures water in the trees,” he says. “Who measures it for us?” You have no answer. You write the question on the lab’s blackboard."
        ],
        fx: { gate: 3, peace: 1, wonder: 1, heart: -1 }
      },
      {
        id: "k4-lab", label: "ATOMIC LAB", icon: "flask", x: 53, y: 50, free: true, special: "lab",
        title: "The Chicken Coop Lab",
        caption: ["KIBBUTZ TEL OR. THE OLD CHICKEN COOP. 2:15 P.M.", "The door says ☢ in three languages: Hebrew, Arabic and Chicken."],
        intro: [
          "The lab smells of whitewash, soldering flux and, faintly, of chickens. On the bench: a Geiger counter, a rack of test tubes, a jar of soil and a banana someone has brought as a joke.",
          "Tamar, the young physicist from the Weizmann Institute, hands you the probe. “We have ten minutes before the chickens stage a counter-revolution. Pick the first sample for the public notebook.”"
        ],
        options: [
          {
            id: "banana", label: "THE BANANA", title: "Put the banana under the counter first",
            text: "If you are going to explain radioactivity to a kibbutz, start with the fruit bowl.",
            fx: { wonder: 2, children: 1, heart: 1 },
            outcome: [
              "It clicks. Bananas are rich in potassium, and a tiny fraction of natural potassium is radioactive potassium-40. Every banana is a little radioactive. So are you. So is the concrete floor and the sea.",
              "“The dose is trivial,” Tamar says. You write in the public notebook: “Everything is a little radioactive. The trick is to know how much.” A child on tiptoe reads it over your shoulder and nods, satisfied."
            ]
          },
          {
            id: "watch", label: "THE WRISTWATCH", title: "Test the luminous wristwatch next",
            text: "A watch dial that glows in the dark; the clicks are fast and steady.",
            fx: { wonder: 2, state: 1, heart: 1 },
            outcome: [
              "The clicks come fast, like hail on a tin roof. Radium-based luminous paint was common in the 1950s — and sometimes disastrous for the workers, mostly women, who painted the dials with fine brushes. You put the watch down carefully.",
              "“A good instrument tells you when to stop,” you say. Tamar writes that down too. The watch goes back on the wrist of the kibbutz secretary, who promises not to lick it."
            ]
          },
          {
            id: "soil", label: "THE ORCHARD SOIL", title: "Start with the boring sample",
            text: "A jar of soil from the lemon row. The reading will be unremarkable. That is the point.",
            fx: { table: 2, wonder: 1, solidarity: 1, gate: 1 },
            outcome: [
              "The probe clicks at a slow, unhurried rate. The tracer has done its work invisibly; the soil is ordinary; that is the result. “Publish it,” you say. “Most truth is boring. That is how you can tell it from propaganda.”",
              "Tamar writes the boring result on the first page of the public notebook and tapes the notebook to the dining-hall noticeboard. By evening, three members have read it and one has corrected your handwriting in the margin."
            ]
          }
        ]
      },
      {
        id: "k4-outhouse", label: "OUTHOUSE", icon: "trefoil", x: 94, y: 75, free: true, special: "tentacle", edge: true,
        title: "The Outhouse at the End of the Universe",
        caption: ["KIBBUTZ TEL OR. THE OUTHOUSE BEYOND THE FISH POND. LATE.", "Someone has painted a trefoil on the door and written underneath: “DANGER — DO NOT FLUSH.”"],
        intro: [
          "The door swings open before you touch it. A purple tentacle is squeezed into the outhouse, wearing what appears to be a very small lab coat. It looks at you the way a commuter looks at a train that has just left without him.",
          "“Finally! A human with tenure. Listen carefully: I am a tentacle from the year 1993. I borrowed a time-travelling portable toilet to stop a sludge machine, missed by thirty-nine years, and landed in your outhouse. It was supposed to be a portable toilet. You people have added a fish pond.”",
          "It waves a sucker at the trefoil on the door. “The radiation trefoil has existed since 1946, so technically I am period-appropriate. Are you going to stand there doing physics, or are you going to help?”"
        ],
        options: [
          {
            id: "a", label: "HELP IT HOME", title: "Give it a map, a compass and a letter of transit",
            text: "“Wrong century, right paperwork.” Sign a presidential letter asking any Israeli official to extend “every courtesy to the bearer, a visiting tentacle of good character.”",
            fx: { wonder: 2, heart: 1, gate: 1 },
            outcome: [
              "The tentacle reads the letter twice, folds it into a pocket of its lab coat, and produces a purple calling card from somewhere that is probably not a pocket. “Right. 1993. If you ever need a favour from a tentacle with a time machine — and you will, everybody does — flush twice.”",
              "It squeezes back into the outhouse. There is a sound like a bath emptying. The door closes. On the floor is the calling card, a faint smell of plums, and a single grape-flavoured sweet wrapped in foil stamped “1993.” You put the card in your notebook. Nobody in Jerusalem will believe a word of this, which is probably for the best."
            ]
          },
          {
            id: "b", label: "ASK ABOUT 1993", title: "While it’s here — what is 1993 like?",
            text: "You have a time traveller in an outhouse. You are a physicist. Ask better questions.",
            fx: { wonder: 2, heart: 1, children: 1 },
            outcome: [
              "“1993? Great, if you like television. Bad, if you like privacy. There’s a president named Clinton, a thing called the Internet that is mostly libraries and shouting, and a film about dinosaurs that will ruin weekends for a decade. Also, everyone has a portable telephone and uses it mostly to say they are on the train.”",
              "You understand perhaps one word in five. You ask whether the unified field theory has been solved. The tentacle looks shifty. “Define ‘solved.’” It slips back into the outhouse, leaving behind a jar of pickles from 1993 and a strong sense that the future is going to be very noisy."
            ]
          },
          {
            id: "c", label: "IMPOUND THE TIME MACHINE", title: "This outhouse is now a national laboratory",
            text: "A working time machine, on Israeli soil, unattended? You are the President. You confiscate it for the good of the state.",
            fx: { state: 1, wonder: 1, heart: 1 },
            outcome: [
              "You announce, with as much dignity as a man can muster outside an outhouse, that the vehicle is impounded in the name of the State of Israel. The tentacle stares at you. Then it laughs so hard the door rattles.",
              "“You people! That’s not a time machine, it’s an outhouse with a trefoil painted on it. I’m parked around the corner in a portable toilet. But congratulations on the paperwork.” It vanishes with a wet pop, leaving a note: “P.S. You’ll get a ministry for this by Thursday.” You do not mention the incident to the Cabinet."
            ]
          }
        ]
      }
    ],
    meeting: {
      kicker: "THE EVENING MEETING", title: "What Shall the Chicken Coop Be For?", dateline: "JANUARY 1954",
      body: [
        "After supper the lab’s future is debated. The Defence Ministry has sent a sealed envelope marked “Classified — eyes only.” The US embassy has sent a nicer envelope marked “Atoms for Peace — model project.” Abu Salim’s son has sent no envelope at all; he is sitting at the back of the dining hall with the question about the well.",
        "The young physicist Tamar waits by the blackboard with a piece of chalk. The members look at you. The old chicken coop is warm from the people inside it, and smells faintly of both solder and poultry."
      ],
      advisor: "ben",
      advice: "You have given the world a charter. Good. Now the world will send inspectors, journalists and a few real scientists. Keep the soldiers out of the chicken coop until we know what we have.",
      fact: {
        id: "k4", tag: "KIBBUTZ SABBATH · TRUE HISTORY", title: "Atoms for Peace — and the real road to Dimona",
        body: "Eisenhower’s “Atoms for Peace” speech of 8 December 1953 proposed pooling fissile material for peaceful uses and led to the IAEA. In reality, Israel’s nuclear program began quietly in the 1950s; after the Suez crisis, France agreed to help build a reactor in the Negev. Construction at Dimona began in 1958 and the project became public in 1960. Israel has never confirmed or denied possessing nuclear weapons and is not a party to the NPT. The chicken coop laboratory at Tel Or is fiction; the dream of turning the atom to water and medicine was not.",
        sources: [
          { label: "Wikipedia: Atoms for Peace", url: "https://en.wikipedia.org/wiki/Atoms_for_Peace" },
          { label: "Wikipedia: Nuclear program of Israel", url: "https://en.wikipedia.org/wiki/Nuclear_program_of_Israel" }
        ]
      },
      reframe: {
        attribution: "Tamar, the physicist, passing a note forward from the lab bench",
        text: "“A laboratory with a fence around it is only a bigger kind of fear. Let us be useful in public. If we are going to fail, let us fail where people can see the data.”"
      },
      options: [
        {
          id: "a", kind: "THE STATE’S LAB", title: "Classify it; let the state decide",
          text: "Hand the lab to the Defence Ministry. Let the best minds work with the best equipment, and let the neighbours ask their questions at the ballot box.",
          fx: { state: 6, wonder: -3, peace: -3, heart: -1, table: -1, children: -1, solidarity: 1, gate: -5 },
          outcome: [
            "The Geiger counter moves to a guarded shed near Tel Aviv. The chickens return to their coop. Tamar goes with the equipment but stops publishing; she sends you a postcard at Passover with nothing on it but a trefoil and a question mark.",
            "The village well is still low. Abu Salim’s son leaves before the coffee. The kibbutz got its classification and lost its laboratory; the state got a file and lost a neighbour. It is not clear who won."
          ],
          headline: "TEL OR LAB GOES UNDERGROUND"
        },
        {
          id: "b", kind: "THE LOCAL LAB", title: "Keep it small, local and useful",
          text: "Refuse both envelopes. The lab works for the orchard, the clinic and the kibbutz. Publish the results in Hebrew and Arabic on the dining-hall noticeboard. No secrets; no promises of grandeur.",
          fx: { wonder: 4, state: -1, peace: 2, heart: -1, table: 4, children: 2, solidarity: 3, gate: 3 },
          outcome: [
            "The neutron probe finds the wet layer under the lemon row; the orchard needs a third less water that summer. The clinic gets its first tracer kit. The Hebrew and Arabic results go up side by side on the dining-hall noticeboard, and Sunday becomes a small tourist attraction for farmers from three villages.",
            "The Defence Ministry is not pleased. The US embassy is puzzled. Tamar is delighted. “We are not making history,” she says. “We are making irrigation.” You tell her that in the long run those are usually the same thing."
          ],
          headline: "TEL OR’S OPEN LAB: RESULTS ON THE NOTICEBOARD"
        },
        {
          id: "c", kind: "THE SHOWCASE", title: "Host the Americans’ Atoms for Peace open day",
          text: "Say yes to the embassy: a ribbon, a speech, a photograph of the President of Israel and the US Ambassador beside a chicken coop. Take the equipment and the grants; keep the research civilian.",
          fx: { state: 6, wonder: 4, peace: 1, heart: -2, table: -2, children: 1, solidarity: -1, gate: -2 },
          outcome: [
            "The open day is a success. The ambassador makes a speech about “the atom’s better angels”; a brass band from Tiberias plays; the chickens are kept out of sight. The Americans donate a better counter and a small grant for a second lab assistant. The photographs are excellent.",
            "Abu Salim’s son stands outside the fence with his rope, watching the cars arrive. The lab has money now. It also has a gate, a ribbon and a schedule of visitors. Tamar pins the aquifer question to the wall where the ribbon was; it is still unanswered."
          ],
          headline: "ATOMS FOR PEACE COMES TO TEL OR"
        },
        {
          id: "d", kind: "THE OPEN LAB", title: "The open lab", frame: 2,
          text: "Put the lab under a joint civilian charter: kibbutz members, Hebrew University students, and teachers and farmers from the Arab villages. The first project is the shared aquifer — measure it together, publish the numbers in Hebrew, Arabic and English, and let the well serve both communities.",
          fx: { wonder: 7, state: -2, peace: 6, heart: -2, table: 3, children: 3, solidarity: 3, gate: 8 },
          outcome: [
            "It takes a month to agree on the procedure and a week to drill the first test bore. The aquifer map is pinned in the dining hall, the village school and the regional council office. It shows what everyone suspected and nobody had measured: the kibbutz pump and the village well are drinking from the same underground lake.",
            "The Defence Ministry’s classified envelope is returned unopened. The US embassy sends a polite letter and then a grant. Tamar paints “OPEN” on the door in three languages and leaves the trefoil where it is. On Fridays, children from the village and the kibbutz take turns reading the Geiger counter. It clicks. They write down the number. The well rises a little; the arguments get much better."
          ],
          headline: "THE OPEN LAB: TEL OR MEASURES THE AQUIFER WITH ITS NEIGHBOURS"
        }
      ]
    }
  },

  {
    kind: "kibbutz", id: "k5", visitNo: 5, act: "ACT II — THE TIGHTROPE", actShort: "II",
    title: "The Newcomers", dateline: "NOVEMBER 1954 · KIBBUTZ TEL OR, GALILEE",
    caption1: "KIBBUTZ TEL OR. NOVEMBER 1954. FORTY NEWCOMERS FROM MOROCCO AND IRAQ.",
    caption2: "The dining hall smells of cumin. Reb Shlomo wants somewhere to pray. The children want to know why they are called “the new ones.”",
    hotspots: [
      {
        id: "k5-shack", label: "ABSORPTION SHACK", icon: "house", x: 10, y: 72,
        title: "The Inventory",
        body: [
          "In the newcomers’ barrack, a family from Casablanca has unpacked three suitcases: clothes, a copper pot, and a framed photograph of a rabbi. The mother, Simcha, apologizes for the mess.",
          "You tell her your own desk is a catastrophe of letters. She smiles. “Then you are also at home,” she says, and moves a pile of laundry so you can sit down."
        ],
        fx: { gate: 2, solidarity: 1, heart: 1 }
      },
      {
        id: "k5-kitchen", label: "KITCHEN", icon: "pot", x: 34, y: 70,
        title: "Couscous and Gefilte Fish",
        body: [
          "The kitchen smells of saffron and onions. The cook, a Ukrainian-born woman named Sonya, lifts a lid and sighs. “They put cinnamon in the fish,” she says, wounded.",
          "You taste it. It is excellent. “Then we have two recipes,” you say. “That is one more than we had yesterday.” Sonya mutters something about professors and goes to find a larger pot."
        ],
        fx: { table: 2, gate: 1, wonder: 1 }
      },
      {
        id: "k5-culture", label: "CULTURE HALL", icon: "book", x: 62, y: 71,
        title: "A Minyan in the Dining Hall",
        body: [
          "The grandfather, Reb Shlomo, spreads a prayer shawl over a corner of the dining hall. “In Morocco we prayed on time,” he says. “Here the cows decide the hour.”",
          "You sit beside him and ask him to teach you one blessing. He does. You get the melody right and the words wrong, which pleases him enormously. “Even a genius,” he says, “needs a teacher.”"
        ],
        fx: { gate: 2, children: 1, wonder: 1 }
      },
      {
        id: "k5-clinic", label: "CLINIC", icon: "heart", x: 84, y: 67,
        title: "The Nurse’s Queue",
        body: [
          "The clinic is a room with a scale, a bed and a nurse who has not slept. She shows you a chart: three children with trachoma, one with a heart murmur, a woman expecting twins.",
          "“The lab is wonderful,” she says. “But I need a doctor and a second nurse.” You write it down. You write it down twice."
        ],
        fx: { table: 1, children: 2, heart: 1 }
      }
    ],
    meeting: {
      kicker: "THE EVENING MEETING", title: "One Table, Two Kitchens?", dateline: "NOVEMBER 1954",
      body: [
        "The newcomers have asked to cook their own Sabbath dinner once a week and to hold a service in the culture hall. The veteran members are split: some say religion has no place in a kibbutz; some say the newcomers are refusing to become “real” kibbutzniks; the cook says her kitchen cannot run two menus.",
        "The newcomers sit together at one table and wait. Reb Shlomo’s prayer shawl is folded on his knees. Simcha’s copper pot is on the floor beside her chair. The chairman recognises you."
      ],
      advisor: "golda",
      advice: "I have sat with a thousand newcomers. Do not tell them to be grateful. Ask what they brought. Then make room at the table.",
      fact: {
        id: "k5", tag: "KIBBUTZ SABBATH · TRUE HISTORY", title: "Mass immigration and the Mizrahi encounter",
        body: "Between 1948 and 1951, more than 680,000 Jews immigrated to Israel, more than doubling the Jewish population. By 1951, 127 ma’abarot held around 250,000 people, about three quarters of them Mizrahi Jews from North Africa and the Middle East. Kibbutzim absorbed some newcomers, but many found the secular, Ashkenazi culture of the old-timers alien — and were treated as “new” long after they arrived. Within a generation, Mizrahi Jews transformed Israeli society, politics and food.",
        sources: [
          { label: "Jewish Virtual Library: Immigration Since 1948", url: "https://jewishvirtuallibrary.org/immigration-since-1948" },
          { label: "Wikipedia: Ma’abarot", url: "https://en.wikipedia.org/wiki/Ma%27abarot" }
        ]
      },
      reframe: {
        attribution: "Simcha, newcomer from Casablanca",
        text: "“We did not come to be remade. We came to be met. Let us cook for you once. If you still dislike our food afterward, at least you will dislike it knowing its name.”"
      },
      options: [
        {
          id: "a", kind: "ONE TABLE, ONE WAY", title: "Back the old-timers: one table, one rule",
          text: "The kibbutz has one kitchen, one language of work, one secular Sabbath. Newcomers are welcome to join it — but not to build a second kibbutz inside the first.",
          fx: { state: 2, wonder: -3, heart: -1, table: -2, children: -1, solidarity: 3, gate: -7 },
          outcome: [
            "The vote is close and the old-timers win. No service is held; no separate dinner is cooked. Reb Shlomo folds his prayer shawl and does not bring it to the dining hall again. Within a year, three families leave for Beersheba. The cumin disappears from the kitchen. The dining hall is quieter.",
            "The kibbutz has kept its rule. It has also lost some of the people the rule was supposed to serve. Simcha’s copper pot is seen again only at the bus stop."
          ],
          headline: "TEL OR VOTES FOR ONE TABLE"
        },
        {
          id: "b", kind: "LET THEM PRAY AND COOK", title: "Back the newcomers",
          text: "Let them hold their service and cook their Sabbath dinner. The collective is not a fortress; it is a table with leaves in it.",
          fx: { state: -2, wonder: 4, peace: 2, heart: -1, table: 3, children: 2, solidarity: -2, gate: 7 },
          outcome: [
            "The first Sabbath dinner is a triumph of couscous, fish, silence and argument. Reb Shlomo chants, and even the atheists stand. Sonya admits, after the third helping, that cinnamon in fish is “not a crime.” Three old-timers ask for the recipe; two mutter about “the synagogue”; one writes a stiff letter to the regional council.",
            "It is noisy, awkward and alive. The newcomers stop being “the new ones” at the table, though the children still call them that in the yard. Some veterans feel the kibbutz has changed. It has. That was always what a kibbutz was for."
          ],
          headline: "TWO KITCHENS, ONE SABBATH AT TEL OR"
        },
        {
          id: "c", kind: "THE COMPROMISE", title: "A separate kitchen once a month, no formal service",
          text: "Allow a monthly “guests’ dinner” with the newcomers’ dishes. No prayer service; no religious symbols in the culture hall. Ask them to be patient.",
          fx: { state: 1, wonder: -1, heart: -1, table: 1, children: 0, solidarity: 1, gate: 1 },
          outcome: [
            "The dinner is held once a month. It is delicious and slightly awkward, like a first date arranged by a committee. Reb Shlomo prays quietly on his own in the corner of the culture hall; nobody joins him and nobody stops him. The children learn to make couscous and then go back to their usual arguments.",
            "Patience is asked for; patience is given; not much changes. The older members call it a success because there was no fight. Simcha calls it “a start.” Both are being truthful."
          ],
          headline: "A MONTHLY TASTE OF MOROCCO AT TEL OR"
        },
        {
          id: "d", kind: "THE TABLE OF MANY KITCHENS", title: "Two kitchens, one table", frame: 2,
          text: "Keep one dining hall and one long table. Once a month, every group — Moroccan, Iraqi, Polish, Yemenite, sabra — cooks its Sabbath dish and teaches it to the others. Build a small plain room for prayer and study with no flag on the wall; if the old-timers want a lecture on relativity on Friday nights, they can have that too.",
          fx: { wonder: 6, state: 1, peace: 4, heart: -2, table: 5, children: 4, solidarity: 5, gate: 9 },
          outcome: [
            "The first “Table of Many Kitchens” fills the dining hall twice over. Sonya learns to make couscous; Simcha learns to make chicken soup; both refuse to admit the other’s is better. The prayer room is quiet on weekdays and crowded on Saturdays; on Friday nights it hosts a lecture on the nature of light, which Reb Shlomo attends and heckles affectionately.",
            "A year later, when a second group arrives from Tunisia, it is the newcomers from Morocco who explain the rotation sheet to them. “You will be ‘the new ones’ for about six months,” Simcha tells them. “Then you become the ones who teach the next new ones.” Nobody voted to make the kibbutz more interesting. It simply stopped being able to pretend it was one kind of family."
          ],
          headline: "THE TABLE OF MANY KITCHENS: TEL OR MAKES ROOM"
        }
      ]
    }
  },

  {
    kind: "kibbutz", id: "k6", visitNo: 6, act: "ACT II — THE TIGHTROPE", actShort: "II",
    title: "The Long Night", dateline: "MAY 1955 · KIBBUTZ TEL OR, GALILEE",
    caption1: "KIBBUTZ TEL OR. MAY 1955. THE AIR BY THE LAKE IS SUPPOSED TO BE GOOD FOR THE HEART.",
    caption2: "The doctor is in Tiberias. The nurse is here alone. Mendel, the watchmaker, is not going to see another spring.",
    hotspots: [
      {
        id: "k6-infirmary", label: "INFIRMARY", icon: "heart", x: 10, y: 72,
        title: "The Back Room",
        body: [
          "The cot is beside a window that faces the lake. Yona, the nurse, listens to your chest with a stethoscope older than the state. “You are not to climb the water tower,” she says. “You are not to lift the milk cans. You are not to argue with the cook.”",
          "“And the cook?” you ask. “The cook may argue with you. It is good for her.”"
        ],
        fx: { heart: 2, table: 1, solidarity: 1 }
      },
      {
        id: "k6-lake", label: "THE LAKE", icon: "sail", x: 34, y: 70,
        title: "A Borrowed Boat",
        body: [
          "A fishing boat named Rivka is tied to the jetty. You check the wind, the sail and the old plug in the hull. For an hour you are not a President; you are a point of mass moving across a curved surface, which is the only kind of holiday you have ever really trusted.",
          "When you come back, you are less tired than you were before you left. Yona pretends not to notice the wet shoes."
        ],
        fx: { heart: 2, wonder: 2 }
      },
      {
        id: "k6-workshop", label: "WORKSHOP", icon: "gear", x: 62, y: 71,
        title: "The Sailing Boat",
        body: [
          "The workshop smells of cut wood and machine oil. A teenaged apprentice, Dov, is building a tiny sailboat from a plank and a pillowcase. He asks you to check the keel. “It will tip over,” you say.",
          "“Good,” he says. “Then I will know how to fix it.” You show him how to make the keel heavier and the sail smaller; he writes it down as if you had given him the secrets of the universe, which, in a way, you have."
        ],
        fx: { children: 2, wonder: 1, heart: 1 }
      },
      {
        id: "k6-children", label: "CHILDREN’S HOUSE", icon: "cradle", x: 84, y: 67,
        title: "The Story with No Ending",
        body: [
          "You read to the children from a book about a bird who flies to the moon. They stop you at every page to ask how the bird breathes. You do not know. “Then we will build a better bird,” says one.",
          "You close the book and let them design it. The designs involve many feathers, a great deal of jam and a small oxygen tank borrowed from the lab. You are not sure the jam is necessary. You are sure it is delicious."
        ],
        fx: { children: 2, wonder: 2, heart: 1 }
      }
    ],
    meeting: {
      kicker: "THE EVENING MEETING", title: "Who Sits With Mendel?", dateline: "MAY 1955",
      body: [
        "At midnight, Mendel’s breathing changes, and Yona says the end is near. The regional doctor can be reached in Tiberias, but the telephone line is down and the kibbutz car is in the yard — with a driver asleep in it, because the President is here.",
        "Someone suggests you use your authority to bring a specialist from Haifa by dawn. Someone else suggests you should be in bed. Yona looks at you. Mendel’s door is open. The lake makes its small, patient noises outside."
      ],
      advisor: "helen",
      advice: "You are not immortal because you are resting. You are resting so that you can be mortal a little later. Let the car go to Tiberias; let the nurse go to bed; let someone else sit.",
      fact: {
        id: "k6", tag: "KIBBUTZ SABBATH · TRUE HISTORY", title: "Einstein’s real heart — and the Russell–Einstein Manifesto",
        body: "In 1948 Einstein had surgery for an abdominal aortic aneurysm. He died on 18 April 1955 at Princeton Hospital, aged 76, when the aneurysm ruptured; he declined further surgery. On 11 April 1955 he had signed the Russell–Einstein Manifesto with Bertrand Russell and nine other scientists, warning that a nuclear war could end humanity. It was published on 9 July 1955, after his death. In this timeline the doctors caught the danger in time, and the President is spending May by the Sea of Galilee.",
        sources: [
          { label: "Columbia Surgery: The surgery that saved Einstein", url: "https://columbiasurgery.org/news/2015/08/27/history-medicine-ingenious-surgery-saved-world-s-smartest-man" },
          { label: "Atomic Heritage Foundation: Russell–Einstein Manifesto", url: "https://ahf.nuclearmuseum.org/ahf/key-documents/russell-einstein-manifesto/" }
        ]
      },
      reframe: {
        attribution: "Yona, the nurse, on the back of a prescription pad",
        text: "“A doctor can heal the body, but he cannot always be there. A witness can heal the fear. You are very good at sitting and thinking. Try sitting without thinking.”"
      },
      options: [
        {
          id: "a", kind: "THE CALL", title: "Pull every string for a doctor",
          text: "Phone the Health Ministry, the hospital in Tiberias, the army liaison — whoever can get a doctor here before dawn. Use the office for what it is for.",
          fx: { state: 4, wonder: 0, heart: -2, table: 3, solidarity: 1 },
          outcome: [
            "The calls go out from the kibbutz office with the operator listening in. An army ambulance arrives at 5:40 with a young doctor who has never treated a dying watchmaker before but is gentle and thorough. He does what can be done. Mendel dies at noon, with a doctor in the room and the President asleep in a chair.",
            "You have used your office for one old man. It was not a small thing; the state’s whole purpose is to make such calls possible. But you did not sit with him in the night, and that is a different kind of debt, which no ministry can settle."
          ],
          headline: "PRESIDENT CALLS ARMY AMBULANCE FOR DYING KIBBUTZ WATCHMAKER"
        },
        {
          id: "b", kind: "THE NIGHT WATCH", title: "Sit with Mendel until dawn",
          text: "Tell the driver to go home. Sit by the bed; hold the old man’s hand; listen to the lake and the clock. Let the doctor come when the road is open.",
          fx: { heart: -3, wonder: 4, solidarity: 5, gate: 1 },
          outcome: [
            "You sit. Mendel talks about a watch he made in Vilna in 1929, and a girl he did not marry, and the way the light came through the workshop window in the afternoon. Just before dawn he says, “Small gears, Mr. President. That is all we are. Small gears.”",
            "He dies as the light comes. You are very tired. You are also, for the first time in months, not afraid. Yona finds you asleep in the chair with Mendel’s hand still in yours and does not wake you for an hour."
          ],
          headline: "THE PRESIDENT KEEPS THE NIGHT WATCH"
        },
        {
          id: "c", kind: "THE DOCTOR’S ORDERS", title: "Obey the nurses: rest, no night watch",
          text: "Go to bed. Let Yona and the members do what they can. You cannot save everyone by ruining yourself.",
          fx: { heart: 5, wonder: -1, table: 1, solidarity: -2 },
          outcome: [
            "You sleep badly, then well. In the morning Mendel is still alive, barely; he dies in the afternoon while you are drinking tea on the veranda. You feel the shape of the room where you were not. Yona does not scold you. That is worse.",
            "Your pulse is steady. The Sabbath Clause holds. You have kept yourself alive for another season of decisions. Whether that is courage or prudence depends on who is keeping score, and tonight the scorekeeper is a watchmaker who has stopped ticking."
          ],
          headline: "PRESIDENT RESTS; TEL OR KEEPS ITS OWN VIGIL"
        },
        {
          id: "d", kind: "THE NIGHT SHIFT", title: "The night shift", frame: 2,
          text: "Sleep from nine until midnight; then sit with Mendel from midnight to dawn while the driver takes Yona’s list to Tiberias. At sunrise, from Mendel’s room, dictate a letter to the Health Ministry: a regional doctor and a second nurse for the Galilee. Give the young doctor from Tiberias the presidential car to get home.",
          fx: { heart: 5, state: 3, wonder: 4, table: 4, solidarity: 5, gate: 3, children: 1 },
          outcome: [
            "You sleep first, as promised. At midnight you take the chair beside Mendel and listen to the lake and the old man’s breathing. At dawn, with the door open to the light, you dictate a letter to the Health Ministry: a regional doctor for the Galilee, a second nurse for Tel Or, a salary line and a rota. The driver returns with a young doctor who stays two hours and leaves with a list and the presidential car.",
            "Mendel dies at noon, holding Yona’s hand and yours. In July the regional doctor post is approved. The Sabbath Clause survives. The young doctor from Tiberias writes to say the car was the first time a President had ever lent him anything. You write back: “It is the state’s car. I only sign for it.”"
          ],
          headline: "THE NIGHT SHIFT: PRESIDENT SITS, WRITES, AND SURVIVES"
        }
      ]
    }
  },

  {
    kind: "kibbutz", id: "k7", visitNo: 7, act: "ACT III — THE LONG SHADOW", actShort: "III",
    title: "The General Meeting", dateline: "NOVEMBER 1956 · KIBBUTZ TEL OR, GALILEE",
    caption1: "KIBBUTZ TEL OR. NOVEMBER 1956. THE SINAI CAMPAIGN IS THREE WEEKS OLD.",
    caption2: "A bus from a border settlement has arrived with twenty-three children, four mothers and a teacher. The children’s house has room if the older members double up.",
    hotspots: [
      {
        id: "k7-shelter", label: "AIR-RAID SHELTER", icon: "house", x: 10, y: 72,
        title: "Drill at Noon",
        body: [
          "The siren is a hand-cranked thing in the yard. At noon it wails, and the children file into the trench behind the dining hall with the ease of people who have practised. An evacuee girl from a border town asks if the siren is for real. “It is a rehearsal,” you say.",
          "“For what?” she asks. You have no good answer, so you give her your notebook and ask her to draw what a safe house looks like."
        ],
        fx: { children: 2, gate: 1, heart: 1 }
      },
      {
        id: "k7-dining", label: "DINING HALL", icon: "pot", x: 34, y: 70,
        title: "Radio News",
        body: [
          "The dining-hall radio is tuned to Kol Israel. A newsreader says Israeli forces have reached Sharm el-Sheikh; someone cheers; someone shushes. The cook turns the radio off and puts on a record of Yemenite songs.",
          "For a moment the dining hall is two places at once: a war and a kitchen. You think this is the truest picture of the country you have seen."
        ],
        fx: { table: 2, solidarity: 2, wonder: 1 }
      },
      {
        id: "k7-children", label: "CHILDREN’S HOUSE", icon: "cradle", x: 62, y: 71,
        title: "Twenty-Three Beds",
        body: [
          "The evacuees’ children are given blankets and a corner of the infants’ house. One boy refuses to take off his shoes; he wants to be ready to run. You sit on the floor and take off your own shoes.",
          "“Now we are both ready,” you say, “for bed.” He does not look convinced, but he unties one lace."
        ],
        fx: { children: 3, gate: 2, heart: 1 }
      },
      {
        id: "k7-tower", label: "WATER TOWER", icon: "drop", x: 83, y: 30,
        title: "The Wall of Names",
        body: [
          "From the water tower you can see the Jordan valley and, far off, a plume of smoke. The guard shows you a list taped to the railing: every member of Tel Or who has been called up, with their civilian jobs written beside their names.",
          "Against “cook” someone has written “also platoon sergeant”; against “teacher”, “also radio operator.” The kibbutz has become a small army with a very good kitchen."
        ],
        fx: { solidarity: 2, state: 1, gate: 1 }
      }
    ],
    meeting: {
      kicker: "THE GENERAL MEETING", title: "The Open Gate", dateline: "NOVEMBER 1956",
      body: [
        "The chairman reads the letter from the young members: some want private plots; some want to leave; all want to be heard. Then the teacher from the border town asks whether the evacuees can stay through the school year, not just the week.",
        "The oldest member, Rivka, says the kibbutz was built to be a home for people who had nowhere else. A young member replies that it was also built to be free. The room is very quiet. Everyone looks at you — the man who is leaving office at the end of the year, the man who was never really a kibbutznik."
      ],
      advisor: "ben",
      advice: "The country is at war, and every kibbutz is a small republic with an army of opinions. Bring the evacuees in. And do not tell them what to do about the ones who want to leave. A kibbutz that holds people prisoner is not a utopia; it is a very small prison.",
      fact: {
        id: "k7", tag: "KIBBUTZ SABBATH · TRUE HISTORY", title: "Kibbutzim at high tide",
        body: "By 1950, 214 kibbutzim held about 67,500 people — roughly 7.5% of Israel’s population, the movement’s high-water mark in share of the country. Kibbutzim were on the front lines in 1948 and again in 1956, and supplied officers, farm produce and a disproportionate number of Israel’s early elite. From the late 1950s, members leaving, rising living standards and arguments over private consumption and children’s houses put the collective under strain. The great privatization wave came after the 1980s economic crisis, but the debates had begun long before.",
        sources: [
          { label: "Jewish Virtual Library: The Kibbutz & Moshav", url: "https://jewishvirtuallibrary.org/history-and-overview-of-the-kibbutz-movement" },
          { label: "Wikipedia: Kibbutz", url: "https://en.wikipedia.org/wiki/Kibbutz" }
        ]
      },
      reframe: {
        attribution: "Rivka, founding member, passing a note hand to hand",
        text: "“A kibbutz is not a fortress or a museum. It is a question we keep asking together. If we stop asking it, the fence is all that is left.”"
      },
      options: [
        {
          id: "a", kind: "OPEN THE HOUSES", title: "Take in the evacuees; keep the collective whole",
          text: "Vote to house the border children through the year, and reject the private plots. The kibbutz survives by sharing, not by carving.",
          fx: { state: 3, wonder: 1, heart: -2, table: -1, children: 5, solidarity: 5, gate: 4 },
          outcome: [
            "The evacuees stay through the school year. The children’s house becomes a tower of blankets and quarrels; the older members double up; the kitchen cooks for forty more. The young members who wanted private plots stay too, most of them, and grumble while they dig.",
            "The meeting ends with a work roster for the next day, which is how kibbutzim end all their revolutions. The border children go home in the spring with new Hebrew slang and a drawing of the water tower. Two families from the border town ask whether they can come back to live. One does."
          ],
          headline: "TEL OR TAKES IN BORDER CHILDREN THROUGH THE SCHOOL YEAR"
        },
        {
          id: "b", kind: "PRIVATE PLOTS", title: "Let families keep private plots",
          text: "Allow each household a small plot and a share of outside earnings; better to bend the principle than lose the people.",
          fx: { state: 2, wonder: -1, heart: 0, table: 4, children: 0, solidarity: -4, gate: 1 },
          outcome: [
            "The first private plots are planted with tomatoes, herbs and a great deal of mint. The dining hall’s vegetable bill falls; a few families begin to earn extra money in town. The evacuees still stay; the children’s house still works.",
            "But the common table now has two economies, and the argument about who contributes what will last for years. The next general meeting is about fences around the private plots. The one after that is about the fence around the kibbutz."
          ],
          headline: "TEL OR ALLOWS PRIVATE PLOTS"
        },
        {
          id: "c", kind: "THE RIGHT TO LEAVE", title: "Let anyone go who wishes; welcome anyone who stays",
          text: "Do not vote to hold anyone. Help those who want to leave find housing and work in the city; ask those who stay to choose the kibbutz again, freely, every year.",
          fx: { state: -1, wonder: 4, heart: 1, table: 0, children: 1, solidarity: -2, gate: 5 },
          outcome: [
            "Eleven members leave before spring. You help two of them find flats in Haifa and a job for a third; they send a card at Rosh Hashanah. Those who stay meet in the dining hall and write a new “covenant” to be read every Yom Kippur. It is shorter than the old rules and harder to keep.",
            "The evacuees stay until the border is quiet. The kibbutz is smaller, freer and slightly sadder. In the yard, the empty rooms of the departed are used for the question box, a darkroom and a very loud nursery. Nothing is wasted, least of all the leaving."
          ],
          headline: "TEL OR LETS ITS MEMBERS CHOOSE"
        },
        {
          id: "d", kind: "THE OPEN GATE", title: "The open gate", frame: 2,
          text: "Take in all twenty-three evacuees for as long as they need. Let anyone who wants to leave go without shame — and start a “returner’s plot” where former members can come back to work for a season. Freedom and solidarity, or neither.",
          fx: { wonder: 6, state: 2, peace: 1, heart: -2, table: 2, children: 6, solidarity: 5, gate: 8 },
          outcome: [
            "The vote is nearly unanimous, which surprises everyone except the children, who are already arguing over bunks. The evacuees stay. Eleven members leave in the spring without a quarrel and three of them come back in the summer to work the returner’s plot, bringing city skills and excellent gossip.",
            "At the end of the year, the children put on a play about a bus that turned into a house. You laugh until your chest hurts, then remember to rest. Rivka, the oldest member, dies in her sleep in December. Her last note, found on the kitchen table, says: “Keep asking it.” The kibbutz keeps the note behind the question box, where the next question can see it."
          ],
          headline: "THE OPEN GATE: TEL OR TAKES IN THE CHILDREN AND KEEPS ITS NAME"
        }
      ]
    }
  }
];
