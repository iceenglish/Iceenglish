// Ice English course: सवाल-जवाब bot. No AI and no server: it answers only from the lists below
// and from the lesson list on the page. If price, refund or access change on the page, change them here too.
{
const PAY = 'https://rzp.io/rzp/0m3s7Ohe', WA = 'https://wa.me/916395783015';
const join = { t: 'अभी join करें', h: PAY };
const wa = q => ({ t: 'WhatsApp पर पूछिए', h: WA + '?text=' + encodeURIComponent('Hi Ice English! Course ke baare mein mera sawaal: ' + (q || '')) });

// p: phrases (3 points each), w: words that mean this topic (2 points each), l: weak words (1 point). Latin words match from the start of a word.
const TOPICS = [
  { id: 'price', p: 'kitne ka|kitne me|kitna lagega|kitne rupaye|कितने का|कितने में|कितना लगेगा', q: 'Course की price क्या है?', w: 'price prize fee fees cost rate paisa paise rupee rupay rupaye rs 499 kimat keemat charge discount offer कीमत फीस फ़ीस पैसे पैसा रुपये रुपए दाम प्राइस डिस्काउंट', l: 'kitne kitna kitni कितने कितना कितनी',
    a: 'Course ₹499 का है. इसमें 61 video lessons, 5 bonus और 12 eBooks मिलते हैं.', go: [join] },
  { id: 'get', p: 'kya kya|kya milega|kya sikh|क्या क्या|क्या मिलेगा|क्या सीख', q: 'Course में क्या-क्या मिलेगा?', w: 'include syllabus content topics lessons lesson chapter chapters level levels सिलेबस लेसन चैप्टर लेवल टॉपिक', l: 'kya milega milenge kitne sikhaya sikhayenge videos video क्या मिलेगा मिलेंगे सिखाया वीडियो कितने',
    a: '4 levels में 61 video lessons:\n• Level 1: Foundation (15)\n• Level 2: Daily Conversation (17)\n• Level 3: Fluency (14)\n• Level 4: Advanced (15)\nसाथ में 5 bonus और 12 eBooks FREE. किसी topic का नाम लिखिए, मैं उसका lesson बता दूँगा.', go: [{ t: 'Lessons की list देखिए', h: '#lessons' }] },
  { id: 'access', p: 'ke baad|kaise milega|kab milega|kahan dekh|kaha dekh|mobile me|mobile par|phone me chal|phone par chal|phone par dekh|phone me dekh|laptop par|फोन पर चल|फोन पर देख|फ़ोन पर चल|फ़ोन पर देख|के बाद|कैसे मिलेगा|कब मिलेगा|कहाँ देख|मोबाइल', q: 'Payment के बाद course कैसे मिलेगा?', w: 'access drive gmail platform app login kahan kaha khulega kab der ghante एक्सेस ड्राइव कहाँ कहां खुलेगा कब ऐप लॉगिन जीमेल', l: 'kaise milega baad mobile phone laptop video कैसे मिलेगा बाद मोबाइल फोन फ़ोन',
    a: 'Course Google Drive पर खुलता है. Payment के form में अपना Gmail भरिए. 6 घंटे के अंदर उसी Gmail पर access मिल जाएगा. फिर phone या laptop, दोनों पर देख सकते हैं.', go: [join] },
  { id: 'pay', p: 'pay kaise|payment kaise|kaise kare', q: 'Payment कैसे करूँ?', w: 'payment pay upi gpay phonepe paytm card razorpay join buy kharid khareed enroll पेमेंट यूपीआई खरीद ख़रीद जॉइन ज्वाइन', l: 'kaise karu karna kare कैसे करूँ करना करें',
    a: '“अभी join करें” दबाइए. Razorpay का secure page खुलेगा, वहाँ ₹499 pay कीजिए. अपना सही Gmail और WhatsApp number भरिए.', go: [join] },
  { id: 'refund', p: 'paise wapas|पैसे वापस|do baar|दो बार', q: 'Refund मिलेगा?', w: 'refund return cancel wapas vapas wapis pasand रिफंड रिफ़ंड वापस वापिस कैंसिल पसंद', l: 'money paise पैसे',
    a: 'Course पसंद न आए, तो access मिलने के 3 दिन के अंदर WhatsApp पर लिखिए. पूरे पैसे वापस मिलेंगे और course का access बंद हो जाएगा. 3 दिन के बाद refund नहीं होगा. Payment दो बार कट जाए या access न मिले, तो भी पूरे पैसे वापस मिलेंगे.', go: [wa('Refund')] },
  { id: 'who', p: 'nahi aati|nahi aata|bol nahi|bolna nahi|sikh sakta|sikh sakti|नहीं आती|नहीं आता|बोल नहीं|सीख सकता|सीख सकती', q: 'ये course किसके लिए है?', w: 'beginner zero basic basics grammar kiske weak shuru start ग्रामर किसके शुरू बेसिक कमज़ोर कमजोर', l: 'nahi aati bol pata pati liye नहीं आती बोल पाता पाती',
    a: 'ये course उन Hindi बोलने वालों के लिए है जिन्हें English बिल्कुल नहीं आती. सब कुछ एकदम शुरू से है: Level 1 में sounds, alphabet और basic sentence structure, फिर step by step आगे. पहले से grammar आना ज़रूरी नहीं.', go: [join] },
  { id: 'bonus', q: '5 bonus में क्या है?', w: 'bonus बोनस masterclass drill challenge', l: 'free',
    a: '5 bonus, course के साथ FREE:\n1. Job Interview Masterclass\n2. 500 Daily Sentences\n3. Pronunciation Drill Pack\n4. Grammar बिना रट्टा\n5. 30-Day Speaking Challenge' },
  { id: 'ebooks', q: '12 eBooks कौन सी हैं?', w: 'ebook ebooks book books kitab pdf ईबुक बुक किताब पीडीएफ', l: 'free 12',
    a: '12 eBooks, course के साथ FREE: English Conversation, 2500+ Daily Use Sentences, 5000+ Vocabulary, 3000+ English Vocabulary, 1000+ Verbs, Most Mispronounced Words, Silent Words, Synonyms & Antonyms, Indian Idioms, International Idioms & Phrases, Tongue Twisters और Emojis Vocabulary.' },
  { id: 'help', q: 'मदद के लिए किससे बात करूँ?', w: 'help contact support whatsapp call number email baat problem dikkat issue madad मदद संपर्क नंबर बात दिक्कत परेशानी व्हाट्सएप', l: '',
    a: 'WhatsApp +91 63957 83015 या email iceenglish01@gmail.com पर लिखिए.', go: [wa()] },
  { id: 'name', p: 'naam kya|your name|who are you|kaun ho|aap kaun|tum kaun|नाम क्या|कौन हो|आप कौन', w: 'ashiq aashiq bot robot insan आशिक़ आशिक रोबोट', l: '',
    a: 'Hi, I am Ashiq ❤️\nOhh sorry 😅 I mean, my name is Ashiq!\nमैं Ice English का automatic helper हूँ. Course के बारे में कुछ भी पूछिए, प्यार से 😊' },
  // The page says nothing about these, so the bot says so and never guesses.
  { id: 'unknown', w: '', strong: 'certificate certificates lifetime validity valid expire live class classes emi installment instalment download guarantee teacher trial demo सर्टिफिकेट सर्टिफ़िकेट लाइफटाइम वैलिडिटी लाइव डाउनलोड किस्त गारंटी टीचर डेमो',
    a: 'इसकी जानकारी मेरे पास नहीं है. सही जवाब के लिए WhatsApp पर पूछ लीजिए.', wa: 1 }
];
// Only while coupon.js shows its box on the page.
if (window.iceCoupon) TOPICS.push({ id: 'coupon', p: 'coupon code|promo code|code kaha|code kahan|code kaise|कूपन कोड', q: 'Coupon code कहाँ डालूँ?', w: 'coupon coupan cupon promo ice27 कूपन', l: 'code कोड',
  a: 'Price के नीचे “Coupon code है?” वाले box में code लिखिए और “लगाइए” दबाइए. Code सही होगा तो price कम हो जाएगी, फिर “अभी join करें” दबाइए.', go: [{ t: 'Code डालिए', h: '#price' }] });
const HELLO = 'hi hello hey hii namaste salam नमस्ते हेलो हैलो'.split(' ');
const THANKS = 'thanks thank thankyou shukriya dhanyavad धन्यवाद शुक्रिया थैंक्स'.split(' ');
// Hindi words for lesson topics, so that "फ़ोन पर बात" or "dukan" finds its lesson.
const SAME = { interview: 'इंटरव्यू साक्षात्कार', shopping: 'dukan dukaan दुकान शॉपिंग', phone: 'फ़ोन फोन', doctor: 'डॉक्टर', bank: 'बैंक', restaurant: 'रेस्टोरेंट', office: 'ऑफिस ऑफ़िस', tense: 'tenses टेंस', pronunciation: 'uccharan उच्चारण', idioms: 'idiom muhavare मुहावरे', meetings: 'meeting मीटिंग', emails: 'ईमेल', travel: 'safar सफ़र यात्रा', galtiyan: 'mistake mistakes galti galtiyan गलती गलतियाँ', confidence: 'dar darr डर', vocabulary: 'vocab' };
const SKIP = new Set('english hindi course speaking lesson lessons video a an the i you we in is on of to and or it he she they are am was were have has had there will can could get make let use used one do my me with what how level real life next steps mein hai ka ki ke se में है का की के को से और पर कैसे क्या कोर्स करना लिए एक बिना'.split(' '));

const norm = s => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{M}\p{N}+]+/gu, ' ').trim();
const latin = w => /^[a-z0-9]+$/.test(w);
const hit = (toks, w) => toks.some(t => t === w || (latin(w) && w.length > 4 && t.startsWith(w)));
const list = s => (s || '').split(' ').filter(Boolean);

