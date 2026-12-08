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
  let kanjiSearchQuery = '';
  let activeModalItem = null;

  const alphabetContainer = document.getElementById('alphabetContainer');
  const kanaCategoryFilter = document.getElementById('kanaCategoryFilter');
  const kanjiSearchBox = document.getElementById('kanjiSearchBox');

  function renderAlphabets() {
    alphabetContainer.innerHTML = '';
    alphabetContainer.className = 'alphabet-grid';

    if (currentScript === 'hiragana' || currentScript === 'katakana') {
      kanaCategoryFilter.classList.remove('hidden');
      kanjiSearchBox.classList.add('hidden');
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
    } else {
      kanaCategoryFilter.classList.add('hidden');
      kanjiSearchBox.classList.remove('hidden');
      alphabetContainer.classList.add('kanji-grid');

      const q = kanjiSearchQuery.trim().toLowerCase();
      const list = NIHONGO_DATA.kanji.filter((k) => {
        if (!q) return true;
        return (
          k.char.includes(q) ||
          k.hv.toLowerCase().includes(q) ||
          k.mean.toLowerCase().includes(q) ||
          k.on.toLowerCase().includes(q) ||
          k.kun.toLowerCase().includes(q) ||
          k.key.toLowerCase().includes(q)
        );
      });

      list.forEach((k) => {
        const card = document.createElement('div');
        card.className = 'char-card' + (masteredSet.has(k.char) ? ' mastered' : '');
        card.innerHTML = `
          <div class="jp-glyph">${k.char}</div>
          <div class="kanji-hanviet">${k.hv}</div>
          <div class="kanji-meaning">${k.mean}</div>
          <div class="key-hint">Gõ: <span class="font-brand">${k.key}</span></div>
        `;
        card.addEventListener('click', () => {
          const cleanSpeak = k.ex.split('(')[0].trim();
          speakJP(cleanSpeak);
          openCharModal({
            char: k.char,
            badge: `KANJI N5 · ${k.hv}`,
            title: `${k.hv} — ${k.mean}`,
            desc: `Ví dụ thực tế: ${k.ex}`,
            meta: `Âm On: ${k.on} | Âm Kun: ${k.kun} | Gõ Romaji: ${k.key}`,
            speakText: cleanSpeak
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
    kanjiSearchQuery = e.target.value;
    renderAlphabets();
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
  });

  // 6. Render Ngữ pháp
  let currentGrammarCat = 'all';
  let grammarSearchText = '';

  function renderGrammar() {
    const container = document.getElementById('grammarList');
    container.innerHTML = '';
    const q = grammarSearchText.trim().toLowerCase();

    const filtered = NIHONGO_DATA.grammar.filter((g) => {
      const matchCat = currentGrammarCat === 'all' || g.cat === currentGrammarCat;
      const matchText =
        !q ||
        g.pattern.toLowerCase().includes(q) ||
        g.meaning.toLowerCase().includes(q) ||
        g.usage.toLowerCase().includes(q) ||
        g.jp.toLowerCase().includes(q) ||
        g.vi.toLowerCase().includes(q);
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
            <div class="sentence-ro font-brand">${s.ro}</div>
            <div class="sentence-vi">${s.vi}</div>
          </div>
          <button type="button" class="btn-speak-sm">🔊 Nghe câu</button>
        </div>
        <div class="token-breakdown">${tokensHtml}</div>
      `;
      card.querySelector('.btn-speak-sm').addEventListener('click', () => speakJP(s.jp));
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

  function romajiToHiragana(input) {
    let str = input.toLowerCase();
    let res = '';
    let i = 0;
    while (i < str.length) {
      // Âm ngắt (gấp đôi phụ âm trừ n)
      if (
        i + 1 < str.length &&
        str[i] === str[i + 1] &&
        'bcdfghjklmpqrstvwxyz'.includes(str[i]) &&
        str[i] !== 'n'
      ) {
        res += 'っ';
        i += 1;
        continue;
      }
      // Xử lý 'n' đứng trước phụ âm khác n/y hoặc cuối chuỗi khi có khoảng trắng
      if (str[i] === 'n' && i + 1 < str.length && !'aiueony'.includes(str[i + 1])) {
        res += 'ん';
        i += 1;
        continue;
      }
      const tri = str.slice(i, i + 3);
      if (ROMAJI_MAP[tri]) {
        res += ROMAJI_MAP[tri];
        i += 3;
        continue;
      }
      const bi = str.slice(i, i + 2);
      if (ROMAJI_MAP[bi]) {
        res += ROMAJI_MAP[bi];
        i += 2;
        continue;
      }
      const uni = str[i];
      if (ROMAJI_MAP[uni]) {
        res += ROMAJI_MAP[uni];
        i += 1;
        continue;
      }
      res += str[i];
      i += 1;
    }
    return res;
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
  let currentQuestion = null;

  function getQuizPool(mode) {
    if (mode === 'hiragana') {
      return [...NIHONGO_DATA.hiragana.seion, ...NIHONGO_DATA.hiragana.dakuon]
        .filter((x) => !x.empty)
        .map((x) => ({ prompt: x.char, answer: x.ro }));
    }
    if (mode === 'katakana') {
      return [...NIHONGO_DATA.katakana.seion, ...NIHONGO_DATA.katakana.dakuon]
        .filter((x) => !x.empty)
        .map((x) => ({ prompt: x.char, answer: x.ro }));
    }
    return NIHONGO_DATA.kanji.map((k) => ({
      prompt: k.char,
      answer: `${k.hv} (${k.mean})`
    }));
  }

  function nextQuizQuestion() {
    const mode = document.getElementById('quizMode').value;
    const pool = getQuizPool(mode);
    const correct = pool[Math.floor(Math.random() * pool.length)];
    const optionsSet = new Set([correct.answer]);
    while (optionsSet.size < 4) {
      const rand = pool[Math.floor(Math.random() * pool.length)];
      optionsSet.add(rand.answer);
    }
    const options = [...optionsSet].sort(() => Math.random() - 0.5);
    currentQuestion = correct;

    document.getElementById('quizPromptChar').textContent = correct.prompt;
    document.getElementById('quizSubHint').textContent =
      mode === 'kanji' ? 'Chọn âm Hán Việt & nghĩa đúng' : 'Chọn phiên âm Romaji đúng';
    document.getElementById('quizFeedback').textContent = '';

    const optContainer = document.getElementById('quizOptions');
    optContainer.innerHTML = '';
    options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = currentQuizMode !== 'kanji' ? 'quiz-opt-btn font-brand' : 'quiz-opt-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        document.querySelectorAll('.quiz-opt-btn').forEach((b) => (b.disabled = true));
        quizTotal += 1;
        if (opt === correct.answer) {
          quizScore += 1;
          btn.classList.add('correct');
          document.getElementById('quizFeedback').textContent = 'Chính xác! Đang chuyển câu tiếp theo...';
          speakJP(correct.prompt);
        } else {
          btn.classList.add('wrong');
          document.getElementById('quizFeedback').textContent = `Chưa đúng. Đáp án là: ${correct.answer}`;
        }
        document.getElementById('quizScore').textContent = quizScore;
        document.getElementById('quizTotal').textContent = quizTotal;
        setTimeout(nextQuizQuestion, 1150);
      });
      optContainer.appendChild(btn);
    });
  }

  document.getElementById('quizMode').addEventListener('change', nextQuizQuestion);

  // Khởi tạo giao diện ban đầu
  renderAlphabets();
  renderGrammar();
  renderSentences();
  nextQuizQuestion();
})();
