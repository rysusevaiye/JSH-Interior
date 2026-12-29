/* Price estimate. The 3D view is in house3d.js. */
(function () {
  /* ---- change these two ---- */
  const PHONE = '918847233610'; // WhatsApp number: country code + number, no plus sign
  // SAMPLE rates in rupees per sq ft: [simple, premium, luxury]. Replace with the client's real ones.
  const RATES = { build: [1700, 2200, 3000], interior: [1100, 1800, 2900], design: [50, 80, 130] };

  const $ = s => document.querySelector(s);
  const wa = t => `https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;

  /* ---- price estimate: rate x area, shown as a range from -10% to +15% ---- */
  const est = $('#est');
  if (!est) return;
  const NAMES = { build: 'a full house', interior: 'interiors', design: 'drawings only' }, FIN = ['simple', 'premium', 'luxury'];
  const money = n => n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} crore` : n >= 1e5 ? `₹${(n / 1e5).toFixed(1)} lakh` : `₹${(Math.round(n / 1000) * 1000).toLocaleString('en-IN')}`;
  function calc() {
    const k = est.elements.kind.value, f = +est.elements.fin.value, a = +$('#area').value, base = RATES[k][f] * a;
    const lo = money(base * .9), hi = money(base * 1.15), unit = hi.split(' ')[1];
    const range = unit && lo.endsWith(unit) ? `${lo.split(' ')[0]} to ${hi}` : `${lo} to ${hi}`;
    const area = a.toLocaleString('en-IN') + ' sq ft';
    $('#areaOut').textContent = area; $('#cost').textContent = range;
    $('#estWa').href = wa(`Hello Jai Shree Homes, I am looking for ${NAMES[k]}, about ${area}, ${FIN[f]} finish. The website estimate was ${range}. Can we talk?`);
  }
  est.addEventListener('input', calc); est.addEventListener('submit', e => e.preventDefault()); calc();
})();
