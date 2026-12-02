// Kirsten Wehle · Personal Styling — small renderers + look tabs.
(function () {
  const I = 'images/';
  // fit: true = product shot on white, shown contained; false = cropped to fill.
  const P = {
    suit:     { src: I + 'suit-thumb.jpg', alt: 'Navy suit', fit: true },
    jacket:   { src: I + 'suit-jacket.jpg', alt: 'Navy suit jacket', fit: true },
    shirtW:   { src: I + 'shirt-white.jpg', alt: 'White dress shirt', fit: false },
    shirtB:   { src: I + 'shirt-blue.jpg', alt: 'Light blue dress shirt', fit: false },
    tie:      { src: I + 'tie-burgundy.jpg', alt: 'Burgundy paisley tie', fit: true },
    square:   { src: I + 'pocket-square.jpg', alt: 'White pocket square', fit: true },
    trousers: { src: I + 'trousers-gray.jpg', alt: 'Gray trousers', fit: false },
    chinos:   { src: I + 'chinos-navy.jpg', alt: 'Navy chinos', fit: false },
    sweater:  { src: I + 'sweater-button-neck.jpg', alt: 'Button-neck sweater', fit: false },
    polo:     { src: I + 'polo-sweater.jpg', alt: 'Brown polo sweater', fit: false },
    tee:      { src: I + 'band-tee.png', alt: 'Band T-shirt', fit: true },
    derby:    { src: I + 'derby-black.jpg', alt: 'Black derbies', fit: true },
    loafer:   { src: I + 'loafers-suede.jpg', alt: 'Suede loafers', fit: true },
    beltK:    { src: I + 'belt-black.jpg', alt: 'Black belt', fit: true },
    beltN:    { src: I + 'belt-brown.jpg', alt: 'Brown belt', fit: true },
    coat:     { src: I + 'car-coat.jpg', alt: 'Car coat', fit: false }
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const thumb = (p, alt) => `<span class="${p.fit ? 'fit' : ''}"><img src="${p.src}" alt="${esc(alt == null ? p.alt : alt)}" loading="lazy"></span>`;

  // ---- Capsule matrix: 1 = worn, 'h' = jacket only, 'w' = winter layer, 0 = not in look
  const DOT = {
    1: '<svg width="14" height="14" viewBox="0 0 16 16" role="img" aria-label="Worn"><circle cx="8" cy="8" r="7" fill="#14213D"/></svg>',
    h: '<svg width="14" height="14" viewBox="0 0 16 16" role="img" aria-label="Jacket only"><circle cx="8" cy="8" r="6.5" fill="none" stroke="#14213D" stroke-width="1.5"/><path d="M8 1.5 A6.5 6.5 0 0 0 8 14.5 Z" fill="#14213D"/></svg>',
    w: '<svg width="14" height="14" viewBox="0 0 16 16" role="img" aria-label="Worn in winter"><circle cx="8" cy="8" r="7" fill="#A84A24"/></svg>',
    0: '<svg width="14" height="14" viewBox="0 0 16 16" role="img" aria-label="Not in this look"><circle cx="8" cy="8" r="6.5" fill="none" stroke="#C9CDD5" stroke-width="1"/></svg>'
  };
  const capsule = [
    ['suit', 'Navy suit', 'jacket alone in 02', [1, 'h', 0, 0, 0]],
    ['shirtW', 'White dress shirt', 'Spier & Mackay', [1, 0, 1, 0, 0]],
    ['shirtB', 'Light blue dress shirts ×2', 'Spier & Mackay', [0, 1, 0, 0, 0]],
    ['tie', 'Burgundy paisley tie', 'Kent Wang', [1, 0, 0, 0, 0]],
    ['square', 'Linen pocket square', 'Kent Wang', [1, 0, 0, 0, 0]],
    ['trousers', 'Gray dress trousers', 'Bonobos', [0, 1, 0, 0, 0]],
    ['chinos', 'Navy chinos', 'Bonobos · in three looks', [0, 0, 1, 1, 1]],
    ['sweater', 'Merino button-neck sweater', 'Charles Tyrwhitt', [0, 0, 1, 0, 1]],
    ['polo', 'Merino polo sweater', 'Nordstrom', [0, 0, 0, 1, 0]],
    ['tee', 'Band T-shirt', 'already his', [0, 0, 0, 0, 1]],
    ['derby', 'Black cap-toe derbies', 'Allen Edmonds', [1, 0, 0, 0, 0]],
    ['loafer', 'Espresso suede penny loafers', 'Grant Stone · in three looks', [0, 1, 1, 0, 1]],
    ['beltK', 'Black leather belt', 'with the derbies', [1, 0, 0, 0, 0]],
    ['beltN', 'Dark brown leather belt', 'with the loafers', [0, 1, 1, 0, 0]],
    ['coat', 'Car coat', 'November to April', ['w', 'w', 'w', 'w', 'w']]
  ];
  const cb = document.getElementById('capsule-body');
  if (cb) {
    cb.innerHTML = capsule.map(([k, name, meta, marks]) => `
      <tr>
        <td class="img">${thumb(P[k], '')}</td>
        <th scope="row"><span class="pn">${esc(name)}</span> <span class="pm">· ${esc(meta)}</span></th>
        ${marks.map((m) => `<td>${DOT[m]}</td>`).join('')}
      </tr>`).join('');
  }

  // ---- Outfits 01–06
  const outfits = [
    ['01', 'Client presentations & Evening events', ['suit', 'shirtW', 'tie', 'square', 'derby', 'beltK'], 'Navy suit, white shirt, burgundy tie, linen pocket square, black derbies, black belt', true],
    ['02', 'Client meeting', ['suit', 'shirtB', 'tie', 'square', 'derby', 'beltK'], 'Navy suit, light blue shirt, burgundy tie, linen pocket square, black derbies, black belt'],
    ['03', 'Board meeting in separates', ['jacket', 'trousers', 'shirtW', 'tie', 'derby', 'beltK'], 'Suit jacket, gray trousers, white shirt, burgundy tie, black derbies, black belt'],
    ['04', 'Dinner after work', ['suit', 'shirtW', 'loafer', 'beltN'], 'Navy suit, white shirt open at the collar, brown loafers, brown belt'],
    ['05', 'Evening event, no tie', ['suit', 'polo', 'loafer', 'beltN'], 'Navy suit with the merino polo sweater, brown loafers, brown belt'],
    ['06', 'Drinks with clients', ['jacket', 'trousers', 'shirtW', 'square', 'loafer', 'beltN'], 'Suit jacket, gray trousers, white shirt, linen pocket square, brown loafers, brown belt']
  ];
  const ol = document.getElementById('outfit-list');
  if (ol) {
    ol.innerHTML = outfits.map(([num, title, keys, text, core]) => `
      <article class="outfit">
        <div class="top"><span class="num">${num}</span><span class="tag">${core ? 'Core look' : ''}</span></div>
        <h3 class="ttl">${esc(title)}</h3>
        <div class="pieces">${keys.map((k) => thumb(P[k])).join('')}</div>
        <p>${esc(text)}</p>
      </article>`).join('');
  }

  // ---- Upgrades
  const ups = [
    { label: 'Watch · goes with all 30', src: 'watch-field.jpg', alt: 'Steel field watch with black dial', fit: true,
      rec: 'Khaki Field Mechanical 38mm, black dial, steel bracelet', recBrand: 'Hamilton', recPrice: '$745', recUrl: 'https://www.hamiltonwatch.com/en-us/h69439131-khaki-field-mechanical.html',
      spl: 'Tank Must, large, silver dial, black strap', splBrand: 'Cartier · Mayors', splPrice: '$3,900', splUrl: 'https://www.mayors.com/Cartier-Tank-Must..-Large-Model..-Quartz-Movement..-Steel..-Leather-WSTA0041/p/17311178', why: 'The classic dress watch. Quartz, so it is always ready.' },
    { label: 'Card holder · fits a suit pocket', src: 'card-holder.jpg', alt: 'Chocolate leather card holder', fit: false,
      rec: 'Ewen card holder, chocolate', recBrand: 'Octobre Éditions', recPrice: '$70', recUrl: 'https://www.octobre-editions.com/us-en/product/ewen-card-holder/chocolate',
      spl: 'Bambou card holder, Cacao Intenso', splBrand: 'Berluti', splPrice: '$480', splUrl: 'https://www.berluti.com/en-us/leather-goods/cardholders/', why: 'Venezia leather that takes on a patina with use.' },
    { label: 'Technical trousers · travel, long days', src: 'trousers-technical.jpg', alt: 'Charcoal technical trousers', fit: false,
      rec: 'Meta classic-fit trousers, dark pewter', recBrand: 'Vuori · Nordstrom', recPrice: '$138', recUrl: 'https://www.nordstrom.com/s/vuori-meta-classic-fit-trousers/9098356',
      spl: 'Slim fit technical fabric Flexpants, dark grey', splBrand: 'Incotex · Slowear', splPrice: '$330', splUrl: 'https://www.slowear.com/en-us/products/slim-fit-technical-fabric-flexpants-dark-grey-1t008090468920', why: 'Italian stretch fabric with a properly tailored cut.' },
    { label: 'Suede ankle boots · fall and winter', src: 'boots-suede.jpg', alt: 'Brown suede ankle boots', fit: false,
      rec: 'Sam suede boot, polo brown, crepe sole', recBrand: 'Sanders × Buck Mason', recPrice: '$348', recUrl: 'https://www.buckmason.com/products/polo-brown-suede-sanders-x-buck-mason-sam-chukka-boot',
      spl: '10027 Rain suede boot, polo suede', splBrand: 'Carmina', splPrice: '$595', splUrl: 'https://www.carminashoemaker.com/us/en/chukka-boots-polo-suede-10027', why: 'Goodyear welted in Mallorca, a step up in finish.' },
    { label: 'Casual tie · no-jacket meetings', src: 'tie-knit-grey.jpg', alt: 'Grey wool knit tie', fit: true,
      rec: 'Knit wool tie, grey', recBrand: 'Kent Wang', recPrice: '$65', recUrl: 'https://www.kentwang.com/knit-wool-grey.html',
      spl: 'Dark brown knit tie', splBrand: 'J. Mueser', splPrice: '$135', splUrl: 'https://jmueser.com/collections/ties/products/dark-brown-knit-tie', why: 'Silk knit from a New York tailor, in a warmer color.' },
    { label: 'Second tie · navy for the suit', src: 'tie-navy-grenadine.jpg', alt: 'Navy grenadine tie', fit: true,
      rec: 'Grenadine tie, navy', recBrand: 'Kent Wang', recPrice: '$75', recUrl: 'https://www.kentwang.com/grenadine-navy.html',
      spl: 'Italian grenadine silk tie, navy', splBrand: 'Todd Snyder', splPrice: '$148', splUrl: 'https://www.toddsnyder.com/products/grenadine-tienavy', why: 'The same weave, hand-stitched and untipped in Italy.' },
    { label: 'Casual jacket · Fridays and weekends', src: 'jacket-tweed.jpg', alt: 'Brown tweed jacket', fit: false,
      rec: 'Lucas jacket, light mottled brown wool tweed', recBrand: 'Octobre Éditions', recPrice: '$380', recUrl: 'https://www.octobre-editions.com/us-en/product/lucas-jacket/light-mottled-brown',
      spl: 'Half Lined TÉCHIN Jacket, brown herringbone', splBrand: 'TÉCHIN New York', splPrice: '$2,275', splUrl: 'https://www.techin.com/products/half-lined-techin-jacket-brown-herringbone', why: 'Made in New York, half lined, with suede trim.' }
  ];
  const ul = document.getElementById('upgrade-list');
  if (ul) {
    ul.insertAdjacentHTML('beforeend', ups.map((u) => `
      <div class="up-row">
        <span class="thumb ${u.fit ? 'fit' : ''}"><img src="${I + u.src}" alt="${esc(u.alt)}" loading="lazy"></span>
        <div class="cell">
          <span class="lbl">${esc(u.label)}</span>
          <a href="${u.recUrl}" target="_blank" rel="noopener">${esc(u.rec)}</a>
          <span class="meta">${esc(u.recBrand)} · <b>${esc(u.recPrice)}</b></span>
        </div>
        <div class="cell spl">
          <span class="tier">Splurge</span>
          <a href="${u.splUrl}" target="_blank" rel="noopener">${esc(u.spl)}</a>
          <span class="meta">${esc(u.splBrand)} · <b>${esc(u.splPrice)}</b></span>
          <span class="why">${esc(u.why)}</span>
        </div>
      </div>`).join(''));
  }

  // ---- Look tabs (ARIA tabs pattern) + deep links from the TOC / coat list
  const tabs = Array.from(document.querySelectorAll('.look-tabs [role="tab"]'));
  function select(n, focus) {
    tabs.forEach((t, i) => {
      const on = i === n - 1;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) t.focus();
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i + 1));
    t.addEventListener('keydown', (e) => {
      let n = null;
      if (e.key === 'ArrowRight') n = (i + 1) % tabs.length + 1;
      if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length + 1;
      if (e.key === 'Home') n = 1;
      if (e.key === 'End') n = tabs.length;
      if (n) { e.preventDefault(); select(n, true); }
    });
  });
  document.querySelectorAll('[data-look]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      select(Number(a.dataset.look));
      document.getElementById('looks').scrollIntoView({ behavior: 'smooth' });
    });
  });
  const m = location.hash.match(/^#look-([1-5])$/);
  if (m) { select(Number(m[1])); document.getElementById('looks').scrollIntoView(); }
})();
