// Ice English course: New Year coupon. The right code shows the offer price and sends every join button
// to the offer's own Razorpay page. The box stays hidden while link is empty, and after the offer ends.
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
.cpn p{font-size:15px;font-weight:600}.cpn p:empty{display:none}.cpn .ok{color:#0b7540}.cpn .no{color:var(--r)}`;
  document.head.append(css);
  amt.insertAdjacentHTML('afterend', '<form class="cpn" novalidate><label for="cpn">Coupon code है?</label><div><input id="cpn" maxlength="20" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Code लिखिए"><button>लगाइए</button></div><p role="status"></p></form>');
  const form = document.querySelector('.cpn'), box = form.querySelector('input'), btn = form.querySelector('button'), msg = form.querySelector('p');
  const plain = amt.innerHTML;
  let on = false;
  const set = (yes, text, cls) => {
    on = yes;
    amt.innerHTML = yes ? `<s><span class="sr">पहले </span>₹${OFFER.old}</s><b><span class="sr">अब </span>₹${OFFER.price}</b>` : plain;
    document.querySelectorAll(`a[href="${yes ? PAY : OFFER.link}"]`).forEach(a => a.href = yes ? OFFER.link : PAY);
    box.readOnly = yes; btn.textContent = yes ? 'हटाइए' : 'लगाइए';
    msg.textContent = text; msg.className = cls;
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (on) { box.value = ''; set(false, '', ''); box.focus(); return; }
    const code = box.value.replace(/\s/g, '').toUpperCase();
    if (!code) set(false, 'पहले code लिखिए.', 'no');
    else if (code !== OFFER.code) set(false, 'ये code सही नहीं है. एक बार फिर देखकर लिखिए.', 'no');
    else if (!live()) set(false, 'ये offer ख़त्म हो गया है.', 'no');
    else { box.value = OFFER.code; set(true, `${OFFER.code} लग गया! ₹${OFFER.old - OFFER.price} की बचत. Offer सिर्फ़ ${OFFER.last} तक.`, 'ok'); }
  });
  // The bot adds its join buttons later, so they are pointed at the right page when pressed.
  const aim = e => {
    const a = e.target.closest && e.target.closest('a'); if (!a) return;
    if (on && !live()) set(false, 'ये offer ख़त्म हो गया है.', 'no');
    if (a.href === PAY && on) a.href = OFFER.link; else if (a.href === OFFER.link && !on) a.href = PAY;
  };
  document.addEventListener('click', aim, true); document.addEventListener('auxclick', aim, true);
}
}
