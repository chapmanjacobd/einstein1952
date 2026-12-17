/* ==========================================================================
   BONUS FACTS, THE OPEN-BOOK VIVA, ENDINGS AND LEGACY NOTES
   ========================================================================== */
const SCHEDULE = ["f1", "k1", "f2", "f3", "k2", "f4", "k3", "f5", "k4", "f6", "k5", "f7", "f8", "k6", "f9", "f10", "k7", "f11", "f12"];

const BONUS_FACTS = {
  lab: {
    id: "lab", tag: "BONUS FACT", title: "Radioisotopes and the chicken coop",
    body: "Radioisotopes — unstable atoms that give off radiation as they decay — became everyday tools after 1945: tracing fertiliser in crops, measuring soil moisture, sterilising equipment and following substances through the body. A banana is very slightly radioactive because natural potassium contains about 0.012% potassium-40; the dose is trivial. Eisenhower’s Atoms for Peace programme promised to turn the atom toward clinics and farms in the same era that military labs were building arsenals. Tel Or’s chicken-coop laboratory is fiction; the science is not.",
    sources: [
      { label: "Wikipedia: Atoms for Peace", url: "https://en.wikipedia.org/wiki/Atoms_for_Peace" },
      { label: "Wikipedia: Potassium-40", url: "https://en.wikipedia.org/wiki/Potassium-40" }
    ]
  },
  trefoil: {
    id: "trefoil", tag: "BONUS FACT", title: "The trefoil, 1946 (and a time-traveling outhouse)",
    body: "The three-bladed radiation warning symbol was designed at the University of California Radiation Laboratory in Berkeley in 1946 — six years before this scene. The first signs were magenta on blue, chosen because the color was distinctive and clashed with existing safety codes. The purple tentacle from 1993, the time-travelling portable toilet and the fish pond are fictional flourishes, not a documented episode in Einstein’s presidency. In this timeline, the trefoil is period-appropriate; the tentacle is a visitor.",
    sources: [
      { label: "ORAU: Origin of the Radiation Warning Symbol", url: "https://www.orau.org/health-physics-museum/articles/radiation-warning-symbol.html" }
    ]
  }
};
const BONUS_ORDER = ["lab", "trefoil"];

