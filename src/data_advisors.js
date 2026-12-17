/* ==========================================================================
   VOICES & METADATA
   ========================================================================== */
const ADVISORS = {
  ben: {
    name: "David Ben-Gurion", role: "Prime Minister", epithet: "The Map",
    focus: ["state", "peace"],
    good: [
      "Good. The state is still standing, and I am still surprised.",
      "I could have said that in half the words and twice the volume. It was wise of you to say it instead.",
      "The map looks better this morning. Do not tell the generals I said so.",
      "You have made my job easier. I distrust easy things, but I will take it."
    ],
    bad: [
      "You have made a difficult week worse. I hope you know what you are doing, because I do not.",
      "The Cabinet will spend tomorrow explaining you instead of governing. Try to be smaller next time.",
      "I asked for a president, not a second opposition. But go on — you are the only one who can.",
      "The state is not a seminar, Albert. It cannot adjourn whenever you have a scruple."
    ],
    mixed: [
      "You have given and taken in the same breath. That is politics. I prefer mine with fewer apologies.",
      "Half of Israel will cheer and half will telephone me. The half that telephones is louder.",
      "I cannot decide whether you have helped or hurt. That is usually a sign that you have done something real."
    ]
  },
  golda: {
    name: "Golda Meir", role: "Minister of Labour", epithet: "The Kitchen Cabinet",
    focus: ["heart", "table", "children", "solidarity"],
    good: [
      "You listened before you opened your mouth. I could kiss you. I will not; I have a meeting.",
      "The kitchen will not thank you for the extra work, but the children will remember it.",
      "That is the first sensible thing anyone has said since Wednesday. I will steal it and pretend I thought of it.",
      "You made room at the table. That is most of politics, whatever the men in Jerusalem say."
    ],
    bad: [
      "You meant well. I could hear you meaning well from here. It was not enough.",
      "The people you are trying to help will have to live with the bill for that. I hope you sent them a card.",
      "Do not come to me with clean hands and an empty kitchen.",
      "A kind heart without a budget is just a nice speech with legs."
    ],
    mixed: [
      "Somebody will eat better and somebody will sleep worse. That is what a decision is, Albert.",
      "You gave with one hand and counted the spoons with the other. It will do.",
      "I cannot tell yet whether that was wise or merely decent. Usually they are different things."
    ]
  },
  dayan: {
    name: "Moshe Dayan", role: "Chief of Staff", epithet: "The Fence",
    focus: ["peace", "state", "gate"],
    good: [
      "The fence is lower today, or the gate is wider. Either way, my soldiers have less to do.",
      "You surprised me. I do not enjoy being surprised, but I can respect it.",
      "The map has fewer red arrows on it. I will take that as a compliment to your judgement.",
      "You did not blink, and you did not shoot. Not many men can do both."
    ],
    bad: [
      "The other side is reading your words this morning. I hope you like what they are writing down.",
      "You have made a gesture. Gestures are expensive; I pay for them in soldiers.",
      "The border is a rumour until somebody tests it. You have just sent out an invitation.",
      "I asked for a line. You drew a circle. Now we shall see who steps inside it."
    ],
    mixed: [
      "You have bought time. Time is the only thing the army never has enough of; spend it carefully.",
      "Half the officers will call it weakness and half will call it strategy. Both halves will ask me what you meant.",
      "A gate in a fence is either a door or a hole. I will station a guard until we find out."
    ]
  },
  helen: {
    name: "Helen Dukas", role: "Chief of Staff & Keeper of Papers", epithet: "The Diary",
    focus: ["wonder", "children", "heart"],
    good: [
      "I have written it down. I suspect a great many people will be quoting it by Friday.",
      "You were right to do that. I will deny I said so if anyone asks.",
      "Your paper is due at the Institute; this will make a better footnote than the unified field.",
      "That was not a calculation, Albert. It was wisdom. Do not let it go to your head."
    ],
    bad: [
      "I have put your pen in the drawer. You may have it back when you are less certain of things.",
      "I will draft the apology. You will sign it. Then we will have tea.",
      "You are a very clever man. Sometimes that is the whole trouble with you.",
      "The children will not understand that decision. Neither, I am afraid, will I."
    ],
    mixed: [
      "You have made a muddle of the morning and something interesting of the afternoon. I will file it under 'Einstein'.",
      "I have answered fourteen letters about that already. None of them were easy; two of them were from children.",
      "That was half a century of thought and one minute of temper. I will not say which half was which."
    ]
  }
};

const META = {
  heart: { label: "HEART", icon: "heart", desc: "Body and spirit. If it reaches zero, the term ends." },
  state: { label: "STATE", icon: "state", desc: "Confidence of the government, the Knesset and the army." },
  peace: { label: "PEACE", icon: "peace", desc: "Calm on the borders and room for diplomacy." },
  wonder: { label: "WONDER", icon: "wonder", desc: "The public imagination and the world's moral attention." }
};
const MAIN_KEYS = ["heart", "state", "peace", "wonder"];
const KMETA = {
  table: { label: "TABLE", icon: "table", desc: "Food, housing and the common dining hall." },
  children: { label: "CHILDREN", icon: "children", desc: "The children's house, the school and the next generation." },
  solidarity: { label: "SOLIDARITY", icon: "solidarity", desc: "Trust between members and the habit of sharing." },
  gate: { label: "OPEN GATE", icon: "gate", desc: "Relations with neighbours, newcomers and the outside world." }
};
const K_KEYS = ["table", "children", "solidarity", "gate"];
