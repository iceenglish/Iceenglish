// Ashiq character. Head centre = (0,0); waist-up figure. Pure function of pose -> SVG string.
const L=(a,b,t)=>a+(b-a)*t;
function mouth(o,w,mood){ // o open 0..1, w wide -1..1
  const W=30+w*9-(o>.6?3:0), y=78;
  if(o<.08){const c=mood=='sad'?-13:mood=='worry'?-6:15;
    return `<path d="M${-W} ${y-(c>0?3:-3)} Q0 ${y+c} ${W} ${y-(c>0?3:-3)}" fill="none" stroke="#5b1a22" stroke-width="7" stroke-linecap="round"/>`}
  const h=10+o*40,s=mood=='sad'||mood=='worry'?0:5;
  const p=`M${-W} ${y-s} Q0 ${y-8+s} ${W} ${y-s} Q${W*.92} ${y+h} 0 ${y+h} Q${-W*.92} ${y+h} ${-W} ${y-s}Z`;
  return `<clipPath id="mc"><path d="${p}"/></clipPath><path d="${p}" fill="#6b1622"/><g clip-path="url(#mc)"><rect x="-50" y="${y-14}" width="100" height="${17+o*3}" rx="4" fill="#fff"/><ellipse cx="0" cy="${y+h+3}" rx="${W*.7}" ry="${6+o*11}" fill="#ff7583"/></g>`}
function eyes(p){let s='';for(const d of[-1,1]){const x=d*47,b=p.blink;
  s+=`<g transform="translate(${x} 4) scale(1 ${Math.max(.07,1-b)})"><ellipse rx="25" ry="29" fill="#fff"/><g transform="translate(${p.lx*9} ${p.ly*10})"><circle r="16" fill="#241446"/><circle cx="6" cy="-6" r="5.5" fill="#fff"/></g></g>`;
  const by=-45-p.brow*13,t=d*(p.mood=='sad'||p.mood=='worry'?9:-4);
  s+=`<path d="M${x-25} ${by+4-t*(1)} Q${x} ${by-9} ${x+25} ${by+4+t}" fill="none" stroke="#2a1a2e" stroke-width="10" stroke-linecap="round"/>`}return s}
function hand(x,y,a,g,sk,dk){ // a = direction angle deg of forearm, hand points along +x
  let f='';const fin=(ang,len,w=17)=>`<path d="M0 0 L${Math.cos(ang)*len} ${Math.sin(ang)*len}" stroke="${sk}" stroke-width="${w}" stroke-linecap="round"/>`;
  if(g=='open')f=[-.55,-.2,.13,.45].map((q,i)=>fin(q,[56,64,63,54][i])).join('')+fin(-1.35,46,18);
  else if(g=='point')f=fin(0,78,18)+fin(-1.2,36,18)+`<path d="M20 4q14 4 6 14M12 14q14 5 5 14" fill="none" stroke="${dk}" stroke-width="4" stroke-linecap="round"/>`;
  else if(g=='thumb')f=`<path d="M4 0 L4 -58" stroke="${sk}" stroke-width="20" stroke-linecap="round"/>`+`<path d="M16 -10h16M18 4h16M16 17h13" stroke="${dk}" stroke-width="4" stroke-linecap="round"/>`;
  else f='';
  return `<g transform="translate(${x} ${y}) rotate(${a})">${f}<circle r="29" fill="${sk}"/></g>`}
function arm(sx,sy,hx,hy,bend,g,c,rot,front){ // 2-bone IK
  const A=185,B=170;let dx=hx-sx,dy=hy-sy,D=Math.hypot(dx,dy);const m=A+B-4;if(D>m){hx=sx+dx*m/D;hy=sy+dy*m/D;dx=hx-sx;dy=hy-sy;D=m}
  D=Math.max(D,A-B+.5);const a=Math.acos(Math.min(1,(A*A+D*D-B*B)/(2*A*D))),q=Math.atan2(dy,dx),u=Math.max(0,Math.min(1,(330-hy)/170)),k=u*u*(3-2*u),E=b=>[sx+Math.cos(q+b*a)*A,sy+Math.sin(q+b*a)*A],e1=E(bend),e2=E(-bend),ex=e1[0]+(e2[0]-e1[0])*k,ey=e1[1]+(e2[1]-e1[1])*k;
  const fa=Math.atan2(hy-ey,hx-ex);
  const mx=ex+Math.cos(fa)*105,my=ey+Math.sin(fa)*105;
  return `<path d="M${sx} ${sy}L${ex} ${ey}L${mx} ${my}" fill="none" stroke="${c.sh}" stroke-width="88" stroke-linejoin="round" stroke-linecap="round"/><path d="M${mx} ${my}L${hx} ${hy}" stroke="${c.sk}" stroke-width="44" stroke-linecap="round"/><path d="M${sx} ${sy}L${ex} ${ey}L${mx} ${my}" fill="none" stroke="${c.top}" stroke-width="80" stroke-linejoin="round" stroke-linecap="round"/><path d="M${mx-Math.cos(fa)*4} ${my-Math.sin(fa)*4}l${Math.cos(fa)*8} ${Math.sin(fa)*8}" stroke="${c.sh}" stroke-width="84"/>`+hand(hx,hy,rot==null?fa*57.3:rot,g,c.sk,c.dk)}
