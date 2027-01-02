const spreads = [
  {
  left: {
    num: "I",
    date: "September 29, 1781",
    loc: "Yorktown",
    title: "Field Journal No. IV",
    body: `<p><span class="translation-hover" data-translation="My last journal was carried away by a storm while traveling here, so I am writing from another.">Mon journal a été emporté par une tempête, je vous écris donc depuis un autre.</span></p>
    <p><span class="translation-hover" data-translation="The British are surrounded from land and sea. It looks like we will be seiging them. If I had known this from the start, I would have rather drowned in the sea.">Les Britanniques sont encerclés par terre et par mer. On dirait bien qu'on va les assiéger. Si j'avais su ça dès le début, j'aurais préféré me noyer en mer.</span></p>
    <p><span class="translation-hover" data-translation="Yorktown. A very strange name. A very fitting one, I suppose, since the English love to call the Americans 'Yankee'. Yankeetown.">Yorktown. Un nom bien étrange. Un nom qui lui va comme un gant, je suppose, puisque les Anglais adorent appeler les Américains 'Yankees'. Yankeetown.</span></p>`
  },

    right: {
      num: "II",
      date: "October 18, 1894",
      loc: "South Ridge",
      title: "Departure Notes",
      body: "Departed at dawn under heavy sea mist.\nCarried two brass compasses, dry biscuits, and three linen-bound notebooks.\nThe barometer holds steady at 29.8 inches.",
      sketch: `<svg viewBox="0 0 180 120" fill="none" stroke="#3b2618" stroke-width="1.6">
        <circle cx="90" cy="60" r="46"/>
        <circle cx="90" cy="60" r="38" stroke-dasharray="3 3"/>
        <path d="M90 14 L98 60 L90 106 L82 60 Z" fill="rgba(59,38,24,0.18)"/>
        <path d="M44 60 L90 52 L136 60 L90 68 Z"/>
        <text x="86" y="10" font-size="10" fill="#3b2618">N</text>
        <text x="86" y="118" font-size="10" fill="#3b2618">S</text>
      </svg>`
    }
  },
  {
    left: {
      num: "III",
      date: "November 2, 1894",
      loc: "Cedar Hollow",
      title: "Specimen: Silver Fern",
      body: "Found clinging to damp limestone north of the creek.\nFronds curl tightly after sunset and unfurl by mid-morning.\nPressed two samples between pages 40 and 41 of the larger atlas.",
      sketch: `<svg viewBox="0 0 180 120" fill="none" stroke="#2d3b22" stroke-width="1.6">
        <path d="M25 105 Q75 65 145 18"/>
        <path d="M45 92 Q40 72 56 68 M60 80 Q56 58 74 54 M78 67 Q75 44 95 40 M98 52 Q96 30 116 28"/>
        <path d="M45 92 Q66 94 70 82 M60 80 Q82 82 86 70 M78 67 Q102 69 105 56 M98 52 Q120 53 122 42"/>
      </svg>`
    },
    right: {
      num: "IV",
      date: "November 5, 1894",
      loc: "Cedar Hollow",
      title: "Botanical Observations",
      body: "Frost arrived three days earlier than the village almanac predicted.\nWild thyme retains its scent even beneath the first rime.\nLocal apothecary recommends steeping dried leaves with honey for winter coughs.",
      quote: "“Even in November, the hedgerow remembers summer.”",
      stain: "top: 50px; right: -10px;"
    }
  },
  {
    left: {
      num: "V",
      date: "November 19, 1894",
      loc: "High Meadow",
      title: "Night Sky Chart",
      body: "Clear, biting wind from the northwest.\nMarked the rising of Orion shortly after ten o'clock.\nA brief shower of meteors crossed the northern zenith near midnight.",
      sketch: `<svg viewBox="0 0 180 110" fill="none" stroke="#2a2230" stroke-width="1.3">
        <circle cx="35" cy="30" r="2.2" fill="#2a2230"/>
        <circle cx="80" cy="22" r="2.8" fill="#2a2230"/>
        <circle cx="120" cy="40" r="2" fill="#2a2230"/>
        <circle cx="65" cy="65" r="2.2" fill="#2a2230"/>
        <circle cx="95" cy="70" r="2.5" fill="#2a2230"/>
        <circle cx="145" cy="82" r="2" fill="#2a2230"/>
        <path d="M35 30 L80 22 L120 40 L95 70 L65 65 Z" stroke-dasharray="4 3"/>
        <path d="M95 70 L145 82"/>
      </svg>`
    },
    right: {
      num: "VI",
      date: "November 20, 1894",
      loc: "High Meadow",
      title: "Moonlight Readings",
      body: "Waxing gibbous allowed reading without a lantern.\nDistance to the eastern cairn estimated at roughly four hundred paces.\nOwls answered one another across the valley until half-past three.",
      quote: "“Silence is never empty when the ridge is awake.”"
    }
  },
  {
    left: {
      num: "VII",
      date: "December 1, 1894",
      loc: "Old Stone Bridge",
      title: "River Crossing",
      body: "Water level dropped half a foot since October.\nStepping stones on the west bend remain slick with green moss.\nA ferryman mentioned a shorter footpath behind the abandoned mill.",
      sketch: `<svg viewBox="0 0 180 100" fill="none" stroke="#3b2618" stroke-width="1.6">
        <path d="M10 70 Q50 55 90 70 T170 70"/>
        <path d="M10 82 Q50 67 90 82 T170 82"/>
        <path d="M30 68 C45 25, 135 25, 150 68"/>
        <path d="M20 40 L160 40"/>
      </svg>`
    },
    right: {
      num: "VIII",
      date: "December 4, 1894",
      loc: "Portsmouth",
      title: "End of Entry",
      body: "Returned before the first heavy snowfall.\nInkwell nearly dry; nib worn flat from seven weeks of field notes.\nBound this volume in waxed cord and placed it beside Ledger III.",
      quote: "“Finis. What we could not carry home, we left on paper.”",
      stain: "bottom: 40px; left: 25px;"
    }
  }
];