const QUIZ = [
  {
    q: "Who was Israel’s first president, whose death in November 1952 created the vacancy?",
    options: ["Chaim Weizmann", "Yitzhak Ben-Zvi", "Moshe Sharett"], answer: 0,
    why: "Chaim Weizmann, a chemist and Zionist leader, was Israel’s first president. He died on 9 November 1952. In real history, Yitzhak Ben-Zvi was elected as his successor on 8 December 1952."
  },
  {
    q: "What did Albert Einstein actually do when Ben-Gurion offered him the presidency in November 1952?",
    options: ["Accepted after a week of hesitation", "Declined on 18 November 1952, citing his lack of aptitude for people and official functions", "Never answered the letter"], answer: 1,
    why: "Abba Eban put the offer in writing on 17 November 1952. Einstein declined the next day: he was “deeply moved,” he wrote, but lacked the “natural aptitude and the experience to deal properly with people and to exercise official functions.”"
  },
  {
    q: "Under the 1952 Luxembourg Agreement, roughly how much did West Germany undertake to pay to Israel, mostly in goods over twelve years?",
    options: ["30 million deutschmarks", "300 million deutschmarks", "3 billion deutschmarks"], answer: 2,
    why: "West Germany agreed to pay 3 billion deutschmarks to Israel and 450 million to the Claims Conference, mostly in goods. The agreement was signed on 10 September 1952 and bitterly opposed by Menachem Begin’s Herut party."
  },
  {
    q: "By 1951, roughly how many people lived in Israel’s ma’abarot — the immigrant transit camps?",
    options: ["About 25,000", "About 250,000", "About 750,000"], answer: 1,
    why: "In 1951, 127 ma’abarot housed about 250,000 people, roughly three quarters of them Mizrahi Jews from North Africa and the Middle East. Mass immigration after 1948 had more than doubled Israel’s Jewish population."
  },
  {
    q: "What happened at Qibya in October 1953?",
    options: ["Egypt and Israel signed an armistice", "Israeli forces led by Ariel Sharon’s Unit 101 killed more than sixty villagers and blew up houses", "The Knesset passed the State Education Law"], answer: 1,
    why: "Qibya was a reprisal raid on a West Bank village under Jordanian control. More than sixty villagers were killed, two thirds of them women and children. The US and UN condemned it, and Unit 101 was soon disbanded."
  },
  {
    q: "In 1950, roughly how many kibbutzim were there, and how many people lived on them?",
    options: ["54 kibbutzim; about 8,000 people", "214 kibbutzim; about 67,500 people", "600 kibbutzim; about 200,000 people"], answer: 1,
    why: "In 1950 there were 214 kibbutzim with about 67,500 residents — roughly 7.5% of Israel’s population. Members shared property and meals and rotated jobs; children often slept in communal children’s houses."
  },
  {
    q: "What happened to Albert Einstein in real history on 18 April 1955?",
    options: ["He was sworn in as Israel’s second president", "He died at Princeton at 76 after an abdominal aortic aneurysm ruptured", "He won a second Nobel Prize"], answer: 1,
    why: "Einstein died on 18 April 1955 at Princeton Hospital, aged 76. Days earlier, on 11 April, he had signed the Russell–Einstein Manifesto warning about nuclear war; it was published on 9 July 1955, after his death."
  },
  {
    q: "What was Operation Susannah, later known as the Lavon Affair?",
    options: ["A 1954 Israeli false-flag bombing campaign in Egypt that went wrong", "A secret airlift of Yemenite Jews", "A plan to desalinate the Negev with nuclear power"], answer: 0,
    why: "Israeli military intelligence recruited Egyptian Jews to plant bombs at British, American and Egyptian civilian targets in Egypt in July 1954. Eleven people were arrested; two died by suicide in prison and two were executed. Defence Minister Pinhas Lavon denied authorizing the operation and resigned in 1955."
  },
  {
    q: "What did Israel’s State Education Law of August 1953 do?",
    options: ["Ban religious schools", "Create state-secular and state-religious school streams, replacing party-run streams", "Make Arabic the language of instruction in all schools"], answer: 1,
    why: "The law unified the General and Labor Zionist streams into state-secular education and made the Mizrachi stream state-religious. Ultra-Orthodox schools largely stayed outside the system. Einstein had helped found the Hebrew University and left it his papers."
  },
  {
    q: "After Israel invaded Sinai in October 1956, what happened by March 1957?",
    options: ["Egypt recognized Israel and signed a peace treaty", "Israel withdrew from Sinai and Gaza under US and UN pressure, with UNEF deployed", "Israel annexed the Sinai Peninsula"], answer: 1,
    why: "Britain and France intervened alongside Israel, but US and Soviet pressure and UN votes forced a ceasefire in November 1956. Israel withdrew from Sinai and Gaza in March 1957; UNEF was deployed on the Egyptian side, and Nasser emerged stronger."
  }
];

