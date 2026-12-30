// The four options on this site, reworded from the 4HI1 specification. Pearson does not number the points inside each topic, so these numbers are ours.
// G = Germany, W = Cold War, U = USA, C = China. The first digit is Pearson's own key topic number.
const SPEC = [
 {n:1, key:'germany', name:'Germany', full:'Germany: development of dictatorship, 1918–45', paper:'Paper 1', subs:[
  {id:'weimar', sym:'1918', name:'Birth of the Weimar Republic', pts:[
   ['G1.1','The Kaiser’s abdication and the German Revolution, 1918–19'],
   ['G1.2','Strengths and weaknesses of the Republic and its constitution']]},
  {id:'versailles', sym:'1919', name:'Versailles and the early threats', pts:[
   ['G1.3','How Germans reacted to the Treaty of Versailles'],
   ['G1.4','Challenges from the Left and Right: the Spartacists and the Kapp Putsch']]},
  {id:'ruhr', sym:'1923', name:'The Ruhr and hyperinflation', pts:[
   ['G1.5','The French occupation of the Ruhr'],
   ['G1.6','The causes and effects of hyperinflation']]},
  {id:'recovery', sym:'1924', name:'Stresemann and recovery', pts:[
   ['G2.1','The work of Stresemann'],
   ['G2.2','The Rentenmark, Dawes Plan, Young Plan, US loans and economic recovery'],
   ['G2.3','Success abroad: the Locarno Treaties, League of Nations and Kellogg–Briand Pact']]},
  {id:'early-nazis', sym:'1920', name:'The early Nazi Party', pts:[
   ['G3.1','Hitler and the German Workers’ Party, and how the Party changed in 1920–22'],
   ['G3.2','The Munich Putsch, 1923'],
   ['G3.3','Reorganising the Party, 1924–28']]},
  {id:'rise', sym:'1933', name:'How Hitler came to power', pts:[
   ['G3.4','The impact of the Great Depression on Germany'],
   ['G3.5','How the Nazis won support, and the role of the SA'],
   ['G3.6','Political events from 1932 to January 1933: Papen, Schleicher and Hindenburg']]},
  {id:'dictatorship', sym:'1934', name:'Setting up the dictatorship', pts:[
   ['G4.1','The Reichstag Fire and the Enabling Act'],
   ['G4.2','The Night of the Long Knives, and Hitler as Führer']]},
  {id:'control', sym:'SS', name:'Terror, propaganda and the Churches', pts:[
   ['G4.3','The police state'],
   ['G4.4','Censorship and propaganda'],
   ['G4.5','Nazi policies towards the Churches']]},
  {id:'life', sym:'KdF', name:'Women, the young and workers', pts:[
   ['G4.6','Education and young people'],
   ['G4.7','Nazi policies towards women'],
   ['G4.8','Reducing unemployment: Labour Service, Labour Front and Strength Through Joy']]},
  {id:'persecution', sym:'1938', name:'Persecution and the Holocaust', pts:[
   ['G4.9','Nazi racial policy and the growing persecution of Jewish people, 1933–39'],
   ['G5.1','Policies towards Jewish people in the war: ghettos, death squads and the Final Solution']]},
  {id:'war', sym:'1945', name:'Germany at war', pts:[
   ['G5.2','The Home Front: women, total war, rationing and Allied bombing'],
   ['G5.3','Opposition: Edelweiss Pirates, White Rose and the July Bomb Plot'],
   ['G5.4','Hitler’s death and the end of the Third Reich']]}]},
 {n:2, key:'cold', name:'Cold War', full:'A world divided: superpower relations, 1943–72', paper:'Paper 1', subs:[
  {id:'origins', sym:'1945', name:'Why the Cold War began', pts:[
   ['W1.1','Long-term rivalry, and the differences between Communism and Capitalism'],
   ['W1.2','The conferences at Tehran, Yalta and Potsdam'],
   ['W1.3','The attitudes of Truman and Stalin, and the Soviet Union in Eastern Europe']]},
  {id:'containment', sym:'1947', name:'Iron curtain and containment', pts:[
   ['W2.1','Soviet expansion in Eastern Europe, and Churchill’s “iron curtain”'],
   ['W2.2','The Truman Doctrine and the Marshall Plan'],
   ['W2.3','Cominform and Comecon']]},
  {id:'berlin-crisis', sym:'1948', name:'The Berlin Crisis and NATO', pts:[
   ['W2.4','Disagreements over Germany, including Bizonia'],
   ['W2.5','The Berlin Crisis, 1948–49'],
   ['W2.6','NATO, and the creation of two Germanys']]},
  {id:'fifties', sym:'1950', name:'Korea, Khrushchev and the arms race', pts:[
   ['W3.1','The impact of the Korean War, and the formation of the Warsaw Pact'],
   ['W3.2','Khrushchev and peaceful co-existence'],
   ['W3.3','The nuclear arms race and its impact']]},
  {id:'hungary', sym:'1956', name:'The Hungarian Uprising', pts:[
   ['W3.4','Soviet rule in Hungary: Rákosi, de-Stalinisation, and Nagy’s demands'],
   ['W3.5','The Soviet invasion, its effects and the international reaction']]},
  {id:'berlin-wall', sym:'1961', name:'The U2 incident and Berlin Wall', pts:[
   ['W4.1','The U2 incident and the Paris Summit, 1960'],
   ['W4.2','The refugee problem, and why the Berlin Wall was built'],
   ['W4.3','The impact of the Berlin Wall']]},
  {id:'cuba', sym:'1962', name:'The Cuban Missile Crisis', pts:[
   ['W4.4','Cuba’s revolution and the Bay of Pigs'],
   ['W4.5','The Cuban Missile Crisis and its outcome']]},
  {id:'prague', sym:'1968', name:'Czechoslovakia and Brezhnev', pts:[
   ['W4.6','Why the Soviet Union invaded Czechoslovakia'],
   ['W4.7','The impact of the invasion, and the Brezhnev Doctrine']]},
  {id:'detente', sym:'1972', name:'The Thaw and Détente', pts:[
   ['W5.1','The Thaw: Hotline, Test Ban, Outer Space and Non-proliferation Treaties'],
   ['W5.2','Why both sides wanted Détente'],
   ['W5.3','SALT, and how far Détente had gone by 1972']]}]},
 {n:3, key:'usa', name:'USA', full:'The USA, 1918–41', paper:'Paper 2', subs:[
  {id:'boom', sym:'1920', name:'The boom, and who missed it', pts:[
   ['U1.1','The benefits of the First World War, and why there was a boom'],
   ['U1.2','Mass production, Henry Ford, hire purchase, advertising and the stock market'],
   ['U1.3','Problems for farming and the older industries']]},
  {id:'twenties', sym:'Jazz', name:'Leisure and women in the 1920s', pts:[
   ['U1.4','Leisure: cinema, jazz, dancing, sport, radio and motoring'],
   ['U1.5','The changing position of women, and the flappers']]},
  {id:'intolerance', sym:'KKK', name:'Immigration, fear and racism', pts:[
   ['U2.1','Attitudes and policies towards immigration'],
   ['U2.2','The Red Scare, the Palmer Raids, and Sacco and Vanzetti'],
   ['U2.3','Attitudes to Black Americans, and the Ku Klux Klan']]},
  {id:'morals', sym:'Dry', name:'The Monkey Trial and Prohibition', pts:[
   ['U2.4','Morals and the “Monkey Trial”'],
   ['U2.5','Prohibition and the gangsters']]},
  {id:'crash', sym:'1929', name:'The Wall Street Crash', pts:[
   ['U3.1','The causes of the Wall Street Crash'],
   ['U3.2','The consequences of the Crash for banks, industry and farming']]},
  {id:'depression', sym:'1932', name:'Hoover and the Depression', pts:[
   ['U3.3','Hoover’s reaction to the Depression'],
   ['U3.4','The impact on people: unemployment, homelessness, Hoovervilles and the Bonus Marchers']]},
  {id:'new-deal', sym:'FDR', name:'Roosevelt and the first New Deal', pts:[
   ['U4.1','Roosevelt’s aims, and the Hundred Days'],
   ['U4.2','The Alphabet Agencies, including the TVA'],
   ['U4.3','Policies for farming, industry and unemployment']]},
  {id:'second-deal', sym:'1935', name:'The Second New Deal', pts:[
   ['U4.4','The Second New Deal: WPA, Social Security, Wagner Act, Banking Act and rural electrification'],
   ['U4.5','How far the New Deal succeeded']]},
  {id:'opposition', sym:'Court', name:'Opposition to the New Deal', pts:[
   ['U5.1','The Supreme Court'],
   ['U5.2','Republicans, business and the Liberty League'],
   ['U5.3','Huey Long and Father Coughlin']]}]},
 {n:4, key:'china', name:'China', full:'China: conflict, crisis and change, 1900–89', paper:'Paper 2', subs:[
  {id:'qing', sym:'1900', name:'The Boxers and the last emperor', pts:[
   ['C1.1','The Boxer Uprising and the late Qing reforms'],
   ['C1.2','The 1911 Revolution']]},
  {id:'warlords', sym:'1916', name:'Warlords and the May Fourth Movement', pts:[
   ['C1.3','China under the warlords'],
   ['C1.4','The May Fourth Movement']]},
  {id:'nationalists', sym:'1927', name:'Nationalists and Communists', pts:[
   ['C1.5','Sun Yat-sen, Chiang Kai-shek and the Guomindang'],
   ['C1.6','The Chinese Communist Party, the United Front and Soviet influence'],
   ['C1.7','The Northern Expedition, the Shanghai Massacres and the Extermination Campaigns']]},
  {id:'long-march', sym:'1934', name:'The Long March and war with Japan', pts:[
   ['C2.1','The Long March, 1934–35'],
   ['C2.2','The war with Japan, 1937–45, and the role of the CCP and GMD']]},
  {id:'civil-war', sym:'1949', name:'The Civil War', pts:[
   ['C2.3','The Civil War, 1946–49, and the Battle of Huai-Hai'],
   ['C2.4','Why Mao and the CCP won']]},
  {id:'mao-economy', sym:'1950', name:'Land reform and the first Five-Year Plan', pts:[
   ['C3.1','The attack on landlords, the Agrarian Reform Law, co-operatives and collectives'],
   ['C3.2','The first Five-Year Plan, and Soviet influence']]},
  {id:'mao-society', sym:'1957', name:'Women, thought reform and the Hundred Flowers', pts:[
   ['C3.3','Changes in the role of women'],
   ['C3.4','Thought Reform, and the Three- and Five-anti Campaigns'],
   ['C3.5','The Hundred Flowers Campaign']]},
  {id:'great-leap', sym:'1958', name:'The Great Leap Forward', pts:[
   ['C3.6','The Great Leap Forward: aims, communes and backyard furnaces'],
   ['C3.7','Famine, and the results of the Great Leap Forward']]},
  {id:'cultural', sym:'1966', name:'The Cultural Revolution', pts:[
   ['C4.1','Mao’s motives'],
   ['C4.2','The Red Guards, education and the cult of Mao'],
   ['C4.3','The impact on China and on Mao’s position'],
   ['C4.4','The Sino-Soviet split and its effects']]},
  {id:'deng', sym:'1978', name:'Deng’s reforms', pts:[
   ['C5.1','The rise and fall of the Gang of Four'],
   ['C5.2','Changes to farming and industry, privatisation and westernisation'],
   ['C5.3','Changes to education and birth control']]},
  {id:'democracy', sym:'1989', name:'Democracy Wall to Tiananmen', pts:[
   ['C5.4','The Democracy Movement, Democracy Wall and Wei Jingsheng'],
   ['C5.5','Student protest from 1986, Deng’s reaction and Tiananmen Square']]}]}
];
