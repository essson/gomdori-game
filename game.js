{
  const G = window.GAME, A = window.ART;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // 기기에만 저장 (서버로 보내지 않음)
  const store = {
    get(k, d) { try { const v = localStorage.getItem('gomdori.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('gomdori.' + k, JSON.stringify(v)); } catch (e) { } }
  };
  const S = {
    name: store.get('bearName', '곰돌이'),
    progress: store.get('progress', {}),
    stickers: store.get('stickers', []),
    settings: store.get('settings', { voice: false })
  };
  const save = () => { store.set('bearName', S.name); store.set('progress', S.progress); store.set('stickers', S.stickers); store.set('settings', S.settings); };

  // 받침에 맞는 조사
  const batchim = s => { const c = s.charCodeAt(s.length - 1); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 !== 0; };
  const JOSA = { '이야': ['이야', '야'], '이': ['이', '가'], '은': ['은', '는'], '을': ['을', '를'], '와': ['과', '와'] };
  const fill = t => t.replace(/\{이름(?::([^}]+))?\}/g, (_, j) => S.name + (j ? JOSA[j][batchim(S.name) ? 0 : 1] : ''));

  const speak = text => {
    if (!S.settings.voice) return;
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'ko-KR'; u.rate = 0.95; speechSynthesis.speak(u); } catch (e) { }
  };

  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const app = $('#app');
  let cur = null; // {stage, idx}

  /* ---------- 홈 ---------- */
  function home() {
    clearTimers(); cur = null;
    try { speechSynthesis.cancel(); } catch (e) { }
    const cards = G.stages.map((st, i) => {
      const done = S.stickers.includes(st.id);
      const locked = i > 0 && !S.stickers.includes(G.stages[i - 1].id);
      const at = S.progress[st.id] || 0;
      const label = locked ? '1단계를 마치면 열려요' : done ? '다시 하기' : at > 0 ? `이어서 하기 (${at + 1}/${st.screens.length})` : '시작하기';
      return `<article class="stage${locked ? ' locked' : ''}">
        <p class="num">${i + 1}단계</p><h2>${esc(st.short)}</h2>
        <button class="go" data-stage="${i}" ${locked ? 'disabled' : ''}>${label}</button>
        ${done ? '<p class="got">스티커 받았어요</p>' : ''}</article>`;
    }).join('');
    const book = G.stages.map(st => S.stickers.includes(st.id)
      ? `<button class="slot full" data-learn="${st.id}" aria-label="${esc(st.sticker.name)}: 배운 것 보기">${A.sticker(st.sticker.kind, esc(st.sticker.name))}</button>`
      : `<div class="slot empty"><span>${G.stages.indexOf(st) + 1}단계를 마치면 생겨요</span></div>`).join('');
    app.innerHTML = `
      <section class="hero">
        <div class="hero-art">${A.bear('hello')}</div>
        <div class="hero-text">
          <h1>${esc(S.name)}${batchim(S.name) ? '과' : '와'} 함께</h1>
          <p class="lead">1형 당뇨를 처음 만난 친구에게, 곰 친구가 들려주는 이야기</p>
          <div class="stages">${cards}</div>
        </div>
      </section>
      <section class="book">
        <h2>스티커북</h2>
        <p class="hint">스티커를 누르면 그 단계에서 배운 걸 다시 볼 수 있어요.</p>
        <div class="slots">${book}</div>
        <p class="learned" id="learned" aria-live="polite"></p>
      </section>
      <footer class="note">
        <p>시제품입니다. 게임 속 의학 내용은 학회·병원 교육자료로 확인 중인 초안이에요. 이 게임은 의료진의 안내를 대신하지 않아요.</p>
        <p>이 게임은 어떤 정보도 밖으로 보내지 않아요. 진행 상황은 이 기기에만 저장돼요. <button class="link" id="reset">처음부터 다시 (기록 지우기)</button></p>
      </footer>`;
    app.querySelectorAll('[data-stage]').forEach(b => b.onclick = () => play(+b.dataset.stage, S.stickers.includes(G.stages[+b.dataset.stage].id) ? 0 : (S.progress[G.stages[+b.dataset.stage].id] || 0)));
    app.querySelectorAll('[data-learn]').forEach(b => b.onclick = () => { const st = G.stages.find(s => s.id === b.dataset.learn); $('#learned').textContent = fill(st.sticker.learned); speak(fill(st.sticker.learned)); });
    $('#reset').onclick = () => {
      const box = $('#reset').parentNode;
      box.innerHTML = '정말 지울까요? <button class="link" id="yes">네, 지워요</button> <button class="link" id="no">아니요</button>';
      $('#yes').onclick = () => { S.name = '곰돌이'; S.progress = {}; S.stickers = []; save(); home(); };
      $('#no').onclick = home;
    };
    setTop();
    window.scrollTo(0, 0);
  }

  /* ---------- 상단바 ---------- */
  function setTop() {
    const st = cur && G.stages[cur.stage];
    $('#top').innerHTML = `
      ${cur ? '<button class="ghost" id="homeBtn">처음 화면</button>' : '<span class="brand">곰돌이와 함께</span>'}
      ${st ? `<div class="dots" aria-label="${st.screens.length}개 중 ${cur.idx + 1}번째 화면">${st.screens.map((_, i) => `<i class="${i < cur.idx ? 'past' : i === cur.idx ? 'now' : ''}"></i>`).join('')}</div>` : '<span></span>'}
      <button class="ghost" id="voiceBtn" aria-pressed="${S.settings.voice}">읽어주기 ${S.settings.voice ? '켬' : '끔'}</button>`;
    if (cur) $('#homeBtn').onclick = home;
    $('#voiceBtn').onclick = () => { S.settings.voice = !S.settings.voice; save(); setTop(); if (!S.settings.voice) { try { speechSynthesis.cancel(); } catch (e) { } } else if (cur) speak($('#bubble').textContent); };
  }

  /* ---------- 플레이 ---------- */
  function play(stage, idx) {
    cur = { stage, idx };
    app.innerHTML = `<section class="play">
      <div class="art" id="art"></div>
      <div class="side"><div class="bubble" id="bubble" aria-live="polite"></div><div class="actions" id="actions"></div></div>
    </section>`;
    show();
  }

  function show() {
    clearTimers();
    const st = G.stages[cur.stage], scr = st.screens[cur.idx];
    if (cur.idx < st.screens.length - 1) { S.progress[st.id] = cur.idx; save(); }
    setTop();
    $('#bubble').classList.remove('star');
    (KIND[scr.kind] || KIND.talk)(scr, st);
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }
  const next = () => { cur.idx++; show(); };

  const art = html => { $('#art').innerHTML = html; return $('#art svg'); };
  const say = lines => {
    const ls = (Array.isArray(lines) ? lines : [lines]).map(fill);
    $('#bubble').innerHTML = ls.map(l => `<p>${esc(l)}</p>`).join('');
    $('#bubble').classList.remove('pop'); void $('#bubble').offsetWidth; $('#bubble').classList.add('pop');
    speak(ls.join(' '));
  };
  // buttons: [{label, fn, cls, disabled, id}]
  const actions = list => {
    const box = $('#actions'); box.innerHTML = '';
    list.forEach(b => {
      const el = document.createElement('button');
      el.textContent = fill(b.label); el.className = b.cls || 'opt';
      if (b.id) el.id = b.id;
      if (b.disabled) el.disabled = true;
      el.onclick = () => b.fn(el);
      box.appendChild(el);
    });
    return box;
  };
  const nextBtn = (label = '다음') => actions([{ label, fn: next, cls: 'go' }]);

  const KIND = {
    talk(s) { art(A.bear(s.mood)); say(s.lines); nextBtn(); },

    name(s) {
      art(A.bear(s.mood)); say([...s.lines, s.ask]);
      const box = $('#actions');
      box.innerHTML = `<form class="nameform"><label for="bn">곰 친구 이름</label><div class="row"><input id="bn" maxlength="8" autocomplete="off" value=""><button class="go">이 이름으로!</button></div></form><button class="opt" id="keep">그냥 곰돌이가 좋아</button>`;
      $('#bn').value = S.name;
      const done = n => { S.name = (n || '').trim().slice(0, 8) || '곰돌이'; save(); art(A.bear('excited')); say(s.reply); nextBtn(); };
      $('.nameform').onsubmit = e => { e.preventDefault(); done($('#bn').value); };
      $('#keep').onclick = () => done('곰돌이');
    },

    feel(s) {
      art(A.bear(s.mood)); say(s.lines);
      actions(s.options.map(o => ({ label: o.label, fn: () => { art(A.bear('relieved')); say(o.reply); nextBtn(); } })));
    },

    body(s) {
      const svg = art(A.body(s.mode)); say(s.lines);
      const NS = 'http://www.w3.org/2000/svg', layer = $('.layer', svg), slot = $('.bearslot', svg);
      const mk = (html, x, y) => { const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'mover'); g.innerHTML = html; g.style.transform = `translate(${x}px,${y}px)`; layer.appendChild(g); void g.getBoundingClientRect(); return g; };
      const move = (g, x, y, d = 0) => later(() => { g.style.transform = `translate(${x}px,${y}px)`; }, d);
      const batt = lv => { $('.batt-fill', svg).style.transform = `scaleY(${lv})`; };
      const mood = m => { slot.innerHTML = A.nestBear(m); };
      const BALL = '<circle r="9" class="power"/>';
      const BELLY = [[183, 212], [195, 204], [207, 212], [183, 226], [195, 234], [207, 226]];
      const SPOTS = [[147, 76], [243, 76], [145, 211], [245, 211], [172, 250], [218, 250]];
      const PILE = [...BELLY, [158, 238], [232, 238], [150, 200], [240, 200], [172, 262], [218, 262]];
      const balls = [];
      const preset = (pts, float) => pts.forEach(([x, y]) => { const b = mk(BALL, x, y); if (float) b.firstChild.classList.add('drift'); balls.push(b); });
      const deliver = (fx, fy) => {
        $('#actions').innerHTML = '';
        const hs = [0, 1, 2].map(i => mk(A.helper(), fx + (i - 1) * 22, fy));
        hs.forEach((h, i) => move(h, 180 + i * 15, 196, 80 + i * 150));
        later(() => {
          balls.forEach((b, i) => { const [x, y] = SPOTS[i % 6], o = i >= 6 ? 8 : 0; b.firstChild.classList.remove('drift'); move(b, x + o, y - o, i * 70); later(() => b.classList.add('lit'), 700 + i * 70); });
          hs.forEach((h, i) => { const [x, y] = SPOTS[i * 2 + 1]; move(h, x, y + 22, i * 90); });
        }, reduce ? 50 : 1200);
        later(() => { hs.forEach(h => h.classList.add('gone')); batt(1); mood('excited'); }, reduce ? 100 : 2500);
        later(() => { say(s.done); nextBtn(); }, reduce ? 150 : 3000);
      };
      if (s.mode === 'eat') {
        const ys = [74, 155, 232];
        const tap = i => {
          const d = $(`.dish[data-i="${i}"]`, svg); if (d.classList.contains('tapped')) return;
          d.classList.add('tapped');
          for (let k = 0; k < 2; k++) { const n = balls.length; const b = mk(BALL, 46, ys[i]); balls.push(b); move(b, ...BELLY[n], 40 + k * 140); }
          const btn = $('#food-' + i); if (btn) { btn.classList.add('seen'); btn.disabled = true; }
          if (balls.length === 2) later(() => { say(s.done); $('#goFood').disabled = false; }, 900);
        };
        svg.querySelectorAll('.dish').forEach(d => d.onclick = () => tap(+d.dataset.i));
        actions([...s.foods.map((f, i) => ({ label: f, id: 'food-' + i, fn: () => tap(i), cls: 'opt chip' })), { label: '다음', fn: next, cls: 'go', disabled: true, id: 'goFood' }]);
      } else if (s.mode === 'deliver') {
        preset(BELLY);
        actions([{ label: s.button, cls: 'go', fn: () => deliver(48, 236) }]);
      } else if (s.mode === 'missing') {
        preset(BELLY);
        actions([{ label: s.button, cls: 'go', fn: () => {
          $('#actions').innerHTML = '';
          $('.pancreas', svg).classList.add('dim');
          PILE.slice(6).forEach(([x, y], i) => { const b = mk(BALL, 195, 300); b.firstChild.classList.add('drift'); balls.push(b); move(b, x, y, 200 + i * 160); });
          balls.forEach(b => b.firstChild.classList.add('drift'));
          later(() => { batt(0.06); mood('thirsty'); }, reduce ? 50 : 1000);
          later(() => { say(s.done); nextBtn(); }, reduce ? 100 : 1800);
        } }]);
      } else {
        preset(PILE, true);
        actions([{ label: s.button, cls: 'go', fn: () => deliver(195, -30) }]);
      }
    },

    fault(s) {
      art(A.bear(s.mood)); say(s.lines);
      $('#bubble').classList.add('star');
      $('#actions').innerHTML = '<p class="wait">천천히 읽어 봐.</p>';
      later(() => { $('#bubble').classList.add('star'); actions([{ label: s.button, fn: next, cls: 'go' }]); }, 3000);
    },

    quiz(s) {
      let qi = 0;
      const ask = () => {
        const q = s.questions[qi];
        art(A.bear('ask')); say([`문제 ${qi + 1}. ${q.q}`]);
        actions(q.options.map((o, i) => ({ label: o, cls: 'opt answer', fn: el => {
          if (i === q.answer) {
            art(A.bear('excited'));
            say([G.praise[qi % G.praise.length], q.recap]);
            const last = qi === s.questions.length - 1;
            actions([{ label: last ? '다 풀었어!' : '다음 문제', cls: 'go', fn: () => { if (last) next(); else { qi++; ask(); } } }]);
          } else {
            el.classList.add('tried'); el.disabled = true;
            art(A.bear('happy'));
            say([q.wrong || G.retry, q.recap, '다시 골라 볼래?']);
          }
        } })));
      };
      ask();
    },

    sticker(s, st) {
      const svg = art(A.sticker(st.sticker.kind, esc(st.sticker.name)));
      svg.classList.add('stamp');
      say([...s.lines, `${st.sticker.name}를 받았어!`]);
      actions([{ label: '스티커북에 붙이기', cls: 'go', fn: () => {
        if (!S.stickers.includes(st.id)) S.stickers.push(st.id);
        S.progress[st.id] = 0; save(); home();
      } }]);
    },

    weather(s) {
      const svg = art(A.weather()); say(s.lines);
      const seq = [['s-sunny', '맑음'], ['s-cloudy', '흐림'], ['s-sunny', '맑음'], ['s-cloudy', '조금 흐림']];
      let i = 0;
      const tick = () => {
        i = (i + 1) % seq.length;
        svg.classList.remove('s-sunny', 's-cloudy'); svg.classList.add(seq[i][0]);
        $('.wx', svg).textContent = seq[i][1];
        later(tick, 1800);
      };
      if (!reduce) later(tick, 1800);
      nextBtn();
    },

    why(s) {
      const svg = art(A.balloon()); say(s.lines);
      let lv = 0; const seen = new Set();
      const set = c => {
        lv = Math.max(-2, Math.min(2, lv + c.dir));
        $('.balloon', svg).style.transform = `translateY(${-lv * 36}px)`;
        $('.cap', svg).textContent = c.dir > 0 ? '올라가요 ↑' : '내려가요 ↓';
        seen.add(c.label);
        say(seen.size === s.cards.length ? [c.say, ...s.done] : [c.say]);
        if (seen.size === s.cards.length) $('#goWhy').disabled = false;
      };
      actions([...s.cards.map(c => ({ label: c.label, cls: 'opt chip', fn: el => { el.classList.add('seen'); set(c); } })), { label: '다음', fn: next, cls: 'go', disabled: true, id: 'goWhy' }]);
    },

    choose(s) {
      art(A.bear(s.mood)); say(s.lines);
      actions(s.options.map(o => ({ label: o.label, fn: () => { art(A.bear(o.mood)); say(o.reply); nextBtn(); } })));
    },

    signals(s) {
      const svg = art(A.bear('low', true)); say(s.lines);
      const found = new Set();
      const find = k => {
        if (found.has(k)) return; found.add(k);
        $('.spot.' + k, svg).classList.add('found');
        const b = $(`#sig-${k}`); if (b) { b.classList.add('seen'); b.disabled = true; }
        if (found.size === s.signals.length) { say(s.done); $('#goSig').disabled = false; }
        else say([`찾았다! ${s.signals.find(x => x.key === k).label}. 이제 ${s.signals.length - found.size}개 남았어.`]);
      };
      svg.querySelectorAll('.spot').forEach(g => g.onclick = () => find(g.dataset.k));
      actions([...s.signals.map(x => ({ label: x.label, cls: 'opt chip', id: 'sig-' + x.key, fn: () => find(x.key) })), { label: '다음', fn: next, cls: 'go', disabled: true, id: 'goSig' }]);
    },

    tell(s) {
      art(A.bear('ask')); say(s.lines);
      let si = 0;
      const round = () => {
        const sc = s.scenes[si];
        art(A.place(sc)); say([sc.q]);
        actions(sc.options.map((o, i) => ({ label: o, cls: 'opt answer', fn: el => {
          if (i === sc.answer) {
            const last = si === s.scenes.length - 1;
            say(last ? [s.right, ...s.done] : [s.right]);
            actions([{ label: last ? '다음' : '다음 장소', cls: 'go', fn: () => { if (last) next(); else { si++; round(); } } }]);
          } else { el.classList.add('tried'); el.disabled = true; say([s.wrong, '다시 골라 볼래?']); }
        } })));
      };
      actions([{ label: '연습 시작', cls: 'go', fn: round }]);
    },

    recover(s) {
      art(A.bear('low')); say(s.lines);
      actions([{ label: s.button, cls: 'go', fn: () => { art(A.bear('ok')); say(s.done); nextBtn(); } }]);
    }
  };

  home();
}