const ENDINGS = {
  unified: {
    kicker: "THE VERDICT · A LIFE IN FOUR DIMENSIONS", title: "The Unified Field",
    sub: "You did not solve the equations. You made a country that could hold them.",
    body: [
      "Einstein never found the unified field. In this timeline he found something smaller and harder: a presidency that could hold body and state, calm and wonder, the desk and the kibbutz, in the same frame without any of them breaking.",
      "When he left office, the files were full of unfinished business — the aquifer, the question box, the channel to Cairo, the clinic at Tel Or, the children who wrote to him long after they had grown up. None of it added up to a theory of everything. All of it added up to a country that had learned to ask better questions.",
      "He went back to Princeton, or to the lake, or to both. He never stopped being President in the only way that mattered: he kept answering the letters."
    ]
  },
  peacemaker: {
    kicker: "THE VERDICT · THE PRESIDENT WHO DREW A CIRCLE", title: "The Peacemaker of Jerusalem",
    sub: "No treaty bore his signature. Several bore his fingerprints.",
    body: [
      "He was a terrible party to a secret and a stubborn maker of open channels. The Well of Two Sons, the Open Lab, the Geneva room with two chairs, the charter read to soldiers before they crossed a line: these were small things compared with an army, and they outlasted several armies.",
      "There was no peace in his time — the region was too frightened, and the great powers too fond of its fear. But when the fighting paused, there was always somewhere for the next conversation to begin. That is not everything. In the Middle East it has often been the only thing."
    ]
  },
  prophet: {
    kicker: "THE VERDICT · THE MAN WHO WOULD NOT STOP ASKING", title: "The Prophet of Rehovot",
    sub: "They did not always do what he said. They could not stop hearing it.",
    body: [
      "The presidency became a pulpit without a party, a laboratory without a budget line, a conscience with an open door. Ministers learned to ask first what Einstein would say, and then to do what they had already decided — but they asked.",
      "Schoolchildren wrote to him, soldiers read his charter, scientists around the world argued with his Open Notebook. He drove the realists mad. He also gave them a standard to fail against, which is the most a prophet can do in a democracy."
    ]
  },
  president: {
    kicker: "THE VERDICT · THE MOST DANGEROUS THING IN JERUSALEM", title: "The President",
    sub: "A ceremonial office that turned out to matter.",
    body: [
      "He balanced the government, the army, the Knesset and a dozen wounded prides without losing his own balance. It was not glamorous. It was the slow, unglamorous work of making a young state believe it could survive being honest.",
      "Ben-Gurion never quite forgave him for being useful. The Knesset re-elected a man it sometimes wished it could muzzle. The state entered its second decade with its institutions a little stronger and its President a little more tired."
    ]
  },
  kibbutznik: {
    kicker: "THE VERDICT · KIBBUTZ TEL OR, GALILEE", title: "The Kibbutznik",
    sub: "He never joined the kibbutz. He just kept showing up with his sleeves rolled up.",
    body: [
      "The files in Jerusalem were handled; the real work, he liked to say, was done with people who had manure on their boots. At Tel Or he learned to peel potatoes, hold a nail and keep a night watch. In return he gave the kibbutz a question box, an open lab and a clinic — and let it argue with him.",
      "He never solved the problem of the presidency in the abstract. He solved it the way a kibbutznik solves a fence: with a gate, and somebody standing at the gate who knows the neighbours’ names."
    ]
  },
  gooddoctor: {
    kicker: "THE VERDICT · THE SABBATH CLAUSE HOLDS", title: "The Good Doctor",
    sub: "He kept his own heart beating and used the time to mend others.",
    body: [
      "He was not the most visionary President, or the most powerful, or the most beloved by the army. He was the one who was still there. Because he rested, because he accepted a deputy, because he made the Sabbath a rule of state, he lived through the spring of 1955 and every spring after it — and that gave him time to do the slow, unglamorous work of keeping people alive.",
      "A clinic at Tel Or, a second nurse for the Galilee, a roof fund, a question box, a letter answered: the ledger is not dramatic. It is, in the end, the only ledger that matters."
    ]
  },
  caretaker: {
    kicker: "THE VERDICT · THE SEALS WERE KEPT", title: "The Caretaker",
    sub: "He kept the seals, signed the laws and left the country much as he found it — which is not nothing.",
    body: [
      "He did not remake the presidency, and the presidency did not remake him. He gave the state five calm years of signatures and ceremonies, a few good speeches, and a reputation abroad that opened doors for others.",
      "History in this timeline will devote only a paragraph to him — but it will be a kind paragraph. Sometimes a man is asked to be a symbol, and he is wise enough to be a decent one."
    ]
  },
  collapse_heart: {
    kicker: "THE VERDICT · TERM ENDED", title: "The Heart Stops",
    sub: "The body kept its own calendar, and it was not the political one.",
    body: [
      "The old aneurysm had been waiting since 1948, patient as a held breath. It did not care that the question box was full, or that the Cabinet was deadlocked, or that a child in Jaffa was waiting for an answer. The doctors did what they could. The state went on.",
      "In real history, Albert Einstein died at Princeton on 18 April 1955, aged 76. In this timeline he died in office, a President to the last — and the country discovered that a presidency can be mourned. The files were passed to a successor; the question box was kept, and answered, by someone with better handwriting and less imagination."
    ]
  },
  collapse_state: {
    kicker: "THE VERDICT · TERM ENDED", title: "The Empty Chair",
    sub: "The Knesset found a quiet, procedural way to ask for the resignation.",
    body: [
      "No tanks ringed the residence; no mob demanded his head. The coalition simply discovered that it could not govern with a President who had become a second opposition. A delegation came with a folder of signatures and a sincere offer of a pension.",
      "He resigned with more grace than they expected. In real history, Yitzhak Ben-Zvi was the one who became Israel’s second president; in this timeline, he becomes the third. The strangest experiment in Israeli politics ends in a ceremony shorter than the oath that began it."
    ]
  },
  collapse_peace: {
    kicker: "THE VERDICT · TERM ENDED", title: "The Fire Next Time",
    sub: "The border did not hold.",
    body: [
      "Every raid was answered, every warning ignored, every channel closed until the only map left was the military one. The war that began as a reprisal became a season of reprisals, and then simply a war. The President’s residence was not bombed; it did not need to be. Its occupant had already been defeated by the thing he could not talk his way out of.",
      "He stayed at his post through the emergency and resigned with the government when the ceasefire came. In real history, Israel fought and withdrew and survived, its politics still arguing about what it had won. In this timeline, the argument is about what was lost."
    ]
  },
  collapse_wonder: {
    kicker: "THE VERDICT · TERM ENDED", title: "The Mascot",
    sub: "A President who cuts ribbons, signs laws, and is never asked what he thinks.",
    body: [
      "It happened slowly, which is how these things happen. One too many careful silences; one too many photographs of the famous old man shaking hands with people who had not come to listen. The presidency became a department of decoration. He was very good at it.",
      "He resigned before the term ended, saying that a man who is only a symbol should at least be a useful one. In real history, he never took the job. In this timeline, he took it and discovered the one thing worse than being ignored: being applauded for nothing."
    ]
  }
};

