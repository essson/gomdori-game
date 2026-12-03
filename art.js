// 임시 그림: Higgsfield 캐릭터 시트가 나오면 bear()를 이미지로 바꾸면 됩니다.
window.ART = (() => {
  const ink = 'var(--bear-ink)';

  function bear(mood = 'happy', hot = false) {
    const dot = (x) => `<circle cx="${x}" cy="102" r="9" fill="${ink}"/><circle cx="${x + 3}" cy="98" r="3" fill="#fff"/>`;
    const eyes = {
      hello: dot(88) + dot(152), happy: dot(88) + dot(152), ask: dot(88) + dot(152), worried: dot(88) + dot(152), low: dot(88) + dot(152),
      excited: `<path d="M77 106q11-15 22 0M141 106q11-15 22 0" stroke="${ink}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
      relieved: `<path d="M77 100q11 11 22 0M141 100q11 11 22 0" stroke="${ink}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
      ok: `<path d="M77 100q11 11 22 0M141 100q11 11 22 0" stroke="${ink}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
      thirsty: `<path d="M77 101h22M141 101h22" stroke="${ink}" stroke-width="6" stroke-linecap="round"/><path d="M80 103q8 8 16 0M144 103q8 8 16 0" fill="${ink}"/>`
    }[mood];
    const brows = (mood === 'worried' || mood === 'low')
      ? `<path d="M74 86l22-7M166 86l-22-7" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>` : '';
    const mouth = {
      excited: `<path d="M102 142q18 24 36 0z" fill="${ink}"/><path d="M110 150q10 8 20 0" fill="#f28b8b"/>`,
      worried: `<path d="M106 150q7-6 14 0q7 6 14 0" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
      low: `<ellipse cx="120" cy="150" rx="7" ry="9" fill="${ink}"/>`,
      thirsty: `<path d="M108 150h24" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`
    }[mood] || `<path d="M104 144q16 14 32 0" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    const armL = mood === 'excited' ? '<ellipse cx="52" cy="168" rx="17" ry="30" transform="rotate(35 52 168)"/>' : '<ellipse cx="60" cy="214" rx="17" ry="30" transform="rotate(18 60 214)"/>';
    const armR = (mood === 'excited' || mood === 'hello' || mood === 'ask')
      ? `<g class="${mood === 'hello' ? 'wave' : ''}"><ellipse cx="190" cy="168" rx="17" ry="30" transform="rotate(-35 190 168)"/></g>`
      : '<ellipse cx="180" cy="214" rx="17" ry="30" transform="rotate(-18 180 214)"/>';
    let extra = '';
    if (mood === 'worried') extra += drop(184, 66);
    if (mood === 'excited') extra += spark(28, 60) + spark(212, 52) + spark(222, 120);
    if (mood === 'thirsty') extra += `<g><path d="M196 196h30l-4 44h-22z" fill="#bfe6ff" stroke="#5a8fb8" stroke-width="3"/><path d="M200 212h22" stroke="#5a8fb8" stroke-width="3"/></g><text x="196" y="44" class="zz">z</text><text x="212" y="28" class="zz">z</text>`;
    if (mood === 'low') {
      extra += `<g class="spot shake" data-k="shake"><path d="M22 190q-10 18 0 36M10 184q-12 24 0 48M218 190q10 18 0 36M230 184q12 24 0 48" stroke="#8a7fd1" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="0" y="176" width="40" height="64" fill="transparent"/><rect x="200" y="176" width="40" height="64" fill="transparent"/></g>`;
      extra += `<g class="spot sweat" data-k="sweat">${drop(186, 64)}<rect x="170" y="44" width="34" height="44" fill="transparent"/></g>`;
      extra += `<g class="spot dizzy" data-k="dizzy">${star(84, 22)}${star(120, 12)}${star(156, 22)}<rect x="64" y="0" width="112" height="40" fill="transparent"/></g>`;
    }
    return `<svg viewBox="0 0 240 270" class="bear m-${mood}${hot ? ' hot' : ''}" role="img" aria-label="곰돌이">
      <g class="body-wrap">
        <g fill="var(--honey)">${armL}</g>
        <ellipse cx="120" cy="222" rx="70" ry="46" fill="var(--honey)"/>
        <ellipse cx="120" cy="228" rx="42" ry="30" fill="var(--cream)"/>
        <g fill="var(--honey)">${armR}</g>
        <circle cx="62" cy="52" r="28" fill="var(--honey)"/><circle cx="178" cy="52" r="28" fill="var(--honey)"/>
        <circle cx="62" cy="52" r="14" fill="var(--honey-d)"/><circle cx="178" cy="52" r="14" fill="var(--honey-d)"/>
        <path d="M58 168q62 30 124 0l-6 18q-56 24-112 0z" fill="var(--scarf)"/>
        <ellipse cx="120" cy="108" rx="86" ry="74" fill="var(--honey)"/>
        <ellipse cx="120" cy="138" rx="38" ry="27" fill="var(--cream)"/>
        <ellipse cx="120" cy="126" rx="11" ry="8" fill="${ink}"/>
        <ellipse cx="70" cy="134" rx="13" ry="8" fill="#f4a1a1" opacity=".8"/><ellipse cx="170" cy="134" rx="13" ry="8" fill="#f4a1a1" opacity=".8"/>
        ${brows}${eyes}${mouth}
      </g>${extra}</svg>`;
  }
  const drop = (x, y) => `<path d="M${x} ${y}q-11 16 0 22q11-6 0-22z" fill="#8fd0ff" stroke="#4b97c9" stroke-width="2"/>`;
  const spark = (x, y) => `<path d="M${x} ${y - 10}l3 7l7 3l-7 3l-3 7l-3-7l-7-3l7-3z" fill="#ffd34d"/>`;
  const star = (x, y) => `<path d="M${x} ${y - 9}l3 6l7 1l-5 5l1 7l-6-3l-6 3l1-7l-5-5l7-1z" fill="#ffcf3f" stroke="#d9a400" stroke-width="1.5"/>`;

  const frame = (cls, label, body) =>
    `<svg viewBox="0 0 400 300" class="scene ${cls}" role="img" aria-label="${label}"><rect width="400" height="300" rx="24" fill="var(--scene)"/>${body}</svg>`;
  const T = (x, y, s, size = 17, anchor = 'middle', cls = 'lbl') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" class="${cls}">${s}</text>`;

  const keyIcon = (x, y) => `<g><circle cx="${x}" cy="${y}" r="12" fill="none" stroke="#e5a800" stroke-width="7"/><rect x="${x + 11}" y="${y - 3}" width="42" height="7" rx="3" fill="#e5a800"/><rect x="${x + 40}" y="${y + 3}" width="6" height="10" rx="2" fill="#e5a800"/><rect x="${x + 48}" y="${y + 3}" width="5" height="7" rx="2" fill="#e5a800"/></g>`;

  function food() {
    return frame('food', '음식이 몸속 길로 당을 보내는 그림',
      `<ellipse cx="200" cy="104" rx="178" ry="44" fill="var(--plate)"/>
      <g class="dish" data-i="0"><path d="M58 96h64a32 28 0 0 1-64 0z" fill="#e8836a"/><ellipse cx="90" cy="94" rx="30" ry="15" fill="#fff" stroke="#e6d9c6" stroke-width="2"/>${T(90, 166, '밥')}<rect x="50" y="60" width="80" height="115" fill="transparent"/></g>
      <g class="dish" data-i="1"><rect x="174" y="72" width="52" height="15" rx="7" fill="#f7c6d4"/><rect x="174" y="89" width="52" height="15" rx="7" fill="#fff" stroke="#e6d9c6" stroke-width="2"/><rect x="174" y="106" width="52" height="15" rx="7" fill="#a6d98c"/>${T(200, 166, '떡')}<rect x="160" y="60" width="80" height="115" fill="transparent"/></g>
      <g class="dish" data-i="2"><circle cx="294" cy="98" r="19" fill="#2e3b2b"/><circle cx="294" cy="98" r="13" fill="#fff"/><circle cx="294" cy="98" r="6" fill="#f2a33a"/><circle cx="330" cy="98" r="19" fill="#2e3b2b"/><circle cx="330" cy="98" r="13" fill="#fff"/><circle cx="330" cy="98" r="6" fill="#7cc26a"/>${T(312, 166, '김밥')}<rect x="268" y="60" width="88" height="115" fill="transparent"/></g>
      <rect x="20" y="206" width="360" height="48" rx="24" class="tube"/>
      ${T(200, 284, '몸속 길 (혈관)', 15, 'middle', 'lbl soft')}
      <circle cx="318" cy="30" r="7" class="sugar-dot"/>${T(332, 36, '= 당', 15, 'start', 'lbl soft')}
      <g class="layer"></g>`);
  }

  function key(variant) {
    const source = variant === 'outside'
      ? `<g><rect x="34" y="26" width="64" height="48" rx="10" fill="#bfe6ff" stroke="#5a8fb8" stroke-width="3"/><path d="M34 42h64M66 26v48" stroke="#5a8fb8" stroke-width="3"/></g>${T(66, 98, '밖에서 넣어 주는 인슐린', 14, 'start', 'lbl soft')}`
      : `<g><rect x="28" y="30" width="54" height="40" rx="8" fill="var(--fac)"/><path d="M28 30l27-18l27 18z" fill="var(--fac-d)"/></g>${T(55, 92, '췌장', 14, 'middle', 'lbl soft')}`;
    return frame('keyscene', variant === 'outside' ? '밖에서 온 인슐린 열쇠가 세포 문을 여는 그림' : '인슐린 열쇠가 세포 문을 여는 그림',
      `${source}
      <circle cx="275" cy="170" r="98" class="cell"/>
      <circle cx="275" cy="170" r="98" class="glow"/>
      ${T(300, 140, '세포', 20)}
      ${T(300, 200, '에너지!', 20, 'middle', 'lbl energy')}
      <rect x="168" y="140" width="24" height="62" rx="6" class="door"/>
      <g class="wait">${[0, 1, 2, 3].map(i => `<circle cx="${70 + i * 22}" cy="${162 + (i % 2) * 18}" r="8" class="sugar-dot" style="transition-delay:${1.3 + i * 0.12}s"/>`).join('')}</g>
      ${T(105, 222, '당', 15, 'middle', 'lbl soft wait-lbl')}
      <g class="key">${keyIcon(variant === 'outside' ? 118 : 120, 56)}</g>
      ${T(variant === 'outside' ? 150 : 150, 36, '인슐린 열쇠', 14, 'middle', 'lbl soft key-lbl')}`);
  }

  function factory() {
    const guard = (x, y) => `<g><circle cx="${x}" cy="${y}" r="17" fill="#9cc3ff"/><circle cx="${x - 6}" cy="${y - 3}" r="2.8" fill="${ink}"/><circle cx="${x + 6}" cy="${y - 3}" r="2.8" fill="${ink}"/><path d="M${x - 5} ${y + 6}q5 4 10 0" stroke="${ink}" stroke-width="2" fill="none"/><path d="M${x - 24} ${y - 8}h12v14q-6 6-12 0z" fill="#e0ecff" stroke="#6f97d6" stroke-width="2"/><text x="${x}" y="${y - 24}" class="q" text-anchor="middle" font-size="18">?</text></g>`;
    return frame('factory', '췌장 공장과 몸 지킴이 그림',
      `<path d="M50 132l85-46l85 46z" fill="var(--fac-d)"/><rect x="172" y="74" width="20" height="44" fill="var(--fac-d)"/>
      <rect x="60" y="130" width="150" height="112" rx="10" fill="var(--fac)"/>
      <rect x="76" y="150" width="28" height="24" rx="4" class="win"/><rect x="121" y="150" width="28" height="24" rx="4" class="win"/><rect x="166" y="150" width="28" height="24" rx="4" class="win"/>
      <rect x="118" y="198" width="34" height="44" rx="6" fill="var(--fac-d)"/>
      ${T(135, 270, '췌장 공장', 17)}
      <g class="pkeys"><g class="pk" style="animation-delay:0s">${keyIcon(236, 112)}</g><g class="pk" style="animation-delay:.4s">${keyIcon(250, 146)}</g><g class="pk" style="animation-delay:.8s">${keyIcon(236, 176)}</g></g>
      ${T(272, 86, '인슐린 열쇠', 14, 'middle', 'lbl soft')}
      <g class="guards">${guard(318, 226)}${guard(358, 214)}${guard(352, 254)}</g>
      ${T(340, 292, '몸 지킴이', 14, 'middle', 'lbl soft')}`);
  }

  function weather() {
    return frame('weather s-sunny', '맑았다 흐렸다 하는 하늘',
      `<rect width="400" height="300" rx="24" class="sky"/>
      <circle cx="120" cy="100" r="42" class="sun"/>
      <g class="cloud"><ellipse cx="236" cy="104" rx="62" ry="34" fill="#fff"/><ellipse cx="196" cy="116" rx="40" ry="26" fill="#fff"/><ellipse cx="284" cy="118" rx="38" ry="24" fill="#fff"/></g>
      <path d="M0 232q100-40 200 0t200 0v44a24 24 0 0 1-24 24h-352a24 24 0 0 1-24-24z" fill="#8fd08a"/>
      <rect x="70" y="196" width="46" height="40" rx="4" fill="#ffb37b"/><path d="M62 200l31-24l31 24z" fill="#e8836a"/>
      <rect x="282" y="190" width="54" height="46" rx="4" fill="#ffd982"/><path d="M274 194l35-26l35 26z" fill="#e8836a"/>
      <text x="200" y="40" text-anchor="middle" font-size="18" class="lbl wx">맑음</text>`);
  }

  function balloon() {
    return frame('balloonscene', '혈당 풍선이 오르내리는 그림',
      `<path d="M30 70h340M30 150h340M30 230h340" stroke="var(--grid)" stroke-width="2" stroke-dasharray="6 8"/>
      <g class="balloon"><path d="M200 196q-6 30 0 60" stroke="var(--lbl)" stroke-width="2" fill="none"/><ellipse cx="200" cy="146" rx="42" ry="50" fill="#ff7a59"/><path d="M194 194h12l-6 8z" fill="#ff7a59"/><ellipse cx="186" cy="128" rx="9" ry="14" fill="#fff" opacity=".45"/><text x="200" y="153" text-anchor="middle" font-size="19" fill="#fff" class="bl-txt">혈당</text></g>
      <text x="336" y="152" text-anchor="middle" font-size="20" class="lbl cap"></text>`);
  }

  function place(p) {
    const art = {
      class: `<rect x="90" y="50" width="220" height="110" rx="10" fill="#3f6b55"/><path d="M110 80h90M110 104h130" stroke="#e8f5ec" stroke-width="5" stroke-linecap="round"/><rect x="120" y="190" width="160" height="16" rx="6" fill="#d39a62"/><rect x="134" y="206" width="10" height="44" fill="#b07a46"/><rect x="256" y="206" width="10" height="44" fill="#b07a46"/>`,
      yard: `<circle cx="330" cy="60" r="30" class="sun"/><path d="M80 250v-130h20v130M80 120h60l130 130" stroke="#ff7a59" stroke-width="12" fill="none" stroke-linejoin="round"/><path d="M0 250h400v26a24 24 0 0 1-24 24h-352a24 24 0 0 1-24-24z" fill="#c9a36b"/>`,
      lunch: `<rect x="80" y="90" width="240" height="140" rx="20" fill="#cfd8e3"/><rect x="100" y="110" width="90" height="50" rx="12" fill="#fff"/><rect x="210" y="110" width="90" height="50" rx="12" fill="#fff"/><circle cx="150" cy="196" r="24" fill="#fff"/><circle cx="250" cy="196" r="24" fill="#fff"/><ellipse cx="145" cy="135" rx="30" ry="12" fill="#a6d98c"/><ellipse cx="255" cy="135" rx="30" ry="12" fill="#f2a33a"/><ellipse cx="150" cy="194" rx="16" ry="9" fill="#f5f5f5"/>`
    }[p.place];
    return frame('place', p.name, `${art}${T(200, 286, p.name, 20, 'middle', 'lbl strong')}`);
  }

  function sticker(kind, name) {
    const icon = kind === 'key'
      ? `<g transform="translate(-6 0) scale(1.9)">${keyIcon(30, 60)}</g>`
      : `<path d="M100 72q-60 0-66 52h132q-6-52-66-52z" fill="#ff7a59"/><path d="M34 124q11-10 22 0q11-10 22 0q11-10 22 0q11-10 22 0q11-10 22 0q11-10 22 0" fill="none" stroke="#ff7a59" stroke-width="4"/><path d="M100 124v52q0 12 12 12q12 0 12-12" stroke="var(--bear-ink)" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 200 230" class="sticker" role="img" aria-label="${name}"><circle cx="100" cy="112" r="92" fill="var(--sticker)" stroke="#ffcf3f" stroke-width="8" stroke-dasharray="14 8"/>${icon}<text x="100" y="226" text-anchor="middle" font-size="18" class="lbl strong">${name}</text></svg>`;
  }

  return { bear, food, key, factory, weather, balloon, place, sticker };
})();
