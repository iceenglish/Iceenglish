// Ice English course: New Year coupon. A strip on top and a box under the price take the code. The right code opens
// a popup, shows the offer price and sends every join button to the offer's own Razorpay page.
// All of it stays hidden while link is empty, and after the offer ends.
{
const OFFER = {
  code: 'ICE27', price: 364, old: 499,
  link: 'https://rzp.io/rzp/xVimVvg', // Razorpay page of the ₹364 offer
  until: '2027-01-06T00:00:00+05:30', last: '5 जनवरी'
};
const PAY = 'https://rzp.io/rzp/0m3s7Ohe';
const live = () => !!OFFER.link && Date.now() < Date.parse(OFFER.until);
const amt = document.querySelector('.card .amt');
if (live() && amt) {
  window.iceCoupon = true; // bot.js answers coupon questions only while this is set
  const css = document.createElement('style');
  css.textContent = `
.cpn{display:grid;gap:8px}.cpn label{font-weight:700;font-size:16px}.cpn div{display:flex;gap:8px}
.cpn input{flex:1;min-height:50px;padding:8px 14px;border:2px dashed var(--p);border-radius:14px;background:#fff;color:var(--k);font:700 18px Poppins,sans-serif;text-transform:uppercase}
.cpn input::placeholder{text-transform:none;font-weight:500;color:#5b5480}
.cpn button{min-height:50px;padding:8px 20px;border:0;border-radius:14px;background:var(--p);color:#fff;font:700 16px Poppins,"Noto Sans Devanagari",sans-serif;cursor:pointer}
.cpn p{font-size:15px;font-weight:600}.cpn p:empty{display:none}.cpn .ok{color:#0b7540}.cpn .no{color:var(--r)}
.ny{background:var(--r);color:#fff;padding:10px max(16px,5vw)}.ny .wrap{display:flex;align-items:center;justify-content:center;gap:10px 18px}
.ny p{font-weight:600;font-size:15px;line-height:1.45}.ny p b{color:var(--y);font-weight:800;white-space:nowrap}
.ny button,.ny a{flex:none;min-height:44px;display:inline-flex;align-items:center;padding:6px 16px;border:0;border-radius:12px;background:var(--y);color:var(--k);font:700 15px/1.3 Poppins,"Noto Sans Devanagari",sans-serif;text-decoration:none;cursor:pointer}
.ny [hidden]{display:none}
html:has(#pop[open]){overflow:hidden}
#pop{width:min(420px,calc(100vw - 32px));max-height:calc(100dvh - 24px);padding:0;border:0;border-radius:26px;background:var(--p);color:#fff;text-align:center;overflow:hidden auto}
#pop::backdrop{background:#16122ed9}
#pop .in{position:relative;padding:26px 22px 24px;overflow:hidden;display:grid;justify-items:center;gap:6px}
#pop .in>*{position:relative}
#pop .ray{position:absolute;top:130px;left:50%;width:900px;height:900px;margin:-450px;border-radius:50%;background:repeating-conic-gradient(#ffffff14 0 10deg,#0000 10deg 20deg)}
#pop .guy2{width:190px;height:200px;border-radius:0 0 95px 95px;overflow:hidden}#pop .guy2::before{content:"";position:absolute;inset:auto 0 0;height:190px;border-radius:50%;background:var(--y)}#pop .guy2 img{position:relative;width:168px;margin:0 auto}
#pop h2{font-size:32px;line-height:1.35;color:var(--y)}#pop .p2{display:flex;align-items:baseline;gap:14px;font-weight:800}#pop .p2 s{font-size:28px;opacity:.85}#pop .p2 b{font-size:68px;line-height:1.15;font-variant-numeric:tabular-nums}
#pop .sv{background:#fff;color:#0b7540;border-radius:99px;padding:5px 20px;font-weight:700;font-size:17px}#pop .en{font-size:15px;font-weight:600;margin-top:4px}
#pop .btn{width:100%;margin-top:12px}
#pop .x{position:absolute;top:8px;right:8px;z-index:2;width:46px;height:46px;border:0;border-radius:50%;background:#16122e99;color:#fff;font:600 28px/1 Poppins,sans-serif;cursor:pointer}
#pop :focus-visible{outline-color:#fff}
#pop .cf{position:absolute;inset:0;pointer-events:none;z-index:1}#pop .cf i{position:absolute;top:-24px;border-radius:2px;opacity:0}
@media(max-width:400px){.ny p{font-size:14px}.ny .wrap{gap:8px 10px}.ny button,.ny a{padding:6px 12px;font-size:14px}#pop h2{font-size:27px}}
@media(max-height:600px){#pop .guy2{width:140px;height:146px}#pop .guy2::before{height:140px}#pop .guy2 img{width:122px}}
@media(prefers-reduced-motion:no-preference){
#pop[open]{animation:popin .5s cubic-bezier(.2,1.5,.4,1)}#pop[open]::backdrop{animation:popbg .3s}
#pop[open] .ray{animation:popray 24s linear infinite}#pop[open] .guy2 img{animation:popguy .7s .15s cubic-bezier(.2,1.6,.4,1) both}
#pop[open] .sv{animation:popin .45s 1.15s cubic-bezier(.2,1.8,.4,1) both}#pop[open] .btn{animation:poppulse 1.3s 1.8s ease-in-out 4}
#pop[open] .cf i{animation:popcf var(--t) var(--d) ease-in both}}
@keyframes popin{from{opacity:0;transform:scale(.6)}}@keyframes popbg{from{opacity:0}}@keyframes popray{to{transform:rotate(360deg)}}
@keyframes popguy{from{transform:translateY(110%)}}@keyframes poppulse{50%{transform:scale(1.05)}}
@keyframes popcf{0%{opacity:1}80%{opacity:1}100%{opacity:0;transform:translate(var(--x),720px) rotate(var(--r2))}}`;
  document.head.append(css);
  amt.insertAdjacentHTML('afterend', '<form class="cpn" novalidate><label for="cpn">Coupon code है?</label><div><input id="cpn" maxlength="20" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Code लिखिए"><button>लगाइए</button></div><p role="status"></p></form>');
  const form = document.querySelector('.cpn'), box = form.querySelector('input'), btn = form.querySelector('button'), msg = form.querySelector('p');
  document.querySelector('header').insertAdjacentHTML('beforebegin', `<section class="ny" aria-label="New Year offer"><div class="wrap"><p>🎉 New Year Offer: <b>27% OFF</b><br>Code <b>${OFFER.code}</b>, सिर्फ़ ${OFFER.last} तक</p><button type="button">Offer लगाइए</button><a href="${PAY}" hidden>₹${OFFER.price} join करें</a></div></section>`);
  document.body.insertAdjacentHTML('beforeend', `<dialog id="pop" aria-labelledby="pop-h"><div class="in"><div class="ray"></div><div class="cf" aria-hidden="true"></div><button type="button" class="x" aria-label="बंद कीजिए">×</button>
<div class="guy2"><img src="/course/assets/hero.webp" width="640" height="830" alt=""></div><h2 id="pop-h">${OFFER.code} लग गया! 🎉</h2><p class="p2"><s><span class="sr">पहले </span>₹${OFFER.old}</s><b><span class="sr">अब </span>₹<span class="num">${OFFER.price}</span></b></p>
<p class="sv">₹${OFFER.old - OFFER.price} की बचत</p><p class="en">Offer सिर्फ़ ${OFFER.last} तक</p><a class="btn" href="${PAY}">₹${OFFER.price} में अभी join करें</a></div></dialog>`);
  const strip = document.querySelector('.ny'), take = strip.querySelector('button'), go = strip.querySelector('a'), pop = document.getElementById('pop'), num = pop.querySelector('.num');
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const party = () => {
    if (!pop.open) pop.showModal();
    pop.scrollTop = 0;
    if (calm.matches) return;
    const cols = ['#ffe14a', '#ff5a5f', '#ffffff', '#8b5cf6', '#3ddc84'], r = (a, b) => a + Math.random() * (b - a);
    pop.querySelector('.cf').innerHTML = Array.from({ length: 60 }, (_, i) => `<i style="left:${r(0, 98)}%;width:${r(7, 13)}px;height:${r(6, 16)}px;background:${cols[i % 5]};--x:${r(-70, 70)}px;--r2:${r(-900, 900)}deg;--t:${r(1.6, 3.2)}s;--d:${r(.1, 1.3)}s"></i>`).join('');
    const t0 = performance.now() + 350;
    const step = t => { const k = Math.min(1, Math.max(0, (t - t0) / 800)); num.textContent = Math.round(OFFER.old - (OFFER.old - OFFER.price) * (1 - (1 - k) ** 3)); if (k < 1 && pop.open) requestAnimationFrame(step); else num.textContent = OFFER.price; };
    requestAnimationFrame(step);
  };
  pop.querySelector('.x').addEventListener('click', () => pop.close());
  pop.addEventListener('click', e => { if (e.target === pop) pop.close(); });
  const plain = amt.innerHTML;
  let on = false;
  const set = (yes, text, cls) => {
    on = yes;
    amt.innerHTML = yes ? `<s><span class="sr">पहले </span>₹${OFFER.old}</s><b><span class="sr">अब </span>₹${OFFER.price}</b>` : plain;
    document.querySelectorAll(`a[href="${yes ? PAY : OFFER.link}"]`).forEach(a => a.href = yes ? OFFER.link : PAY);
    box.readOnly = yes; btn.textContent = yes ? 'हटाइए' : 'लगाइए';
    msg.textContent = text; msg.className = cls; take.hidden = yes; go.hidden = !yes;
  };
  const over = () => { set(false, 'ये offer ख़त्म हो गया है.', 'no'); strip.remove(); if (pop.open) pop.close(); };
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (on) { box.value = ''; set(false, '', ''); box.focus(); return; }
    const code = box.value.replace(/\s/g, '').toUpperCase();
    if (!code) set(false, 'पहले code लिखिए.', 'no');
    else if (code !== OFFER.code) set(false, 'ये code सही नहीं है. एक बार फिर देखकर लिखिए.', 'no');
    else if (!live()) over();
    else { box.value = OFFER.code; set(true, `${OFFER.code} लग गया! ₹${OFFER.old - OFFER.price} की बचत. Offer सिर्फ़ ${OFFER.last} तक.`, 'ok'); party(); }
  });
  take.addEventListener('click', () => { box.value = OFFER.code; form.requestSubmit(); });
  // The bot adds its join buttons later, so they are pointed at the right page when pressed.
  const aim = e => {
    const a = e.target.closest && e.target.closest('a'); if (!a) return;
    // Offer ended while the page was open: a button that promises the offer price must not lead to the full price.
    if (on && !live()) { over(); if (pop.contains(a) || a === go) { e.preventDefault(); return; } }
    if (a.href === PAY && on) a.href = OFFER.link; else if (a.href === OFFER.link && !on) a.href = PAY;
  };
  document.addEventListener('click', aim, true); document.addEventListener('auxclick', aim, true);
}
}
