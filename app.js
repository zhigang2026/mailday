(() => {
  'use strict';

  const $ = selector => document.querySelector(selector);
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
  const modal = $('#modal');
  const allIds = words.map((_, index) => index);
  let state, today, view, noticeTimer, activeSpeech;
  let filtered = [];
  const revealed = new Set();

  function load() {
    try {
      return study.restore(localStorage.getItem(study.storageKey));
    } catch {
      $('#warning').hidden = false;
      return study.restore();
    }
  }

  function save() {
    if (!$('#warning').hidden) return;
    try {
      localStorage.setItem(study.storageKey, JSON.stringify(state));
    } catch {
      $('#warning').hidden = false;
    }
  }

  function notify(message) {
    clearTimeout(noticeTimer);
    const notice = $('#notice');
    (modal.open ? modal : document.body).append(notice);
    notice.textContent = message;
    notice.hidden = false;
    noticeTimer = setTimeout(() => { notice.hidden = true; }, 2600);
  }

  function showModal(title, html) {
    $('#dialog-title').textContent = title;
    $('#content').innerHTML = html;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }

  function speak(id, button) {
    const unavailable = () => notify('暂时无法朗读，请检查设备的英语语音包和音量。');
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return unavailable();
    try {
      const player = window.speechSynthesis;
      player.cancel();
      document.querySelector('.speaking')?.classList.remove('speaking');
      const utterance = new SpeechSynthesisUtterance(words[id].speech);
      const voices = player.getVoices().filter(voice => /^en\b/i.test(voice.lang));
      const voice = voices.find(v => v.localService && v.lang === 'en-GB')
        || voices.find(v => v.localService) || voices.find(v => v.lang === 'en-GB');
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang || 'en-GB';
      utterance.rate = state.rate;
      activeSpeech = utterance;
      utterance.onstart = () => button.classList.add('speaking');
      utterance.onend = utterance.onerror = event => {
        if (activeSpeech !== utterance) return;
        button.classList.remove('speaking');
        if (event.error && !['canceled', 'interrupted'].includes(event.error)) unavailable();
        activeSpeech = null;
      };
      player.speak(utterance);
    } catch { unavailable(); }
  }

  function favorite(id) {
    const saved = state.saved.includes(id);
    const label = `${saved ? '取消收藏' : '收藏'} ${words[id].term}`;
    return `<button class="icon-btn favorite" data-save="${id}" aria-pressed="${saved}" title="${label}" aria-label="${label}">${icon('star')}</button>`;
  }

  function speaker(id) {
    return `<button class="icon-btn speaker" data-speak="${id}" title="听发音" aria-label="朗读 ${words[id].term}">${icon('volume')}</button>`;
  }

  function example(word) {
    const [before, highlight, after] = word.example.split('*');
    return `<p class="english" lang="en">${before}<b>${highlight}</b>${after}</p>`;
  }

  function card(id, index) {
    const word = words[id];
    const hide = state.hidden && !revealed.has(id);
    const done = today.done.includes(id);
    return `<article class="word-card tone-${index}" aria-label="${word.term}">
      <div class="card-top">
        <span class="number">0${index + 1}</span><span>${word.category}</span>${favorite(id)}
      </div>
      <div class="term-row ${word.term.length >= 11 ? 'long' : ''}">
        <h3 lang="en">${word.term}</h3>${speaker(id)}
      </div>
      <div class="ipa" lang="en">/${word.ipa}/</div>
      ${hide ? `<button class="reveal" data-reveal="${id}">${icon('eye')}查看释义</button>` :
        `<p class="meaning"><i>${word.pos}</i>${word.meaning}</p>`}
      <div class="example">
        ${example(word)}
        ${hide ? '' : `<p class="translation">${word.translation}</p>`}
      </div>
      <button class="mark" data-mark="${id}" aria-pressed="${done}" title="${done ? '取消标记' : '标记为已记住'}">
        <span>${icon('check')}</span>${done ? '已记住' : '记住了'}
      </button>
    </article>`;
  }

  function renderToday() {
    const count = today.done.length;
    const complete = count === study.size;
    const number = state.days.indexOf(today) + 1;
    $('#day-number').textContent = `DAY ${String(number).padStart(2, '0')}`;
    $('#date').dateTime = today.date;
    const now = new Date();
    const date = now.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' });
    const weekday = now.toLocaleDateString('zh-CN', { weekday: 'long' });
    $('#date').textContent = `${date} ${weekday}`;
    $('#daily-action').textContent = today.review ? '复习' : '每天';
    $('#daily-type').textContent = today.review ? '词汇' : '新词';
    $('#lesson-title').textContent = today.review ? '今日复习' : '今日词卡';
    $('#progress-label').textContent = complete ? '今日已完成' : '今日进度';
    $('#count').innerHTML = `<strong>${count}</strong> / ${study.size}`;
    $('#progress').value = count;
    $('#cards').innerHTML = today.ids.map(card).join('');
    $('#toggle').setAttribute('aria-pressed', String(state.hidden));
  }

  function render() {
    $('#streak').textContent = study.streak(state.days);
    $('#today-view').hidden = view !== 'today' || !today;
    $('#list-view').hidden = view === 'today';
    if (view !== 'today') renderList();
    else if (today) renderToday();
  }

  function toggleMark(id) {
    const checked = !today.done.includes(id);
    study.mark(today, id, checked);
    save();
    render();
    if (view === 'today') $(`[data-mark="${id}"]`).focus({ preventScroll: true });
    if (!checked) notify('已取消标记。');
    else if (today.done.length === study.size) notify('今日 3 个词全部完成，明天见！');
  }

  function toggleSave(id) {
    const index = state.saved.indexOf(id);
    if (index === -1) state.saved.unshift(id);
    else state.saved.splice(index, 1);
    save();
    if (view === 'saved') renderList();
    const selector = `[data-save="${id}"]`;
    const focused = document.activeElement;
    document.querySelectorAll(selector).forEach(button => {
      button.outerHTML = favorite(id);
    });
    if (focused.matches(selector)) (modal.open ? modal : document).querySelector(selector)?.focus({ preventScroll: true });
    notify(index === -1 ? '已添加到我的收藏' : '已取消收藏');
  }

  function renderList() {
    const learned = study.learned(state.days);
    const assigned = new Set(state.days.flatMap(day => day.ids));
    const views = {
      review: ['复习巩固', `已记住 ${learned.size} 个，待巩固 ${assigned.size - learned.size} 个。点开词条看例句。`, [...assigned].reverse()],
      saved: ['我的收藏', '把容易忘记的邮件表达放在一起，随时回来练习。', state.saved],
      library: ['全部词库', `共 ${words.length} 个邮件英语词条 · 每天 3 个，${words.length / study.size} 天学完。`, allIds],
    };
    const [title, info, ids] = views[view];
    $('#list-title').textContent = title;
    $('#list-info').textContent = info;
    const query = $('#query').value.trim().toLowerCase();
    const category = $('#category').value;
    const status = $('#status').value;
    const label = id => learned.has(id) ? '已记住' : assigned.has(id) ? '待巩固' : '未学习';
    filtered = ids.filter(id => {
      const word = words[id];
      return (!category || word.category === category) && (!status || status === label(id)) &&
        `${word.term} ${word.meaning}`.toLowerCase().includes(query);
    });
    $('#matches').textContent = `共 ${filtered.length} 个词条`;
    $('#practice').hidden = view === 'library' || !filtered.length;
    $('#word-list').innerHTML = filtered.map(id => {
      const word = words[id];
      return `<div class="list-row">
        <button class="open-word" data-detail="${id}">
          <strong lang="en">${word.term}</strong>
          <span>${word.meaning}</span>
          <small class="${learned.has(id) ? 'known' : ''}">${label(id)}</small>
          ${icon('chevron')}
        </button>
        ${speaker(id)}${favorite(id)}
      </div>`;
    }).join('');
    if (!filtered.length) {
      const message = ids.length ? '没有匹配的词，换个关键词或筛选条件吧。' : view === 'saved'
        ? '还没有收藏。点击词卡上的星标，就能在这里找到它。' : '还没有学习记录，先看看今天的 3 个新词吧。';
      $('#word-list').innerHTML = `<div class="empty">${icon(ids.length ? 'search' : view === 'saved' ? 'star' : 'book')}
        <p>${message}</p>${ids.length ? '<button id="reset-filters">清除筛选</button>' : '<a href="#today">去今日学习 →</a>'}</div>`;
      if (ids.length) $('#reset-filters').onclick = resetFilters;
    }
  }

  function resetFilters() {
    $('#category').value = $('#query').value = $('#status').value = '';
    renderList();
  }

  const comparisons = [
    ['Inbox', 'Outbox', 'Inbox 存放收到的邮件；Outbox 暂存等待发出的邮件。已发出的邮件在 Sent 中。'],
    ['CC', 'BCC', 'CC 抄送地址对收件人可见；BCC 密送地址对其他收件人隐藏。'],
    ['Reply', 'Reply all', 'Reply 通常只回复发件人；Reply all 还会回复收件栏和抄送栏中的其他人。'],
    ['Archive', 'Delete', 'Archive 将邮件移出收件箱，仍能搜索到；Delete 通常会将邮件移入废纸篓。'],
    ['Draft', 'Drafts', 'Draft 指单封草稿，Drafts 是复数，在邮箱界面中通常指草稿箱。'],
    ['Spam', 'Trash', 'Spam 存放被识别为垃圾邮件的内容；Trash 存放已删除的邮件。'],
    ['Snooze', 'Schedule', 'Snooze 延后提醒已经收到的邮件；Schedule 设置待发邮件的发送时间。'],
  ];

  function details(id) {
    const word = words[id];
    const comparison = comparisons.find(([a, b]) => a === word.term || b === word.term);
    const current = today?.ids.includes(id);
    const previous = state.days.find(day => day.ids.includes(id));
    const known = current ? today.done.includes(id) : study.learned(state.days).has(id);
    const action = current ? (known ? '取消今日标记' : '记住了') : (known ? '已记住' : '补学完成');
    showModal(word.category, `<div class="details">
      <div class="term-row long"><h3 lang="en">${word.term}</h3>${speaker(id)}${favorite(id)}</div>
      <div class="ipa" lang="en">/${word.ipa}/</div>
      <p class="meaning"><i>${word.pos}</i>${word.meaning}</p>
      <div class="example">${example(word)}<p class="translation">${word.translation}</p></div>
      ${comparison ? `<aside><strong>${comparison[0]} vs ${comparison[1]}</strong><p>${comparison[2]}</p></aside>` : ''}
      ${previous ? `<button class="primary" id="finish-card" ${known && !current ? 'disabled' : ''}>${action}${icon('check')}</button>` : ''}
    </div>`);
    if (previous) $('#finish-card').onclick = () => {
      modal.close();
      if (current) return toggleMark(id);
      previous.caughtUp ??= [];
      previous.caughtUp.push(id);
      save();
      renderList();
      notify('补学完成，已更新掌握量。');
    };
  }

  function settings() {
    showModal('学习设置', `<div class="settings">
      <label for="rate">英语朗读语速</label>
      <select id="rate">
        <option value="0.7">慢速</option><option value="0.9">标准</option><option value="1.1">快速</option>
      </select>
      <aside><strong>每天 3 个，按自己的节奏学</strong>
        <p>每天首次打开「今日学习」领取 3 个新词。当天重复打开不换词，没来的日子不会跳过新词。所有新词发完后，每天复习 3 个旧词。</p>
        <p>点击「记住了」确认掌握，完成当天 3 张词卡即可打卡。没学完的词会保留在「复习巩固」里。小测可反复练习，不影响打卡。</p>
      </aside>
      <p>进度和收藏只保存在当前浏览器。请使用同一浏览器和地址打开，清除网站数据会清空记录。</p>
    </div>`);
    $('#rate').value = String(state.rate);
    $('#rate').onchange = event => {
      state.rate = Number(event.target.value);
      save();
    };
  }

  function shuffled(ids) {
    const copy = [...ids];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // 同义词不同时出现在一道题的备选项里。
  const synonyms = [
    ['Junk', 'Spam'], ['Trash', 'Bin'], ['Sign in', 'Log in'], ['Sign out', 'Log out'],
    ['Greeting', 'Salutation'], ['Please find attached…', 'Attached please find…'],
    ['Thread', 'Conversation'], ['Attachment', 'Attached file'], ['CC', 'CC someone'],
    ['Best regards,', 'Sincerely,'], ['Auto-reply', 'Vacation responder'],
    ['To', 'Recipient'], ['From', 'Sender'], ['Email', 'Message'],
    ['Send', 'Sent'], ['Snoozed', 'Snooze'], ['Scheduled', 'Schedule'],
    ['Flag', 'Flagged'], ['Star', 'Starred'], ['Filter', 'Rule'],
  ];

  function quiz(pool) {
    const questions = shuffled(pool).slice(0, study.size);
    const missed = [];
    function ask(index) {
      const id = questions[index];
      const word = words[id];
      const choices = [];
      const used = new Set();
      for (const other of [id, ...shuffled(pool), ...shuffled(allIds)]) {
        const term = words[other].term;
        const group = synonyms.find(terms => terms.includes(term)) || term;
        if (used.has(group)) continue;
        used.add(group);
        choices.push(other);
        if (choices.length === 3) break;
      }
      const options = shuffled(choices).map((other, i) => `<button class="answer" data-answer="${other}">
        <span>${'ABC'[i]}</span>${words[other].meaning}</button>`).join('');
      const last = index + 1 === questions.length;
      showModal(`选出正确的释义 · ${index + 1} / ${questions.length}`, `
        <div class="question term-row long"><h3 lang="en">${word.term}</h3>${speaker(id)}</div>
        <div class="answers">${options}</div>
        <p id="feedback" role="status"></p>
        <button class="primary" id="continue" disabled>${last ? '查看结果' : '下一题'}${icon('next')}</button>`);
      $('.answer').focus({ preventScroll: true });
      $('.answers').onclick = event => {
        const button = event.target.closest('[data-answer]');
        if (!button || button.disabled) return;
        const correct = Number(button.dataset.answer) === id;
        if (!correct) {
          missed.push(id);
          button.classList.add('incorrect');
        }
        document.querySelectorAll('.answer').forEach(option => { option.disabled = true; });
        $(`[data-answer="${id}"]`).classList.add('correct');
        $('#feedback').textContent = correct ? '答对了！' : `正确释义：${word.meaning}`;
        $('#continue').disabled = false;
        $('#continue').focus({ preventScroll: true });
      };
      $('#continue').onclick = () => last ? result() : ask(index + 1);
    }
    function result() {
      showModal('小测结果', `<div class="result">
        <b>${questions.length - missed.length} / ${questions.length}</b>
        <p>${missed.length ? '再看看这些词的意思吧' : '全部答对了！'}</p>
        ${missed.map(id => `<div><strong>${words[id].term}</strong> · ${words[id].meaning}</div>`).join('')}
        <button class="primary" id="retry">${missed.length ? '重练错词' : '再测一次'}</button>
        <button id="finish-quiz">结束小测</button>
      </div>`);
      $('#retry').onclick = () => quiz(missed.length ? missed : questions);
      $('#finish-quiz').onclick = () => modal.close();
      $('#finish-quiz').focus();
    }
    ask(0);
  }

  let activeDate;
  function refreshDay() {
    activeDate = study.dateKey();
    today = state.days.find(day => day.date === activeDate);
    if (today || view !== 'today' || document.hidden) return;
    today = study.lesson(state.days, activeDate);
    revealed.clear();
    save();
  }

  function navigate() {
    modal.close();
    const hash = location.hash.slice(1);
    view = ['review', 'library', 'saved'].includes(hash) ? hash : 'today';
    document.querySelectorAll('nav a').forEach(a => {
      if (a.hash === `#${view}`) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    $('#category').value = $('#query').value = $('#status').value = '';
    $('#status option:last-child').hidden = view === 'review';
    refreshDay();
    render();
    window.scrollTo(0, 0);
  }

  let midnightTimer;
  function checkDate() {
    clearTimeout(midnightTimer);
    if (document.hidden) return;
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    midnightTimer = setTimeout(checkDate, midnight - now + 100);
    if (activeDate !== study.dateKey(now) || (view === 'today' && !today)) {
      if (modal.open) modal.close();
      refreshDay();
      render();
    }
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const data = button.dataset;
    if (data.save) toggleSave(Number(data.save));
    if (data.speak) speak(Number(data.speak), button);
    if (data.mark) toggleMark(Number(data.mark));
    if (data.detail) details(Number(data.detail));
    if (data.reveal) {
      revealed.add(Number(data.reveal));
      renderToday();
      $(`[data-mark="${data.reveal}"]`).focus({ preventScroll: true });
    }
  });
  $('#toggle').onclick = () => {
    state.hidden = !state.hidden;
    revealed.clear();
    save();
    renderToday();
  };
  $('#settings').onclick = settings;
  $('#dismiss').onclick = () => modal.close();
  $('#quiz-button').onclick = () => quiz(today.ids);
  $('#practice').onclick = () => quiz(filtered);
  $('#category').add(new Option('全部分类', ''));
  vocabulary.forEach(([name]) => $('#category').add(new Option(name, name)));
  $('#status').add(new Option('全部状态', ''));
  ['已记住', '待巩固', '未学习'].forEach(name => $('#status').add(new Option(name, name)));
  $('#query').oninput = $('#category').onchange = $('#status').onchange = renderList;

  window.addEventListener('storage', event => {
    if (event.key !== study.storageKey && event.key !== null) return;
    state = load();
    today = null;
    revealed.clear();
    if (modal.open) modal.close();
    refreshDay();
    render();
  });
  window.addEventListener('hashchange', navigate);
  window.addEventListener('pageshow', checkDate);
  document.addEventListener('visibilitychange', checkDate);
  state = load();
  navigate();
  checkDate();
})();