let currentSpread = 0;

const notebook = document.getElementById('notebook');
const cover = document.getElementById('cover');
const coverBtn = document.getElementById('coverBtn');
const leftPage = document.getElementById('leftPage');
const rightPage = document.getElementById('rightPage');
const pageIndicator = document.getElementById('pageIndicator');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const tabs = document.querySelectorAll('.tab');

function renderPage(el, data) {
  el.innerHTML = `
    ${data.stain ? `<div class="coffee-stain" style="${data.stain}"></div>` : ''}
    <div class="page-meta">
      <span>${data.date}</span>
      <span>${data.loc}</span>
    </div>
    <h2>${data.title}</h2>
    <div class="handwriting">${data.body}</div>
    ${data.sketch ? `<div class="sketch-box">${data.sketch}</div>` : ''}
    ${data.quote ? `<div class="quote">${data.quote}</div>` : ''}
    <div class="page-num">${data.num}</div>
  `;
}

function setCoverOpen(isOpen) {
  notebook.classList.toggle('is-closed', !isOpen);
  coverBtn.textContent = isOpen ? 'Close Cover' : 'Open Cover';
  prevBtn.disabled = !isOpen || currentSpread === 0;
  nextBtn.disabled = !isOpen || currentSpread === spreads.length - 1;
}

function updateSpread(targetIndex) {
  if (targetIndex < 0 || targetIndex >= spreads.length) return;

  leftPage.classList.add('flipping');
  rightPage.classList.add('flipping');

  setTimeout(() => {
    currentSpread = targetIndex;
    renderPage(leftPage, spreads[currentSpread].left);
    renderPage(rightPage, spreads[currentSpread].right);

    leftPage.classList.remove('flipping');
    rightPage.classList.remove('flipping');

    const startNum = currentSpread * 2 + 1;
    pageIndicator.textContent = `Pages ${startNum}–${startNum + 1} of ${spreads.length * 2}`;
    prevBtn.disabled = currentSpread === 0;
    nextBtn.disabled = currentSpread === spreads.length - 1;

    tabs.forEach((t, i) => t.classList.toggle('active', i === currentSpread));
  }, 180);
}

cover.addEventListener('click', () => setCoverOpen(true));
coverBtn.addEventListener('click', () => {
  const isClosed = notebook.classList.contains('is-closed');
  setCoverOpen(isClosed);
});

prevBtn.addEventListener('click', () => updateSpread(currentSpread - 1));
nextBtn.addEventListener('click', () => updateSpread(currentSpread + 1));
leftPage.addEventListener('click', () => updateSpread(currentSpread - 1));
rightPage.addEventListener('click', () => updateSpread(currentSpread + 1));

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = Number(tab.dataset.spread);
    if (target !== currentSpread) updateSpread(target);
  });
});

document.addEventListener('keydown', (e) => {
  if (notebook.classList.contains('is-closed')) return;
  if (e.key === 'ArrowLeft') updateSpread(currentSpread - 1);
  if (e.key === 'ArrowRight') updateSpread(currentSpread + 1);
});

// Initial render (starts closed)
renderPage(leftPage, spreads[0].left);
renderPage(rightPage, spreads[0].right);
setCoverOpen(false);