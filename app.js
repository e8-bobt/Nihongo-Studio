// Logic ứng dụng eleventh8 Nihongo PWA
(function () {
  // 1. Đăng ký Service Worker cho PWA (tương thích GitHub Pages)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('SW registration skipped:', err);
      });
    });
  }

  // Nút cài đặt PWA (beforeinstallprompt)
  let deferredPrompt = null;
  const installBtn = document.getElementById('installBtn');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.classList.remove('hidden');
  });

  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.classList.add('hidden');
  });

  // 2. State & LocalStorage tiến độ
  const STORAGE_KEY = 'eleventh8_nihongo_mastered_v1';
  let masteredSet = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));

  function saveMastered() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...masteredSet]));
    document.getElementById('masteredCount').textContent = masteredSet.size;
  }
  saveMastered();

  // 3. Web Speech API phát âm tiếng Nhật
  function speakJP(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ja-JP';
    utter.rate = 0.92;
    const voices = window.speechSynthesis.getVoices();
    const jpVoice = voices.find((v) => v.lang && v.lang.toLowerCase().includes('ja'));
    if (jpVoice) utter.voice = jpVoice;
    window.speechSynthesis.speak(utter);
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }

  // 4. Điều hướng Tab chính
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    });
  });

  // 5. Render 3 bảng chữ cái
  let currentScript = 'hiragana';
  let currentKanaCat = 'seion';
  let activeModalItem = null;

  const alphabetContainer = document.getElementById('alphabetContainer');
  const kanaCategoryFilter = document.getElementById('kanaCategoryFilter');

  function renderAlphabets() {
    alphabetContainer.innerHTML = '';
    alphabetContainer.className = 'alphabet-grid';

    if (currentScript === 'hiragana' || currentScript === 'katakana') {
      kanaCategoryFilter.classList.remove('hidden');
      if (currentKanaCat === 'yoon') alphabetContainer.classList.add('yoon-grid');

      const items = NIHONGO_DATA[currentScript][currentKanaCat] || [];
      items.forEach((item) => {
        if (item.empty) {
          const empty = document.createElement('div');
          empty.className = 'char-card empty-slot';
          alphabetContainer.appendChild(empty);
          return;
        }
        const card = document.createElement('div');
        card.className = 'char-card' + (masteredSet.has(item.char) ? ' mastered' : '');
        card.innerHTML = `
          <div class="jp-glyph">${item.char}</div>
          <div class="romaji-label font-brand">${item.ro}</div>
          <div class="key-hint">Gõ: <span class="font-brand">${item.key}</span></div>
        `;
        card.addEventListener('click', () => {
          speakJP(item.char);
          openCharModal({
            char: item.char,
            badge: currentScript.toUpperCase(),
            title: `Phiên âm: ${item.ro}`,
            desc: `Cách gõ trên máy tính (Romaji): "${item.key}". Cách thao tác trên điện thoại 12 phím: ${item.flick}.`,
            meta: `Nhóm: ${currentKanaCat === 'seion' ? 'Thanh âm (Seion)' : currentKanaCat === 'dakuon' ? 'Biến âm (Dakuon)' : 'Âm ghép (Yōon)'}`,
            speakText: item.char
          });
        });
        alphabetContainer.appendChild(card);
      });
    }
  }

  document.querySelectorAll('.script-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.script-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentScript = btn.dataset.script;
      renderAlphabets();
    });
  });

  document.querySelectorAll('#kanaCategoryFilter .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#kanaCategoryFilter .pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentKanaCat = btn.dataset.cat;
      renderAlphabets();
    });
  });

  document.getElementById('kanjiSearchInput').addEventListener('input', (e) => {
    kanjiQuery = e.target.value;
    renderKanji();
  });

  // Modal xử lý
  const charModal = document.getElementById('charModal');
  const modalMasterBtn = document.getElementById('modalMasterBtn');

  function updateMasterBtnLabel() {
    if (!activeModalItem) return;
    const isDone = masteredSet.has(activeModalItem.char);
    modalMasterBtn.textContent = isDone ? '✕ Bỏ đánh dấu thuộc' : '✓ Đánh dấu đã thuộc';
  }

  function openCharModal(info) {
    activeModalItem = info;
    document.getElementById('modalChar').textContent = info.char;
    document.getElementById('modalBadge').textContent = info.badge;
    document.getElementById('modalTitle').textContent = info.title;
    document.getElementById('modalDesc').textContent = info.desc;
    document.getElementById('modalMeta').textContent = info.meta;
    updateMasterBtnLabel();
    charModal.classList.remove('hidden');
  }

  document.getElementById('closeModalBtn').addEventListener('click', () => {
    charModal.classList.add('hidden');
  });
  charModal.addEventListener('click', (e) => {
    if (e.target === charModal) charModal.classList.add('hidden');
  });

  document.getElementById('modalSpeakBtn').addEventListener('click', () => {
    if (activeModalItem) speakJP(activeModalItem.speakText);
  });

  modalMasterBtn.addEventListener('click', () => {
    if (!activeModalItem) return;
    if (masteredSet.has(activeModalItem.char)) {
      masteredSet.delete(activeModalItem.char);
    } else {
      masteredSet.add(activeModalItem.char);
    }
    saveMastered();
    updateMasterBtnLabel();
    renderAlphabets();
    renderKanji();
  });

  // 5b. Kanji (section riêng) & Từ vựng
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').normalize('NFC');
  const kanaOf = (ex) => { const m = ex.match(/\(([^\s)]+)\s*-/); return m ? m[1] : ex.split('(')[0].trim(); };
  // <romaji>
  const ROMA = (() => {
    const m = {};
    ['hiragana', 'katakana'].forEach((s) => ['seion', 'dakuon', 'yoon'].forEach((c) => NIHONGO_DATA[s][c].forEach((x) => { if (!x.empty) m[x.char] = x.ro.split(' ')[0]; })));
    m['を'] = 'o'; m['ヲ'] = 'o'; m['ん'] = 'n'; m['ン'] = 'n';
    return m;
  })();
  function toRomaji(kana) {
    let out = '', i = 0, gem = false;
    while (i < kana.length) {
      const one = kana[i], two = kana.substr(i, 2);
      if (one === 'っ' || one === 'ッ') { gem = true; i += 1; continue; }
      if (one === 'ー') { out += out.slice(-1); i += 1; continue; }
      let r, len = 1;
      if (two.length === 2 && ROMA[two]) { r = ROMA[two]; len = 2; } else if (ROMA[one]) { r = ROMA[one]; } else { out += one; i += 1; continue; }
      if (gem) { r = (r.startsWith('ch') ? 't' : r[0]) + r; gem = false; }
      if (r === 'n' && /^[aiueoy]/.test(ROMA[kana[i + len]] || '')) r = "n'";
      out += r; i += len;
    }
    return out;
  }
  // </romaji>
  let kanjiGroup = 'all';
  let kanjiQuery = '';
  let vocabTopic = 'all';

  function buildPills(el, current, onPick) {
    el.innerHTML = '';
    [{ id: 'all', title: 'Tất cả' }, ...NIHONGO_DATA.kanjiGroups].forEach((g) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pill' + (g.id === current ? ' active' : '');
      b.textContent = g.title;
      b.addEventListener('click', () => onPick(g.id));
      el.appendChild(b);
    });
  }

  function kanjiCard(k) {
    const card = document.createElement('div');
    card.className = 'char-card' + (masteredSet.has(k.char) ? ' mastered' : '');
    card.innerHTML = `
      <div class="jp-glyph">${k.char}</div>
      <div class="kanji-meaning">${k.mean}</div>
      <div class="key-hint">${k.on} · ${k.kun}</div>
      <div class="kanji-romaji">${k.key}</div>
    `;
    card.addEventListener('click', () => {
      const read = kanaOf(k.ex);
      const grp = NIHONGO_DATA.kanjiGroups.find((g) => g.chars.includes(k.char));
      speakJP(read);
      openCharModal({
        char: k.char,
        badge: `KANJI · ${grp ? grp.title : ''}`,
        title: k.mean,
        desc: `Ví dụ: ${k.ex} · ${toRomaji(read)}`,
        meta: `Âm On: ${k.on} | Âm Kun: ${k.kun} | Gõ Romaji: ${k.key}`,
        speakText: read
      });
    });
    return card;
  }

  function renderKanji() {
    const box = document.getElementById('kanjiContainer');
    box.innerHTML = '';
    buildPills(document.getElementById('kanjiGroupFilter'), kanjiGroup, (id) => { kanjiGroup = id; renderKanji(); });
    const q = norm(kanjiQuery.trim());
    const byChar = new Map(NIHONGO_DATA.kanji.map((k) => [k.char, k]));
    let lessonNo = 0;
    NIHONGO_DATA.kanjiGroups.forEach((g) => {
      const chars = [...g.chars];
      const n = Math.ceil(chars.length / 8);
      const size = Math.ceil(chars.length / n);
      for (let i = 0; i < n; i++) {
        lessonNo += 1;
        if (kanjiGroup !== 'all' && kanjiGroup !== g.id) continue;
        const list = chars.slice(i * size, (i + 1) * size).map((c) => byChar.get(c))
          .filter((k) => !q || norm([k.char, k.mean, k.on, k.kun, k.key].join(' ')).includes(q));
        if (!list.length) continue;
        const done = list.filter((k) => masteredSet.has(k.char)).length;
        const head = document.createElement('h3');
        head.className = 'lesson-head';
        head.innerHTML = `<span class="font-brand">Bài ${lessonNo}</span> ${g.title} <small>${done}/${list.length} đã thuộc</small>`;
        const grid = document.createElement('div');
        grid.className = 'alphabet-grid kanji-grid';
        list.forEach((k) => grid.appendChild(kanjiCard(k)));
        box.append(head, grid);
      }
    });
    if (!box.children.length) box.innerHTML = '<p class="empty-note">Không tìm thấy kanji phù hợp. Thử gõ nghĩa, cách đọc hoặc Romaji.</p>';
  }

  function renderVocab() {
    const box = document.getElementById('vocabContainer');
    box.innerHTML = '';
    buildPills(document.getElementById('vocabFilter'), vocabTopic, (id) => { vocabTopic = id; renderVocab(); });
    NIHONGO_DATA.vocab.filter((t) => vocabTopic === 'all' || t.id === vocabTopic).forEach((t) => {
      const head = document.createElement('h3');
      head.className = 'lesson-head';
      head.innerHTML = `${t.title} <small>${t.items.length} từ</small>`;
      const grid = document.createElement('div');
      grid.className = 'vocab-grid';
      t.items.forEach(([w, kana, vi]) => {
        const c = document.createElement('button');
        c.type = 'button';
        c.className = 'vocab-card';
        c.innerHTML = `<span class="vocab-word">${w}</span><span class="vocab-kana">${kana}</span><span class="vocab-ro">${toRomaji(kana)}</span><span class="vocab-vi">${vi}</span>`;
        c.addEventListener('click', () => speakJP(kana));
        grid.appendChild(c);
      });
      box.append(head, grid);
    });
  }

  // 5c. Giải thích 3 loại chữ
  const DEMO_MIX = [['私', 'k'], ['は', 'h'], ['コーヒー', 't'], ['を', 'h'], ['飲', 'k'], ['みます', 'h']];
  function renderDemo(mode) {
    const line = document.getElementById('demoLine');
    line.innerHTML = mode === 'hira'
      ? '<span class="sc-h">わたしはこーひーをのみます</span>'
      : DEMO_MIX.map(([t, c]) => `<span class="sc-${c}">${t}</span>`).join('');
    document.querySelectorAll('[data-demo]').forEach((b) => b.classList.toggle('active', b.dataset.demo === mode));
  }
  document.querySelectorAll('[data-demo]').forEach((b) => b.addEventListener('click', () => renderDemo(b.dataset.demo)));
  document.getElementById('whyKanjiBtn').addEventListener('click', () => {
    document.querySelector('.nav-tab[data-tab="alphabets"]').click();
    const g = document.getElementById('scriptGuide');
    g.open = true;
    g.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  renderDemo('mix');

  // 6. Render Ngữ pháp
  let currentGrammarCat = 'all';
  let grammarSearchText = '';

  function renderGrammar() {
    const container = document.getElementById('grammarList');
    container.innerHTML = '';
    const q = norm(grammarSearchText.trim());

    const filtered = NIHONGO_DATA.grammar.filter((g) => {
      const matchCat = currentGrammarCat === 'all' || g.cat === currentGrammarCat;
      const matchText =
        !q ||
        norm(g.pattern).includes(q) ||
        norm(g.meaning).includes(q) ||
        norm(g.usage).includes(q) ||
        norm(g.jp).includes(q) ||
        norm(g.vi).includes(q);
      return matchCat && matchText;
    });

    filtered.forEach((g) => {
      const card = document.createElement('article');
      card.className = 'grammar-card';
      card.innerHTML = `
        <div class="grammar-header">
          <div class="grammar-pattern">${g.pattern}</div>
          <span class="grammar-tag font-brand">${g.tag}</span>
        </div>
        <div class="grammar-meaning">${g.meaning}</div>
        <p class="grammar-usage">${g.usage}</p>
        <div class="grammar-example-box">
          <div class="jp-line">${g.jp}</div>
          <div class="ro-line font-brand">${g.ro}</div>
          <div><strong>→</strong> ${g.vi}</div>
        </div>
      `;
      card.querySelector('.grammar-example-box').addEventListener('click', () => speakJP(g.jp));
      container.appendChild(card);
    });
  }

  document.querySelectorAll('#grammarFilter .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#grammarFilter .pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentGrammarCat = btn.dataset.gcat;
      renderGrammar();
    });
  });

  document.getElementById('grammarSearch').addEventListener('input', (e) => {
    grammarSearchText = e.target.value;
    renderGrammar();
  });

  // 7. Render Ví dụ đặt câu cơ bản
  let currentTopic = 'all';

  function renderSentences() {
    const container = document.getElementById('sentenceList');
    container.innerHTML = '';
    const list = NIHONGO_DATA.sentences.filter(
      (s) => currentTopic === 'all' || s.topic === currentTopic
    );

    list.forEach((s) => {
      const card = document.createElement('article');
      card.className = 'sentence-card';
      const tokensHtml = s.tokens
        .map((t) => `<span class="token-chip"><strong>${t.w}</strong>: ${t.desc}</span>`)
        .join('');

      card.innerHTML = `
        <div class="sentence-top">
          <div>
            <div class="sentence-jp">${s.jp}</div>
            <div class="sentence-kana">${s.kana || ''}</div>
            <div class="sentence-ro font-brand">${s.ro}</div>
            <div class="sentence-vi">${s.vi}</div>
          </div>
          <button type="button" class="btn-speak-sm">🔊 Nghe câu</button>
        </div>
        <div class="token-breakdown">${tokensHtml}</div>
      `;
      card.querySelector('.btn-speak-sm').addEventListener('click', () => speakJP(s.kana || s.jp));
      container.appendChild(card);
    });
  }

  document.querySelectorAll('#sentenceTopicFilter .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#sentenceTopicFilter .pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentTopic = btn.dataset.topic;
      renderSentences();
    });
  });

  // 8. Chuyển đổi PC / Mobile ở tab Hướng dẫn gõ
  document.querySelectorAll('.device-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.device-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.typing-guide-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`typing-${btn.dataset.device}`).classList.add('active');
    });
  });

  // 9. Bộ chuyển đổi Romaji -> Hiragana / Katakana trực tiếp (IME Simulator)
  const ROMAJI_MAP = {
    kya:'きゃ',kyu:'きゅ',kyo:'きょ',sha:'しゃ',shu:'しゅ',sho:'しょ',sya:'しゃ',syu:'しゅ',syo:'しょ',
    cha:'ちゃ',chu:'ちゅ',cho:'ちょ',tya:'ちゃ',tyu:'ちゅ',tyo:'ちょ',nya:'にゃ',nyu:'にゅ',nyo:'にょ',
    hya:'ひゃ',hyu:'ひゅ',hyo:'ひょ',mya:'みゃ',myu:'みゅ',myo:'みょ',rya:'りゃ',ryu:'りゅ',ryo:'りょ',
    gya:'ぎゃ',gyu:'ぎゅ',gyo:'ぎょ',ja:'じゃ',ju:'じゅ',jo:'じょ',zya:'じゃ',zyu:'じゅ',zyo:'じょ',
    bya:'びゃ',byu:'びゅ',byo:'びょ',pya:'ぴゃ',pyu:'ぴゅ',pyo:'ぴょ',
    shi:'し',chi:'ち',tsu:'つ',fu:'ふ',ji:'じ',
    ka:'か',ki:'き',ku:'く',ke:'け',ko:'こ',
    sa:'さ',si:'し',su:'す',se:'せ',so:'そ',
    ta:'た',ti:'ち',tu:'つ',te:'て',to:'と',
    na:'な',ni:'に',nu:'ぬ',ne:'ね',no:'の',
    ha:'は',hi:'ひ',hu:'ふ',he:'へ',ho:'ほ',
    ma:'ま',mi:'み',mu:'む',me:'め',mo:'も',
    ya:'や',yu:'ゆ',yo:'よ',
    ra:'ら',ri:'り',ru:'る',re:'れ',ro:'ろ',
    wa:'わ',wo:'を',nn:'ん',
    ga:'が',gi:'ぎ',gu:'ぐ',ge:'げ',go:'ご',
    za:'ざ',zi:'じ',zu:'ず',ze:'ぜ',zo:'ぞ',
    da:'だ',di:'ぢ',du:'づ',de:'で',do:'ど',
    ba:'ば',bi:'び',bu:'ぶ',be:'べ',bo:'ぼ',
    pa:'ぱ',pi:'ぴ',pu:'ぷ',pe:'ぺ',po:'ぽ',
    a:'あ',i:'い',u:'う',e:'え',o:'お','-':'ー'
  };

  Object.assign(ROMAJI_MAP, {
    xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ', la: 'ぁ', li: 'ぃ', lu: 'ぅ', le: 'ぇ', lo: 'ぉ',
    xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ', xtu: 'っ', xtsu: 'っ', ltu: 'っ', ltsu: 'っ', xwa: 'ゎ',
    fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ', thi: 'てぃ', dhi: 'でぃ', wi: 'うぃ', we: 'うぇ', je: 'じぇ', she: 'しぇ', che: 'ちぇ',
    '.': '。', ',': '、'
  });

  function romajiToHiragana(input) {
    const s = input.toLowerCase();
    let out = '';
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      const n = s[i + 1];
      if (c === 'n' && (n === "'" || n === 'n')) { out += 'ん'; i += 2; continue; }
      if (c === 'n' && (!n || !/[aiueoy]/.test(n))) { out += 'ん'; i += 1; continue; }
      if (c === n && /[bcdfghjkmpqrstvwxyz]/.test(c)) { out += 'っ'; i += 1; continue; }
      if (c === 't' && n === 'c' && s[i + 2] === 'h') { out += 'っ'; i += 1; continue; }
      let hit = false;
      for (let len = 4; len >= 1; len--) {
        const k = s.substr(i, len);
        if (ROMAJI_MAP[k]) { out += ROMAJI_MAP[k]; i += len; hit = true; break; }
      }
      if (!hit) { out += c; i += 1; }
    }
    return out;
  }

  function hiraToKata(hira) {
    return hira.replace(/[ぁ-ゖ]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) + 0x60)
    );
  }

  const romajiSandbox = document.getElementById('romajiSandbox');
  const hiraOutput = document.getElementById('hiraOutput');
  const kataOutput = document.getElementById('kataOutput');

  function updateImePreview() {
    const val = romajiSandbox.value;
    if (!val.trim()) {
      hiraOutput.textContent = '―';
      kataOutput.textContent = '―';
      return;
    }
    const hira = romajiToHiragana(val);
    hiraOutput.textContent = hira;
    kataOutput.textContent = hiraToKata(hira);
  }

  romajiSandbox.addEventListener('input', updateImePreview);
  document.querySelectorAll('.chip-try').forEach((chip) => {
    chip.addEventListener('click', () => {
      romajiSandbox.value = chip.dataset.sample;
      updateImePreview();
      speakJP(romajiToHiragana(chip.dataset.sample));
    });
  });

  // 10. Trắc nghiệm nhanh
  let quizScore = 0;
  let quizTotal = 0;
  let quizTimer = null;
  let currentQuestion = null;
  const QUIZ_HINT = {
    hiragana: 'Chọn phiên âm Romaji đúng',
    katakana: 'Chọn phiên âm Romaji đúng',
    kanji: 'Chọn nghĩa đúng của chữ kanji',
    kanjiread: 'Chọn cách đọc (hiragana) đúng',
    vocab: 'Chọn nghĩa tiếng Việt đúng'
  };

  function getQuizPool(mode) {
    if (mode === 'hiragana' || mode === 'katakana') {
      const d = NIHONGO_DATA[mode];
      return [...d.seion, ...d.dakuon, ...d.yoon].filter((x) => !x.empty).map((x) => ({ prompt: x.char, answer: x.ro, speak: x.char }));
    }
    if (mode === 'kanjiread') {
      return NIHONGO_DATA.kanji.map((k) => ({ prompt: k.ex.split('(')[0].trim(), answer: `${kanaOf(k.ex)} (${toRomaji(kanaOf(k.ex))})`, speak: kanaOf(k.ex) }));
    }
    if (mode === 'vocab') {
      return NIHONGO_DATA.vocab.flatMap((t) => t.items.map(([w, kana, vi]) => ({ prompt: w, answer: vi, speak: kana })));
    }
    return NIHONGO_DATA.kanji.map((k) => ({ prompt: k.char, answer: k.mean, speak: kanaOf(k.ex) }));
  }

  function nextQuizQuestion() {
    clearTimeout(quizTimer);
    const mode = document.getElementById('quizMode').value;
    const pool = getQuizPool(mode);
    const correct = pool[Math.floor(Math.random() * pool.length)];
    const optionsSet = new Set([correct.answer]);
    while (optionsSet.size < 4) {
      optionsSet.add(pool[Math.floor(Math.random() * pool.length)].answer);
    }
    const options = [...optionsSet].sort(() => Math.random() - 0.5);
    currentQuestion = correct;

    document.getElementById('quizPromptChar').textContent = correct.prompt;
    document.getElementById('quizSubHint').textContent = QUIZ_HINT[mode];
    document.getElementById('quizFeedback').textContent = '';

    const optContainer = document.getElementById('quizOptions');
    optContainer.innerHTML = '';
    options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt-btn' + (mode === 'hiragana' || mode === 'katakana' ? ' font-brand' : '');
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        document.querySelectorAll('.quiz-opt-btn').forEach((b) => (b.disabled = true));
        quizTotal += 1;
        if (opt === correct.answer) {
          quizScore += 1;
          btn.classList.add('correct');
          document.getElementById('quizFeedback').textContent = 'Chính xác! Đang chuyển câu tiếp theo...';
          speakJP(correct.speak);
        } else {
          btn.classList.add('wrong');
          document.getElementById('quizFeedback').textContent = `Chưa đúng. Đáp án là: ${correct.answer}`;
        }
        document.getElementById('quizScore').textContent = quizScore;
        document.getElementById('quizTotal').textContent = quizTotal;
        quizTimer = setTimeout(nextQuizQuestion, 1150);
      });
      optContainer.appendChild(btn);
    });
  }

  document.getElementById('quizMode').addEventListener('change', nextQuizQuestion);

  // Khởi tạo giao diện ban đầu
  renderAlphabets();
  renderKanji();
  renderVocab();
  document.querySelector('[data-gcat="all"]').textContent = `Tất cả (${NIHONGO_DATA.grammar.length} mẫu)`;
  renderGrammar();
  renderSentences();
  nextQuizQuestion();
})();