const ASHIQ={sk:'#b97c4f',dk:'#96603a',top:'#8b5cf6',sh:'#6d3fdc',hair:'#2a1a2e',kind:'hoodie'};
const BOSS={sk:'#d9a27a',dk:'#b47d57',top:'#33415c',sh:'#232f47',hair:'#3a3a44',kind:'suit'};
const HAIR=[[-112,-42,44],[-104,-92,46],[-66,-128,48],[-18,-146,50],[34,-144,49],[78,-122,47],[108,-84,45],[113,-38,42],[0,-100,66],[-56,-84,52],[56,-84,52]];
function person(p,c=ASHIQ){
 const br=p.breath||0,hx=p.hx||0,hy=(p.hy||0),tilt=p.tilt||0;let s='';
 // torso
 if(c.kind=='hoodie'){
  s+=`<path d="M-150 178 Q-88 138 0 138 Q88 138 150 178 Q176 200 170 300 L160 ${900} L-160 900 L-170 300 Q-176 200 -150 178Z" fill="${c.top}"/>
  <path d="M-34 90h68v66q-34 40 -68 0z" fill="${c.dk}"/><path d="M-60 146 Q0 230 60 146 L44 138 Q0 176 -44 138Z" fill="#fff"/>
  <path d="M-108 158 Q-70 112 -40 128 Q-46 168 0 196 Q46 168 40 128 Q70 112 108 158 Q86 232 0 238 Q-86 232 -108 158Z" fill="${c.sh}"/>
  <path d="M-30 226 q-5 60 1 100 M30 226 q6 54 0 88" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/>
  <path d="M-84 520h168l26 130h-220z" fill="${c.sh}"/><path d="M-128 300 q8 120 4 260 M128 300 q-8 120 -4 260" stroke="${c.sh}" stroke-width="5" fill="none" opacity=".6"/>`;
 }else s+=`<path d="M-150 178 Q-88 138 0 138 Q88 138 150 178 Q176 200 170 300 L160 900 L-160 900 L-170 300 Q-176 200 -150 178Z" fill="${c.top}"/><path d="M-34 90h68v66q-34 30 -68 0z" fill="${c.dk}"/><path d="M-52 140L0 330L52 140Q0 180 -52 140Z" fill="#fff"/><path d="M-14 176h28l10 90-24 40-24-40z" fill="#c4242e"/><path d="M-54 138L-92 200L0 350L92 200L54 138L0 330Z" fill="${c.sh}"/>`;
 // head
 let h=`<ellipse cx="-104" cy="14" rx="22" ry="30" fill="${c.dk}"/><ellipse cx="104" cy="14" rx="22" ry="30" fill="${c.dk}"/>
 <path d="M-104 -30 Q-108 60 -74 100 Q-40 134 0 134 Q40 134 74 100 Q108 60 104 -30 Q90 -110 0 -112 Q-90 -110 -104 -30Z" fill="${c.sk}"/>
 <ellipse cx="-72" cy="48" rx="19" ry="12" fill="#e0605e" opacity=".35"/><ellipse cx="72" cy="48" rx="19" ry="12" fill="#e0605e" opacity=".35"/>
 <path d="M-4 22 q16 14 -6 24" fill="none" stroke="${c.dk}" stroke-width="7" stroke-linecap="round"/>`;
 h+=c.kind=='hoodie'?HAIR.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c.hair}"/>`).join('')+`<path d="M-86 -120 q14 -34 46 -36 M10 -168 q34 -4 52 18" fill="none" stroke="#49314f" stroke-width="7" stroke-linecap="round"/>`
  :`<path d="M-112 -10 Q-126 -128 -10 -140 Q120 -140 112 -10 Q100 -50 84 -72 Q0 -60 -70 -86 Q-96 -56 -112 -10Z" fill="${c.hair}"/>`;
 h+=eyes(p)+mouth(p.open,p.wide,p.mood);
 if(c.kind=='suit')h+=`<g fill="none" stroke="#1b2233" stroke-width="6"><circle cx="-47" cy="4" r="36"/><circle cx="47" cy="4" r="36"/><path d="M-11 2h22"/></g>`;
 if(p.sweat>0){const q=p.sweat%1;h+=`<path transform="translate(118 ${-40+q*70})" opacity="${1-q}" d="M0 -20q15 22 0 30q-15 -8 0 -30z" fill="#7cd0ff"/><path transform="translate(-122 ${-60+((q+.5)%1)*70})" opacity="${1-(q+.5)%1}" d="M0 -20q15 22 0 30q-15 -8 0 -30z" fill="#7cd0ff"/>`}
 const head=`<g transform="translate(${hx} ${hy}) rotate(${tilt} 0 110)">${h}</g>`;
 const arms=p.arms===false?'':arm(-132,226,p.L[0],p.L[1],1,p.gL,c,p.rL)+arm(132,226,p.R[0],p.R[1],-1,p.gR,c,p.rR);
 return `<g transform="translate(0 ${br*4})">${s}${head}${arms}</g>`}
