// The emergency course: a short route through the points most often lost in the examiner reports, in an order that builds up.
// Each stop: id (saved progress uses it, so keep it), name, why it goes wrong, need = what it relies on, lose = notes text,
// from = [topic id, [section ids]] to show from the full notes. Its quick check uses that topic's quiz questions on the same spec points.
const EMERGENCY=[
{id:'essay',name:'16 marks: rise of the Nazis',why:'Essays that tell the story, or give only two reasons, cannot reach the top marks.',
 need:`- Plan **three** reasons before you write. The two prompts can be two of them, and at least one must be **your own**.
- Two or three exact facts for each reason are enough.
- Full version: [Exam guide](#guide).`,
 lose:`- With fewer than three aspects, the mark is **capped at 10 out of 16**.
- Finish each paragraph with how it **led to** the result in the question.
- The judgement needs a **reason**: why is this cause more important than the others?`,
 from:[['rise',['depression','support','intrigue']]]},
{id:'weimar-crisis',name:'Ruhr and hyperinflation',why:'The order of events and the reasons get mixed up.',
 need:`- **Reparations** are missed, France **occupies the Ruhr**, workers **strike**, the government **prints money**, prices **explode**.
- All of this is **1923**. The Great Depression is a different crisis, from 1929.`,
 lose:`- Hyperinflation did not hurt everyone. People with **debts** gained, and people with **savings** lost.
- For “two effects”, say who was affected and **what changed** because of it.`,
 from:[['ruhr',['occupation','hyperinflation']]]},
{id:'dictator',name:'From Chancellor to dictator',why:'Steps between January 1933 and August 1934 are left out or put in the wrong order.',
 need:`- **Reichstag Fire** (Feb 1933), **Enabling Act** (March 1933), other parties banned (July 1933), **Night of the Long Knives** (June 1934), Hindenburg dies (August 1934).`,
 lose:`- Hitler was **appointed** Chancellor in January 1933. He did not become a dictator that day.
- Explain what each step **removed**: rights, parliament, rivals in the Party, then the President.`,
 from:[['dictatorship',['fire','knives']]]},
{id:'impression',name:'Impression questions: Nazi control',why:'Answers copy the extract and never explain how the author creates the impression.',
 need:`- State the impression in **one sentence**, then prove it from the words.
- Look at three things: the **language**, what is **included**, and what is **left out**.`,
 lose:`- Say what a word **suggests**. A quotation alone earns very little.
- You do not have to say whether the author is right.`,
 from:[['control',['police','propaganda']]]},
{id:'containment',name:'Truman Doctrine and Marshall Plan',why:'The two are treated as the same thing.',
 need:`- **Truman Doctrine** (March 1947): a promise to help countries resist Communism. It is **political and military**.
- **Marshall Plan** (June 1947): about $13,000 million of aid. It is **economic**.`,
 lose:`- They support each other, but give **different** effects for each.
- The Soviet replies were **Cominform** (1947, politics) and **Comecon** (1949, trade).`,
 from:[['containment',['truman','soviet']]]},
{id:'berlin',name:'Two Berlin crises',why:'The Blockade of 1948–49 and the Wall of 1961 get mixed up.',
 need:`- **1948–49:** Stalin blocks the roads, and the West flies in supplies. It leads to **NATO**.
- **1961:** Khrushchev and East Germany close the border to stop **refugees**. It leads to the **Wall**.`,
 lose:`- The Wall stopped East Germans from **leaving**. It did not keep the West out.
- Check the leaders: **Stalin and Truman**, then **Khrushchev and Kennedy**.`,
 from:[['berlin-wall',['refugees','impact']]]},
{id:'cuba',name:'The Cuban Missile Crisis',why:'Answers tell the story of thirteen days when the question asks for causes or effects.',
 need:`- Background: Castro’s revolution (1959) and the Bay of Pigs (April 1961).
- Trigger: Soviet **missile sites** seen in October 1962.`,
 lose:`- For effects, use the **Hotline** and the **Test Ban Treaty** (1963), and say why the crisis **caused** them.
- The missiles in **Turkey** were removed in secret, so Khrushchev looked like the loser.`,
 from:[['cuba',['crisis']]]},
{id:'sources',name:'USA sources: Prohibition',why:'Own knowledge takes over, or the sources are described one after the other.',
 need:`- **8 marks:** compare Source A with Source B, and decide **how far** they agree. Own knowledge earns nothing here.
- **16 marks:** test the claim in Extract C with **both sources and** your own knowledge.`,
 lose:`- Compare **one point at a time**, with a short quotation from each source.
- Words such as “complete”, “all” or “never” in an extract are usually too strong. Test them.`,
 from:[['morals',['prohibition']]]},
{id:'crash',name:'Causes of the Wall Street Crash',why:'Speculation is explained, but the deeper problems are left out.',
 need:`- **Overproduction** and unequal wealth meant that goods were not selling.
- **Speculation** on borrowed money pushed share prices too high.`,
 lose:`- Do not confuse **causes** of the crash with its **results**, such as bank failures and unemployment.
- Speculation was the **trigger**. Overproduction explains why the economy did not recover.`,
 from:[['crash',['causes']]]},
{id:'newdeal',name:'Judging the New Deal',why:'The agencies get mixed up, and success is claimed with no figures.',
 need:`- Learn five well: **CCC, AAA, TVA, NRA, WPA**.
- Unemployment: **25%** in 1933, **14%** in 1937, **19%** in 1938.`,
 lose:`- **PWA** is not **WPA**. The first was large building projects from 1933, and the second was mass jobs from 1935.
- Judge by **aim**: relief, recovery and reform.`,
 from:[['new-deal',['agencies']],['second-deal',['success']]]},
{id:'ccp-win',name:'Why the CCP won',why:'Only the CCP’s strengths are given, and the GMD’s mistakes are missed.',
 need:`- In 1946 the GMD had **4.3 million** troops and the CCP had **1.2 million**.
- So you must explain how a big advantage was **lost**.`,
 lose:`- Use both sides: **peasant support and tactics**, and **inflation, corruption and poor strategy**.
- American aid was about **$2,000 million**, so “no help” is not a good reason.`,
 from:[['civil-war',['war','why']]]},
{id:'farming',name:'Farming under Mao, in order',why:'Teams, co-operatives, collectives and communes are often confused.',
 need:`- **Teams** share tools. **Co-operatives** share land and pay rent. **Collectives** pay no rent. **Communes** share almost everything.`,
 lose:`- Ask “**who owns the land?**” at each stage.
- Give the famine as a range: **30 to 45 million**.
- In “How far did it change?” questions, include something that **stayed the same**.`,
 from:[['mao-economy',['land']],['great-leap',['famine']]]},
{id:'thought',name:'Thought Reform or Hundred Flowers?',why:'Examiners say that these are mixed up, and that causes are described and not explained.',
 need:`- **1951:** people are told **what to think**.
- **1957:** people are asked **what they think**, and then punished.`,
 lose:`- For “Explain two causes”, start with **why Mao wanted it**, not with how it was done.
- End each paragraph with “As a result, …” and name the event in the question.`,
 from:[['mao-society',['thought','flowers']]]},
{id:'cultural',name:'The Cultural Revolution',why:'Answers describe the Red Guards and do not explain motives or effects.',
 need:`- **Why:** power, ideas, fear of becoming like the USSR.
- **Effects:** on people, education, the economy and Mao’s position.`,
 lose:`- Link the motive to the **failure of the Great Leap**, which had cost Mao control.
- Sort effects into **short term** and **long term**. That gives you a judgement.`,
 from:[['cultural',['motives','impact']]]}
];
