/* Bilingual subtitles: English voice + English caption (C) + always-visible Arabic translation.
   Loaded after engine.js and timings.js; call BILINGUAL.init() after boot(). No globals except window.BILINGUAL. */
(() => {
  let el = null, last = '', lastAt = '';
  const ensure = () => {
    if (el) return el;
    el = document.createElement('div');
    el.className = 'ar-caption';
    el.setAttribute('dir', 'rtl');
    el.setAttribute('lang', 'ar');
    el.hidden = true;
    document.getElementById('frame').appendChild(el);
    return el;
  };
  const lineFor = (id, t) => {
    const cues = window.AR_CUES?.[id], en = window.TIMINGS?.[id];
    if (!cues || !cues.length || !en) return '';
    const pre = BEATS[P.i].pre || 0, end = (en.dur || 0) + 1 + pre;
    if (t > end) return '';
    let text = '';
    for (const [s, line] of cues) {
      if (s + pre > t + .05) break;
      text = line;
    }
    return text;
  };
  const place = () => {
    const c = $('ui').querySelector('.card.band, .card.side');
    let bottom = '18px', left = '', maxW = '';
    if (c?.classList.contains('band')) bottom = (SH + 60 - c.offsetTop + 70) + 'px';
    else if (c && c.offsetLeft > 800 && c.offsetTop + c.offsetHeight > 700) {
      left = (c.offsetLeft / 2) + 'px'; maxW = (c.offsetLeft - 60) + 'px';
    }
    const at = `${bottom}|${left}|${maxW}`;
    if (at === lastAt) return;
    lastAt = at;
    Object.assign(el.style, {
      bottom, left: left || '50%', maxWidth: maxW || `min(1400px, calc(var(--sw, 1600px) - 80px))`,
      transform: left ? 'none' : 'translateX(-50%)'
    });
  };
  const tick = () => {
    const node = ensure();
    let text = '';
    if ((P.started || $('cover').hidden) && !P.done) {
      const b = BEATS[P.i];
      const full = $('ui').querySelector('.card.screen');
      if (!full && !(!b.ask && P.waiting)) text = lineFor(b.id, P.t);
    }
    if (text !== last) { last = text; node.textContent = text; node.hidden = !text; }
    if (text) place();
    requestAnimationFrame(tick);
  };
  window.BILINGUAL = { init: () => requestAnimationFrame(tick) };
})();
