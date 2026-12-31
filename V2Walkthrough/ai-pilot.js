// "AI Pilot" button and panel on Location Details. Look follows Figma "AI - Location Report"
// 4498:66925. All replies are canned sample text.
(function () {
  const style = document.createElement('style')
  style.textContent = `
#aiFab{position:fixed;right:24px;bottom:24px;z-index:25;width:48px;height:48px;display:grid;place-items:center;padding:0;border:0;border-radius:48px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.12);cursor:pointer}
#aiFab img{width:24px;height:24px}
#aiPilot{position:fixed;right:24px;bottom:82px;z-index:25;width:480px;max-width:calc(100vw - 32px);height:min(620px,calc(100dvh - 106px));display:flex;flex-direction:column;border:2px solid transparent;border-radius:8px;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(90deg,#FFCB00,#0F67EA) border-box;box-shadow:0 51px 54px rgba(15,103,234,.08),0 11px 14px rgba(15,103,234,.09),0 5px 6px rgba(15,103,234,.1),0 -6px 16px rgba(255,220,83,.08),0 -3px 8px rgba(255,220,83,.1);font-size:14px;line-height:18px;color:#18181A;text-align:left}
#aiPilot[hidden],#aiFab[hidden]{display:none}
#aiPilot header{flex:none;display:flex;align-items:center;justify-content:space-between;height:56px;padding:0 16px;border-bottom:1px solid #F2F2F2}
#aiPilot h2{margin:0;font-size:18px;line-height:22px;font-weight:600}
#aiPilot button{font:inherit;color:inherit;cursor:pointer}
#aiPilot button:focus-visible,#aiFab:focus-visible{outline:2px solid #89B9FF;outline-offset:2px}
.ap-actions{display:flex;gap:8px}
.ap-i{font-family:ApSymbols;font-weight:300;font-style:normal;font-size:20px;line-height:20px;width:20px;height:20px;overflow:hidden;white-space:nowrap;flex:none}
.ap-x{width:32px;height:32px;display:grid;place-items:center;padding:0;border:0;border-radius:2px;background:none}
#aiPilot .ap-x{color:#5F6166}
.ap-x:hover{background:#ECF3FD}
#aiPilot .ap-drag{position:absolute;top:-10px;left:50%;transform:translateX(-50%);width:32px;height:16px;display:grid;place-items:center;padding:0;border:1px solid #D8D8D8;border-radius:2px;background:#fff;color:#5F6166;cursor:ns-resize;touch-action:none}
.ap-drag .ap-i{font-size:16px;line-height:16px;width:16px;height:16px;transform:rotate(90deg)}
.ap-thread{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:16px}
.ap-thread p{margin:0 0 8px}
.ap-ai{display:block;width:24px;height:24px;margin-bottom:8px}
.ap-you{margin:16px 0}
.ap-you>small{display:block;margin-bottom:4px;font-size:12px;line-height:16px;font-weight:600;color:#5F6166}
.ap-you>div{display:flex;flex-direction:column;gap:8px;padding:16px;border-radius:8px;background:#EDF5FF;overflow-wrap:anywhere}
.ap-you b{display:flex;align-items:center;gap:4px;font-weight:600}
.ap-card{margin-top:8px;border:1px solid #F2F2F2;border-radius:6px;overflow:hidden}
.ap-ask{padding:16px}
.ap-card h3{margin:0 0 8px;padding-left:4px;font-size:14px;line-height:18px;font-weight:600;color:#777A80}
.ap-options{display:flex;flex-direction:column;gap:8px}
#aiPilot .ap-option{width:100%;display:flex;align-items:center;gap:8px;min-height:36px;padding:0 4px;border:0;border-radius:2px;background:none;text-align:left}
.ap-options:not(:hover):not(:focus-within) .ap-option:first-child,#aiPilot .ap-option:hover,#aiPilot .ap-option:focus-visible{background:#F8F9FA}
.ap-option i{width:24px;height:24px;flex:none;display:grid;place-items:center;border:1px solid #F2F2F2;border-radius:80px;background:#F8F9FA;font-style:normal}
.ap-form{flex:none;margin:0;padding:16px;border-top:1px solid #F2F2F2}
.ap-field{display:flex;align-items:flex-end;gap:12px;padding:7px 8px 7px 16px;background:#F2F5F5;border:1px solid #F2F2F2;border-radius:4px}
.ap-field:focus-within{background:#fff;border-color:#89B9FF}
.ap-form textarea{flex:1;min-width:0;height:24px;max-height:96px;margin:0;padding:3px 0;border:0;outline:0;background:none;resize:none;font:inherit;font-size:14px;line-height:18px;color:#18181A}
.ap-form textarea::placeholder{color:#5F6166}
#aiPilot .ap-send{width:24px;height:24px;flex:none;display:grid;place-items:center;padding:0;border:0;border-radius:4px;background:#0F67EA;color:#fff}
#aiPilot .ap-send:disabled{background:#C5DBFA;cursor:default}
.ap-send .ap-i{font-size:16px;line-height:16px;width:16px;height:16px}
.ap-wait{font-style:italic;font-size:12px;line-height:16px;color:#777A80;animation:ap-pulse 1.2s ease-in-out infinite}
@keyframes ap-pulse{50%{opacity:.4}}
@media(prefers-reduced-motion:reduce){.ap-wait{animation:none}}
`
  document.head.append(style)

  // Material Symbols under a private name, so the page's own icon subsets don't override it
  const icons = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20,300,0,0&icon_names=close,drag_indicator,help,history,send&display=block'
  fetch(icons).then(r => r.text()).then(css => {
    const url = css.match(/url\(([^)]+)\)/)
    if (url) new FontFace('ApSymbols', `url(${url[1]})`, { weight: '300' }).load().then(f => document.fonts.add(f))
  }).catch(() => {})
  const icon = name => `<span class="ap-i" aria-hidden="true">${name}</span>`

  const fab = document.createElement('button')
  fab.id = 'aiFab'; fab.type = 'button'; fab.hidden = true
  fab.setAttribute('aria-label', 'Open AI Pilot')
  fab.setAttribute('aria-expanded', 'false')
  fab.innerHTML = '<img src="assets/ai-filled.svg" alt="">'
  const panel = document.createElement('section')
  panel.id = 'aiPilot'; panel.hidden = true
  panel.setAttribute('aria-label', 'AI Pilot')
  const headButton = (name, label) => `<button type="button" class="ap-x" aria-label="${label}">${icon(name)}</button>`
  panel.innerHTML = `<button type="button" class="ap-drag" aria-label="Drag to resize">${icon('drag_indicator')}</button>
<header><h2>AI Pilot</h2><div class="ap-actions">${headButton('history', 'History')}${headButton('help', 'Help')}${headButton('close', 'Close AI Pilot')}</div></header>
<div class="ap-thread" role="log" aria-live="polite"></div>
<form class="ap-form"><div class="ap-field"><textarea rows="1" aria-label="Ask AI anything about this page" placeholder="Ask AI anything about this page..."></textarea><button type="submit" class="ap-send" aria-label="Send" disabled>${icon('send')}</button></div></form>`
  document.body.append(panel, fab)
  const thread = panel.querySelector('.ap-thread'), form = panel.querySelector('.ap-form'), box = panel.querySelector('textarea'), send = panel.querySelector('.ap-send')
  function typed() {
    send.disabled = !box.value.trim() || !!timer
    box.style.height = '24px'
    box.style.height = Math.min(96, Math.max(24, box.scrollHeight)) + 'px' // 0 while the panel is hidden
  }

  const QUESTION = 'Do all AI corrections align with your business details?'
  const OPTIONS = {
    connect: 'Yes they do, Connect Google',
    change: 'I have a few changes',
    explain: 'Help me understand what’s happening'
  }
  let plain = false, key = null, timer = 0, wanted = false

  const add = html => {
    const node = document.createElement('div')
    node.innerHTML = html
    thread.append(node)
    return node
  }
  // The follow-up question: only one set of options is on screen at a time
  function question(title, ids) {
    thread.querySelector('.ap-card')?.remove()
    const card = add(`<div class="ap-ask"><h3></h3><div class="ap-options">${ids.map((id, i) => `<button type="button" class="ap-option" data-do="${id}"><i>${i + 1}</i><span>${OPTIONS[id]}</span></button>`).join('')}</div></div>`)
    card.className = 'ap-card'
    card.querySelector('h3').textContent = title
  }
  const bottom = () => { thread.scrollTop = thread.scrollHeight }
  function start() {
    clearTimeout(timer); timer = 0; plain = false; box.value = ''; typed()
    thread.innerHTML = '<img class="ap-ai" src="assets/ai-filled.svg" alt="AI Pilot"><p>' + (BIZ.load().manual ? 'Your business profile is almost ready. Check the details, and fill in anything that’s still empty.' : 'Business profile is ready for review. You can make changes, or publish right away!') + '</p>'
    question(QUESTION, ['connect', 'change', 'explain'])
    thread.scrollTop = 0
  }
  function reply(said, html, then) {
    thread.querySelector('.ap-card')?.remove()
    const you = add(`<small>YOU</small><div><b><img src="assets/ask-ai-arrow.svg" alt="" width="16" height="16">Ask AI</b><span></span></div>`)
    you.className = 'ap-you'
    you.querySelector('div>span:last-child').textContent = said
    const wait = add('<p class="ap-wait">Working on it…</p>')
    bottom()
    timer = setTimeout(() => {
      timer = 0
      typed()
      wait.innerHTML = '<img class="ap-ai" src="assets/ai-filled.svg" alt="">' + html
      then()
      bottom()
    }, 900)
    typed()
  }
  const ACTIONS = {
    connect: () => {}, // dead click until the sign-in flow is designed (PM)
    change: () => reply(OPTIONS.change, '<p>Sure. Edit any field on the page, or tell me what you’d like to change.</p>', () => {
      question(QUESTION, ['connect', 'explain'])
      box.focus()
    }),
    explain: () => reply(OPTIONS.explain, BIZ.load().manual ? '<p>I created your profile from the name and city you typed, and picked a category and description to start with.</p><p>Nothing is published until you connect Google.</p>' : plain ? '<p>I filled your profile using your public Google listing and made small edits to a few fields.</p><p>Nothing is published until you connect Google.</p>' : '<p>I filled your profile using your public Google listing, then suggested a category, description, short description, amenities and language. Each suggestion has its reason under the field.</p><p>Nothing is published until you connect Google.</p>', () =>
      question(QUESTION, ['connect', 'change']))
  }

  // "I don't want AI changes": the page reloads with lighter edits and no AI reasons
  function takeOut(said) {
    reply(said, '<p>Done. I removed the AI reasoning and made only small changes to those fields.</p>', () => {
      plain = true
      document.querySelector('.subframe[title="Location Details"]')?.contentWindow.postMessage({ ai: 'plain' }, '*')
      question('Do these details look right?', ['connect', 'change'])
    })
  }

  function open(yes) {
    panel.hidden = !yes
    fab.setAttribute('aria-expanded', String(yes))
    fab.setAttribute('aria-label', yes ? 'Close AI Pilot' : 'Open AI Pilot')
  }
  fab.onclick = () => { wanted = panel.hidden; open(wanted) }
  panel.querySelector('[aria-label="Close AI Pilot"]').onclick = () => { wanted = false; open(false); fab.focus() }
  const drag = panel.querySelector('.ap-drag')
  drag.onpointerdown = e => {
    const from = e.clientY + panel.offsetHeight
    drag.setPointerCapture(e.pointerId)
    drag.onpointermove = m => { panel.style.height = Math.max(320, Math.min(innerHeight - 106, from - m.clientY)) + 'px' }
    drag.onpointerup = () => { drag.onpointermove = null }
  }
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') { wanted = false; open(false); fab.focus() } })
  thread.onclick = e => {
    const button = e.target.closest('[data-do]')
    if (button && !timer) ACTIONS[button.dataset.do]()
  }

  box.oninput = typed
  box.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit() } }
  form.onsubmit = e => {
    e.preventDefault()
    const text = box.value.trim()
    if (!text || timer) return
    box.value = ''
    if (/\b(don[’']?t want|do not want|remove|undo|revert|without|no)\b[^.?!]{0,30}\bai\b/i.test(text)) return takeOut(text)
    const answer = /^(yes|yeah|yep|sure|ok(ay)?|publish( it)?|go ahead)\b/i.test(text)
      ? '<p>Great. I’ll publish it once Google is connected. Nothing is live yet.</p>'
      : /^(no|nope|not now|don[’']?t publish)\b/i.test(text)
        ? '<p>Okay, I won’t publish anything. You can keep editing your profile.</p>'
        : window.aiAnswer(text, BIZ.load(), plain)
    reply(text, answer, () =>
      question(QUESTION, ['connect', 'change', 'explain']))
  }

  // Called by the page switcher; a different business starts a new conversation
  window.aiPilot = {
    show(on, business) {
      if (on && business !== key) { key = business; wanted = false; start() }
      fab.hidden = !on
      open(on && wanted)
    }
  }
})()