const LESSONS = [...document.querySelectorAll('.level li')].map(li => ({ n: +li.value, t: li.textContent, k: norm(li.textContent).split(' ') }));
const levelOf = n => n <= 15 ? 1 : n <= 32 ? 2 : n <= 46 ? 3 : 4;
const findLessons = toks => {
  const want = toks.flatMap(t => { const s = Object.keys(SAME).find(k => k === t || list(SAME[k]).includes(t)); return s === 'galtiyan' ? ['गलतियाँ'] : s ? [s] : SKIP.has(t) || t.length < 3 ? [] : [t]; });
  const sc = LESSONS.map(l => ({ l, s: want.filter(w => l.k.some(k => k === w || (w.length > 4 && k.startsWith(w)) || (k.length > 4 && w.startsWith(k)))).length }));
  const top = Math.max(0, ...sc.map(x => x.s));
  return top ? sc.filter(x => x.s === top).map(x => x.l) : [];
};
const answer = text => {
  const toks = norm(text).split(' ').filter(Boolean), byId = id => TOPICS.find(t => t.id === id);
  const num = norm(text).match(/(?:lesson|लेसन)\s*(?:no|number)?\s*(\d{1,2})(?!\d)/), one = num && LESSONS.find(l => l.n === +num[1]);
  if (one) return { id: 'lesson', a: `Lesson ${one.n}: ${one.t} (Level ${levelOf(one.n)})`, go: [{ t: 'Lessons की list देखिए', h: '#lessons' }] };
  const unk = byId('unknown');
  if (list(unk.strong).some(w => hit(toks, w))) return { id: 'unknown', a: unk.a, go: [wa(text)] };
  const flat = ' ' + toks.join(' ') + ' ';
  const best = TOPICS.map(t => ({ t, s: 3 * (t.p || '').split('|').filter(p => p && flat.includes(' ' + p)).length + 2 * list(t.w).filter(w => hit(toks, w)).length, x: list(t.l).filter(w => hit(toks, w)).length })).filter(o => o.s).sort((a, b) => b.s + b.x - a.s - a.x)[0];
  const les = findLessons(toks);
  // A named lesson topic wins, unless the question is clearly about price, refund, payment and so on.
  if (les.length && (!best || ['get', 'who', 'help'].includes(best.t.id) || (best.t.id === 'access' && best.s < 3))) {
    const few = les.slice(0, 6);
    return { id: 'lesson', a: 'हाँ, course में ये है:\n' + few.map(l => `• Lesson ${l.n}: ${l.t}`).join('\n') + (les.length > 6 ? `\nऔर ${les.length - 6} lessons भी.` : ''), go: [{ t: 'पूरी list देखिए', h: '#lessons' }, join] };
  }
  if (best) return { id: best.t.id, a: best.t.a, go: best.t.go };
  if (toks.length < 4 && toks.some(t => HELLO.includes(t))) return { id: 'hello', a: 'Hello! 😊 मैं Ashiq. Course के बारे में क्या जानना है? पूछिए, प्यार से 💜' };
  if (toks.some(t => THANKS.includes(t))) return { id: 'thanks', a: 'आपका स्वागत है! 😊 कुछ और पूछना हो तो लिखिए.' };
  return { id: 'none', a: 'माफ़ कीजिए, इसका जवाब मेरे पास नहीं है. नीचे से कोई सवाल चुनिए, या WhatsApp पर पूछ लीजिए.', go: [wa(text)] };
};
window.iceBotAnswer = answer; // used by tests

