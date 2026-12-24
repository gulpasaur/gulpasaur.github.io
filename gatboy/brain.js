// Gatboy's word model: he only knows sentences he was fed, and makes new lines by chaining words he has seen together.
// Used by the page (window.GatBrain) and by tools\xline.cjs (node) so the site and the X posts speak with the same voice.
(function (root) {
  const BASE = ['me gatboy.', 'me hungry.', 'what is this.', 'me like this.', 'more please.', 'internet is big.', 'me learn word.', 'this is good.', 'me not know.', 'you teach me.'];
  const WEAK = new Set(['the', 'a', 'an', 'and', 'is', 'of', 'to', 'in', 'on', 'that', 'when', 'so', 'for', 'at', 'with', 'you', 'it', 'are', 'has', 'i', 'my', 'no', 'not', 'one', 'by', 'who', 'gets', 'means', 'very', 'too', 'than', 'your', 'their', 'his']);
  const toks = s => s.toLowerCase().replace(/[^a-z' ]+/g, ' ').trim().split(/\s+/).filter(Boolean);
  function build(sents) {
    const uni = new Set(), m1 = {}, m2 = {}, all = new Set();
    for (const s of BASE.concat(sents)) {
      const t = toks(s); if (!t.length) continue; all.add(t.join(' '));
      for (let i = 0; i < t.length; i++) {
        uni.add(t[i]); (m1[t[i]] = m1[t[i]] || []).push(t[i + 1] || '.');
        if (i > 0) { const k = t[i - 1] + ' ' + t[i]; (m2[k] = m2[k] || []).push(t[i + 1] || '.'); }
      }
    }
    return { uni, m1, m2, all, n: uni.size };
  }
  // 0 baby: two or three loose words. 1 babbler: short chains. 2 talker: longer, half proper. 3 speaker: mostly proper sentences.
  const LEVELS = [{ at: 0, name: 'Baby' }, { at: 40, name: 'Babbler' }, { at: 95, name: 'Talker' }, { at: 190, name: 'Speaker' }, { at: 290, name: 'Poster' }];
  const level = n => { let l = 0; LEVELS.forEach((v, i) => { if (n >= v.at) l = i; }); return l; };
  function say(B, seed, lvl, rnd) {
    rnd = rnd || Math.random; const R = a => a[Math.floor(rnd() * a.length)];
    if (lvl === undefined) lvl = level(B.n); lvl = Math.min(lvl, 3);
    seed = seed.filter(Boolean); if (!seed.length) seed = ['me'];
    if (lvl === 0) { const known = [...B.uni].filter(w => w.length > 2 && !seed.includes(w)); return R(['me', 'gatboy', 'more']) + ' ' + seed.join(' ') + ' ' + R(known) + R(['?', '!', '.']); }
    const max = [0, 7, 11, 16][lvl], hop = [1, 1, .5, .22][lvl];
    let best = null; const list = [...B.all];
    for (let k = 0; k < 10; k++) {
      const o = seed.slice(); let end = false;
      while (o.length < max) {
        const a = o[o.length - 2], b = o[o.length - 1];
        const c = (rnd() > hop && a && B.m2[a + ' ' + b]) || B.m1[b]; if (!c) break;
        const n = R(c); if (n === '.') { end = true; break; } o.push(n);
      }
      if (!end) while (o.length > seed.length + 1 && WEAK.has(o[o.length - 1])) o.pop();
      const s = o.join(' ');
      // a line he was fed word for word (or a piece of one) is not his own: try again
      if (o.length >= seed.length + 3 && !list.some(t => t.includes(s))) return s + (end || lvl >= 2 ? '.' : '...');
      if (!best || s.length > best.length) best = s;
    }
    return best + '.';
  }
  const api = { BASE, toks, build, level, LEVELS, say };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.GatBrain = api;
})(typeof window !== 'undefined' ? window : globalThis);
