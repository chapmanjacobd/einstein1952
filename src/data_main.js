/* ==========================================================================
   THE STATE FILES — twelve alternate-history briefs, rooted in real events.
   ========================================================================== */
const MAIN_FILES = [
  {
    kind: "file", id: "f1", fileNo: 1, act: "ACT I — THE OATH", actShort: "I",
    title: "The Oath", dateline: "NOVEMBER 1952 · JERUSALEM", place: "The Knesset",
    deck: "You said yes. Now seventy-three years of thinking meet one hundred and twenty members of Knesset.",
    body: [
      "You are seventy-three years old. You have spent your life asking what light does when nobody is watching. Now you stand in the Knesset chamber in Jerusalem, and the Speaker is waiting for you to become the second President of the State of Israel.",
      "Chaim Weizmann died on 9 November. The state is five years old. Its population is swelling with refugees; its kitchens are rationed; its borders are not quiet. The presidency is a ceremonial office — a seal, a signature, a moral megaphone that the government may borrow when convenient. David Ben-Gurion offered it to you because it was impossible not to; he is still not entirely sure he wanted you to say yes.",
      "On the lectern: a Hebrew oath you have rehearsed for a week, a translation you do not need, and a country that has decided you are either its conscience or its mascot. The clerk whispers: “Mr. President-elect. They are waiting.”"
    ],
    advisor: "ben",
    advice: "You have the office. You do not have the army, the budget or the Knesset. Say little, mean it, and make the first sentence one the newspapers cannot improve.",
    fact: {
      id: "f1", tag: "TRUE HISTORY", title: "The offer — and the answer that really came",
      body: "Israel’s first president, Chaim Weizmann, died on 9 November 1952. On 14 November the newspaper Maariv floated Albert Einstein’s name; Ben-Gurion, who privately dreaded the idea of a president who spoke his mind, felt obliged to make the offer. Ambassador Abba Eban put it in a letter dated 17 November. On 18 November Einstein declined, saying he was “deeply moved” but lacked “the natural aptitude and the experience to deal properly with people and to exercise official functions.” Yitzhak Ben-Zvi was elected on 8 December 1952 and took office on 16 December.",
      sources: [
        { label: "History.com: When Einstein Was Asked to Become President of Israel", url: "https://www.history.com/articles/albert-einstein-presidency-israel" },
        { label: "Gov.il: Ben-Zvi’s election", url: "https://www.gov.il/en/pages/ben_zvi_elections" }
      ]
    },
    reframe: {
      attribution: "David Ben-Gurion, in a note passed to the lectern",
      text: "“A president who gives orders will be ignored. A president who gives reasons may be listened to. Decide which one you intend to be before you open your mouth.”"
    },
    options: [
      {
        id: "a", kind: "THE OATH", title: "A listener in the chair",
        text: "Take the oath in slow, careful Hebrew. Then tell the Knesset you intend to be a listener first: to the camps, the clinics, the border farms, the people the state has not yet learned to hear.",
        fx: { state: 4, wonder: 2, heart: -2 },
        outcome: [
          "You stumble once on “emet” — truth — and the chamber does not laugh. You say that a state is not made only of laws and guns; it is made of the people who are heard inside it. You announce a President’s Open Hour: one morning a week, no appointment, no party card, anyone may sit across from you.",
          "Ben-Gurion’s shoulders descend half an inch. Golda Meir is already writing a note about the cost of extra tea. In the gallery, a woman from a transit camp asks her neighbour whether the strange old man with the wild hair is really going to sit and listen. The neighbour says: “He said so, didn’t he?”"
        ],
        headline: "EINSTEIN TAKES OATH; ASKS TO BE HEARD, NOT CHEERED"
      },
      {
        id: "b", kind: "YIDDISH", title: "The language of the kitchen and the dead",
        text: "Speak in Yiddish, then German, from the heart. “A state is a promise made by survivors to the future. I am here to keep the promise honest.”",
        fx: { wonder: 6, heart: 3, state: -3 },
        outcome: [
          "The old members weep before you finish the first sentence. The young sabras, born here, catch every third word and lean forward anyway. For four minutes the Knesset is not a parliament; it is a room full of people remembering who they were before they became a state.",
          "Afterwards, Ben-Gurion observes drily that the President has just reminded the world that Israel is a country of refugees — as if the world needed reminding. A clerk mutters about “the language question.” But that evening, in a hundred kitchens, people repeat the phrase in Yiddish and then translate it for their children."
        ],
        headline: "“A STATE IS A PROMISE”: EINSTEIN SPEAKS IN YIDDISH"
      },
      {
        id: "c", kind: "THE NAMES", title: "Read the dead first",
        text: "Skip the speech. Read the Knesset a list of towns destroyed in Europe, then close the paper and say: “I have no words of my own. These are my credentials.”",
        fx: { wonder: 8, peace: 2, heart: -3, state: -5 },
        outcome: [
          "You read for eleven minutes. The names fall into the chamber like stones into still water: Warsaw, Vilna, Salonika, Iași, Bergen-Belsen. Ministers study their desks. The Speaker forgets to call the next item. When you stop, nobody claps. It would be obscene to clap.",
          "The session resumes in a daze. Ben-Gurion is pale with something that might be fury or grief; he says privately that you have made the presidency a memorial before it has become an office. The next morning, the newspaper prints the list in full. People cut it out and put it on their walls."
        ],
        headline: "EINSTEIN READS THE NAMES; KNESSET SITS IN SILENCE"
      },
      {
        id: "d", kind: "THE OPEN OFFICE", title: "An open door in the courtyard", frame: 2,
        text: "Take the oath. Then walk out to the courtyard, sit at a plain table, and hold the first President’s Open Hour immediately — for anyone who came: Jew, Arab, new immigrant, old pioneer, children who skipped school.",
        fx: { state: 5, wonder: 6, peace: 2, heart: -3 },
        outcome: [
          "The Knesset ushers are horrified. The courtyard fills anyway: a Yemenite stonemason with a form he cannot read, a teacher from Jaffa, a boy who wants to know if the President has ever seen an atom, and an Arab farmer from the Galilee who has walked two days to ask about a confiscated grove.",
          "You sit for three hours without a prepared speech and answer every question as best you can, writing down the ones you cannot. Ben-Gurion watches from a window and says to an aide: “Well. Now we are in trouble.” But by evening the queues in the courtyard are being compared, favourably, to the queues for the Knesset cafeteria. The presidency has acquired a door.",
          "You are exhausted. You are also, for the first time in years, exactly where you intended to be."
        ],
        headline: "THE PEOPLE’S PRESIDENT OPENS A TABLE IN THE COURTYARD"
      }
    ]
  },

  {
    kind: "file", id: "f2", fileNo: 2, act: "ACT I — THE OATH", actShort: "I",
    title: "The German Ships", dateline: "MARCH 1953 · HAIFA AND JERUSALEM", place: "Haifa Bay",
    deck: "The reparations are no longer a signature. They are steel, machinery and medicine coming over the rail of a ship.",
    body: [
      "The agreement was signed in Luxembourg on 10 September 1952 and ratified in March 1953. Now the first German goods are being unloaded at Haifa: steel for pipes, turbines for the power station, machinery, medicines. In the Knesset and on the streets, people call it “blood money”; Menachem Begin’s Herut party has made opposition to it a crusade. Synagogues have said prayers for the dead with their backs turned to the government.",
      "Ben-Gurion argues that the killers must not be allowed to inherit the property of the murdered, and that a state cannot be built out of pure indignation. A survivor’s group asks whether the President — “the most famous Jew alive” — will stand beside the ships or beside the protesters.",
      "At the port, stevedores work in silence. A woman in a headscarf watches a crate marked with German stencils swing onto the quay, and spits on the ground. Nobody tells her to stop. A reporter asks you for a sentence. Behind her, a crane groans and the next crate comes down."
    ],
    advisor: "golda",
    advice: "Half the country calls it blood money. The other half is waiting for the first ship. A president can afford to say what a prime minister cannot. Just remember which half is going to eat.",
    fact: {
      id: "f2", tag: "TRUE HISTORY", title: "The Luxembourg Agreement",
      body: "Signed by West Germany, Israel and the Claims Conference on 10 September 1952, the Reparations Agreement committed West Germany to pay 3 billion deutschmarks to Israel and 450 million to the Claims Conference, mostly in goods over twelve years. It was a political earthquake: Menachem Begin led mass protests, and the Knesset had approved negotiations only by 61 to 50. The money and machinery — ships, steel, trains, machinery — became a foundation of Israel’s early infrastructure. Einstein had supported Israel since its founding and had helped establish the Hebrew University, but he never held office and was never asked to settle this argument as President.",
      sources: [
        { label: "Wikipedia: Reparations Agreement", url: "https://en.wikipedia.org/wiki/Reparations_Agreement_between_Israel_and_the_Federal_Republic_of_Germany" },
        { label: "National Library of Israel: The Reparations Agreement and the response in Israel", url: "https://blog.nli.org.il/en/reparations-agreement/" }
      ]
    },
    reframe: {
      attribution: "A letter from a survivor in Haifa, left at the President’s residence",
      text: "“I do not want to be paid for my dead. I want a roof that does not leak and a doctor who speaks my language. Do not make me feel grateful for either.”"
    },
    options: [
      {
        id: "a", kind: "THE SPEECH", title: "Take the ships, refuse the absolution",
        text: "Back the agreement in public, but say plainly that no crate of steel can buy forgiveness. It is a debt being collected, not a reconciliation being declared.",
        fx: { state: 4, peace: 2, wonder: 3, heart: -2 },
        outcome: [
          "You speak on the Haifa docks with the cranes still moving behind you. “This is not Germany’s pardon,” you say. “It is the murderers’ debt to people who are still alive. We will take what is owed. We will not call it peace.”",
          "The stevedores nod. The survivor in the headscarf does not spit again. Ben-Gurion is relieved to have the ships blessed without a benediction; Begin’s newspaper calls you “a professor of moral bookkeeping.” The first pipes from the shipment reach a ma’abara before Passover. Nobody sings a hymn about it, which is probably right."
        ],
        headline: "EINSTEIN BACKS REPARATIONS — WITHOUT FORGIVENESS"
      },
      {
        id: "b", kind: "THE MARCH", title: "March with the protesters",
        text: "Join the demonstrators outside the Knesset. Call the agreement a blood-price and tell the government that some ledgers must not be balanced.",
        fx: { wonder: 5, heart: 2, state: -6, peace: -3 },
        outcome: [
          "You walk at the front with old socialists, yeshiva students and angry shopkeepers. The crowd roars when it sees you. A photographer catches Begin and Einstein side by side under a banner reading “NOT FOR SALE”; the picture will hang in more homes than you expect.",
          "The government is furious. Ben-Gurion says you have made the presidency an opposition party with a better tailor. The ships are unloaded anyway, under police guard. For months afterwards, every housing block built with German steel is a small, silent argument about whether you were right."
        ],
        headline: "EINSTEIN JOINS PROTEST: “SOME LEDGERS MUST NOT BE BALANCED”"
      },
      {
        id: "c", kind: "SILENCE", title: "Let the government carry it",
        text: "Say nothing in public. Sign the papers that come to your desk, and let Ben-Gurion and Sharett absorb the anger.",
        fx: { state: 2, wonder: -4, heart: 1 },
        outcome: [
          "You keep your hands clean and your name out of the papers. The ships arrive; the pipes go into the ground; the Cabinet takes the blows. It is, by the standards of politics, a success.",
          "But people who had begun to expect something else from your presidency learn to stop expecting it. A woman on the radio says: “The professor has gone quiet.” The phrase sticks. When you next hold Open Hour, fewer people come, and they are mostly people who want to complain about the weather."
        ],
        headline: "EINSTEIN STAYS SILENT AS FIRST GERMAN SHIPS UNLOAD"
      },
      {
        id: "d", kind: "THE ROOF FUND", title: "The roof fund", frame: 2,
        text: "Back the agreement — then pledge your presidential salary and a charity violin recital to a survivors’ housing fund, and demand that every German shipment carrying steel also carry books, laboratory equipment and scholarships.",
        fx: { wonder: 7, state: 3, peace: 2, heart: -3 },
        outcome: [
          "You stand between the ship and the protesters and do not tell either side what it wants to hear. The goods are a debt, you say, and the dead cannot be paid — but the living can be housed. Then you sign over your salary to a roof fund, and announce a violin recital in Haifa with the proceeds going to the same place.",
          "The recital is not good. Your hands are cold and the hall is a warehouse with chairs. But the tickets sell out, and the first roof goes up in a transit camp before Rosh Hashanah. The government, embarrassed into virtue, adds a clause to the next shipment: every steel order must include schoolbooks and lab equipment. Begin’s paper calls it “a trick with good plumbing.” The plumbing works.",
          "You are tired, and your fingers ache for a week. The woman in the headscarf sends a note: “The roof does not leak. I am not grateful. I am dry.”"
        ],
        headline: "EINSTEIN BACKS REPARATIONS — AND SIGNS OVER HIS SALARY"
      }
    ]
  },

  {
    kind: "file", id: "f3", fileNo: 3, act: "ACT I — THE OATH", actShort: "I",
    title: "The Transit Camp", dateline: "MAY 1953 · A MA’ABARA NEAR RAMLA", place: "Ma’abara Havatzelet",
    deck: "Between the State of Israel and the promised land, someone has parked a quarter of a million people in tin and canvas.",
    body: [
      "The camp has no name on any map, only a number and a few rows of tin shacks and canvas tents. The winter mud has dried into ruts; dust gets into everything. Children run between the huts with the fierce energy of people who have not been asked whether they are tired. A mother from Morocco shows you her leaking roof with the calm of someone who has shown it to nine officials already.",
      "Since 1948, mass immigration has more than doubled Israel’s Jewish population. By 1951, 127 ma’abarot held around 250,000 people, three quarters of them Jews from the Middle East and North Africa. The state calls them “transit camps,” as though transit were a place you could put a family for three years. There are not enough teachers, not enough houses, not enough jobs. There is, however, a photographer from the Jewish Agency who would very much like a picture of you helping.",
      "A boy of about ten tugs your sleeve and asks, in careful Hebrew, whether the theory of relativity means that time passes more slowly for people who are waiting. Before you can answer, his teacher leans in: “He asks everyone that. Tell him something he can use.”"
    ],
    advisor: "golda",
    advice: "They have heard enough speeches from men in clean shirts. Roll up your sleeves, or stay home. And don’t promise them a better world by Tuesday.",
    fact: {
      id: "f3", tag: "TRUE HISTORY", title: "The ma’abarot",
      body: "Between 1948 and 1951, more than 680,000 Jews immigrated to Israel, more than doubling the Jewish population. Many were housed in ma’abarot — transit camps of tents, tin shacks and wooden huts. In 1951, 127 ma’abarot held about 250,000 people; roughly three quarters were Mizrahi Jews, from North Africa and the Middle East. Originally meant as temporary shelters, many became permanent towns. Food rationing and austerity (“tzena”) lasted from 1949 to 1959.",
      sources: [
        { label: "Jewish Virtual Library: Immigration Since 1948", url: "https://jewishvirtuallibrary.org/immigration-since-1948" },
        { label: "Wikipedia: Ma’abarot", url: "https://en.wikipedia.org/wiki/Ma%27abarot" }
      ]
    },
    reframe: {
      attribution: "Golda Meir, Minister of Labour, in the car on the way in",
      text: "“The children are not waiting for a better theory of the universe. They are waiting for a roof, a teacher, and someone who learns their names.”"
    },
    options: [
      {
        id: "a", kind: "THE ROOF", title: "Fix one roof with your own hands",
        text: "Take off your jacket, climb onto the clinic roof and help mend it. Let the photographers take their pictures; the clinic still gets a roof.",
        fx: { wonder: 4, state: 2, heart: -4 },
        outcome: [
          "The roof is corrugated tin and the sun makes it hot enough to fry an egg. You hold the nails while a Moroccan carpenter named Masoud swings the hammer, and you both nearly fall off when a plank shifts. The photograph — the President of Israel on a roof in his shirtsleeves, holding a nail like a candle — is on every front page the next morning.",
          "Housing officials arrive by noon with a list of “urgent cases.” The clinic roof is repaired by evening. Your hands blister; your back lodges a formal complaint that lasts a week; the boy who asked about relativity tells his class that the President is “not so good at roofs, but he tries.” It is not a theory of time. It is a roof."
        ],
        headline: "EINSTEIN IN THE MUD: PRESIDENT MIXES WITH CAMP ROOFERS"
      },
      {
        id: "b", kind: "THE DEMAND", title: "Refuse to leave until the budget moves",
        text: "Summon the Treasury and Housing officials to the camp. Sit down in the clinic doorway and say you will stay until emergency funds for real housing are released.",
        fx: { state: 5, wonder: 2, heart: -2 },
        outcome: [
          "It takes four hours and three increasingly uncomfortable telephone calls from Jerusalem. You sit in a folding chair with your hat on your knees and the children bring you orangeade. By the time the Treasury’s man arrives, a crowd of two hundred people is quietly watching. He signs the emergency release in front of them.",
          "The first permanent housing blocks are begun the next month. Bureaucrats remember the President who sat in a doorway; some of them admire it, some do not. The boy with the relativity question gets a new schoolroom with a concrete floor. He writes to ask whether concrete is slower than tin. You write back: “Only when it is drying.”"
        ],
        headline: "PRESIDENT SITS IN CAMP DOORWAY UNTIL HOUSING FUNDS RELEASED"
      },
      {
        id: "c", kind: "THE LETTERS", title: "Start a correspondence with the children",
        text: "Ask the teacher to choose twenty children. You will write to each of them, and they may write back. No topic too small, no question too strange.",
        fx: { wonder: 6, heart: 2, state: -2 },
        outcome: [
          "The letters begin within a week. A girl wants to know whether the stars are far away or just small. A boy asks whether it is possible to be two places at once, “like my mother who is in Casablanca and also here.” A girl writes that she wants to be a doctor but her teacher says girls should be teachers first; you write back that the universe does not care about the order of those words.",
          "Helen Dukas types the answers between government correspondence and starts keeping the children’s letters in a separate folder tied with red string. A Treasury official grumbles that the President is running a private postal service. It costs almost nothing, and the folder fills up all year."
        ],
        headline: "“DEAR MR. PRESIDENT”: EINSTEIN ANSWERS CAMP CHILDREN"
      },
      {
        id: "d", kind: "THE SCIENCE CORPS", title: "No miracles: a science corps", frame: 2,
        text: "Listen to the camp first. Then announce a Science Corps — teachers, nurses and engineers sent to the camps for a year, teaching in the morning and building in the afternoon, with a path into technical school for any child who wants it.",
        fx: { wonder: 7, state: 4, heart: -3 },
        outcome: [
          "The idea is almost too practical to make headlines, and then it does. The first corps of sixty volunteers arrives before summer: teachers with chalk, engineers with tools, nurses who know how to listen. They do not “save” anyone; they hold classes in tents and build a proper schoolroom with their own hands. At night they argue about budgets and cockroaches.",
          "The boy who asked about relativity becomes the first pupil to win a place at the Technion. His mother tells a reporter: “They said it was temporary. The school is not temporary.” The government discovers that the scheme costs less than another round of speeches. The President’s reputation now rests, dangerously, on something that can be measured."
        ],
        headline: "A CORPS OF TEACHERS AND BUILDERS FOR THE CAMPS"
      }
    ]
  },

  {
    kind: "file", id: "f4", fileNo: 4, act: "ACT I — THE OATH", actShort: "I",
    title: "The Border", dateline: "OCTOBER 1953 · QIBYA AND JERUSALEM", place: "The President’s Residence, Jerusalem",
    deck: "A mother and her two children are dead across the line. The army has a map, a plan and a unit ready to answer.",
    body: [
      "They crossed from Jordan before dawn and killed an Israeli mother and her two children in a border settlement. It is the latest in a long tally of fedayeen raids. The army’s answer is already drawn: Operation Shoshana — a reprisal raid on the village of Qibya, across the armistice line in the West Bank, to be carried out by Major Ariel Sharon’s Unit 101.",
      "You are President, not commander. You sign no orders. But your voice is the one thing in the country that the army cannot easily drown out, and Moshe Dayan has come to your residence with the map under his arm. He does not ask for permission. He asks what you will say in the morning, when the world sees what was done.",
      "On the table between you: photographs of the dead children, a list of Qibya’s houses, and a letter from a mother in the same border settlement. She wants the army to make it stop. She does not say how."
    ],
    advisor: "dayan",
    advice: "They hit a village, we hit a village. The difference is that we must decide whether the next child is a target or a reason to stop. I can give you the map. You give me the line.",
    fact: {
      id: "f4", tag: "TRUE HISTORY", title: "Qibya, October 1953",
      body: "On the night of 14–15 October 1953, Israeli forces — mainly Unit 101, led by Major Ariel Sharon — attacked the West Bank village of Qibya, then under Jordanian control. More than sixty villagers were killed, two thirds of them women and children, and dozens of houses were blown up. Israel called it a reprisal for a fedayeen attack that had killed an Israeli mother and her two children. The United States and the UN Security Council condemned the raid; Unit 101 was disbanded soon afterwards. Israel’s presidency had no authority over military operations.",
      sources: [
        { label: "Wikipedia: Qibya massacre", url: "https://en.wikipedia.org/wiki/Qibya_massacre" },
        { label: "Institute for Palestine Studies: The 1953 Qibya Raid Revisited", url: "https://www.palestine-studies.org/en/node/41037" }
      ]
    },
    reframe: {
      attribution: "A teacher at a border settlement",
      text: "“The children here can tell a tractor from a tank at three miles. What they cannot tell is why the adults keep calling it a fence.”"
    },
    options: [
      {
        id: "a", kind: "THE SILENCE", title: "Let Unit 101 go",
        text: "Back the reprisal privately and say nothing in public. The army needs to know the President will not flinch when the maps are drawn.",
        fx: { state: 5, peace: -6, wonder: -1, heart: -2 },
        outcome: [
          "The raid goes in before dawn. When the sun comes up, Qibya is a heap of broken houses; sixty-nine people are dead, most of them women and children. The army’s communiqué calls it a successful reprisal. Dayan says little, but something in his face has closed like a gate.",
          "The world reacts within hours. The UN condemns the raid; Washington calls it “shocking”; Jordan buries its dead. In Jerusalem, Ben-Gurion thanks you for your steadiness and does not meet your eye. You had the chance to draw a line and you let the map draw it for you. The border is quieter for a while. It does not feel like peace."
        ],
        headline: "REPRISAL AT QIBYA: 69 DEAD; WORLD CONDEMNS ISRAEL"
      },
      {
        id: "b", kind: "THE BROADCAST", title: "Condemn the raid before it happens",
        text: "Call Ben-Gurion and Dayan. Tell them that if the raid goes ahead, you will say from the President’s residence that a village of civilians is not a military target.",
        fx: { peace: 6, wonder: 4, state: -6, heart: -3 },
        outcome: [
          "They go ahead. At dawn, Unit 101 hits Qibya; the world wakes to photographs of collapsed houses and a death toll that includes dozens of women and children. At eight o’clock you go on the radio and say what no Israeli head of state has said before: that a reprisal which buries children in their homes is not justice, and that the state must not ask its soldiers to become what it fears.",
          "The broadcast splits the country. Ben-Gurion is white with anger. Officers call you a traitor in uniform; mothers in border towns call the residence to say someone has finally spoken for the dead. Dayan sends a note: “You have made the presidency a conscience. Consciences are expensive.” Unit 101 is dissolved within months. The raids do not stop — but from now on, every one of them must be defended in public."
        ],
        headline: "“A VILLAGE IS NOT A TARGET”: EINSTEIN CONDEMNS QIBYA RAID"
      },
      {
        id: "c", kind: "THE VIOLIN", title: "Take your violin to the border",
        text: "Refuse to bless any raid. Instead travel to the border settlements and play for the guards and the frightened children; make the country watch a President who will not sign the next reprisal.",
        fx: { wonder: 7, peace: 3, heart: 2, state: -5 },
        outcome: [
          "You play in a schoolroom in a border town, a Bach partita and then a lullaby you invent on the spot. The children are not sure what to make of the strange old man with the violin until a girl laughs at a wrong note, and then everyone relaxes. A soldier on leave listens from the doorway with his rifle still slung over his shoulder.",
          "The raid goes ahead. You do not mention it. You do not have to; the whole country can see the President choosing the violin over the vengeance. Dayan is cold to you for a month. But something shifts in the letters that arrive at the residence: more children, fewer threats. A mother writes: “You cannot stop the army. You stopped my son from volunteering for it.”"
        ],
        headline: "EINSTEIN PLAYS FOR THE BORDER: “I WILL NOT BLESS THE NEXT RAID”"
      },
      {
        id: "d", kind: "THE OPEN CHANNEL", title: "A narrow reprisal and a back-channel", frame: 2,
        text: "Approve only a narrow strike on a military target. At the same time, send a private letter through the Hebrew University to Arab academics and notables in Jordan and Egypt, proposing secret talks on border incidents and a hotline.",
        fx: { state: 4, peace: 6, wonder: 3, heart: -3 },
        outcome: [
          "The strike is small and ugly and over in twenty minutes: an army post, a weapons store, no village. Dayan calls it “the minimum that keeps the map from laughing at us.” The same week, a Hebrew University colleague carries a letter across the line to a Jordanian professor in East Jerusalem, and another to a Cairo economist.",
          "Six weeks later, three men meet in a Nicosia hotel under the name of a cultural conference. Nothing is signed. No communiqué is issued. But a telephone in the Prime Minister’s office is quietly connected to a number in Amman, and when the next fedayeen cell crosses the line, a warning comes before the raid — not always, not reliably, but sometimes.",
          "Nobody will ever put your name on that telephone. Ben-Gurion knows; Dayan knows; the border mothers know that the killing has thinned. It is not peace. It is a conversation where before there was only noise."
        ],
        headline: "A DOUBLE GAME ON THE BORDER: LIMITED RAID, SECRET CHANNEL"
      }
    ]
  },

  {
    kind: "file", id: "f5", fileNo: 5, act: "ACT II — THE TIGHTROPE", actShort: "II",
    title: "The Atom", dateline: "DECEMBER 1953 · TEL AVIV AND JERUSALEM", place: "The President’s Residence, Jerusalem",
    deck: "Eisenhower has just proposed Atoms for Peace. In a closed room in Tel Aviv, a small group has a much less peaceful question for you.",
    body: [
      "On 8 December 1953, President Eisenhower told the UN General Assembly that the atom need not be only a sword. He proposed pooling fissile material for peaceful use and creating an international atomic agency. The world applauded. Here, a small circle of officials and scientists has read the speech and drawn a different conclusion: if the Arabs will someday have the bomb, Israel must have one first — or at least the reactor that could make one.",
      "They want you. Not your signature; presidents do not sign secret appropriations. They want the most famous physicist on earth to chair a “Committee on the Atom,” lend his name, recruit young physicists, and tell the Cabinet where the line between wisdom and catastrophe lies. A folder on the table is marked “Negev — agricultural research.” It is not about agriculture.",
      "You have spent your life with the atom. You know what it does when it is frightened. You also know what it can do for a clinic, a field, a desert that needs water. Ben-Gurion watches you across the table. “Well, Professor?” he says. “Shall we be a normal country, or a foolish one?”"
    ],
    advisor: "ben",
    advice: "The Arabs will have the bomb, or we will. I would rather it be us — and I would rather it be you who tells me where to stop.",
    fact: {
      id: "f5", tag: "TRUE HISTORY", title: "Atoms for Peace — and the real Israeli bomb",
      body: "Eisenhower’s “Atoms for Peace” speech was delivered on 8 December 1953 and led to the creation of the International Atomic Energy Agency in 1957. In reality, Israel’s nuclear program began quietly in the 1950s. After the 1956 Suez crisis, France agreed to help build a reactor in the Negev; construction at Dimona began in 1958 and the project became public in 1960. Israel has never confirmed or denied possessing nuclear weapons, and it is not a party to the Nuclear Non-Proliferation Treaty. Einstein died in 1955 and never faced this exact choice.",
      sources: [
        { label: "Wikipedia: Atoms for Peace", url: "https://en.wikipedia.org/wiki/Atoms_for_Peace" },
        { label: "Wikipedia: Nuclear program of Israel", url: "https://en.wikipedia.org/wiki/Nuclear_program_of_Israel" }
      ]
    },
    reframe: {
      attribution: "J. Robert Oppenheimer, in a letter to the President",
      text: "“We built the bomb because we were afraid, and now we are afraid because we built the bomb. If you must give the state an atom, for God’s sake give it a conscience first.”"
    },
    options: [
      {
        id: "a", kind: "THE REACTOR", title: "Chair the committee; build the reactor",
        text: "Accept. Help Israel acquire a research reactor, train its physicists and keep the option open. If the world will not protect a small state, the small state will learn to protect itself.",
        fx: { state: 7, wonder: 3, peace: -4, heart: -3 },
        outcome: [
          "The committee meets in a borrowed room with the blinds down. You are not asked to design a weapon; you are asked to make sure that the people who do are not fools. Under your name, Tel Aviv finds it easier to raise money, recruit physicists and interest the French.",
          "The “agricultural research” station in the Negev grows faster than any farm. By the time the first blueprints are drawn, Israel has crossed a line that most of its citizens will not know about for years. Ben-Gurion is grateful. You lie awake calculating how many kilograms of fear are produced by one kilogram of plutonium, and find that the equation does not balance."
        ],
        headline: "EINSTEIN TO CHAIR SECRET ATOM COMMITTEE"
      },
      {
        id: "b", kind: "THE REFUSAL", title: "No uniformed genies",
        text: "Refuse. Write to Ben-Gurion that you will not help put the atom in a uniform. “If the state wants a physicist, it may have my advice. It may not have my blessing.”",
        fx: { wonder: 7, peace: 5, state: -6, heart: 2 },
        outcome: [
          "Your letter is two paragraphs long and colder than anything you have written since the bomb fell on Hiroshima. Ben-Gurion does not answer for three weeks. When he does, it is a single sentence: “You have made yourself very clear, and very alone.”",
          "The officials go on meeting without you. Some things are slower without your name; most are not. But the letter leaks — Helen is not sure how — and is reprinted in newspapers from London to New York. “I will not help put the atom in a uniform” becomes a slogan on banners at disarmament rallies you have never attended. The presidency has become a brake on a train that is already rolling. Whether the brake holds is another question."
        ],
        headline: "“I WILL NOT HELP PUT THE ATOM IN A UNIFORM” — EINSTEIN"
      },
      {
        id: "c", kind: "THE NEIGHBOUR", title: "Atoms for the Negev — share the water",
        text: "Propose a civilian nuclear desalination and research project in the Negev, open to Arab scientists and international inspectors. Make the atom a bridge instead of a bunker.",
        fx: { wonder: 8, peace: 7, state: -3, heart: -2 },
        outcome: [
          "The Americans are intrigued; the Cabinet is split; the French are disappointed. Ben-Gurion calls the plan “either the most brilliant or the most naive thing I have ever heard, and I am not yet sure which.” A small team begins studying a reactor for power and desalination in the Negev, with foreign observers and a public budget line.",
          "It will take years, if it happens at all. But for the first time, an Israeli atomic proposal is something that can be shown to a neighbour without a bluffed denial. A Cairo newspaper calls it “a trick”; a Cairo physicist writes privately to ask for the technical annex. You send it."
        ],
        headline: "EINSTEIN PROPOSES A SHARED ATOM FOR THE NEGEV"
      },
      {
        id: "d", kind: "THE OPEN NOTEBOOK", title: "The open notebook", frame: 2,
        text: "Chair the committee only under an Open Notebook charter: no secret enrichment, no military diversion, every peaceful result published in Hebrew, Arabic and English. Invite Egyptian and Jordanian physicists to the first conference in Jerusalem.",
        fx: { wonder: 9, peace: 6, state: -2, heart: -3 },
        outcome: [
          "Ben-Gurion objects for exactly nine minutes. Then he understands what you are offering: not a promise to be weak, but a way to be strong without being alone. Your name on a transparent charter is worth more to the state, for now, than your name on a secret one. The Cabinet signs, with a codicil so vaguely worded that even you cannot tell whether it means anything.",
          "The first Open Notebook conference meets in Jerusalem in the spring: Israelis, two Egyptians, a Jordanian, a Danish inspector and a lot of coffee. Nothing is built yet. But a habit has been established — the habit of publishing before deciding. When the French later offer a reactor, the argument over whether to accept it will be held in public, in three languages, with the notebooks open.",
          "You are tired in a way that feels honest. You have not made the atom safe. You have made it slightly harder to lie about."
        ],
        headline: "THE OPEN NOTEBOOK: EINSTEIN’S ATOM CHARTER"
      }
    ]
  },

  {
    kind: "file", id: "f6", fileNo: 6, act: "ACT II — THE TIGHTROPE", actShort: "II",
    title: "The Affair", dateline: "JULY 1954 · TEL AVIV", place: "The President’s Residence, Jerusalem",
    deck: "Bombs have gone off in Cairo — at British and American targets. The trail runs back to Israeli intelligence, and the file is now on your desk.",
    body: [
      "On 2 July, bombs exploded in Cairo and Alexandria at American and British cultural centres and cinemas; two weeks later, more devices followed. Nobody was killed by the bombs. Egyptian police arrested eleven Egyptian Jews, and two more operatives died in custody. The trail soon ran back to Israeli military intelligence and a covert operation code-named Susannah: a false-flag scheme meant to poison Egypt’s relations with the West and keep British troops by the Suez Canal.",
      "Defence Minister Pinhas Lavon says he knew nothing. The head of military intelligence, Binyamin Gibli, says he received a verbal order. Prime Minister Moshe Sharett is in Washington and cables frantically for restraint. A journalist from Haaretz is already asking why the President’s residence has received a sealed file from the Defence Ministry at two in the morning.",
      "The file is thin: a few cables, a summary, a list of names. Nine of the names are now in an Egyptian prison. The tenth is a question mark. What you do with this file will decide whether Israel learns something about itself — or merely survives another week."
    ],
    advisor: "dayan",
    advice: "You are holding a file that could burn the government. I was not in the room when the order was given. That is what everyone will say.",
    fact: {
      id: "f6", tag: "TRUE HISTORY", title: "The Lavon Affair",
      body: "In the summer of 1954, Israeli military intelligence recruited Egyptian Jews for Operation Susannah, a false-flag campaign of bombings against British, American and Egyptian civilian targets in Egypt. The bombs caused no deaths among the public, but the network was rolled up: eleven people were arrested, two died by suicide in prison, and two — Moshe Marzouk and Shmuel Azar — were executed in January 1955. Defence Minister Pinhas Lavon denied authorizing the operation; the scandal, known as the Lavon Affair, forced his resignation in 1955 and poisoned Israeli politics for years.",
      sources: [
        { label: "Wikipedia: Lavon Affair", url: "https://en.wikipedia.org/wiki/Lavon_Affair" },
        { label: "Israel Ministry of Defense Archives: The Lavon Affair", url: "https://archives.mod.gov.il/sites/English/Exhibitions/Pages/The-Lavon-affair.aspx" }
      ]
    },
    reframe: {
      attribution: "A junior officer’s unsigned note, slipped under the file",
      text: "“A state that lies to itself will eventually believe its own lies. Ask the President whether he wants a government that is honest, or only one that is not caught.”"
    },
    options: [
      {
        id: "a", kind: "THE INQUIRY", title: "Open the file in public",
        text: "Demand a public inquiry with judges and a scientist. Publish the findings, grant amnesty to the pawns, and let the planners fall.",
        fx: { state: -6, wonder: 7, peace: 4, heart: -3 },
        outcome: [
          "You call a press conference with the sealed file in your hand and set it on the table without opening it. “I have read it,” you say. “You should not have to take my word for what is in it.” The government nearly falls. Sharett flies home; Lavon resigns; Dayan spends a week denying and then explaining.",
          "The inquiry reveals a chain of verbal orders, half-lies and cowardice. The operatives — the pawns, the young Egyptian Jews who trusted the state — are not forgotten in the report; their names are read aloud. Israel learns a phrase it will need again: “false flag.” Some call it a disgrace. Others call it the first time a government was forced to tell the truth before it was caught."
        ],
        headline: "EINSTEIN DEMANDS OPEN INQUIRY INTO CAIRO BOMBS"
      },
      {
        id: "b", kind: "THE LID", title: "Bury it for the state",
        text: "Seal the file. Let Lavon and the generals fight in private; the country cannot afford to learn that its spies bombed its friends.",
        fx: { state: 5, wonder: -5, peace: -2, heart: 1 },
        outcome: [
          "The file goes back into the safe. A terse statement declares that Israel has no connection to “irresponsible rumours.” Lavon and Gibli accuse each other behind closed doors; Sharett returns from Washington to find his government already rotting from the inside.",
          "The lie holds for a while. But the affair festers. It will take years, two more inquiries and the political career of a generation to reach the bottom of it. You have bought the state some quiet, at the price of a truth it will eventually pay interest on."
        ],
        headline: "CAIRO BOMBS: MINISTRY DENIES “IRRESPONSIBLE RUMOURS”"
      },
      {
        id: "c", kind: "THE QUIET WORD", title: "A private reckoning",
        text: "Summon Lavon, Sharett and Dayan to the residence. No press, no transcript. They leave with Lavon’s resignation and a promise to reform intelligence; the public gets a terse statement.",
        fx: { state: 4, wonder: 1, peace: 2, heart: -2 },
        outcome: [
          "You give them tea and bad news. Lavon resigns “for reasons of health”; Gibli is moved sideways; a committee with real teeth is promised. The press accepts its crumbs. The government survives a vote it was never sure it would win.",
          "It works, more or less. The truth leaks out in pieces over the following years, each piece less explosive than the last. You have saved the government, and lost the chance to teach the country something in public. In your notebook you write: “A quiet reform is still a reform. But it is hard to know which ones held.”"
        ],
        headline: "LAVON RESIGNS; PRESIDENT INTERVENES BEHIND CLOSED DOORS"
      },
      {
        id: "d", kind: "THE COMMISSION", title: "A commission with open windows", frame: 2,
        text: "Appoint an independent commission — a retired judge, a scientist, a mother from the transit camps — with power to subpoena. Publish the report. Pardon the operatives who were used; prosecute the lie.",
        fx: { wonder: 8, peace: 5, state: -3, heart: -3 },
        outcome: [
          "The commission hears testimony in public for six weeks. A mother from the ma’abarot asks the head of military intelligence why her son’s taxes paid for bombs in Cairo cinemas. The question is replayed on the radio for days. The report names names, spares the pawns and refuses to spare the planners.",
          "The Knesset survives a confidence vote by four votes. Ben-Gurion, in retirement at Sde Boker, calls it “the day we chose to be a state of laws rather than a tribe with secrets” — a sentence he will deny saying, and then repeat. No head of state has ever been so unpopular with the security services and so popular with schoolteachers. You are both, and you are still breathing."
        ],
        headline: "THE EINSTEIN COMMISSION: “THE STATE MUST NOT LIE TO ITSELF”"
      }
    ]
  },

  {
    kind: "file", id: "f7", fileNo: 7, act: "ACT II — THE TIGHTROPE", actShort: "II",
    title: "The Classroom", dateline: "FEBRUARY 1955 · JAFFA", place: "A schoolroom in Jaffa",
    deck: "Half the children speak Arabic at home, half Hebrew, and the blackboard has a crack down the middle. The teacher asks what one thing she should teach them.",
    body: [
      "The letter arrived at the residence in a child’s envelope, with a stamp licked twice. Dvora, a teacher in Jaffa, wants the President to visit her after-hours class. Her pupils are the children of new immigrants and of old Arab families who stayed in the city; they share a broken blackboard, one map of the world with Australia torn off, and a fierce appetite for questions.",
      "Behind the visit lies a larger fight. The State Education Law of August 1953 unified the General and Labor Zionist school streams into a state-secular system and made the Mizrachi stream state-religious; ultra-Orthodox schools stayed outside. The Minister of Education wants the President to give a speech on “the genius of the Jewish people.” Dvora wants him to look at her class and tell her what to teach when the inspectors are not watching.",
      "On the blackboard someone has written, in careful Hebrew: “What is the smallest thing in the world?” Under it, in Arabic, someone has added: “And what is the biggest?” A third hand has drawn a small, furious bird between them."
    ],
    advisor: "helen",
    advice: "The Minister wants a speech about genius. The teacher wants a person in the room. You have been both, Albert, and you know which one is more useful.",
    fact: {
      id: "f7", tag: "TRUE HISTORY", title: "Schools, genius and the Hebrew University",
      body: "Israel’s Compulsory Education Law (1949) made schooling free and compulsory for children, but classrooms and teachers were scarce. The State Education Law of 12 August 1953 replaced separate party-run streams with state-secular and state-religious schools; ultra-Orthodox schools largely stayed independent. Einstein had helped found the Hebrew University of Jerusalem, delivered its first scientific lecture on Mount Scopus in 1923, and left his personal papers and literary estate to the university in his will. He thought talent could appear in any child, in any language — and that schools, not speeches about genius, were what made it grow.",
      sources: [
        { label: "Hebrew University: Prof. Albert Einstein", url: "https://en.huji.ac.il/einstein" },
        { label: "Wikipedia: Streams Method in Israeli education", url: "https://en.wikipedia.org/wiki/Streams_Method_in_Israeli_education" }
      ]
    },
    reframe: {
      attribution: "Dvora, the teacher, in a note tucked into the class register",
      text: "“They do not need another examination. They need a reason to believe the future is theirs. Bring them a question, not a lecture.”"
    },
    options: [
      {
        id: "a", kind: "THE PRIZE", title: "A science prize for two students, one village, one kibbutz",
        text: "Endow a national prize for a joint project by a Jewish and an Arab student, and announce it from Dvora’s classroom in Jaffa.",
        fx: { wonder: 6, peace: 5, state: -3 },
        outcome: [
          "The Jaffa announcement makes the front page of every newspaper, and not only because the President of Israel is standing beside an Arab schoolgirl. The prize is small — a medal, a bookshelf, a week at the Hebrew University — but it is real. Entries arrive from Jaffa, from a kibbutz in the Galilee, from Nazareth.",
          "The first winners measure the salt in the Jaffa air with a homemade instrument. The Minister of Education is not pleased to be upstaged in his own reform, and some newspapers call the prize “a political gesture.” It is a political gesture. It is also a science fair, and the children do not care about the difference."
        ],
        headline: "EINSTEIN ENDOWS PRIZE FOR JEWISH AND ARAB STUDENTS"
      },
      {
        id: "b", kind: "THE WORKSHOPS", title: "Back the new schools — and add the missing workshops",
        text: "Support the 1953 Education Law, but demand that every school get a workshop, a laboratory and a library before it gets another flag or another portrait.",
        fx: { state: 4, wonder: 4, peace: 1, heart: -2 },
        outcome: [
          "You give the Minister his speech, with one alteration. “A nation does not live by genius alone,” you tell the teachers’ conference. “It lives by plumbers, nurses, mechanics, teachers and people who can read a contract. Put a workshop in every school and you will have more genius, not less.”",
          "The Ministry announces a technical-equipment fund for forty schools. It is not enough and everybody knows it. But in Jaffa, a workshop replaces the broken cupboard at the back of Dvora’s room, and the furious bird on the blackboard acquires a small wooden perch. The children build it themselves."
        ],
        headline: "“A WORKSHOP IN EVERY SCHOOL”: EINSTEIN BACKS TECHNICAL EDUCATION"
      },
      {
        id: "c", kind: "THE LETTERS", title: "Answer the children who write",
        text: "Skip the policy fight. Publish an open invitation: any child in Israel may write to the President, and he will answer one letter a week himself.",
        fx: { wonder: 6, heart: 2, state: -2 },
        outcome: [
          "The first week brings four hundred letters. Helen sorts them into piles: the serious ones, the funny ones, the ones that ask for a bicycle, and the ones from children who have clearly been told by a teacher to ask something clever. You answer one a week on the radio, and more than one a week in private, because you cannot help yourself.",
          "The answers do not make a policy. They make a country slightly more used to the idea that its President is a person who will write back. A boy in Jaffa sends you a drawing of an atom with a face; you put it on the wall of your study, next to the field equations. Helen pretends not to notice."
        ],
        headline: "“DEAR MR. PRESIDENT”: EINSTEIN’S OPEN LETTER BOX"
      },
      {
        id: "d", kind: "THE QUESTION BOX", title: "The question box", frame: 2,
        text: "Install a wooden question box in every school in the district — Jewish, Arab and kibbutz. Each week the President answers one hard question on the radio, with the child’s name read aloud. Ask the kibbutz teachers and the village teachers to choose the questions together.",
        fx: { wonder: 8, peace: 4, state: 1, heart: -3 },
        outcome: [
          "The first question comes from Jaffa: “If God does not play dice, who does the throwing?” You answer for nine minutes without once using the word “God,” which annoys the religious papers and delights the children. The second question arrives from a village near Tel Or: “Why is the moon orange at home and white in my grandmother’s stories?”",
          "By spring the question boxes are refilled twice a week. Teachers report that children who would not read aloud will read a question aloud. The Minister of Education is heard to complain that the President has started “a parallel curriculum”; Dvora replies that it is the only curriculum with a waiting list. On the wall of her room, the furious bird now has a companion: a small, patient moon, painted orange."
        ],
        headline: "THE QUESTION BOX: “IF GOD DOES NOT PLAY DICE, WHO THROWS?”"
      }
    ]
  },

  {
    kind: "file", id: "f8", fileNo: 8, act: "ACT II — THE TIGHTROPE", actShort: "II",
    title: "The Heart", dateline: "APRIL 1955 · JERUSALEM", place: "The President’s Residence, Jerusalem",
    deck: "In real history, Albert Einstein died on 18 April 1955. In this one, the date is four days away and his body has sent a bill.",
    body: [
      "The pain wakes you at three in the morning, a hard fist under the ribs. In 1948 a surgeon in New York repaired an aneurysm in your abdominal aorta; now the doctors say the old repair is bulging again and one more push could rupture it. They prescribe complete rest. No stairs, no briefs, no long speeches, no lifting so much as a suitcase of mail.",
      "The timing could not be worse. Ben-Gurion has returned to the Defence Ministry; fedayeen raids are escalating; a general election is coming; the Open Notebook conference needs opening; the red box of unanswered letters is nearly full. And Bertrand Russell, in London, has sent a draft manifesto calling on scientists to warn the world that a nuclear war could end the human species. He wants your signature.",
      "You sit at the desk with the red box on one side and the manifesto on the other. Your pulse is a clock somebody has wound too tightly. Helen stands in the doorway with your pills and your pen, and does not say which one to take."
    ],
    advisor: "helen",
    advice: "You are not a machine, Albert. Even the universe rests on the seventh day. If you will not do it for yourself, do it for the people who still need you alive.",
    fact: {
      id: "f8", tag: "TRUE HISTORY", title: "Einstein’s real heart — and the last signature",
      body: "In 1948 Einstein underwent surgery for an abdominal aortic aneurysm. On 18 April 1955, at the age of 76, he died at Princeton Hospital after the aneurysm ruptured; he had refused further surgery. On 11 April 1955 he had signed the Russell–Einstein Manifesto with Bertrand Russell and nine other scientists, warning that a nuclear war could destroy humanity. It was released on 9 July 1955, after his death. In this alternate timeline, the President rests — and 18 April passes quietly in Jerusalem.",
      sources: [
        { label: "Columbia Surgery: The surgery that saved Einstein", url: "https://columbiasurgery.org/news/2015/08/27/history-medicine-ingenious-surgery-saved-world-s-smartest-man" },
        { label: "Atomic Heritage Foundation: Russell–Einstein Manifesto", url: "https://ahf.nuclearmuseum.org/ahf/key-documents/russell-einstein-manifesto/" }
      ]
    },
    reframe: {
      attribution: "Helen Dukas, on a slip of paper tucked into the red box",
      text: "“You are not a machine, Albert. Even the universe rests on the seventh day. If you will not do it for yourself, do it for the people who still need you alive.”"
    },
    options: [
      {
        id: "a", kind: "THE REST", title: "Obey the doctors",
        text: "Cancel everything for six weeks. Sleep, read nothing official, play the violin badly, sit in the garden. Let the government discover that it can govern without you.",
        fx: { heart: 10, state: -4, wonder: -2 },
        outcome: [
          "For the first week you are impossible to live with. By the third you begin to notice the jacaranda outside the window and the sound the house makes when nobody is asking it for anything. Your pulse steadies. The government does not collapse, though several ministers discover they had been using your name as a paperweight.",
          "The newspapers call you “the absent President.” You are alive. On 18 April 1955, the date on which the other Albert Einstein died in Princeton, you are sitting in a garden chair with a blanket over your knees, watching a cat stalk a gecko and thinking about absolutely nothing. It is, you decide, a good use of a day that almost wasn’t yours."
        ],
        headline: "“THE ABSENT PRESIDENT”: EINSTEIN OBEYS DOCTORS"
      },
      {
        id: "b", kind: "THE RED BOX", title: "Work through it",
        text: "Ignore the pain. Edit the nuclear warning with Bertrand Russell, answer the red box, and keep the office running until the doctors physically take your pen away.",
        fx: { heart: -10, wonder: 7, peace: 3, state: 2 },
        outcome: [
          "You finish the letter to Russell on 11 April and sign it. You answer forty-one letters in the red box. On the night of the 17th the pain becomes a white light, and Helen finds you on the floor beside the desk. In this timeline the surgeon is already scrubbing; in another, he is not.",
          "You wake after five hours with a tube in your arm and a nurse who calls you “a very foolish man” in Hebrew. The doctors say you came within an inch of the other timeline. “An inch,” you tell Helen. “I have spent my life on inches.” The manifesto is finished; the red box is empty; your heart is a clock that has been dropped and hastily put back together. It ticks, but it will not be hurried again."
        ],
        headline: "EINSTEIN SIGNS ATOMIC WARNING FROM HOSPITAL BED"
      },
      {
        id: "c", kind: "THE HEIR", title: "Appoint a deputy and share the load",
        text: "Ask the Cabinet to designate a deputy for ceremonies and routine duties. Keep only the moral and scientific files for yourself.",
        fx: { heart: 5, state: 1, wonder: -1 },
        outcome: [
          "The arrangement is awkward and vaguely unconstitutional; Israel’s presidency was not designed to be shared. But a respected judge is appointed to take on the ribbon-cuttings, the receptions and the endless visitors who want a photograph. You keep the red box, the Open Notebook and the letters that matter.",
          "It is not martyrdom and it is not a cure. Your pulse steadies enough to be boring. Some people say the President has been quietly put out to pasture; others notice that the pasture is where the interesting questions are being asked. You live. That is the main result, and you decide it is enough."
        ],
        headline: "PRESIDENT SHARES DUTIES AFTER HEART WARNING"
      },
      {
        id: "d", kind: "THE SABBATH CLAUSE", title: "The Sabbath clause", frame: 2,
        text: "Make rest an instrument of state: one day a week with no briefs — violin, sailing where there is water, letters to children. Announce it publicly and dare the Cabinet to interrupt you unless the country is truly on fire.",
        fx: { heart: 9, wonder: 5, state: 1, peace: 1 },
        outcome: [
          "The Sabbath Clause is announced with a straight face and a copy sent to every ministry. The first week, three ministers telephone. The second week, two. The third week, only Dayan, and even he waits until Monday. On Saturdays you play the violin badly, read children’s letters, and sleep eight hours. Your pulse, Helen reports, has become almost impolite in its regularity.",
          "On 18 April 1955 — the day the other Albert Einstein dies in Princeton — you are at the kibbutz by the lake, sitting with a glass of tea and a notebook, feeling the old aneurysm behave itself. The date passes. Nobody rings a bell. You write to Russell that you have signed the manifesto and intend to be alive when it is published. Then you take a nap.",
          "The Sabbath Clause will outlast your term. Ministers will complain that it is “unconstitutional.” It is. It is also the reason you are alive."
        ],
        headline: "“EVEN THE UNIVERSE RESTS”: PRESIDENT DECLARES SABBATH CLAUSE"
      }
    ]
  },

  {
    kind: "file", id: "f9", fileNo: 9, act: "ACT III — THE LONG SHADOW", actShort: "III",
    title: "The Czech Arms", dateline: "SEPTEMBER 1955 · JERUSALEM", place: "The President’s Residence, Jerusalem",
    deck: "Nasser has announced a massive arms deal with Czechoslovakia. The balance of power is tilting, and everyone in the room has a map and a plan.",
    body: [
      "On 27 September 1955, Gamal Abdel Nasser announced that Egypt had agreed to buy a huge consignment of arms from Czechoslovakia — Soviet tanks, jets, artillery, destroyers. It is the first major Soviet-bloc arms deal in the Arab world, and it changes the arithmetic of the region overnight. Fedayeen raids have been escalating all year; the Gaza raid in February and its aftermath have made the border a raw nerve.",
      "Ben-Gurion wants a pre-emptive strike before Egypt can digest the new weapons, or at least French jets to match them. Moshe Sharett, the Foreign Minister, urges patience and American guarantees. The Americans offer communiqués. Dayan spreads a map on your table and puts a finger on the Sinai. “Every month we wait,” he says, “the price of waiting goes up.”",
      "Outside the window, a headline seller shouts the afternoon edition: “NASSER’S ARMY TO GET JETS.” Inside, everybody is looking at you — the President who has no tanks, no jets, and a voice that carries further than either."
    ],
    advisor: "ben",
    advice: "If we wait, we may have to fight a stronger Egypt. If we strike first, we may have to fight the whole world’s opinion. Pick which enemy you can live with.",
    fact: {
      id: "f9", tag: "TRUE HISTORY", title: "The Czech–Egyptian arms deal",
      body: "On 27 September 1955, Nasser announced an arms deal with Czechoslovakia — in effect the Soviet bloc — supplying Egypt with tanks, aircraft, artillery and naval vessels. It transformed the regional arms race and pushed Israel toward France for modern weapons. Fedayeen raids and Israeli reprisals, including the Gaza raid of 28 February 1955, had already escalated tensions. A year later, Britain, France and Israel invaded Egypt in the Suez Crisis; under US and UN pressure, Israeli forces withdrew in March 1957.",
      sources: [
        { label: "Wikipedia: Suez Crisis", url: "https://en.wikipedia.org/wiki/Suez_Crisis" },
        { label: "Britannica: Suez Crisis", url: "https://www.britannica.com/event/Suez-Crisis" }
      ]
    },
    reframe: {
      attribution: "A note from a young intelligence officer, clipped to the map",
      text: "“Nasser is not Hitler. He is a young colonel in a hurry, with a radio and a grievance. You know what it is like to be a young man in a hurry.”"
    },
    options: [
      {
        id: "a", kind: "THE FIRST STRIKE", title: "Let the army strike first",
        text: "Endorse a pre-emptive air campaign before Egypt can absorb the new weapons. Better a short war now than a long one later.",
        fx: { state: 6, peace: -9, wonder: -2, heart: -3 },
        outcome: [
          "The air force goes in at dawn in October, before the Czech pilots have finished their training. The Sinai campaign has begun a year early. Israeli columns reach the outskirts of Gaza and the Mitla Pass within days; the world calls it aggression; Nasser survives on the radio and becomes larger than he was before.",
          "Ben-Gurion is grimly satisfied. Dayan’s map has been redrawn in Israel’s favour. But the war does not end cleanly; it settles into an armed occupation and a diplomatic siege, and every embassy in the world has a file labelled “Preventive War.” You have helped win a battle and made the next war more likely. The red phone on your desk never quite stops ringing."
        ],
        headline: "ISRAEL STRIKES FIRST IN SINAI; WORLD PROTESTS"
      },
      {
        id: "b", kind: "THE AIRWAVES", title: "Speak to the Egyptians, not only to Israelis",
        text: "Record a short address in French and English, with an Arabic translation: “Colonel Nasser, I am an old man with a bomb in his belly. You are a young man with a country to build. Let us not buy our coffins from the same salesmen.”",
        fx: { peace: 8, wonder: 6, state: -5, heart: 1 },
        outcome: [
          "The speech is broadcast on Friday evening. In Cairo, Nasser calls it “the poetry of a naive old man,” but he does not reject it outright, and the Czech delivery schedule is quietly stretched. In Jerusalem, Ben-Gurion is furious: he wanted jets, not poetry. The French are puzzled; the Americans are intrigued.",
          "Nothing is settled. The arms still come. But for a few weeks the two peoples look at each other through a slightly different window, and the foreign ministries of both countries discover that there is a telephone number they can use without losing face. A Cairo newspaper prints your words under the headline “THE OLD MAN’S PRAYER.” It is not a prayer. It is a delaying tactic for peace, which is sometimes the same thing."
        ],
        headline: "EINSTEIN TO NASSER: “LET US NOT BUY COFFINS FROM THE SAME SALESMEN”"
      },
      {
        id: "c", kind: "THE QUIET ALLIANCE", title: "Arm in secret, talk in public",
        text: "Back quiet arms purchases from France and Britain, and keep Israel’s diplomacy close to Washington. No speeches; no illusions.",
        fx: { state: 6, peace: 2, wonder: -3, heart: -2 },
        outcome: [
          "The French offer Mystère jets within two months; the Americans send sympathetic notes and a promise to “review the balance.” You say little in public and nothing at all about the shipments. Ben-Gurion is pleased; Dayan is relieved; the newspapers call you “the silent President.”",
          "The arms race continues, but Israel is not alone in it. When the next border crisis comes, there is a French spare-part pipeline and an American telephone line. It is not a moral victory. It is a country that will live to argue another day, which — as Ben-Gurion likes to say — is the first duty of a state."
        ],
        headline: "ISRAEL TURNS TO PARIS FOR ARMS AS NASSER BUYS SOVIET JETS"
      },
      {
        id: "d", kind: "THE GENEVA GAMBLE", title: "The Geneva gamble", frame: 2,
        text: "Offer to meet Nasser face-to-face in Geneva as a private scientist and a President without portfolio — no preconditions, no mediators, just two men and a translator. Let Ben-Gurion call it treason if he likes.",
        fx: { peace: 10, wonder: 8, state: -6, heart: -3 },
        outcome: [
          "The meeting is secret until it is not. Nasser arrives with two aides and a suspicious expression; you bring a translator, a notebook and no soldiers. You argue for six hours about Palestine, refugees, the arms race and the meaning of the word “defence.” He is charming, guarded and much younger than his myth. You are old, blunt and much stranger than yours.",
          "Nothing is signed except a promise to keep a channel open and to stretch the Czech deliveries over two years instead of one. Ben-Gurion calls it “the Geneva circus” and refuses to speak to you for a week. Then he discovers that the stretched deliveries have given Israel time to buy French jets anyway, and his silence becomes slightly less hostile.",
          "You have not made peace. You have made a crack in the wall, shaped like two chairs and a translator. In the Middle East, that is a beginning."
        ],
        headline: "EINSTEIN MEETS NASSER IN GENEVA; “USEFUL TALK,” SAYS CAIRO"
      }
    ]
  },

  {
    kind: "file", id: "f10", fileNo: 10, act: "ACT III — THE LONG SHADOW", actShort: "III",
    title: "The Sinai", dateline: "OCTOBER 1956 · JERUSALEM", place: "The President’s Residence, Jerusalem",
    deck: "Israeli paratroopers are dropping into the Mitla Pass. The world is on fire, and the government needs a sentence from you before seven o’clock.",
    body: [
      "On 29 October 1956, Israel invaded the Sinai Peninsula. Britain and France, in secret collusion with Israel, issued an ultimatum and began their own attack on Egypt to retake the Suez Canal. The Soviet Union is crushing the Hungarian uprising in Budapest at the same moment; the world’s attention is split between two wars. Nasser’s nationalization of the canal in July is the pretext; the Czech arms deal, the fedayeen raids and the blockade of the Straits of Tiran are the deeper causes.",
      "Israeli columns are moving fast through the desert. The government wants a statement of full support from the President; a draft is already on your desk. A mother of a paratrooper has sent a note by hand. The UN is meeting in emergency session. In the Knesset, the opposition is demanding to know whether the President approves.",
      "You are 77. You have spent your life insisting that how you observe a thing changes what you see. Tonight there are two frames: the map of a country defending itself, and the map of a small nation being used as a match by two fading empires. Both are true. Only one sentence can leave this room."
    ],
    advisor: "dayan",
    advice: "The paratroopers drop at 5 p.m. I need a statement by seven. Tell me what kind of country we are sending them into.",
    fact: {
      id: "f10", tag: "TRUE HISTORY", title: "The Suez Crisis and Operation Kadesh",
      body: "On 29 October 1956, ten Israeli brigades invaded the Sinai Peninsula; Britain and France joined two days later, seeking to regain control of the Suez Canal after Nasser nationalized it in July. The campaign was a military success — Israel took Gaza, most of Sinai and Sharm el-Sheikh — but a diplomatic disaster. US and Soviet pressure and UN resolutions forced a ceasefire on 7 November. Israel withdrew from Sinai and Gaza in March 1957, and the UN Emergency Force (UNEF) was deployed. Nasser emerged stronger than before. Israel’s president exercised no command over the army.",
      sources: [
        { label: "Wikipedia: Suez Crisis", url: "https://en.wikipedia.org/wiki/Suez_Crisis" },
        { label: "Britannica: Suez Crisis", url: "https://www.britannica.com/event/Suez-Crisis" }
      ]
    },
    reframe: {
      attribution: "A letter from a paratrooper’s mother, delivered by hand",
      text: "“Do not make my son a hero before he is home. Make him a soldier who comes back.”"
    },
    options: [
      {
        id: "a", kind: "THE BROADCAST", title: "Give the government its war",
        text: "Broadcast full support: “A people that has been promised annihilation has the right to defend itself.” Sign the statement; let the army finish the job.",
        fx: { state: 7, peace: -8, wonder: -2, heart: -3 },
        outcome: [
          "Your broadcast airs at eight. The country rallies; the army reaches Sharm el-Sheikh within a week; the paratroopers’ mother hears your voice and puts her hand over her mouth. Ben-Gurion embraces you at the next Cabinet meeting, which is unsettling for both of you.",
          "Then the world closes in. Eisenhower is re-elected and furious; the UN demands withdrawal; the Soviet Union threatens to send “volunteers.” Britain and France collapse first. Israel is left holding Gaza and Sinai with no friends and a victory that is already being repossessed. You gave the government its sentence. It will take months to write the sequel."
        ],
        headline: "EINSTEIN BACKS SINAI CAMPAIGN: “A NATION MAY DEFEND ITSELF”"
      },
      {
        id: "b", kind: "THE PROTEST", title: "Refuse to bless it",
        text: "Go on the radio and call the campaign a trap: “We are being used as the match by two empires that will not stay for the fire.”",
        fx: { peace: 6, wonder: 7, state: -8, heart: -3 },
        outcome: [
          "You go on the radio at seven. The words are careful and unmistakable: the army is brave, the cause is not clean, and Israel is being used. In Tel Aviv, a crowd gathers outside the residence, half cheering and half shouting “traitor.” In the Knesset, Ben-Gurion does not look at you for a month.",
          "The campaign goes ahead. It succeeds militarily, as everyone knew it would. But your refusal gives the opposition a language for restraint, and it gives the world a different Israeli voice to quote. When the withdrawal comes, some Israelis say you weakened the country’s hand. Others say you were the only one who saw the trap before it closed. The paratroopers come home. Not all of them. You attend two funerals and are not asked to speak at either."
        ],
        headline: "EINSTEIN OPPOSES SINAI CAMPAIGN: “A TRAP FOR SMALL NATIONS”"
      },
      {
        id: "c", kind: "THE FIELD HOSPITAL", title: "Stay silent — and go to the front",
        text: "Say nothing political. Travel with a medical convoy into the Sinai and help set up a field hospital; tend the wounded, Israeli and Egyptian alike.",
        fx: { wonder: 6, peace: 3, heart: -4, state: 1 },
        outcome: [
          "You are 77 and you smell of antiseptic and diesel. In a tent near El Arish you hold a lamp for a surgeon, write letters for wounded soldiers, and stop a young officer from shouting at an Egyptian prisoner. A boy with a bandaged head asks if you are the President. “Not here,” you say. “Here I am the lamp.”",
          "The photograph of Einstein in a dusty field hospital, sleeves rolled up, appears around the world. It does not stop the war. It does give people something to remember besides the tanks. When you return, you sleep for two days and wake up with a cough and a strange, quiet authority. The mother of the paratrooper writes: “You did not make him a hero. You brought the lamp.”"
        ],
        headline: "EINSTEIN IN SINAI: PRESIDENT HELPS SET UP FIELD HOSPITAL"
      },
      {
        id: "d", kind: "THE EINSTEIN CHARTER", title: "The Einstein Charter for War", frame: 2,
        text: "Support the government only if it publicly commits to three things: withdraw under an international force once peace is secured, spare civilians, and treat prisoners under the Geneva Conventions. Then fly to the front and read the charter to the troops yourself.",
        fx: { state: 5, peace: 5, wonder: 6, heart: -4 },
        outcome: [
          "The Cabinet argues for two hours and accepts, with gritted teeth, because the President will otherwise go on the radio and they will have to explain why they refused. The charter is broadcast at seven. It is four sentences long: the army fights to secure a withdrawal, not an empire; civilians are not targets; prisoners are not trophies; the government accepts an international force when peace is secured.",
          "Dayan reads it aloud to his commanders with an expression of polite disbelief. Then something odd happens: the soldiers take it seriously. There are fewer burned houses than there might have been; an Egyptian prisoner is treated by an Israeli medic and photographed shaking the hand of the officer who captured him. When the UN demands withdrawal, Israel can leave with a record it does not have to be ashamed of. Victory is still followed by retreat. But the retreat is conducted by a country that kept its own rules."
        ],
        headline: "THE EINSTEIN CHARTER TAKES THE FIELD: “HOW WE FIGHT IS WHO WE ARE”"
      }
    ]
  },

  {
    kind: "file", id: "f11", fileNo: 11, act: "ACT III — THE LONG SHADOW", actShort: "III",
    title: "The Withdrawal", dateline: "MARCH 1957 · JERUSALEM AND GAZA", place: "The President’s Residence, Jerusalem",
    deck: "The paratroopers have come home from Sharm el-Sheikh. The diplomats have not. Eisenhower wants Israel out of Gaza and Sinai; Ben-Gurion wants guarantees first.",
    body: [
      "Four months after the fighting stopped, Israeli troops still hold the Gaza Strip and Sharm el-Sheikh. President Eisenhower is pressing for withdrawal; the UN General Assembly demands it; Ben-Gurion refuses to leave without firm guarantees that the Straits of Tiran stay open to Israeli shipping and that fedayeen raids from Gaza end. The Cabinet is deadlocked. The country is exhausted and proud of a victory that has nowhere to go.",
      "A letter reaches you from a Quaker relief worker in Gaza. The wells are failing, the clinics are full, and the people there are asking whether the soldiers will leave a desert behind or a future. In New York, the UN waits. In Washington, Eisenhower’s patience is thinning. In Jerusalem, Ben-Gurion asks you to break the tie with a public statement.",
      "You think of the three sentences on the Einstein Charter, if you wrote them. You think of the kibbutzniks by the Galilee, measuring a shared aquifer with their neighbours. Withdrawal is going to happen. The only question is what kind of thing it will be."
    ],
    advisor: "ben",
    advice: "If we leave with nothing, the next war starts where this one ended. If we stay, we become an occupation. Find me a third word for retreat.",
    fact: {
      id: "f11", tag: "TRUE HISTORY", title: "The withdrawal of March 1957",
      body: "Under heavy US and UN pressure — Eisenhower warned of economic sanctions and the UN demanded withdrawal — Israel withdrew from Gaza and the Sinai Peninsula in March 1957. A UN Emergency Force (UNEF) was deployed on the Egyptian side of the border, and Israel retained de facto free navigation through the Straits of Tiran. The canal reopened in April 1957. Nasser’s prestige soared across the Arab world, and UNEF remained on the border until he ordered it out in May 1967.",
      sources: [
        { label: "Wikipedia: Suez Crisis", url: "https://en.wikipedia.org/wiki/Suez_Crisis" },
        { label: "Origins (Ohio State): The Suez Crisis, 1956", url: "https://origins.osu.edu/milestones/suez-crisis-1956" }
      ]
    },
    reframe: {
      attribution: "A Quaker relief worker in Gaza",
      text: "“The people here are not asking who won. They are asking whether the wells will work when the soldiers go. A withdrawal that leaves a desert behind is not peace. It is a delay.”"
    },
    options: [
      {
        id: "a", kind: "THE WITHDRAWAL", title: "Withdraw for guarantees",
        text: "Support withdrawal in return for an American commitment to keep the Straits open and a UN force on the border. Take the deal and bring the soldiers home.",
        fx: { state: 4, peace: 5, wonder: 1, heart: 1 },
        outcome: [
          "The deal is thin, but it is a deal: UNEF on the border, a US declaration on free navigation, and the last Israeli convoy crossing out of Gaza in the second week of March. The soldiers come home to parades and rented flats. The Straits stay open for a decade.",
          "Gaza passes back under Egyptian administration, with UNEF on the border and a great deal of unfinished business inside. Some Israelis call the withdrawal a surrender; others call it the first time the country chose a border over a victory. The wells remain low for another season. You have bought ten years of quiet on one front and inherited a harder question on another."
        ],
        headline: "ISRAEL WITHDRAWS FROM GAZA AND SINAI; UN FORCE DEPLOYS"
      },
      {
        id: "b", kind: "THE DEFIANCE", title: "Hold the ground",
        text: "Back Ben-Gurion’s refusal: no withdrawal without a signed peace treaty and direct talks. Let Eisenhower threaten sanctions; let the army stay.",
        fx: { state: 4, peace: -7, wonder: -1, heart: -3 },
        outcome: [
          "You stand with the Prime Minister and the army stays. The US Congress is sympathetic for a month; Eisenhower is not. American pressure tightens, loans and bonds wobble, and the Soviet Union discovers a new occasion for speeches at the UN. The occupation of Gaza becomes a daily headline and a daily budget.",
          "Israel does not break, exactly. It bends, slowly, toward a withdrawal on worse terms six months later. The extra time buys better positions and worse friends. Nasser speaks on the radio every Friday; the fedayeen have more recruits than before. Ben-Gurion thanks you for your loyalty. You are not sure loyalty was the virtue required."
        ],
        headline: "ISRAEL DEFIES WITHDRAWAL CALL; EISENHOWER WARNS OF “NEW RELATIONS”"
      },
      {
        id: "c", kind: "THE UN SPEECH", title: "Go to New York and make the case",
        text: "Fly to the UN General Assembly and speak as a scientist-President: offer to trade withdrawal for a regional science compact — water, medicine, agriculture, a shared research centre. Put the offer in writing.",
        fx: { wonder: 8, peace: 6, state: -2, heart: -3 },
        outcome: [
          "The flight is long and the speech is short. You stand before the General Assembly without notes and propose that Israel withdraw from Gaza and Sinai while the great powers fund a regional civilian science compact: desalination, seed banks, a trachoma campaign. “You cannot demilitarise a border,” you say, “but you can give people something to do on both sides of it.”",
          "The delegates are not sure whether to applaud. Eisenhower’s envoy calls it “the first new idea of the crisis.” It does not replace UNEF, but it gives the withdrawal a forward edge. Israel leaves in March with a proposal on the table instead of only a grievance. The first hydrological survey is paid for by a foundation in New York with more optimism than sense."
        ],
        headline: "EINSTEIN AT THE UN: “WITHDRAW WITH A FUTURE”"
      },
      {
        id: "d", kind: "THE GAZA LABORATORY", title: "The Gaza Laboratory", frame: 2,
        text: "Withdraw — but make the withdrawal a beginning: propose an international science station in Gaza, staffed by Israeli, Arab and UN scientists, to drill wells, run clinics and map the shared aquifer. The US funds it; Israel leaves; the flag that goes up is not an army’s.",
        fx: { wonder: 9, peace: 8, state: -4, heart: -3 },
        outcome: [
          "Ben-Gurion calls it “a kibbutz for foreigners” and then, to everyone’s surprise, does not veto it. The package is worked out in six weeks: Israel withdraws; UNEF takes the border; a civilian laboratory opens in a former British officers’ club in Gaza with a Danish hydrologist, two Egyptian nurses, an Israeli engineer and an American payroll.",
          "The first bore is drilled before the last Israeli truck crosses the border. The water is brackish; the second bore is better. The laboratory becomes the largest civilian employer in Gaza within two years and the only place where Israelis and Gazans are required to share a coffee pot. Nasser tolerates it because it feeds people. The US tolerates it because it costs less than a carrier group.",
          "It is fragile. It is political. It is also the first thing anyone has built in Gaza in a decade that is not a fortification. You fly home with a jar of Gaza well-water on your lap, and you do not need to taste it to know it is a beginning."
        ],
        headline: "THE GAZA LABORATORY: SCIENCE STATION TO OUTLAST WITHDRAWAL"
      }
    ]
  },

  {
    kind: "file", id: "f12", fileNo: 12, act: "ACT III — THE LONG SHADOW", actShort: "III",
    title: "The Last Frame", dateline: "NOVEMBER 1957 · JERUSALEM", place: "The President’s Residence, Jerusalem",
    deck: "Five years since the oath. The Knesset will give you another term if you want it. Outside, a photographer waits.",
    body: [
      "November 1957. Five years since you stood in the Knesset and asked to be heard. Israel’s population has passed two million; the ma’abarot are slowly giving way to housing estates; the Sinai is behind us; the Open Notebook has a waiting list; a hand-painted question box at Tel Or is filled twice a week. The Presidency has become something the founders did not quite plan for: a laboratory of reasons.",
      "You are 78. Your heart has kept its own Sabbath, more or less. The Knesset will offer you another five years if you want them — Ben-Gurion has already let it be known that the offer is “procedural,” which is his way of being sentimental. Helen has put the papers for both a second term and a retirement statement in the same folder, labelled “A. — decide.”",
      "On the desk there is also a letter from a nine-year-old in Jaffa, delivered by the Question Box: “Dear President, my teacher says a term is a period of time. How long is a period of time?” Outside, the photographer waits. The light is very good."
    ],
    advisor: "helen",
    advice: "You have given the country five years of questions. Whatever you do now, decide it yourself. I will type it either way.",
    fact: {
      id: "f12", tag: "TRUE HISTORY", title: "The other timeline: Ben-Zvi and the real Einstein",
      body: "In real history, Yitzhak Ben-Zvi became Israel’s second president, serving three terms until his death in 1963. Albert Einstein died in Princeton on 18 April 1955, aged 76. His literary estate and personal papers went to the Hebrew University of Jerusalem, which he had helped found. Israel’s presidency remained a largely ceremonial office. The 1964 Basic Law: The President of the State set out its functions; the president is elected by the Knesset and today serves a single seven-year term.",
      sources: [
        { label: "Wikipedia: Yitzhak Ben-Zvi", url: "https://en.wikipedia.org/wiki/Yitzhak_Ben-Zvi" },
        { label: "President of Israel: The institution of the Presidency", url: "https://www.president.gov.il/en/institution/" }
      ]
    },
    reframe: {
      attribution: "Miriam, age 9, Jaffa — via the Question Box",
      text: "“Dear President, my teacher says a term is a period of time. How long is a period of time? Yours sincerely, Miriam.”"
    },
    options: [
      {
        id: "a", kind: "ANOTHER TERM", title: "Stand for a second term",
        text: "Tell the Knesset you are willing to serve again. There is still work: the Negev laboratory, the schools, the open channel to Cairo, the well in Gaza.",
        fx: { state: 6, heart: -7, wonder: 1, peace: 1 },
        outcome: [
          "The Knesset votes. A second term is yours for the taking; Ben-Gurion calls it “the least troublesome election in the history of the state,” which is not quite a compliment. The doctors object; you tell them the terms of the Sabbath Clause still apply, even to a President with a new mandate.",
          "The work goes on. The Negev lab publishes its first shared aquifer map; the Question Box goes national; the Cairo channel survives two crises. You are more tired than you were five years ago, and more useful. Somewhere in the back of your mind, a date in April 1955 remains a door you did not go through. You walk past it every day."
        ],
        headline: "EINSTEIN TO SERVE SECOND TERM: “THE WORK IS NOT FINISHED”"
      },
      {
        id: "b", kind: "THE HANDOVER", title: "Retire with the frame intact",
        text: "Decline a second term. Endorse a calm, respected successor; spend your last months on the archives, the students and the questions that have no ministry.",
        fx: { heart: 6, state: 4, wonder: 2 },
        outcome: [
          "You tell the Knesset that a term is a period of time, not a possession, and that five years is long enough for one man to be a symbol. The chamber gives you a standing ovation, which you find slightly embarrassing and entirely pleasant. The succession is orderly; the government is relieved; the country discovers it can survive a change of President.",
          "In your last months you sort your papers for Jerusalem, teach a seminar at the Hebrew University, and answer Miriam’s letter at length. You tell her that a term is a period of time, like a day, or a life: what matters is what you do while it is running. She writes back to say that her teacher says you are “not very good at short answers.” You frame the letter."
        ],
        headline: "EINSTEIN DECLINES SECOND TERM; HAILS “THE UNFINISHED WORK”"
      },
      {
        id: "c", kind: "THE LONG SAIL", title: "Resign and go back to the sea",
        text: "Resign early, leave the presidency to the politicians, and take a boat out of Haifa. You have given them five years; the rest of your life belongs to the equations, the violin and the salt.",
        fx: { heart: 8, state: -2, wonder: -1, peace: 0 },
        outcome: [
          "You resign in a two-paragraph letter and sail from Haifa on a borrowed ketch before the ink is dry. The country is astonished, then indulgent. The presidency returns to its quiet, ceremonial groove; the Question Box keeps arriving at the residence until your successor quietly closes the box, then reopens it a year later because the children will not stop writing.",
          "You spend the last years on the water and at the blackboard, playing the violin for no one, writing letters to a kibbutz by the Galilee and a girl in Jaffa. The unified field still eludes you. The sea does not. Some evenings, rounding a headland with the sails full, you think that this is the first equation you have ever solved with your whole body."
        ],
        headline: "EINSTEIN RESIGNS; SAILS FROM HAIFA: “THE REST BELONGS TO THE SEA”"
      },
      {
        id: "d", kind: "THE UNIFIED FIELD", title: "The Jerusalem Roundtable", frame: 2,
        text: "Do not choose between the desk and the world. Convene a permanent Jerusalem Roundtable — scientists, teachers, kibbutzniks, Arab and Jewish students — to work on water, disarmament and the question box. Then step down and let it outlive you.",
        fx: { wonder: 9, peace: 4, heart: 2, state: 1 },
        outcome: [
          "The first Roundtable meets in December in a converted citrus packing house: physicists and farmers, a Danish hydrologist, a Jaffa teacher, an Arab engineer from Nazareth, four kibbutzniks from Tel Or, and a nine-year-old named Miriam who is invited to ask the opening question. You open with her letter. “A term is a period of time,” you say. “This is ours.”",
          "Then you do the hardest thing a famous man can do: you step down. The Roundtable is endowed, chartered, and given the right to publish whatever it finds. The Knesset grumbles; the newspapers mourn; Ben-Gurion calls it “the only committee you ever joined that can survive you.” You go back to sailing, violin and the uncorrected proofs of a paper you have been not-quite-finishing for thirty years.",
          "The Roundtable outlasts every government that tried to close it. It meets every December. There is always an empty chair at the table, with a small card that reads: “For the next question.”"
        ],
        headline: "THE JERUSALEM ROUNDTABLE: EINSTEIN’S LAST GREAT EXPERIMENT"
      }
    ]
  }
];