const FACE = '/course/assets/ashiq.webp';
const css = document.createElement('style');
css.textContent = `
#ib-open{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));z-index:20;display:flex;align-items:center;gap:9px;min-height:52px;padding:4px 20px 4px 5px;border:2px solid var(--p);border-radius:99px;background:#fff;color:var(--p);font:700 16px/1.3 Poppins,"Noto Sans Devanagari",sans-serif;cursor:pointer;box-shadow:0 6px 20px #0004}
#ib{position:fixed;z-index:21;right:16px;bottom:16px;width:min(390px,calc(100vw - 32px));height:min(600px,calc(100dvh - 32px));display:flex;flex-direction:column;background:#fff;color:var(--k);border-radius:22px;overflow:hidden;box-shadow:0 16px 50px #0007;font-size:16px;line-height:1.5}
#ib[hidden],#ib-open[hidden],#ib-tip[hidden]{display:none}
#ib .top{background:var(--p);color:#fff;padding:12px 8px 12px 18px;display:flex;justify-content:space-between;align-items:center}
#ib-open img,#ib .top img{width:44px;height:44px;border-radius:50%;flex:none}
#ib .top>div{display:flex;align-items:center;gap:11px}
#ib-tip{position:fixed;z-index:20;right:max(14px,env(safe-area-inset-right));bottom:calc(max(14px,env(safe-area-inset-bottom)) + 70px);border:0;background:var(--k);color:#fff;font:600 15px/1.4 Poppins,"Noto Sans Devanagari",sans-serif;padding:11px 16px;border-radius:16px 16px 4px 16px;box-shadow:0 6px 20px #0005;cursor:pointer}
#ib .dots{display:flex;gap:5px;padding:15px 16px}#ib .dots i{width:8px;height:8px;border-radius:50%;background:var(--p);opacity:.35;animation:ibd 1s infinite}#ib .dots i:nth-child(2){animation-delay:.16s}#ib .dots i:nth-child(3){animation-delay:.32s}
@keyframes ibd{30%{opacity:1;transform:translateY(-4px)}60%{opacity:.35;transform:none}}
@media(prefers-reduced-motion:reduce){#ib .dots i{animation:none}}
#ib .top b{display:block;font-size:18px;line-height:1.3}#ib .top small{font-size:13px}
#ib .top button{width:46px;height:46px;border:0;background:none;color:#fff;font:600 30px/1 Poppins,sans-serif;cursor:pointer}
#ib .log{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:14px;display:flex;flex-direction:column;gap:10px;background:#f4f1ff}
#ib .turn{display:contents}
#ib .m{max-width:88%;padding:10px 14px;border-radius:16px;white-space:pre-line;overflow-wrap:anywhere}
#ib .bot{background:#fff;align-self:flex-start;border-bottom-left-radius:4px}#ib .me{background:var(--p);color:#fff;align-self:flex-end;border-bottom-right-radius:4px}
#ib .go{display:flex;flex-wrap:wrap;gap:8px}#ib .go a{min-height:44px;display:inline-flex;align-items:center;padding:8px 16px;border-radius:12px;background:var(--y);color:var(--k);font-weight:700;font-size:15px;text-decoration:none}
#ib .qs{display:flex;gap:8px;overflow-x:auto;padding:10px 14px;border-top:1px solid #e4dff6;scrollbar-width:thin}
#ib .qs button{flex:none;min-height:44px;padding:8px 14px;border:2px solid var(--p);border-radius:99px;background:#fff;color:var(--p);font:600 14px/1.3 Poppins,"Noto Sans Devanagari",sans-serif;cursor:pointer}
#ib form{display:flex;gap:8px;padding:0 14px 14px}#ib input{flex:1;min-width:0;min-height:48px;padding:8px 14px;border:2px solid #b9b0dd;border-radius:14px;font:500 16px Poppins,"Noto Sans Devanagari",sans-serif;color:var(--k);background:#fff}
#ib form button{min-height:48px;padding:8px 18px;border:0;border-radius:14px;background:var(--p);color:#fff;font:700 16px Poppins,"Noto Sans Devanagari",sans-serif;cursor:pointer}
@media(max-width:500px){#ib{right:0;left:0;bottom:0;width:100%;height:min(620px,86dvh);border-radius:22px 22px 0 0}#ib form{padding-bottom:max(14px,env(safe-area-inset-bottom))}footer{padding-bottom:96px!important}}`;
document.head.append(css);
document.body.insertAdjacentHTML('beforeend', `<button id="ib-open" type="button" aria-haspopup="dialog"><img src="${FACE}" width="44" height="44" alt="">Ask Question</button><button id="ib-tip" type="button" hidden>सवाल पूछिए, प्यार से 😊💜</button>
<section id="ib" role="dialog" aria-label="Ashiq से सवाल पूछिए" tabindex="-1" hidden><div class="top"><div><img src="${FACE}" width="44" height="44" alt=""><div><b>Ashiq</b><small>Ice English · automatic जवाब</small></div></div><button type="button" id="ib-x" aria-label="बंद कीजिए">×</button></div>
<div class="log" id="ib-log" role="log" aria-live="polite"></div><div class="qs" id="ib-qs"></div>
<form id="ib-f"><input id="ib-in" maxlength="200" autocomplete="off" enterkeyhint="send" placeholder="अपना सवाल लिखिए" aria-label="अपना सवाल लिखिए"><button>भेजिए</button></form></section>`);
const $ = id => document.getElementById(id), box = $('ib'), log = $('ib-log'), open = $('ib-open');
const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e; };
const say = (r, into) => {
  const m = el('div', 'm bot', r.a); into.append(m);
  if (r.go && r.go.length) { const g = el('div', 'go', ''); r.go.forEach(b => { const a = el('a', '', b.t); a.href = b.h; if (b.h[0] === '#') a.addEventListener('click', close); g.append(a); }); into.append(g); }
  return m;
};
// Replies wait in a queue, each after a short "typing" pause.
const wait = ms => new Promise(f => setTimeout(f, ms));
let queue = Promise.resolve();
const reply = (r, into = log, top) => queue = queue.then(async () => {
  const d = el('div', 'm bot dots', ''); d.setAttribute('aria-hidden', 'true'); d.innerHTML = '<i></i><i></i><i></i>';
  into.append(d); d.scrollIntoView({ block: 'nearest' });
  await wait(Math.min(1500, 700 + r.a.length * 5));
  d.remove(); say(r, into); log.scrollTop = top ? top.offsetTop - log.offsetTop - 10 : log.scrollHeight;
});
const ask = (text, r) => { const me = el('div', 'm me', text); const g = el('div', 'turn', ''); g.append(me); log.append(g); log.scrollTop = log.scrollHeight; reply(r || answer(text), g, me); };
function close() { box.hidden = true; open.hidden = false; open.focus({ preventScroll: true }); }
const start = () => {
  box.hidden = false; open.hidden = true; tip.hidden = true; tipped = true; box.focus({ preventScroll: true });
  if (!log.firstChild) ['Hi, I am Ashiq ❤️', 'Ohh sorry 😅 I mean, my name is Ashiq!', 'सवाल पूछिए, प्यार से 😊💜'].forEach(a => reply({ a }));
};
const tip = $('ib-tip'); let tipped = false;
open.addEventListener('click', start); tip.addEventListener('click', start);
setTimeout(() => { if (!tipped) { tip.hidden = false; setTimeout(() => tip.hidden = true, 8000); } }, 5000);
$('ib-x').addEventListener('click', close);
box.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
TOPICS.filter(t => t.q).forEach(t => { const b = el('button', '', t.q); b.type = 'button'; b.addEventListener('click', () => ask(t.q, { a: t.a, go: t.go })); $('ib-qs').append(b); });
$('ib-f').addEventListener('submit', e => { e.preventDefault(); const v = $('ib-in').value.trim(); if (!v) return; $('ib-in').value = ''; ask(v); });
}