const LEGACY_NOTES = [
  { s: "f1", c: "b", text: "You took the oath in Yiddish, and made the state’s new citizens hear their own past in its first hour." },
  { s: "f1", c: "c", text: "You read the names of the destroyed communities in the Knesset, and made a memorial out of an inauguration." },
  { s: "f1", c: "d", text: "You opened the President’s courtyard to ordinary people — a table, not a throne." },
  { s: "f2", c: "d", text: "You backed the German reparations and signed over your salary to survivors’ housing." },
  { s: "f2", c: "b", text: "You marched with the protesters against the reparations and made the presidency a conscience." },
  { s: "f3", c: "d", text: "You sent a science corps into the transit camps." },
  { s: "f4", c: "b", text: "You called the Qibya reprisal a crime while it was still being planned." },
  { s: "f4", c: "d", text: "You paired a narrow reprisal with a secret channel to Arab scholars." },
  { s: "f5", c: "d", text: "You would help with the atom only under an Open Notebook charter." },
  { s: "f5", c: "b", text: "You refused to help put the atom in a uniform." },
  { s: "f6", c: "d", text: "Your commission on the Lavon Affair told the state not to lie to itself." },
  { s: "f7", c: "d", text: "Your question box put the President’s voice into every school in the district." },
  { s: "f8", c: "d", text: "Your Sabbath Clause made rest an instrument of state — and you lived past 18 April 1955." },
  { s: "f8", c: "a", text: "You obeyed the doctors and let the country govern without you for six weeks." },
  { s: "f9", c: "d", text: "You met Nasser in Geneva with nothing but a translator and a stubborn hope." },
  { s: "f10", c: "d", text: "Your charter for war committed the army to restraint even in victory." },
  { s: "f10", c: "b", text: "You called the Sinai campaign a trap while the paratroopers were still in the air." },
  { s: "f11", c: "d", text: "You traded withdrawal from Gaza for an international science station in Gaza." },
  { s: "f12", c: "d", text: "You ended your term by founding the Rehovot Roundtable, and then stepping down." },
  { s: "k1", c: "d", text: "At Tel Or, the water tower kept its number and the clinic and school got their money." },
  { s: "k2", c: "d", text: "The question box at Tel Or became a radio hour and a waiting list." },
  { s: "k3", c: "d", text: "The Well of Two Sons still carries water between Tel Or and its neighbours." },
  { s: "k4", c: "d", text: "The open lab at Tel Or measured the shared aquifer with its neighbours." },
  { s: "k5", c: "d", text: "The Table of Many Kitchens made room for every Sabbath." },
  { s: "k6", c: "d", text: "You kept the night shift with Mendel and lived." },
  { s: "k7", c: "d", text: "Tel Or’s open gate took in the border children and let doubters leave in peace." }
];
