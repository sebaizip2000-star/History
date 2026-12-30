// Decorative drawings for the page headers. ART.home, and ART[1] to ART[4] for the four sections.
const ART=(()=>{
 const P=(d,c='l')=>`<path d="${d}" class="${c}"/>`, C=(x,y,r,c='l')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`, at=(x,y,b,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
 const gate=P('M-84 -34H84V-14H-84z','a')+P('M-64 -50H64V-34H-64z','b')+[-74,-46,-16,16,46,74].map(x=>P(`M${x-6} -14H${x+6}V52H${x-6}z`,'b')).join('')+P('M-90 56H90','t')+P('M-22 -50l6 -14h32l6 14')+P('M0 -64v-10','t');
 const cold=C(-34,4,42)+P('M-34 -38V46M-76 4H8M-70 -18Q-34 -4 2 -18M-70 26Q-34 12 2 26')+P('M50 54V-28Q62 -62 74 -28V54z','a')+P('M50 28L36 54H50M74 28L88 54H74','b')+P('M50 -6H74')+P('M12 -58l-12 24h12l-10 22','x');
 const city=P('M-88 56V-6H-60V56z','b')+P('M-54 56V-34H-26V56z','a')+P('M-20 56V-40H-10V-56H-2V-74V-56H6V-40H16V56z','b')+P('M22 56V-20H50V56z','a')+P('M56 56V4H88V56z','b')+P('M-90 56H90','t')+P('M-80 8h12M-80 22h12M-46 -20h12M-46 -4h12M-46 12h12M-10 -24h16M-10 -8h16M-10 8h16M30 -4h12M30 12h12M64 20h14M64 36h14');
 const pagoda=P('M-20 56V34H20V56z','b')+P('M-14 20V2H14V20z','b')+P('M-9 -12V-28H9V-12z','b')+P('M-44 38Q-26 32 -20 20H20Q26 32 44 38z','a')+P('M-34 6Q-20 0 -14 -12H14Q20 0 34 6z','a')+P('M-25 -24Q-12 -30 -8 -42H8Q12 -30 25 -24z','a')+P('M0 -42V-60','t')+P('M-92 56L-62 14L-44 40M44 40L66 4L94 56')+P('M-94 56H94','t')+C(70,-44,13,'x');
 const svg=(w,h,b,c='')=>`<svg viewBox="0 0 ${w} ${h}" class="art ${c}" aria-hidden="true" focusable="false">${b}</svg>`, one=b=>svg(200,150,at(100,80,b));
 const line=P('M20 226H540','t')+[100,240,380,500].map((x,i)=>C(x,226,8,i%2?'a':'b')).join('');
 return {home:svg(560,250,at(90,150,pagoda,.8)+at(230,148,gate,.8)+at(372,146,city,.8)+at(492,146,cold,.72)+line,'big'),1:one(gate),2:one(cold),3:one(city),4:one(pagoda)};
})();
