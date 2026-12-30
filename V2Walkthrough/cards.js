// Copied from Reviews V2 (ed62ebe, 2026-12-29) by the walkthrough: the card hub behind the goal screen.
// Only two changes: show() added, and FAST stays on so every step lands on its last frame.
  // Bento hub, Version B (V2, 2026-12-11): ported from the PM-feedback Animation Lab. Self-contained (its own
  // run id, helpers and $); the onboarding talks to it only through window.reviewStory.play(variant) / .stop().
  (() => {
const story = document.getElementById('screen-story');
// =====================================================================
// Bento hub, Version B (2026-12-11): the "business at the centre" board from the bento canvas, brought to life.
//   0–0.6s     the headline settles in; the TWC Jaipur pill pops in at the centre
//   0.25–0.85s the dashed links draw out of the pill, a dot pops at each end
//   0.3–1.3s   six tiles come out from behind the pill to their places (70ms apart, story order)
//   then       each tile plays its own short story (STORIES[tile.dataset.story](el, d0, ok))
// Then the hub holds (HOLD) and hands off into the final screen (a separate screen).
// Entrances ease-out, small overshoot on pops; exits ease-in and shorter.
// =====================================================================
const W = 1152, H = 936;
// Hub timings (real ms; the hub runs at PACE 1, the tile stories at STORY_PACE). Owner + motionmaxxing, 2026-12-14.
const CARD_START = 250;   // the first card leaves after the headline has begun
const CARD_FLY = 620;     // centre → slot, softLand (most of the travel in the first ~150 ms, then a long tail)
const CARD_FROM = .6;     // the card leaves the centre at 60% of its size (identity objects never grow from nothing)
const STORY_PACE = 1.1;   // the stories' own speed (built 1.0; 1.5 felt calm but too long once they run one by one)
const STORY_D0 = -300;    // a story called with d0 = -300 starts its first motion at once
// How far into each story it already is when called (built ms), so that only one living detail is left when the
// card lands: listings → the "Listed across 8" count; ask → John's reply and the blue ticks; reply → the AI reply
// writing itself; rating → the line's last stretch and the 36%; widget → the AI summary resolving; feedback → the stars.
const STORY_SKIP = { listingsStory: 660, askStory: 1010, replyStory: 600, ratingStory: 700, widgetStory: 800, feedbackStory: 800 };
// Measured in the real hub 2026-12-14 (pane in view; card lands at 0.62 s): each story then runs ≈ 1.0–1.5 s from launch
// (reply is the longest: the AI reply writing itself). Re-measure if a story's timings change.
// The next card leaves when the previous card has covered CARD_NEXT_AT of its way (owner, 2026-12-14: "the first
// card is somewhat 90% at finding its place and the second card already starts moving"). Solved on the softLand
// curve: 90% of the travel is done at ~60% of CARD_FLY (≈ 370 ms). The earlier cards' last details finish meanwhile.
const CARD_NEXT_AT = 1;  // PM (2026-12-14): a card finds its place before the next one starts (was .9)
const BENTO_REST = .08, BENTO_BLUR = 1.5;  // the bento behind the final screen: 8% opacity, slightly soft
const CARD_NEXT_MS = (() => { const k = 3.41, d = 1 - Math.exp(-k); return CARD_FLY * -Math.log(1 - CARD_NEXT_AT * d) / k; })();

const HOLD = 0;  // no static hold: the hand-off starts as soon as the last tile story ends (owner, 2026-12-11: "there's a hold for a sec… before the last step"; was 2600)
const $ = s => document.querySelector(s);
const canvas = $('#canvas'), fit = $('#fit'), viewport = $('#viewport');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Eases: the measured curves from the motionmaxxing skill (~/Downloads/Skills/motionmaxxing/runtime/motion.js),
// sampled into CSS linear() so WAAPI plays them exactly. Owner, 2026-12-14: refine the hub with that skill.
const ME = (() => {
  const expoOut = k => { const d = 1 - Math.exp(-k); return t => (1 - Math.exp(-k * t)) / d; };
  const snapRamp = (w, tau) => { const n = w * (1 - Math.exp(-1 / tau)) + (1 - w); return t => (w * (1 - Math.exp(-t / tau)) + (1 - w) * t) / n; };
  const smoothP = q => t => { const a = Math.pow(t, q), b = Math.pow(1 - t, q); return a / (a + b); };
  const lin = f => 'linear(' + Array.from({ length: 41 }, (_, i) => +f(i / 40).toFixed(4)).join(', ') + ')';
  return {
    softLand: lin(expoOut(3.41)),            // firm decelerate: panels, cards, text (the workhorse)
    snapSettle: lin(snapRamp(0.942, 0.118)),  // most of the move at once, long soft tail: hero arrivals, pops
    glide: lin(t => 1 - Math.pow(1 - t, 1.7)),// gentle ease-out: blur-ins, medium moves
    softInOut: lin(smoothP(1.42)),            // symmetric S: opacity, colour, height
    gentleIn: lin(t => Math.pow(t, 2.07)),    // mild acceleration: fade-out / blur-out starts
    accelExit: lin(t => Math.pow(t, 2.6)),    // the leaving curve
  };
})();
// The old names map onto them: EO (landing) → softLand, EIO (on-screen moves) → softInOut, EI (leaving) → gentleIn,
// BACK (pops) → snapSettle: no overshoot anywhere (skill: one spring per film at most, and this one doesn't need it).
const EO = ME.softLand, EIO = ME.softInOut, EI = ME.gentleIn, BACK = ME.snapSettle;
let run = 0, FAST = false, paused = false;
// Pace: every hub timing (delays, durations, staggers, waits) is multiplied by PACE. Owner, 2026-12-11: "way too fast…
// slightly smoother" → the hub plays at 1.5× its built timings (~2.7s → ~4s). The hand-off keeps its own (approved) pace.
const HUB_PACE = 1.5;
let PACE = 1;
const D = ms => (FAST || RM) ? 0 : ms * PACE;
// tw(el, keyframes, {duration, delay, easing}) → Promise<boolean> (false if cancelled by a replay)
function tw(el, kf, o = {}) {
  const a = el.animate(kf, { duration: D(o.duration ?? 300), delay: D(o.delay ?? 0), easing: o.easing ?? EO, fill: 'both' });
  return a.finished.then(() => true, () => false);
}
const wait = ms => FAST || ms <= 0 ? Promise.resolve(true) : canvas.animate(null, { duration: ms * PACE }).finished.then(() => true, () => false);
const all = ps => Promise.all(ps).then(r => r.every(Boolean));
// Position of n inside root in unscaled stage px (ignores transforms and the canvas scale)
function at(n, root = canvas) {
  let x = 0, y = 0;
  for (let e = n; e && e !== root;) {
    x += e.offsetLeft; y += e.offsetTop;
    const p = e.offsetParent;
    if (p && p !== root) { x += p.clientLeft; y += p.clientTop; }
    e = p;
  }
  return { x, y };
}

/* ---- tile story 1 · get found everywhere ---- */
// t1 "Get found everywhere" (Version B). The faint grid fades in under the landing tile, the 8 publisher tiles pop in
// one after another as a ripple from the grid's centre (nearest first), then the "Listed across 8 publishers" chip
// rises in and its number ticks 1 → 8 as it settles. End state = the static design. Hub times (t1: d0 = 300, lands 1050):
//   650–1350 grid · 950–1920 tiles (70ms apart) · 1510–2010 chip rise, count 1510–2160.
const LS_GAP = 70;      // ms between publisher pops
async function listingsStory(el, d0, ok) {
  const stage = el.querySelector('.bt__v').firstElementChild;
  const kids = [...stage.children];
  const grid = kids[0], pubs = kids.slice(1, 9), chip = kids[9];
  // wrap the "8" so it can count; hidden start state, set before any await
  const txt = [...chip.childNodes].find(n => n.nodeType === 3 && /\d/.test(n.textContent));
  const num = document.createElement('span'), END = txt ? +txt.textContent.match(/\d+/)[0] : 0;
  if (txt) {  // one span for the whole label (the chip is a flex row with a gap), the number empty inside it
    const [pre, , post] = txt.textContent.split(/(\d+)/), label = document.createElement('span');
    num.className = 'ls-num';  // drawn by .ls-num::after
    label.append(pre, num, post);
    txt.replaceWith(label);
  }
  // ripple order: nearest the grid's centre first, ties broken clockwise from the top
  const cx = grid.offsetLeft + grid.offsetWidth / 2, cy = grid.offsetTop + grid.offsetHeight / 2;
  const order = pubs.map(p => {
    const dx = p.offsetLeft + p.offsetWidth / 2 - cx, dy = p.offsetTop + p.offsetHeight / 2 - cy;
    return { p, d: Math.round(Math.hypot(dx, dy)), a: (Math.atan2(dx, -dy) + 2 * Math.PI) % (2 * Math.PI) };
  }).sort((u, v) => u.d - v.d || u.a - v.a).map(o => o.p);
  const T0 = d0 + 650;  // first pop, while the tile settles
  // every tw() below is created now, so its backwards fill hides its element before the tile shows
  const anims = [
    tw(grid, [{ opacity: 0, transform: 'scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: d0 + 350 }),
    ...order.map((p, i) => tw(p, [
      { opacity: 0, transform: 'scale(.6)', filter: 'blur(3px)' },
      { opacity: 1, transform: 'none', filter: 'blur(0px)' },
    ], { duration: 480, delay: T0 + i * LS_GAP, easing: BACK })),
    tw(chip, [{ opacity: 0, translate: '0 8px', filter: 'blur(3px)' }, { opacity: 1, translate: '0 0', filter: 'blur(0px)' }],
      { duration: 500, delay: T0 + order.length * LS_GAP }),
    lsCount(num, END, T0 + order.length * LS_GAP),
  ];
  // once landed, drop the icons' finished pops so no leftover transform changes how they're drawn (end = static design)
  return all(anims).then(r => { if (r && ok()) order.forEach(p => p.getAnimations().forEach(a => a.cancel())); return r && ok(); });
}
// The chip's number ticks up to `end`, slowing as it lands: a registered integer property (--ls-n, see story.css)
// animated with WAAPI drives a CSS counter, so Pause, Replay and Skip treat it like every other animation.
function lsCount(num, end, delay) {
  if (!end) return Promise.resolve(true);
  return tw(num, [{ '--ls-n': 1 }, { '--ls-n': end }], { duration: 650, delay, easing: EO });
}

/* ---- tile story 2 · send review request ---- */
// t2 · Send review request (agent B, prefix ak). Hub times (t2: d0 = 370, tile lands at 1120):
//   ~850–1500   the phone rises into place (24px, ease-out, soft blur → focus)
//   ~1250–1770  the request message arrives: pops from its tail corner (top-left), blur → focus
//   ~1830–2250  John taps "Leave a review" (a brief press tint on the link row)
//   ~2000–2480  his reply arrives the same way from the right (tail corner top-right)
//   ~1950–2450  the chat scrolls up under the header so the reply fits in the tile (see AK_SCROLL)
//   ~2420–2680  the reply's double ticks turn from grey to blue (read)
// End state = the static design, except the chat is scrolled up ~47px so the reply bubble is in view
// (in the static design it sits below the tile's bottom edge, only its top 7px show). AK_SCROLL = false keeps it static.
const AK_GREY = '#A3A6AB', AK_SCROLL = true;
async function askStory(el, d0, ok) {
  const phone = el.querySelector('.bt__v > div');
  const chat = phone && phone.querySelector(':scope > div:last-child > div:last-child');
  const [, msg, reply] = chat ? chat.children : [];
  if (!phone || !msg || !reply) return true;
  const link = msg.lastElementChild, ticks = reply.querySelector('svg[viewBox="0 0 16 10"]');
  // hidden start state (before any await)
  phone.style.opacity = 0;
  msg.style.opacity = 0; msg.style.transformOrigin = '0 0';
  reply.style.opacity = 0; reply.style.transformOrigin = '100% 0';
  link.style.borderRadius = '0 0 12px 12px';
  if (ticks) ticks.style.stroke = AK_GREY;
  // how far the chat must scroll so the reply (plus 12px) sits inside the tile's visible area
  const vis = el.querySelector('.bt__v'), head = chat.parentElement.firstElementChild;
  const shift = AK_SCROLL ? Math.max(0, Math.round(at(reply, vis).y + reply.offsetHeight + 12 - vis.clientHeight)) : 0;
  if (shift) { head.style.position = 'relative'; head.style.zIndex = 1; }
  const t = d0 + 480;  // ≈ 850: the tile is settling
  const pop = (n, delay) => tw(n, [
    { opacity: 0, transform: 'scale(.82)', filter: 'blur(4px)' },
    { opacity: 1, filter: 'blur(0px)', offset: .55 },
    { opacity: 1, transform: 'none', filter: 'blur(0px)' }], { duration: 520, delay, easing: BACK });
  const r = await all([
    tw(phone, [{ opacity: 0, transform: 'translateY(24px)', filter: 'blur(3px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }], { duration: 650, delay: t }),
    pop(msg, t + 400),
    tw(link, [{ backgroundColor: 'rgba(15,103,234,0)' }, { backgroundColor: '#ECF3FD', offset: .35 }, { backgroundColor: 'rgba(15,103,234,0)' }], { duration: 420, delay: t + 980, easing: EIO }),
    pop(reply, t + 1150),
    shift ? tw(chat, [{ transform: 'none' }, { transform: `translateY(${-shift}px)` }], { duration: 500, delay: t + 1100, easing: EIO }) : true,
    ticks ? tw(ticks, [{ stroke: AK_GREY }, { stroke: '#0F67EA' }], { duration: 260, delay: t + 1570, easing: EIO }) : true,
  ]);
  if (!ok()) return false;
  if (ticks) ticks.style.stroke = '';
  return r;
}


/* ---- tile story 3 · reply with AI + 5 · show them on your site ---- */
// ---------------------------------------------------------------------
// Agent C: t3 replyStory (prefix rp) and t5 widgetStory (prefix wg).
// ---------------------------------------------------------------------

// Wrap each word of el's text in <span class="cls"> (spaces stay as text), return the spans.
function rpSplit(el, cls) {
  const words = el.textContent.split(/(\s+)/);
  el.textContent = '';
  const out = [];
  words.forEach(p => {
    if (!p) return;
    if (/^\s+$/.test(p)) return el.append(p);
    const s = document.createElement('span'); s.className = cls; s.textContent = p; el.append(s); out.push(s);
  });
  return out;
}
// Hand an element back to its inline style: drop the WAAPI fills and our temporary inline props.
function rpRelease(els, props) {
  els.forEach(e => { props.forEach(p => e.style.removeProperty(p)); e.getAnimations().forEach(a => a.cancel()); });
}

// t3 · Collect reviews, reply with AI. Hub times with d0 = 440 (tile lands at 1190):
//   770–1510   the three review cards settle in, top first (120ms apart, blur → focus, 12px rise)
//   1200–1600  under John's review the reply bubble grows open (the cards below move down with it)
//   1200–2050  a shimmering "Writing in your voice…" label sits on top of the bubble
//   1520–2580  the reply's words resolve one by one (blur → brief blue → ink)
//   2050–2310  the label slips away, so the bubble ends exactly as in the static design
async function replyStory(el, d0, ok) {
  const list = el.querySelector('.bt__v > div'), cards = [...list.children];
  const bub = cards[0].children[2], txt = bub.querySelector('span');
  const saved = bub.innerHTML, css0 = bub.style.cssText;  // (clearing a longhand would also drop the shorthand's value)
  // hidden start: cards invisible, the bubble shut
  cards.forEach(c => (c.style.opacity = 0));
  const SHUT = { height: '0px', paddingTop: '0px', paddingBottom: '0px', marginTop: '0px', opacity: '0' };
  Object.assign(bub.style, SHUT);
  // the label above the reply, and the reply split into words (both inside one column next to the sparkle)
  const body = document.createElement('div'); body.className = 'rp-body';
  const lbl = document.createElement('p'); lbl.className = 'rp-lbl';
  lbl.innerHTML = '<span class="rp-shimmer">Writing in your voice…</span>';
  txt.replaceWith(body); body.append(lbl, txt);
  txt.style.display = 'block';  // it was a flex item (blockified); keep its own 18px line box
  const words = rpSplit(txt, 'rp-w');
  words.forEach(w => (w.style.opacity = 0));

  // 1 · the cards settle in one after another
  const settled = all(cards.map((c, i) => {
    const own = c.style.filter || 'blur(0px)';
    return tw(c, [{ opacity: 0, transform: 'translateY(12px)', filter: 'blur(3px)' }, { opacity: 1, transform: 'none', filter: own }],
      { duration: 520, delay: d0 + 330 + i * 120 });
  }));
  if (!await wait(d0 + 760) || !ok()) return false;

  // 2 · the bubble grows open: measure it open, animate from shut, then let it go back to auto height
  bub.style.cssText = css0;
  const cs = getComputedStyle(bub);
  const open = { height: bub.offsetHeight + 'px', paddingTop: cs.paddingTop, paddingBottom: cs.paddingBottom, marginTop: cs.marginTop };
  const shut = { height: '0px', paddingTop: '0px', paddingBottom: '0px', marginTop: '0px' };
  const grown = all([
    tw(bub, [shut, open], { duration: 400, easing: EIO }),
    tw(bub, [{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: 100 }),
  ]);
  // 3 · the reply's words resolve one by one: out of focus and blue, then ink
  const ink = getComputedStyle(txt).color;
  const wrote = all(words.map((w, i) => tw(w, [
    { opacity: 0, filter: 'blur(3px)', transform: 'translateY(3px)', color: '#0F67EA' },
    { opacity: 1, filter: 'blur(0px)', transform: 'none', color: '#5B8DEF', offset: .45 },
    { opacity: 1, filter: 'blur(0px)', transform: 'none', color: ink },
  ], { duration: 620, delay: 320 + i * 40, easing: 'linear' })));
  if (!await grown || !ok()) return false;
  bub.getAnimations().forEach(a => a.cancel());  // natural height again, so it shrinks with the label
  // 4 · the label slips away while the last words settle
  if (!await wait(850 - 400) || !ok()) return false;
  const gone = tw(lbl, [{ height: lbl.offsetHeight + 'px', opacity: 1, marginBottom: '2px' }, { height: '0px', opacity: 0, marginBottom: '0px' }],
    { duration: 260, easing: EIO });
  if (!await all([settled, wrote, gone]) || !ok()) return false;
  // end state = the static design: original bubble markup, the cards' own inline styles
  bub.innerHTML = saved; bub.style.cssText = css0;
  rpRelease(cards, ['opacity']);
  return true;
}

// t5 · Show them on your site. Hub times with d0 = 580 (tile lands at 1330):
//   880–1480   the browser window rises in; the AI summary shows two grey skeleton bars with a soft sheen
//   1630–1890  the bars fade out (the summary card keeps its size: the real content is laid out underneath)
//   1680–2340  the three ✓ tags pop in one by one (small overshoot)
//   1800–2665  the summary line resolves word by word (blur → focus)
//   2050–2600  Priya's review card rises in last
async function widgetStory(el, d0, ok) {
  const win = el.querySelector('.bt__v > div'), body = win.children[1];
  const sum = body.children[1], card = body.children[2];
  const tagRow = sum.children[1], tags = [...tagRow.children], line = sum.children[2];
  const saved = line.innerHTML;
  // hidden start
  win.style.opacity = 0; card.style.opacity = 0;
  tags.forEach(t => (t.style.opacity = 0));
  const words = rpSplit(line, 'wg-w');
  words.forEach(w => (w.style.opacity = 0));
  sum.style.position = 'relative';
  const bars = [0, 1].map(() => sum.appendChild(Object.assign(document.createElement('span'), { className: 'wg-skel' })));
  bars.forEach(b => (b.style.opacity = 0));

  if (!await wait(d0 + 300) || !ok()) return false;
  // place the bars over the content area (tags row + summary line), measured now that fonts have had time
  const top = tagRow.offsetTop, h = line.offsetTop + line.offsetHeight - top, w = sum.clientWidth - 24;
  [[.28, .86], [.70, .58]].forEach(([y, f], i) => Object.assign(bars[i].style, { top: Math.round(top + h * y - 4) + 'px', width: Math.round(w * f) + 'px', opacity: '' }));
  // 1 · the browser rises in, skeleton showing
  const early = Math.min(0, d0 + 300);  // < 0: the story started part-way in, so the rise is that far along
  const rose = tw(win, [{ opacity: 0, transform: 'translateY(14px)', filter: 'blur(3px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }], { duration: 600, delay: early });
  if (!await wait(750 + early) || !ok()) return false;
  // 2 · the bars fade; the tags pop in; the summary resolves word by word; Priya's card rises in last
  const r = await all([
    rose,
    ...bars.map(b => tw(b, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: EI })),
    ...tags.map((t, i) => tw(t, [{ opacity: 0, transform: 'scale(.8)', filter: 'blur(3px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }],
      { duration: 420, delay: 50 + i * 120, easing: BACK })),
    ...words.map((x, i) => tw(x, [{ opacity: 0, filter: 'blur(3px)', transform: 'translateY(3px)' }, { opacity: 1, filter: 'blur(0px)', transform: 'none' }],
      { duration: 480, delay: 170 + i * 35 })),
    tw(card, [{ opacity: 0, transform: 'translateY(14px)', filter: 'blur(3px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }], { duration: 550, delay: 420 }),
  ]);
  if (!r || !ok()) return false;
  // end state = the static design
  bars.forEach(b => b.remove());
  line.innerHTML = saved;
  rpRelease([win, card, ...tags], ['opacity']);
  sum.style.removeProperty('position');
  return true;
}

/* ---- tile story 4 · rating climb + 6 · private feedback ---- */
// ---- t4 · Watch your rating climb (agent D, prefix rt) ----
// The card rises in; the purple line draws left to right with the area following its tip; each dot pops as the
// tip passes it; "36%" counts 0 → 36 on the same clock as the line (a registered integer custom property, so
// the count lives on the WAAPI clock too: Pause and Replay just work).
const RT_EASE = [.65, 0, .35, 1];  // = EIO, the line's curve; used to time the dot pops to the tip
// Time (0…1) at which a cubic-bezier easing reaches progress p
function rtTimeAt(p, [x1, y1, x2, y2] = RT_EASE) {
  const bz = (s, a, b) => 3 * a * s * (1 - s) ** 2 + 3 * b * s * s * (1 - s) + s ** 3;
  let lo = 0, hi = 1;
  for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; (bz(m, y1, y2) < p ? (lo = m) : (hi = m)); }
  return bz((lo + hi) / 2, x1, x2);
}
async function ratingStory(el, d0, ok) {
  const card = el.querySelector('.bt__v > div');
  const svg = card.querySelector('svg[role="img"]');
  const area = svg.querySelector('polygon'), line = svg.querySelector('polyline');
  const dots = [...svg.querySelectorAll('g[fill="#6B5CE7"] circle')];
  const stat = card.querySelector('.BodySmSemibold'), txt = [...stat.childNodes].find(n => n.nodeType === 3 && /36/.test(n.textContent));
  // geometry: length along the line to each point (the dash draws by length; the area clip follows by x)
  const pts = line.getAttribute('points').trim().split(/\s+/).map(s => s.split(',').map(Number));
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const len = L[L.length - 1], x0 = pts[0][0], xN = pts[pts.length - 1][0];
  // the count: "36" becomes a counter in a fixed-width box (right-aligned, tabular), so "%" never moves.
  // One wrapper replaces the text node, so the flex gap stays the same.
  const wrap = document.createElement('span'), num = document.createElement('span');
  num.className = 'rt-num'; num.textContent = '36';
  wrap.append(num, '%'); txt.replaceWith(wrap);
  num.style.width = num.offsetWidth + 'px';
  num.classList.add('rt-num--on'); num.textContent = '';
  // hidden start (synchronous)
  card.style.opacity = 0;
  line.style.strokeDasharray = `${len} ${len + 4}`;  // gap longer than the line, so the round cap shows no dot before it draws line.style.strokeDashoffset = len;
  area.style.clipPath = `inset(-1px ${xN - x0 + 1}px -1px -1px)`;
  dots.forEach(c => { c.style.transformBox = 'fill-box'; c.style.transformOrigin = 'center'; c.style.opacity = 0; });
  num.style.setProperty('--rt-n', 0);

  const T = d0 + 670, DUR = 1100;  // the climb: lands ~1180 hub ms, done ~2280 (last dot settles ~2620)
  const r = await all([
    tw(card, [{ opacity: 0, transform: 'translateY(12px)', filter: 'blur(3px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }], { duration: 520, delay: d0 + 430 }),
    tw(line, [{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: DUR, delay: T, easing: EIO }),
    // the area's right edge sits under the tip at every point (keyframe per vertex, same curve and clock as the line)
    tw(area, pts.map(([x], i) => ({ clipPath: `inset(-1px ${xN - x}px -1px -1px)`, offset: L[i] / len })), { duration: DUR, delay: T, easing: EIO }),
    tw(num, [{ '--rt-n': 0 }, { '--rt-n': 36 }], { duration: DUR, delay: T, easing: EIO }),
    ...dots.map((c, i) => tw(c, [{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'none' }],
      { duration: 340, delay: T + DUR * rtTimeAt(L[i] / len) - (i ? 40 : 0), easing: BACK })),
  ]);
  if (!r || !ok()) return false;
  // end state = the static design: plain "36%" text again
  wrap.replaceWith(txt);
  [line, area, ...dots].forEach(n => { n.getAnimations().forEach(a => a.cancel()); n.removeAttribute('style'); });
  card.getAnimations().forEach(a => a.cancel()); card.style.opacity = '';  // drop the settled blur(0) layer
  return true;
}

// ---- t6 · Collect private feedback (agent D, prefix fb) ----
// The form rises in; "John Doe" types into the name field (the grey placeholder steps aside); the five stars
// fill one after another; as the fifth fills, Submit turns brand blue.
// END STATE DIFFERS from the static design by brief: name filled, 5 yellow stars, Submit active.
const FB_STAR = '<svg class="fb-star" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path transform="scale(2)" fill="#FFCB00" d="M6 8.66136L3.85083 9.94029C3.77073 9.98644 3.69048 10.0058 3.6101 9.99848C3.52972 9.99112 3.45698 9.96441 3.39188 9.91834C3.32669 9.87219 3.27637 9.8119 3.24093 9.73749C3.20557 9.66308 3.19991 9.58076 3.22394 9.49054L3.79448 7.08246L1.89709 5.46172C1.82619 5.40094 1.78103 5.33052 1.7616 5.25047C1.74208 5.17043 1.74719 5.09265 1.77693 5.01715C1.80667 4.94174 1.84953 4.88009 1.90552 4.83221C1.9615 4.78432 2.03801 4.75302 2.13506 4.7383L4.63904 4.52242L5.61121 2.24845C5.64657 2.16386 5.7002 2.10131 5.77211 2.06078C5.84403 2.02026 5.91999 2 6 2C6.08001 2 6.15598 2.02026 6.22789 2.06078C6.2998 2.10131 6.35343 2.16386 6.38879 2.24845L7.36096 4.52242L9.86494 4.7383C9.96199 4.75302 10.0385 4.78432 10.0945 4.83221C10.1505 4.88009 10.1933 4.94174 10.2231 5.01715C10.2528 5.09265 10.2579 5.17043 10.2384 5.25047C10.219 5.33052 10.1738 5.40094 10.1029 5.46172L8.20552 7.08246L8.77606 9.49054C8.80009 9.58076 8.79443 9.66308 8.75907 9.73749C8.72363 9.8119 8.67331 9.87219 8.60812 9.91834C8.54302 9.96441 8.47028 9.99112 8.3899 9.99848C8.30952 10.0058 8.22927 9.98644 8.14917 9.94029L6 8.66136Z"/></svg>';
const FB_NAME = 'John Doe';
async function feedbackStory(el, d0, ok) {
  const form = el.querySelector('.bt__v > div');
  const field = [...form.querySelectorAll('.BodySmRegular')].find(n => n.textContent.trim() === 'Enter your full name');
  const submit = [...form.querySelectorAll('.BodySmRegular')].find(n => n.textContent.trim() === 'Submit');
  const imgs = [...form.querySelectorAll('img[src*="star-outline-24"]')];
  // the field: placeholder laid over the field (out of flow), the typed name in flow, one span per letter
  field.style.position = 'relative';
  const ph = document.createElement('span');
  ph.className = 'fb-ph'; ph.textContent = field.textContent.trim();
  const typed = document.createElement('span');
  typed.className = 'fb-typed';
  const chars = [...FB_NAME].map(ch => { const s = document.createElement('span'); s.textContent = ch; typed.append(s); return s; });
  const caret = document.createElement('span');
  caret.className = 'fb-caret';
  field.textContent = ''; field.append(ph, typed, caret);
  // the stars: a yellow star sits on each outline star, hidden
  const fills = imgs.map(img => {
    const w = document.createElement('span');
    w.className = 'fb-sw'; img.replaceWith(w); w.append(img); w.insertAdjacentHTML('beforeend', FB_STAR);
    return w.lastChild;
  });
  // hidden start (synchronous)
  form.style.opacity = 0;
  chars.forEach(s => (s.style.opacity = 0));
  caret.style.opacity = 0;
  fills.forEach(f => (f.style.opacity = 0));
  // caret x after each letter (unscaled px inside the field)
  const cx = [typed.offsetLeft, ...chars.map(s => s.offsetLeft + s.offsetWidth)];

  const TY = d0 + 900, CH = 45;                         // typing: ~1550 → 1910 hub ms
  const TS = TY + chars.length * CH + 120, SG = 80;      // stars: ~2030, 80ms apart; last settles ~2660
  const r = await all([
    tw(form, [{ opacity: 0, transform: 'translateY(12px)', filter: 'blur(3px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }], { duration: 520, delay: d0 + 430 }),
    tw(ph, [{ opacity: 1 }, { opacity: 0 }], { duration: 160, delay: TY - 140, easing: EI }),
    ...chars.map((s, i) => tw(s, [{ opacity: 0 }, { opacity: 1 }], { duration: 1, delay: TY + i * CH })),
    // the caret: shows just before the first letter, steps along after each one, goes once the name is in
    tw(caret, [
      { opacity: 0, transform: `translateX(${cx[0]}px)`, easing: 'steps(1, end)' },
      ...cx.map((x, k) => ({ opacity: 1, transform: `translateX(${x}px)`, offset: k ? k / (cx.length + 1) : .001, easing: 'steps(1, end)' })),
      { opacity: 0, transform: `translateX(${cx[cx.length - 1]}px)` },
    ], { duration: (cx.length + 1) * CH, delay: TY - CH, easing: 'linear' }),
    ...fills.map((f, i) => tw(f, [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: TS + i * SG, easing: BACK })),
    ...imgs.map((m, i) => tw(m, [{ opacity: 1 }, { opacity: 0 }], { duration: 160, delay: TS + i * SG, easing: EI })),
    tw(submit, [{ color: '#B3CEF5' }, { color: '#0F67EA' }], { duration: 320, delay: TS + 4 * SG }),
  ]);
  if (!r || !ok()) return false;
  return true;
}

// The hub entrance (shared by every tile). Each tile's own story starts from here.
async function hub(ok) {
  const anims = [];
  const add = p => (anims.push(p), p);
  const biz = $('#hb-biz'), b = at(biz), CX = b.x + biz.offsetWidth / 2, CY = b.y + biz.offsetHeight / 2;
  // PM (2026-12-14): the cards come out of the centre one at a time, each finding its place (top row left to
  // right, then the bottom row); the SocialPilot logo arrives in the centre last and the threads connect.
  // Motion after the motionmaxxing skill (owner, 2026-12-14): a card arrives already moving, decelerating
  // into its place (softLand, a long soft tail, no bounce, never grown from nothing); its content is mostly in
  // place as it lands, so only one living detail finishes in its slot (STORY_SKIP); the next card leaves as
  // that detail ends.
  $('#hb-links').querySelectorAll('path, circle').forEach(n => (n.style.opacity = 0));  // threads stay hidden until the end
  PACE = 1;
  // owner (2026-12-14): the board itself never moves (no camera pan, zoom or creep); only the cards and their content do
  // 1 · the headline settles in
  add(tw($('#hb-head'), [{ opacity: 0, transform: 'translateY(10px)', filter: 'blur(6px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }], { duration: 560, easing: ME.softLand }));
  // 2 · one card at a time: out of the centre to its place, its story already running
  const tiles = [...canvas.querySelectorAll('.bt')];
  if (!await wait(CARD_START) || !ok()) return false;
  const stories = [];
  PACE = STORY_PACE;  // for the whole cards phase, so every story (and its later steps) runs at one speed
  for (const [j, el] of tiles.entries()) {
    const p = at(el), dx = CX - (p.x + el.offsetWidth / 2), dy = CY - (p.y + el.offsetHeight / 2);
    el.style.zIndex = 2 + j;  // the newest card travels over the ones already placed
    const fly = all([
      tw(el, [{ transform: `translate(${dx}px, ${dy}px) scale(${CARD_FROM})` }, { transform: 'none' }], { duration: CARD_FLY, easing: ME.softLand }),
      tw(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 140, easing: 'linear' }),
      tw(el, [{ filter: 'blur(6px)' }, { filter: 'blur(0px)' }], { duration: CARD_FLY * .5, easing: ME.glide }),
    ]);
    const fn = STORIES[el.dataset.story];
    const story = typeof fn === 'function' ? fn(el, STORY_D0 - (STORY_SKIP[el.dataset.story] || 0), ok) : true;
    stories.push(fly, story);
    // PM (2026-12-14): the next card starts only once this one has found its place (CARD_NEXT_AT = 1: the full flight)
    if (!await wait(CARD_NEXT_MS / PACE) || !ok()) { PACE = 1; return false; }
  }
  PACE = 1;
  // owner (2026-12-14): the logo and threads start as soon as the last card has landed (the loop's last wait), not
  // after every story has ended; the remaining details finish alongside
  anims.push(...stories);
  // 3 · the SocialPilot logo arrives in the centre: settling down from a little larger, out of a soft blur, no bounce
  add(tw(biz, [{ transform: 'scale(1.1)' }, { transform: 'none' }], { duration: 700, easing: ME.softLand }));
  add(tw(biz, [{ opacity: 0, filter: 'blur(6px)' }, { opacity: 1, filter: 'blur(3px)', offset: .4 }, { opacity: 1, filter: 'blur(0px)' }], { duration: 380, easing: ME.glide }));
  // 4 · the threads draw out of the logo to every card (uneven 1–3 frame gaps); a dot lands where each meets its card
  const links = $('#hb-links'), GAPS = [0, 40, 70, 110, 130, 170];
  links.querySelectorAll('path').forEach((pth, i) => {
    const len = pth.getTotalLength();
    pth.style.strokeDasharray = `4 4`;
    add(tw(pth, [{ opacity: 0, strokeDashoffset: len }, { opacity: 1, offset: .15 }, { opacity: 1, strokeDashoffset: 0 }], { duration: 520, delay: 300 + GAPS[i], easing: ME.softLand }));
  });
  links.querySelectorAll('circle').forEach((c, i) => {
    c.style.transformBox = 'fill-box'; c.style.transformOrigin = 'center';
    add(tw(c, [{ opacity: 0, transform: 'scale(1.8)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay: 620 + GAPS[i], easing: ME.snapSettle }));
  });
  return all(anims);
}



const STORIES = { listingsStory, askStory, replyStory, ratingStory, widgetStory, feedbackStory };
function build() { canvas.innerHTML = $('#hb-tpl').innerHTML; }

// =====================================================================
// V2: hand-off into the real final screen (#screen-final), as the review story did: the hub steps back and is
// gone, then the title resolves word by word and its highlight draws in; the goal bar fades in already at today's
// value (no star travel); labels follow left to right, then the notes; the art rises; the button comes in.
// The hand-off runs at pace 1 (its timing was approved with the story); the hub at HUB_PACE. No hold between them.
// =====================================================================
function splitWords(el) {
  const words = [];
  const walk = node => [...node.childNodes].forEach(n => {
    if (n.nodeType !== 3) return walk(n);
    const frag = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(p => {
      if (!p) return;
      if (/^\s+$/.test(p)) return frag.append(p);
      const s = document.createElement('span'); s.className = 'st-w'; s.textContent = p; frag.append(s); words.push(s);
    });
    n.replaceWith(frag);
  });
  walk(el);
  return words;
}
const fin = $('#screen-final');
let titled = null;  // [title element, its original HTML] while its words are split
function restoreFinal() {
  if (titled) { titled[0].innerHTML = titled[1]; titled = null; }
  fin.querySelectorAll('.final__content, .final__content *').forEach(el => {
    el.getAnimations().forEach(x => x.cancel());
    ['opacity', 'transform', 'filter', 'translate'].forEach(p => el.style.removeProperty(p));
  });
  fin.querySelectorAll('.final__hl').forEach(h => h.style.removeProperty('background-size'));
}
// Scattered ending (lab v2, owner 2026-12-14): the final screen becomes the centre and the six cards settle at the
// window edges, small, tilted, faded and partly off-screen; the headline, logo and threads blur away.
// side −1 left / +1 right; y = centre as a share of the area under the header; crop = share of the card's width past
// the window edge; rot in degrees; d = start delay (ms). Keep in step with SCATTER in the lab's v2.html.
const SCATTER = {
  t1: { side: -1, y: .17, rot: -4, crop: .12, d: 0 },
  t2: { side: -1, y: .51, rot: 3, crop: .22, d: 70 },
  t4: { side: -1, y: .85, rot: -2, crop: .12, d: 130 },
  t3: { side: 1, y: .17, rot: 4, crop: .12, d: 30 },
  t5: { side: 1, y: .51, rot: -3, crop: .22, d: 100 },
  t6: { side: 1, y: .85, rot: 2, crop: .12, d: 160 },
};
const SCATTER_SCALE = .6, SCATTER_OPACITY = .5, SCATTER_MS = 1100;
function scatter() {
  const vw = innerWidth, top = document.querySelector('.header').getBoundingClientRect().bottom, area = innerHeight - top;
  const s = canvas.getBoundingClientRect().width / W;  // the board's scale on screen
  return [...canvas.querySelectorAll('.bt')].map(el => {
    const o = SCATTER[el.id.replace(/^hb-/, '')], r = el.getBoundingClientRect();
    if (!o) return true;
    const w = r.width * SCATTER_SCALE, x = o.side < 0 ? w * (.5 - o.crop) : vw - w * (.5 - o.crop), y = top + area * o.y;
    const dx = (x - (r.left + r.width / 2)) / s, dy = (y - (r.top + r.height / 2)) / s;
    return tw(el, [{ transform: 'none', opacity: 1 }, { transform: `translate(${dx}px, ${dy}px) rotate(${o.rot}deg) scale(${SCATTER_SCALE})`, opacity: SCATTER_OPACITY }],
      { duration: SCATTER_MS, delay: o.d, easing: ME.softInOut });
  });
}
function behind(on) {  // the board stays put on screen (fixed under the header) while the final screen sits over it
  story.classList.toggle('story--behind', on);
  story.style.top = on ? document.querySelector('.header').getBoundingClientRect().bottom + 'px' : '';
  fin.classList.toggle('final--over', on);
}
async function handoff(ok, variant) {
  PACE = 1;
  const content = fin.querySelector('.final__content'), art = fin.querySelector('.final__art'), cta = fin.querySelector('.final__ctas');
  fin.querySelectorAll('.final__head').forEach(h => (h.hidden = h.dataset.for !== variant));
  const head = fin.querySelector(`.final__head[data-for="${variant}"]`);
  const title = head.querySelector('.final__title'), hl = title.querySelector('.final__hl');
  const goal = head.querySelector('.goal'), track = goal.querySelector('.goal__track');
  const labels = [...goal.querySelectorAll('.goal__labels span')], notes = [...goal.querySelectorAll('.goal__note')];
  titled = [title, title.innerHTML];
  const words = splitWords(title);
  [...words, art, cta, track, ...labels, ...notes].forEach(el => (el.style.opacity = 0));
  if (hl) hl.style.backgroundSize = '0% 11px';
  window.scrollTo(0, 0);
  behind(true);
  fin.hidden = false;
  const T = track.offsetWidth || 634;
  const along = el => (el.style.right ? T : parseFloat(el.style.left) || el.offsetLeft || 0);  // a label's place along the track
  const D0 = 500;  // the final content starts as the cards move out (lab v2: W0 = 500)
  const r = await all([
    ...scatter(),
    ...['#hb-head', '#hb-biz', '#hb-links'].map(q => tw($(q), [{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(3px)' }], { duration: 420, easing: ME.gentleIn })),
    tw(content, [{ transform: 'scale(1.03)' }, { transform: 'none' }], { duration: 2400, delay: D0 - 50, easing: EIO }),
    ...words.map((w, i) => tw(w, [{ opacity: 0, filter: 'blur(3px)', transform: 'translateY(4px)' }, { opacity: 1, filter: 'blur(0px)', transform: 'none' }], { duration: 700, delay: D0 + i * 55 })),
    hl ? tw(hl, [{ backgroundSize: '0% 11px' }, { backgroundSize: '100% 11px' }], { duration: 700, delay: D0 + words.length * 55 + 250, easing: EIO }) : true,
    tw(track, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: D0 + 600 }),
    ...labels.map(l => tw(l, [{ opacity: 0, translate: '0 4px' }, { opacity: 1, translate: '0 0' }], { duration: 400, delay: D0 + 750 + 500 * Math.min(1, along(l) / T) })),
    ...notes.map((n, i) => tw(n, [{ opacity: 0, translate: '0 4px' }, { opacity: 1, translate: '0 0' }], { duration: 450, delay: D0 + 1250 + i * 120 })),
    tw(art, [{ opacity: 0, transform: 'translateY(16px)', filter: 'blur(4px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }], { duration: 800, delay: D0 + 900 }),
    tw(cta, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: D0 + 1200 }),
  ]);
  if (!ok()) return false;
  restoreFinal();  // the end state matches the plain final screen, so drop the split words and inline styles
  return r;       // the board stays behind it (story--behind), its cards scattered at the edges, until stop()
}

function stopAll() {
  [story, fin].forEach(root => root.getAnimations({ subtree: true }).forEach(x => { if (!(x instanceof CSSAnimation)) x.cancel(); }));
}
function resetPage() {
  behind(false);
  ['#fit'].forEach(s => { $(s).style.opacity = ''; $(s).style.transform = ''; $(s).style.filter = ''; });
  canvas.innerHTML = '';
  restoreFinal();
}
function fitCanvas() {
  if (story.hidden) return;
  const s = Math.min(1.1, viewport.clientWidth / W, viewport.clientHeight / H);
  canvas.style.transform = `scale(${s})`;
  fit.style.width = W * s + 'px'; fit.style.height = H * s + 'px';
}
addEventListener('resize', fitCanvas);
const ready = document.fonts.ready;
let variant = 'existing', settle = null;
// Plays the hub (instantly when skip), then the hand-off; resolves true once the final screen is in
async function start(skip = false) {
  const id = ++run;
  stopAll(); resetPage();
  fin.hidden = true; story.hidden = false;
  const ok = () => id === run;
  await ready;
  if (!ok()) return false;
  build(); fitCanvas();
  FAST = skip; PACE = HUB_PACE;
  if (!await hub(ok) || !ok()) { if (ok()) { FAST = false; PACE = 1; } return false; }
  PACE = 1;
  const r = await handoff(ok, variant);
  FAST = false;
  if (r && ok()) { settle?.(true); settle = null; }
  return r;
}
window.reviewStory = {
  // Walkthrough only: the goal screen with the cards already settled, no animation
  show(v) { variant = v; return start(true); },
  // The hub, then the final screen for `variant` (existing / new / fb). Resolves true when the
  // final screen is fully in, false if stopped.
  play(v) {
    settle?.(false);
    variant = v;
    const p = new Promise(res => (settle = res));
    start();
    return p;
  },
  stop() {
    run++;
    settle?.(false); settle = null;
    stopAll(); resetPage();
    story.hidden = true;
  },
};
  })();
  

window.reviewStory.show('new');
let again;
addEventListener('resize', () => { clearTimeout(again); again = setTimeout(() => window.reviewStory.show('new'), 150); });
