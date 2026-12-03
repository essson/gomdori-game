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


  // 곰돌이 몸 장면: 힘 구슬과 인슐린 도우미. 좌표는 장면(400x300) 기준.
  const P = { belly: [195, 222] };
  function nestBear(mood) {
    return bear(mood).replace('<svg viewBox="0 0 240 270"', '<svg x="95" y="25" width="200" height="240" viewBox="0 0 240 270"');
  }
  function body(mode) {
    const foods = mode === 'eat' ? `
      <g class="dish" data-i="0"><path d="M24 74h44a22 19 0 0 1-44 0z" fill="#e8836a"/><ellipse cx="46" cy="73" rx="21" ry="10" fill="#fff" stroke="#e6d9c6" stroke-width="2"/>${T(46, 112, '밥', 15)}<rect x="14" y="50" width="64" height="70" fill="transparent"/></g>
      <g class="dish" data-i="1"><rect x="26" y="138" width="40" height="11" rx="5" fill="#f7c6d4"/><rect x="26" y="151" width="40" height="11" rx="5" fill="#fff" stroke="#e6d9c6" stroke-width="2"/><rect x="26" y="164" width="40" height="11" rx="5" fill="#a6d98c"/>${T(46, 196, '떡', 15)}<rect x="14" y="128" width="64" height="76" fill="transparent"/></g>
      <g class="dish" data-i="2"><circle cx="34" cy="232" r="13" fill="#2e3b2b"/><circle cx="34" cy="232" r="8" fill="#fff"/><circle cx="34" cy="232" r="4" fill="#f2a33a"/><circle cx="60" cy="232" r="13" fill="#2e3b2b"/><circle cx="60" cy="232" r="8" fill="#fff"/><circle cx="60" cy="232" r="4" fill="#7cc26a"/>${T(47, 268, '김밥', 15)}<rect x="14" y="212" width="66" height="66" fill="transparent"/></g>` : '';
    const source = (mode === 'deliver' || mode === 'missing') ? `
      <g class="pancreas"><ellipse cx="48" cy="236" rx="34" ry="16" fill="var(--fac)" stroke="var(--fac-d)" stroke-width="3"/>${T(48, 274, '췌장', 15)}<text x="48" y="208" text-anchor="middle" font-size="20" class="q">?</text></g>` : '';
    const top = mode === 'outside' ? T(195, 24, '밖에서 넣어 주는 인슐린 도우미', 15, 'middle', 'lbl soft') : `<circle cx="150" cy="18" r="8" class="power"/>${T(164, 24, '= 힘 구슬', 15, 'start', 'lbl soft')}`;
    return frame('bodyscene', '곰돌이 몸속의 힘 구슬과 인슐린 도우미',
      `<g class="bearslot">${nestBear(mode === 'outside' ? 'thirsty' : 'happy')}</g>
      ${foods}${source}${top}
      <g class="batt"><rect x="336" y="66" width="38" height="180" rx="12" fill="none" stroke="var(--lbl)" stroke-width="3"/><rect x="347" y="56" width="16" height="10" rx="3" fill="var(--lbl)"/><rect x="342" y="72" width="26" height="168" rx="8" class="batt-fill" style="transform:scaleY(${mode === 'outside' ? 0.06 : 0.15})"/>${T(355, 272, '힘', 17)}</g>
      <g class="layer"></g>`);
  }
  const helper = (scale = 1) => `<g transform="scale(${scale})"><circle r="14" fill="#5cc98a" stroke="#2f9a63" stroke-width="2.5"/><path d="M-12 -6q12-16 24 0z" fill="#2f9a63"/><circle cx="-5" cy="1" r="2.4" fill="${ink}"/><circle cx="5" cy="1" r="2.4" fill="${ink}"/><path d="M-4 7q4 3 8 0" stroke="${ink}" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;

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
    const icon = kind === 'helper'
      ? `<g transform="translate(100 112)">${helper(4)}</g><circle cx="150" cy="70" r="12" class="power"/><circle cx="48" cy="150" r="9" class="power"/>`
      : `<path d="M100 72q-60 0-66 52h132q-6-52-66-52z" fill="#ff7a59"/><path d="M34 124q11-10 22 0q11-10 22 0q11-10 22 0q11-10 22 0q11-10 22 0q11-10 22 0" fill="none" stroke="#ff7a59" stroke-width="4"/><path d="M100 124v52q0 12 12 12q12 0 12-12" stroke="var(--bear-ink)" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 200 230" class="sticker" role="img" aria-label="${name}"><circle cx="100" cy="112" r="92" fill="var(--sticker)" stroke="#ffcf3f" stroke-width="8" stroke-dasharray="14 8"/>${icon}<text x="100" y="226" text-anchor="middle" font-size="18" class="lbl strong">${name}</text></svg>`;
  }

  return { bear, body, nestBear, helper, weather, balloon, place, sticker };
})();
