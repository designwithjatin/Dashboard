// Floating "Ask about your business" input. Look and behaviour follow the composer in
// prototypes/versions/scenario-reputation-only.html. All answers are canned sample text.
(function () {
  const main = document.querySelector('main'), out = document.getElementById('content')
  if (!main || !out) return

  // A private icon face: the page's subsets of "Material Symbols Rounded" override each other
  const icons = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20,300,0,0&icon_names=arrow_upward,check,close,expand_more,stop_circle&display=block'
  fetch(icons).then(r => r.text()).then(css => {
    const url = css.match(/url\(([^)]+)\)/)
    if (url) new FontFace('AskBarSymbols', `url(${url[1]})`, { weight: '300' }).load().then(f => document.fonts.add(f))
  }).catch(() => {})
  const icon = name => `<span class="ab-i" aria-hidden="true">${name}</span>`
  const AI = '<svg class="ab-ai" viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M2.74082 8.70386C4.54102 8.07253 5.96954 6.64335 6.60064 4.84228C6.82843 4.19221 6.95234 3.49369 6.95234 2.76674C6.95234 3.49381 7.0758 4.19245 7.30299 4.84262C7.9323 6.64355 9.35753 8.07261 11.1596 8.70388C11.8099 8.9317 12.5093 9.05561 13.238 9.05561C12.5091 9.05561 11.8096 9.17909 11.1591 9.40622C9.35737 10.0354 7.93234 11.46 7.30305 13.2585C7.07582 13.908 6.95234 14.6062 6.95234 15.3333C6.95234 14.6063 6.82841 13.9082 6.60058 13.2589C5.96949 11.4602 4.54118 10.0355 2.74123 9.40625C2.09146 9.1791 1.39327 9.05561 0.666667 9.05561C1.39312 9.05561 2.09117 8.93169 2.74082 8.70386ZM10.2613 9.0546C8.81096 8.36618 7.63788 7.19042 6.95142 5.74029C6.26331 7.19052 5.08815 8.36622 3.63847 9.0546C5.08794 9.74089 6.26323 10.9134 6.95143 12.3618C7.63796 10.9135 8.81117 9.74093 10.2613 9.0546Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M11.8211 2.14485C11.5271 2.69475 11.0746 3.14754 10.5249 3.44162C10.0843 3.67736 9.5813 3.8111 9.04766 3.8111C9.58149 3.8111 10.0846 3.94441 10.5254 4.17958C11.0747 4.4727 11.5271 4.92408 11.821 5.47281C12.0567 5.91302 12.1905 6.41589 12.1905 6.94996C12.1905 6.41574 12.3238 5.91275 12.5591 5.47245C12.8523 4.92388 13.3038 4.47263 13.8532 4.17957C14.294 3.94441 14.7978 3.8111 15.3333 3.8111C14.798 3.8111 14.2944 3.67736 13.8536 3.44163C13.304 3.14762 12.8522 2.69496 12.559 2.14521C12.3238 1.70423 12.1905 1.20079 12.1905 0.666667C12.1905 1.20065 12.0568 1.70396 11.8211 2.14485Z"/></svg>'

  const style = document.createElement('style')
  style.textContent = `
#askBusiness{position:fixed;z-index:18;left:90px;right:0;padding:16px 24px 8px;background:linear-gradient(rgba(248,249,250,0),#F8F9FA 24px);pointer-events:none;font-size:14px;line-height:18px;color:#18181A}
main:not(:has(#content .pc)) #askBusiness,main:has(#detailsFrame:not([hidden])) #askBusiness{display:none}
#askBusiness.open{z-index:22}
.ab-inner{max-width:640px;margin:0 auto;transition:max-width .2s ease}
.ab-inner>*{pointer-events:auto}
#askBusiness [hidden]{display:none}
#askBusiness button{font:inherit;cursor:pointer}
#askBusiness button:focus-visible{outline:2px solid #89B9FF;outline-offset:2px}
.ab-i{font-family:AskBarSymbols;font-weight:300;font-style:normal;font-size:20px;line-height:20px;width:20px;height:20px;overflow:hidden;white-space:nowrap;flex:none}
.ab-panel{display:flex;flex-direction:column;background:#fff;border:1px solid #F2F2F2;border-radius:8px;margin-bottom:8px;box-shadow:0 2px 8px rgba(0,0,0,.12)}
.ab-head{display:flex;justify-content:space-between;align-items:center;padding:4px 8px 0 16px;color:#777A80;font-size:12px;line-height:16px}
.ab-x{width:32px;height:32px;display:grid;place-items:center;padding:0;border:0;border-radius:2px;background:none;color:#5F6166}
.ab-x:hover,.ab-sum:hover{background:#ECF3FD}
.ab-thread{max-height:min(280px,40vh);overflow:auto;overscroll-behavior:contain;padding:8px 16px 16px}
.ab-me{width:fit-content;max-width:85%;margin:0 0 16px auto;padding:8px;border-radius:8px;background:#EDF4FF;overflow-wrap:anywhere}
.ab-bot+.ab-me{margin-top:16px}
.ab-bot p{margin:0}
.ab-step{display:flex;align-items:center;gap:8px;min-height:24px;font-style:italic;font-size:12px;line-height:16px;color:#777A80}
.ab-step .ab-ai,.ab-step .ab-i{width:16px;height:16px;font-size:16px;line-height:16px;margin:0 2px}
.ab-working{font-style:normal;font-size:14px;line-height:18px;animation:ab-pulse 1.6s ease-in-out infinite}
.ab-working img{width:20px;height:20px}
@keyframes ab-pulse{50%{opacity:.5}}
.ab-sum{display:flex;align-items:center;gap:4px;margin:0 0 8px;padding:0;border:0;border-radius:2px;background:none;color:#777A80}
#askBusiness .ab-sum{font-style:italic;font-size:12px;line-height:16px}
.ab-sum[aria-expanded=true] .ab-i{transform:rotate(180deg)}
.ab-steps{margin:0 0 8px}
.ab-form{display:flex;flex-wrap:nowrap;align-items:center;gap:8px;margin:0;padding:6px 8px 6px 16px;border:1.5px solid transparent;border-radius:8px;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(90deg,rgba(255,203,0,.45),rgba(15,103,234,.45)) border-box;box-shadow:0 2px 8px rgba(0,0,0,.08);cursor:text}
.open .ab-form{background:linear-gradient(#fff,#fff) padding-box,linear-gradient(90deg,rgba(255,203,0,.7),rgba(15,103,234,.7)) border-box;box-shadow:0 2px 8px rgba(0,0,0,.12)}
.tall .ab-form{flex-wrap:wrap;padding-top:12px}
.ab-form>img{width:20px;height:20px;flex:none}
.ab-form textarea{flex:1;min-width:0;height:18px;max-height:144px;margin:0;padding:0;border:0;outline:0;background:none;resize:none;font:inherit;font-size:14px;line-height:18px;color:#18181A;transition:height .15s ease}
.ab-form textarea::placeholder{color:#777A80}
.tall .ab-form>img{align-self:flex-start}
.tall .ab-form textarea{flex-basis:calc(100% - 28px)}
.ab-go{width:32px;height:32px;flex:none;margin-left:auto;display:grid;place-items:center;padding:0;border:0;border-radius:2px;background:#0F67EA;color:#fff}
.ab-go:hover{background:#004FD2}
#askBusiness .ab-go:disabled{background:#C5DBFA;color:#fff;cursor:default}
#askBusiness .ab-go.stop{background:none;color:#5F6166}
#askBusiness .ab-go.stop:hover{background:#ECF3FD}
.ab-go.stop .ab-i{width:24px;height:24px;font-size:24px;line-height:24px}
.ab-pills{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding-top:8px}
.ab-pills button{display:flex;align-items:center;gap:4px;min-height:32px;padding:0 16px;border:1px solid #F2F2F2;border-radius:48px;background:#fff;color:#18181A}
.ab-pills button:hover{background:#F5F5F5}
.ab-ai{width:16px;height:16px;flex:none;fill:#5F6166}
#content:has(.pc){padding-bottom:var(--ab-space,160px)!important}
@media(max-width:760px){#askBusiness{left:0;padding-left:12px;padding-right:12px}#askBusiness:not(.open) .ab-pills{display:none}}
@media(prefers-reduced-motion:reduce){#askBusiness *{animation:none!important;transition:none!important}}
`
  document.head.append(style)

  const bar = document.createElement('div')
  bar.id = 'askBusiness'
  bar.innerHTML = `<div class="ab-inner">
<section class="ab-panel" aria-label="Answers" hidden><div class="ab-head"><span>Sample answers</span><button type="button" class="ab-x" aria-label="Close answers">${icon('close')}</button></div><div class="ab-thread" role="log" aria-live="polite" tabindex="0"></div></section>
<form class="ab-form"><img src="assets/ai-filled.svg" alt=""><textarea rows="1" aria-label="Ask about your business" placeholder="Ask about your business"></textarea><button type="submit" class="ab-go" aria-label="Send" disabled>${icon('arrow_upward')}</button></form>
<div class="ab-pills" role="group" aria-label="Suggested questions"></div></div>`
  main.insertBefore(bar, document.getElementById('detailsFrame'))
  const $ = s => bar.querySelector(s)
  const panel = $('.ab-panel'), thread = $('.ab-thread'), form = $('.ab-form'), box = $('textarea'), go = $('.ab-go'), pills = $('.ab-pills')

  // Read the numbers from the profile card so they always match the page
  function facts() {
    const stat = [...out.querySelectorAll('.pc-stats .pc-num')].map(d => parseFloat(d.textContent))
    return {
      rating: stat[0], total: stat[1],
      shown: out.querySelectorAll('#publicData .pd-card').length,
      profile: out.querySelector('.pc-foot span')?.textContent || '',
      details: out.querySelector('.pc-foot small')?.textContent || '',
      area: document.getElementById('branch').textContent
    }
  }
  const THEMES = {
    Navrangpura: 'People mention the coffee, the friendly team and comfortable seating. Waiting time, evening crowds and parking come up too.',
    Bodakdev: 'People mention the coffee, quick takeaway and polite staff. Noise at lunch and busy tables come up too.',
    'Prahlad Nagar': 'People mention the coffee, helpful staff and the bright space. Slow service and a wish for more snacks come up too.'
  }
  const QUESTIONS = [
    { q: 'What are reviewers saying?', step: f => `Read ${f.shown} public reviews`,
      a: f => `${THEMES[f.area] || ''} This is from the ${f.shown} public reviews only, out of ${f.total}.` },
    { q: 'What should I fix first?', step: () => 'Checked your profile details',
      a: f => `${f.profile}, with ${f.details}. A good place to start is the business description, the first item under AI Recommendations.` },
    { q: 'Why can’t I see all reviews?', step: () => 'Checked your Google connection',
      a: f => `Google isn’t connected, so only ${f.shown} of ${f.total} reviews show here. Connect your Google account to see and reply to the rest.` }
  ]
  const OTHER = { step: () => 'Checked what is on this dashboard',
    a: f => `This prototype only has sample answers. Right now I can see a ${f.rating} average rating from ${f.total} reviews, ${f.shown} public reviews and a ${f.profile.toLowerCase()}. Try one of the suggested questions.` }

  let timers = [], stop = null, area = ''

  function sync() {
    const busy = !!stop
    go.classList.toggle('stop', busy)
    go.innerHTML = icon(busy ? 'stop_circle' : 'arrow_upward')
    go.setAttribute('aria-label', busy ? 'Stop' : 'Send')
    go.disabled = !busy && !box.value.trim()
    const answering = !panel.hidden
    pills.hidden = answering
  }
  // Stays on one line until the text needs a second one (typing or Enter)
  function grow() {
    bar.classList.remove('tall')
    box.style.transition = 'none'
    box.style.height = '18px'
    const tall = !!box.value && (box.value.includes('\n') || box.scrollHeight > 20)
    bar.classList.toggle('tall', tall)
    const height = tall ? Math.min(144, Math.max(36, box.scrollHeight)) : 18
    box.style.transition = ''
    box.style.height = height + 'px'
  }
  function setOpen(open) {
    bar.classList.toggle('open', open && !document.getElementById('mini')?.open)
    panel.hidden = !(open && thread.childElementCount)
    grow(); sync(); layout()
  }
  const scroll = () => { thread.scrollTop = thread.scrollHeight }
  const add = (cls, html) => {
    const node = document.createElement('div')
    node.className = cls
    node.innerHTML = html || ''
    thread.append(node)
    return node
  }

  function ask(text) {
    if (stop) return
    const f = facts(), item = QUESTIONS.find(x => x.q === text) || OTHER
    add('ab-me').textContent = text
    const bot = add('ab-bot', '<div class="ab-step ab-working"><img src="assets/ai-filled.svg" alt="">Looking into it…</div>')
    const done = () => { timers.forEach(clearTimeout); timers = []; stop = null; sync(); scroll() }
    stop = () => { bot.innerHTML = '<p>Stopped.</p>'; done() }
    box.value = ''
    setOpen(true); box.focus(); scroll()
    timers.push(setTimeout(() => {
      bot.insertAdjacentHTML('beforeend', `<div class="ab-step">${icon('check')}${item.step(f)}</div>`)
      scroll()
    }, 900))
    timers.push(setTimeout(() => {
      bot.innerHTML = `<button type="button" class="ab-sum" aria-expanded="false">${item.step(f)}${icon('expand_more')}</button><div class="ab-steps" hidden><div class="ab-step">${icon('check')}${item.step(f)}</div><div class="ab-step">${icon('check')}Wrote a short answer</div></div><p></p>`
      bot.querySelector('p').textContent = item.a(f)
      const sum = bot.querySelector('.ab-sum')
      sum.onclick = () => {
        const steps = bot.querySelector('.ab-steps')
        steps.hidden = !steps.hidden
        sum.setAttribute('aria-expanded', !steps.hidden)
      }
      done()
    }, 2000))
  }

  QUESTIONS.forEach(({ q }) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.innerHTML = AI + q
    b.onclick = () => ask(q)
    pills.append(b)
  })
  form.onsubmit = e => {
    e.preventDefault()
    if (stop) stop()
    else if (box.value.trim()) ask(box.value.trim())
    box.focus()
  }
  form.onclick = e => { if (!e.target.closest('button')) { box.focus(); setOpen(true) } }
  box.oninput = () => setOpen(true)
  box.onkeydown = e => {
    if (e.key !== 'Enter' || !(e.metaKey || e.ctrlKey) || e.isComposing) return
    e.preventDefault()
    if (!stop && box.value.trim()) ask(box.value.trim())
  }
  $('.ab-x').onclick = () => {
    stop?.()
    thread.textContent = ''
    box.focus(); setOpen(true)
  }
  // Keep focus where it is while pressing a button, so the bar doesn't collapse under the pointer
  bar.addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault() })
  bar.addEventListener('focusin', () => setOpen(true))
  bar.addEventListener('focusout', e => { if (e.relatedTarget && !bar.contains(e.relatedTarget)) setOpen(false) })
  document.addEventListener('pointerdown', e => { if (!bar.contains(e.target)) setOpen(false) })
  bar.addEventListener('keydown', e => { if (e.key === 'Escape') { setOpen(false); box.focus() } })

  // Sit above the prototype strip, make room below the page content, and share the corner with "Getting started"
  let rest = 0
  function layout() {
    const mini = document.getElementById('mini'), strip = document.getElementById('demo')?.offsetHeight || 0
    bar.style.bottom = strip + 'px'
    if (!bar.offsetHeight) return
    if (panel.hidden && !bar.classList.contains('tall')) rest = bar.offsetHeight
    let space = strip + rest + 16
    if (mini && !mini.hidden) {
      const beside = (innerWidth + 90 + 640) / 2 + 8 <= innerWidth - 24 - 244 && innerWidth > 760
      mini.style.bottom = (beside ? strip + 16 : strip + rest) + 'px'
      if (!beside) space += 56
    }
    document.documentElement.style.setProperty('--ab-space', space + 'px')
  }
  new ResizeObserver(layout).observe(bar)
  const pill = document.getElementById('mini')
  if (pill) new MutationObserver(layout).observe(pill, { attributes: true, attributeFilter: ['hidden'] })
  addEventListener('resize', () => { grow(); layout() })
  // A new location starts a new conversation
  new MutationObserver(() => {
    const now = document.getElementById('branch').textContent
    if (now !== area) { area = now; stop?.(); thread.textContent = ''; setOpen(false) }
    layout()
  }).observe(out, { childList: true })
  setOpen(false)
})()
