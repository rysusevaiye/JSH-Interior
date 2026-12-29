/* Price estimate. The 3D view is in house3d.js. */
(function () {
  /* ---- change these two ---- */
  const PHONE = '919685313355'; // WhatsApp number: country code + number, no plus sign
  // Rupees per sq ft: [simple, premium, luxury].
  // [from, to] is a real range; [from] means "from this upwards"; a single number is a SAMPLE rate, shown as -10% to +15%.
  const RATES = { build: [1700, 2200, 3000], interior: [[2000, 2500], [3500, 4000], [4500]], design: [50, 80, 130] };

  const $ = s => document.querySelector(s);
  const wa = t => `https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;

  /* ---- price estimate: rate x area ---- */
  const est = $('#est');
  if (!est) return;
  const NAMES = { build: 'a full house', interior: 'interiors', design: 'drawings only' }, FIN = ['simple', 'premium', 'luxury'];
  const money = n => n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} crore` : n >= 1e5 ? `₹${(n / 1e5).toFixed(1)} lakh` : `₹${(Math.round(n / 1000) * 1000).toLocaleString('en-IN')}`;
  function calc() {
    const k = est.elements.kind.value, f = +est.elements.fin.value, a = +$('#area').value, rate = RATES[k][f];
    const real = Array.isArray(rate), [from, to] = real ? rate : [rate * .9, rate * 1.15];
    const lo = money(from * a), hi = to && money(to * a), unit = hi && hi.split(' ')[1];
    const range = !hi ? `${lo} and above` : unit && lo.endsWith(unit) ? `${lo.split(' ')[0]} to ${hi}` : `${lo} to ${hi}`;
    const rs = n => '₹' + n.toLocaleString('en-IN');
    $('#rate').textContent = real ? (to ? `${rs(from)} to ${rs(to)} per sq ft` : `${rs(from)} per sq ft and above`) : '';
    $('#rateNote').textContent = real ? 'A guide price. The final quote depends on your drawings, materials and site.' : 'Demo only: these are sample rates. Jai Shree Homes will set the real ones.';
    const area = a.toLocaleString('en-IN') + ' sq ft';
    $('#areaOut').textContent = area; $('#cost').textContent = range;
    $('#estWa').href = wa(`Hello Jai Shree Homes, I am looking for ${NAMES[k]}, about ${area}, ${FIN[f]} finish. The website estimate was ${range}. Can we talk?`);
  }
  est.addEventListener('input', calc); est.addEventListener('submit', e => e.preventDefault()); calc();
})();
