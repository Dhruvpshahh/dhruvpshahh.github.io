(() => {
  // Name, personal note or style, tasting note, illustration and colors.
  const sweets = [
    ['Mathura peda', 'My favourite ♥', 'If I’m picking from a box of mithai, this is the one. Slow-roasted mawa gives it a deep caramel flavour under that dusting of sugar.', 'peda', '#ac572b', '#d99353'],
    ['Mohanthal', 'Gujarati classic', 'Roasting coarse besan in ghee gives this fudge its nutty flavour and the little grains that crumble as you take a bite.', 'slice', '#c97528', '#eaa14a'],
    ['Malai peda', 'Milk mithai', 'Soft, pale rounds of rich milk solids, often finished with a pinch of cardamom and a sliver of pistachio.', 'peda', '#f2d49b', '#ffedc5'],
    ['Kaju katli', 'Cashew mithai', 'Ground cashews and sugar make a silky, thin diamond of mithai. A sheet of edible silver often catches the light on top.', 'diamond', '#ead2a0', '#f5f2df'],
    ['Gulab jamun', 'Syrupy favourite', 'Fried milk dumplings soak up cardamom-scented syrup. The best part is the warm, soft centre.', 'round', '#a44824', '#f4b152'],
    ['Sukhdi', 'Gujarati classic', 'Also called gol papdi, this is wheat flour, ghee and jaggery cooked together. It’s especially good while still warm.', 'diamond', '#b16432', '#d78f50'],
    ['Kesar shrikhand', 'Gujarati thali', 'Strained yoghurt turns thick and creamy with sugar and saffron. Warm puris make a lovely contrast to a chilled spoonful.', 'bowl', '#ffda77'],
    ['Surti ghari', 'Surat', 'A rich mawa filling sits inside a pastry shell coated in sweetened ghee. In Surat, it’s a favourite for Chandani Padvo.', 'peda', '#efd4a5', '#fff6db'],
    ['Magas', 'Gujarati classic', 'Coarsely ground gram flour gives this golden sweet a sandy texture. Cardamom and sliced nuts finish each square.', 'slice', '#d68a32', '#ecb75f'],
    ['Basundi', 'Gujarati thali', 'Milk simmers until it thickens into a sweet, creamy bowl with tiny folds of malai and a scattering of nuts.', 'bowl', '#ffedc4'],
    ['Churma ladoo', 'Gujarati classic', 'Crumbled wheat dough, ghee and jaggery are pressed into round ladoos, often with a coat of tiny poppy seeds.', 'round', '#c58541', '#fff1c5'],
    ['Adadiya pak', 'Kutch', 'This winter sweet combines roasted urad dal flour with ghee, nuts, edible gum and warming spices.', 'slice', '#a26335', '#cc9155'],
    ['Doodhpak', 'Gujarati classic', 'A little rice cooks in a lot of milk, leaving this saffron-scented pudding light enough to pour.', 'bowl', '#fff1cd'],
    ['Kesar peda', 'Saffron mithai', 'A few strands of saffron give these soft milk sweets their golden colour and delicate aroma.', 'peda', '#e5a43e', '#ffd165'],
    ['Kopra pak', 'Gujarati classic', 'Grated coconut gives these soft squares a gentle chew, with a hint of cardamom in every bite.', 'slice', '#f6e8cb', '#fff8e3'],
    ['Sing chikki', 'Winter favourite', 'Roasted peanuts set in a thin sheet of jaggery. Wait for it to cool and it snaps cleanly in two.', 'chikki', '#b65b24', '#de8b34'],
    ['Aamras', 'Mango season', 'Ripe mangoes are pulped until smooth and served with hot puris. Sometimes a pinch of dry ginger goes in too.', 'bowl', '#ffb52d'],
    ['Motichoor ladoo', 'Festive mithai', 'Tiny pearls of fried besan soak in sugar syrup before they’re gathered into soft orange ladoos.', 'round', '#ed882e', '#ffc24f'],
    ['Pista barfi', 'Pistachio mithai', 'Finely ground pistachios give these little pieces of barfi their soft green colour and mellow, nutty flavour.', 'diamond', '#8ca55a', '#c1d789'],
    ['Lapsi', 'Gujarati classic', 'Broken wheat toasts in ghee before it softens with jaggery. Each spoonful keeps a little bite.', 'bowl', '#cc813d'],
    ['Methi pak', 'Winter favourite', 'Fenugreek brings a slightly bitter edge to this Gujarati winter sweet, balanced with jaggery, ghee and nuts.', 'slice', '#94502b', '#bd7844']
  ];

  function illustrate([, , , shape, base, accent]) {
    const nuts = `<path d="M-11 -2l7 4m6-5 8-2m-8 9 6 1" stroke="#758045" stroke-width="3.5"/><path d="M-6 -6l6 4m-7 8 4-3" stroke="#fff1cb" stroke-width="2.5"/>`;
    const diamond = `<path fill="${base}" d="M-35 -2L0 -20 35 -2V8L0 26 -35 8Z"/><path fill="${accent}" d="M-35 -2L0 -20 35 -2 0 16Z"/><path d="M-22 -2l19 -10m-11 11 9-5" stroke="#fff" opacity=".65"/>`;
    const drawings = {
      peda: [[64,36],[37,63],[88,63]].map(([x,y])=>`<g transform="translate(${x} ${y})">
        <rect x="-28" y="-12" width="56" height="33" rx="16" fill="${base}"/>
        <ellipse cy="-4" rx="27" ry="16" fill="${accent}"/>
        <ellipse cy="-4" rx="15" ry="8" fill="${base}" stroke="none"/>
        <path d="M-20 -10l3-2m-4 11 1 2m37 1 2-2m-31 7h2m20 0h2" stroke="#fff3d4"/>
        <g transform="translate(0 -4)">${nuts}</g></g>`).join(''),
      diamond: `<g transform="translate(46 42)">${diamond}</g><g transform="translate(82 58)">${diamond}</g>`,
      chikki: `<path fill="${base}" d="M14 40l72-16 30 38v8L42 87 14 48Z"/><path fill="${accent}" d="M14 40l72-16 30 38-74 17Z"/>${Array.from({length:15},(_,i)=>`<ellipse transform="translate(${27+i%5*13+Math.floor(i/5)*8} ${43+Math.floor(i/5)*13-i%5*3}) rotate(${i%2?-25:25})" rx="6" ry="4" fill="#ffdd95" stroke-width="1.2"/>`).join('')}`,
      round: [[62,38],[36,62],[87,63]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="25" fill="${base}"/><path d="M-19 -6Q-13 -20 1 -20" stroke="#fff7da" opacity=".5" fill="none"/><path d="M-8 -10l5 -2 M9 -14l3 5 M-15 3l4 2 M0 0l5 2 M14 0l-2 4 M-6 12l-4 3 M6 15l5 -3" stroke="${accent}"/></g>`).join(''),
      slice: `<path fill="${accent}" d="M17 41L65 25 111 42 109 74 61 88 17 73Z"/><path fill="${base}" d="M17 41L65 24 111 42 61 56Z "/><path d="M61 56v30" opacity=".4"/><g transform="translate(63 40)">${nuts}</g>`,
      bowl: `<path d="M46 82v6q18 8 36 0v-6" fill="#46968c"/><path d="M14 44Q18 87 64 87Q109 87 114 44Z" fill="#88c7bb"/><ellipse cx="64" cy="43" rx="50" ry="19" fill="#fff1ce"/><ellipse cx="64" cy="45" rx="44" ry="14" fill="${base}"/><path d="M31 65q30 17 66 0" stroke="#fff1ce" fill="none"/><path d="M44 41l8 2m8 6 8-2m9-9 6 3" stroke="#ab602c" stroke-width="4"/>`
    };
    document.querySelector('#sweet-art').innerHTML = `<ellipse cx="65" cy="86" rx="48" ry="8" fill="#769b91" opacity=".22"/><g stroke="#86451f" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3">${drawings[shape]}</g><path d="M15 17v12m-6-6h12m76-13v10m-5-5h10" stroke="#ec8b43" stroke-linecap="round" stroke-width="2.6"/>`;
  }

  // Each tune has its own tempo, transposition, chord progression and two-bar phrases.
  const chords = {
    D:[50,57,61,64], A:[45,52,59,61], Bm:[47,54,57,62], G:[43,50,57,59],
    Em:[40,47,54,55], Fm:[42,49,52,57], D6:[50,54,57,59], A7:[45,52,55,61]
  };
  const tracks = [
    ['Pond Light', 'Soft keys', 56, 0, ['D','A','Bm','G'],
      [76,0,73,0,69,0,0,71, 73,0,69,0,0,0,64,0, 66,0,69,0,74,0,73,0, 71,0,0,69,66,0,0,0]],
    ['Monsoon Walk', 'Rainy-day waltz', 72, -2, ['Em','G','D','A'],
      [67,71,0,74,0,0, 71,0,69,67,0,0, 66,69,0,73,0,74, 73,0,69,64,0,0]],
    ['Filter Coffee', 'Bouncy plucks', 87, 3, ['G','A','D6','Bm'],
      [71,0,74,0,0,71,69,67, 0,69,73,0,76,0,0,69, 74,0,78,0,0,76,74,69, 71,0,0,66,0,69,0,0]],
    ['Window Seat', 'Slow, airy chords', 49, -5, ['Bm','Fm','G','D'],
      [0,66,0,0,71,0,74,0, 73,0,0,0,69,0,0,0, 67,0,0,71,0,0,69,0, 66,0,64,0,62,0,0,0]],
    ['Paper Boats', 'Gently swaying bells', 64, 2, ['D6','Em','G','A'],
      [74,0,69,71,0,0, 76,0,71,67,0,69, 71,0,74,79,0,0, 76,0,73,69,0,0]],
    ['After Hours', 'Low, mellow keys', 61, -4, ['Fm','Bm','Em','A7'],
      [69,0,0,66,64,0,0,61, 62,0,66,0,71,0,0,0, 67,0,0,64,71,0,74,0, 73,0,69,0,67,0,0,0]],
    ['Lily Pad Hop', 'Light, skipping notes', 91, 1, ['G','D6','Em','A'],
      [67,0,71,74,0,0,69,71, 66,0,0,69,74,0,71,0, 64,0,67,71,0,0,74,76, 73,0,69,0,0,64,0,0]],
    ['Last Ferry', 'A quiet waltz', 53, -3, ['Bm','G','D','Fm'],
      [71,0,0,74,0,73, 71,0,67,0,0,69, 66,0,69,74,0,0, 73,0,69,66,0,0]],
    ['Golden Hour', 'Warm arpeggios', 68, 4, ['D','Fm','G','A7'],
      [66,69,73,0,76,0,73,0, 69,0,66,0,0,64,66,0, 67,71,74,0,79,0,76,0, 73,0,0,69,67,0,64,0]],
    ['Quiet Streets', 'Dreamy, sparse keys', 47, -1, ['Em','Bm','G','D6'],
      [0,0,76,0,0,71,0,0, 74,0,0,0,66,0,0,0, 69,0,71,0,0,67,0,0, 66,0,0,64,62,0,0,0]]
  ];

  const header = document.querySelector('#music');
  const record = document.querySelector('#record');
  const notice = document.querySelector('#notice');
  let track, audio, output, timer, noticeTimer, step, nextNote;
  function announce(text) {
    clearTimeout(noticeTimer);
    notice.textContent = text;
    noticeTimer = setTimeout(() => notice.textContent = '', 3200);
  }
  function updateControls() {
    const playing = Boolean(output);
    const action = `${playing ? 'Pause' : 'Play'} today’s pick: ${track[0]}`;
    for (const button of [header, record]) {
      button.setAttribute('aria-pressed', playing);
      button.title = action;
    }
    record.setAttribute('aria-label', action);
    header.lastElementChild.textContent = playing ? 'Music on' : 'Music off';
    header.setAttribute('aria-description', action);
  }
  function note(pitch, time, length, gain) {
    const tone = audio.createOscillator();
    const envelope = audio.createGain();
    tone.frequency.value = 440 * 2 ** ((pitch + track[3] - 69) / 12);
    envelope.gain.setValueAtTime(0, time);
    envelope.gain.linearRampToValueAtTime(gain, time + Math.min(.08, length / 18));
    envelope.gain.exponentialRampToValueAtTime(.0001, time + length);
    tone.connect(envelope).connect(output);
    tone.start(time);
    tone.stop(time + length + .01);
  }
  function compose() {
    const [, , bpm, , progression, melody] = track;
    const beat = 30 / bpm;
    const bar = melody.length / progression.length;
    if (nextNote < audio.currentTime) nextNote = audio.currentTime + .05;
    while (nextNote < audio.currentTime + .65) {
      const chord = chords[progression[Math.floor(step / bar)]];
      const offset = step % bar;
      if (!offset) chord.forEach((pitch, i) => note(pitch, nextNote + i * beat / 5, (bar + 1) * beat, .065));
      if (offset % 2 === 0) note(chord[offset / 2] + 12, nextNote, 3.5 * beat, .045);
      if (melody[step]) note(melody[step], nextNote, (bpm > 80 ? 2 : 5) * beat, .055);
      step = (step + 1) % melody.length;
      nextNote += beat;
    }
  }
  function stop() {
    clearInterval(timer);
    const previous = output;
    if (!previous) return;
    previous.gain.setTargetAtTime(0, audio.currentTime, .06);
    setTimeout(() => previous.disconnect(), 450);
    output = null;
  }
  function start() {
    output = audio.createGain();
    output.gain.value = 0;
    output.connect(audio.destination);
    output.gain.setTargetAtTime(.6, audio.currentTime, .09);
    nextNote = audio.currentTime + .07;
    step = 0;
    compose();
    timer = setInterval(compose, 250);
    announce(`Now playing · ${track[0]}`);
  }
  async function toggle() {
    if (output) {
      stop();
      notice.textContent = '';
    } else {
      try {
        audio ??= new AudioContext();
        await audio.resume();
        if (!output) start();
      } catch {
        stop();
        announce('Audio is unavailable in this browser.');
      }
    }
    updateControls();
  }
  record.onclick = header.onclick = toggle;

  // 00:00 in Bengaluru (UTC+05:30) on launch day. Both lists cycle independently.
  const firstDay = Date.parse('2026-12-19T00:00:00+05:30');
  const dayMs = 86400000;
  let lastDay, midnightTimer;
  function refresh() {
    const elapsed = Date.now() - firstDay;
    const day = Math.floor(elapsed / dayMs);
    clearTimeout(midnightTimer);
    midnightTimer = setTimeout(refresh, (day + 1) * dayMs - elapsed);
    if (day === lastDay) return;
    lastDay = day;
    const pick = list => list[((day % list.length) + list.length) % list.length];
    const sweet = pick(sweets);
    document.querySelector('#sweet-name').textContent = sweet[0];
    document.querySelector('#sweet-place').textContent = sweet[1];
    document.querySelector('#sweet-note').textContent = sweet[2];
    illustrate(sweet);
    const next = pick(tracks);
    if (next !== track) {
      track = next;
      document.querySelector('#track-name').textContent = track[0];
      document.querySelector('#track-mood').textContent = track[1];
      if (output) {
        stop();
        start();
      }
      updateControls();
    }
    document.querySelector('.daily').hidden = false;
  }
  refresh();
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
})();
