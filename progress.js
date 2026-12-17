'use strict';

const study = (() => {
  const size = 3;
  const storageKey = 'mailday.study.v1';
  const ids = words.map((_, id) => id);
  const pad = n => String(n).padStart(2, '0');

  // 学习日以设备的本地午夜为界，而不是 UTC 午夜。
  function dateKey(date = new Date()) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function restore(json) {
    const state = { days: [], saved: [], hidden: false, rate: 0.9 };
    if (!json) return state;
    const data = JSON.parse(json);
    const validIds = list => Array.isArray(list)
      ? [...new Set(list.filter(id => Number.isInteger(id) && id >= 0 && id < words.length))] : [];
    const dates = new Set();
    if (Array.isArray(data?.days)) {
      for (const entry of data.days) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(entry?.date) || dates.has(entry.date)) continue;
        const assigned = validIds(entry.ids);
        if (assigned.length !== size) continue;
        dates.add(entry.date);
        state.days.push({
          date: entry.date, ids: assigned, review: entry.review === true,
          done: validIds(entry.done).filter(id => assigned.includes(id)),
          caughtUp: validIds(entry.caughtUp).filter(id => assigned.includes(id)),
        });
      }
    }
    state.saved = validIds(data?.saved);
    state.hidden = data?.hidden === true;
    if ([0.7, 0.9, 1.1].includes(data?.rate)) state.rate = data.rate;
    return state;
  }

  function learned(days) {
    // 补学旧词也计入累计掌握量，但不补签以前的日期。
    return new Set(days.flatMap(day => day.done.concat(day.caughtUp || [])));
  }

  // 只在实际打开学习页的日期发词。未到访的日期不占用词条。
  function lesson(days, date) {
    const existing = days.find(day => day.date === date);
    if (existing) return existing;
    const lastSeen = new Map();
    days.forEach((day, index) => day.ids.forEach(id => lastSeen.set(id, index)));
    const selection = ids.filter(id => !lastSeen.has(id)).slice(0, size);
    const review = selection.length < size;
    if (review) {
      // 新词发完后优先复习没记住的词，其次复习最久没见过的词。
      const known = learned(days);
      const queue = ids.filter(id => lastSeen.has(id)).sort((a, b) =>
        Number(known.has(a)) - Number(known.has(b)) || lastSeen.get(a) - lastSeen.get(b));
      selection.push(...queue.slice(0, size - selection.length));
    }
    const day = { date, ids: selection, done: [], review };
    days.push(day);
    return day;
  }

  function mark(day, id, checked) {
    if (!day.ids.includes(id)) return;
    if (checked && !day.done.includes(id)) day.done.push(id);
    if (!checked) day.done = day.done.filter(value => value !== id);
  }

  function streak(days, now = new Date()) {
    const full = new Set(days.filter(day => day.done.length === size).map(day => day.date));
    const date = new Date(now);
    if (!full.has(dateKey(date))) date.setDate(date.getDate() - 1);
    let count = 0;
    while (full.has(dateKey(date))) {
      count++;
      date.setDate(date.getDate() - 1);
    }
    return count;
  }

  return { storageKey, size, dateKey, restore, learned, lesson, mark, streak };
})();