const HOST={sk:'#c68b5e',dk:'#a06a42',top:'#1f8a83',sh:'#156760',hair:'#1d1520',kind:'host'};
// seated studio presenter "Digital Ashiq": swept hair, short beard, jacket over white tee, headphones on neck
function host(p){const c=HOST;let s='';
 s+=`<path d="M-154 180 Q-90 140 0 140 Q90 140 154 180 Q182 204 176 310 L172 700 L-172 700 L-176 310 Q-182 204 -154 180Z" fill="url(#jk)"/>
 <path d="M-62 146 L-84 700 L84 700 L62 146 Q0 176 -62 146Z" fill="#f6f4ef"/><path d="M-36 92h72v66q-36 44 -72 0z" fill="${c.dk}"/><path d="M-60 148 Q0 222 60 148" fill="none" stroke="#dcd7cc" stroke-width="9"/>
 <path d="M-62 142 L-122 172 L-104 300 L-128 318 L-80 560 L-70 300Z" fill="${c.sh}"/><path d="M62 142 L122 172 L104 300 L128 318 L80 560 L70 300Z" fill="${c.sh}"/>
 <path d="M-96 176 Q-112 262 -58 268 M96 176 Q112 262 58 268" fill="none" stroke="#17131f" stroke-width="17" stroke-linecap="round"/><rect x="-88" y="236" width="46" height="70" rx="20" fill="#2b2438" transform="rotate(16 -65 270)"/><rect x="42" y="236" width="46" height="70" rx="20" fill="#2b2438" transform="rotate(-16 65 270)"/><circle cx="-66" cy="272" r="10" fill="#ff5fa2"/><circle cx="66" cy="272" r="10" fill="#ff5fa2"/>`;
 let h=`<ellipse cx="-103" cy="14" rx="20" ry="29" fill="${c.dk}"/><ellipse cx="103" cy="14" rx="20" ry="29" fill="${c.dk}"/>
 <path id="face" d="M-102 -40 Q-108 56 -78 98 Q-44 140 0 140 Q44 140 78 98 Q108 56 102 -40 Q88 -112 0 -114 Q-88 -112 -102 -40Z" fill="url(#skn)"/>
 <path d="M-104 6 Q-104 62 -78 98 Q-44 142 0 142 Q44 142 78 98 Q104 62 104 6 Q92 30 86 52 Q66 62 44 54 Q20 44 0 52 Q-20 44 -44 54 Q-66 62 -86 52 Q-92 30 -104 6Z" fill="#2a1d25" opacity=".9"/>
 <path d="M-46 66 Q0 52 46 66 Q52 ${100+p.open*14} 0 ${106+p.open*18} Q-52 ${100+p.open*14} -46 66Z" fill="${c.sk}"/>
 <path d="M-5 20 q18 16 -6 25" fill="none" stroke="${c.dk}" stroke-width="7" stroke-linecap="round"/>
 <path d="M-106 10 Q-124 -70 -96 -112 Q-70 -176 10 -174 Q58 -200 96 -148 Q126 -108 106 10 Q98 -34 88 -62 Q40 -56 -4 -86 Q-44 -62 -84 -66 Q-98 -34 -106 10Z" fill="${c.hair}"/>
 <path d="M-70 -118 Q-20 -160 52 -146 M-34 -100 Q18 -132 80 -112" fill="none" stroke="#46344a" stroke-width="7" stroke-linecap="round"/>`;
 h+=eyes(p)+mouth(p.open,p.wide,p.mood);
 const head=`<g transform="translate(${p.hx||0} ${p.hy||0}) rotate(${p.tilt||0} 0 110)">${h}</g>`;
 return {body:`<g transform="translate(0 ${(p.breath||0)*4})">${s}${head}</g>`,arms:`<g transform="translate(0 ${(p.breath||0)*4})">`+arm(-134,232,p.L[0],p.L[1],1,p.gL,c,p.rL)+arm(134,232,p.R[0],p.R[1],-1,p.gR,c,p.rR)+'</g>'}}
