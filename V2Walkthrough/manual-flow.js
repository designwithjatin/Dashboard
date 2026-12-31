// "I don't see my business" (PM): no metrics. The dashboard becomes a conversation: AI shows its
// steps, builds a part-filled profile, then asks for what it can't know. All replies are canned.
// Row wording and pattern follow the Reviews V2 onboarding.
(function () {
  const style = document.createElement('style')
  style.textContent = `
.nb-av .ms{width:16px;height:16px;font-size:16px;line-height:16px}
.nb{width:min(640px,100%);margin:0 auto;min-height:calc(100dvh - 186px);display:flex;flex-direction:column;font-size:14px;line-height:18px;color:#18181a}
.nb-thread{flex:1;padding:8px 0 16px}
.nb-thread p{margin:0 0 8px}
.nb-ai{display:block;width:24px;height:24px;margin:16px 0 8px}
.nb-you{margin:16px 0 0 auto;width:fit-content;max-width:80%;padding:12px 16px;border-radius:8px;background:#edf4ff;overflow-wrap:anywhere}
.nb-steps{list-style:none;margin:16px 0;padding:0}
.nb-step{position:relative;display:flex;gap:8px;animation:nb-in .42s cubic-bezier(.33,1,.68,1) both}
.nb-step+.nb-step{margin-top:20px}
.nb-step+.nb-step::before{content:"";position:absolute;left:8px;top:-20px;width:1px;height:20px;background:#f2f2f2}
.nb-step>img{flex:none;width:12px;height:12px;margin:3px 2px}
.nb-step:first-child>img{width:20px;height:20px;margin:-1px -2px 0}
.nb-label{font-style:italic;font-size:12px;line-height:18px;color:#777a80}
.nb-step.done .nb-label{font-style:normal;font-size:14px;color:#18181a}
.nb-step.done>img{animation:nb-pop .34s cubic-bezier(.34,1.56,.64,1) both}
.nb-step:first-child.done>img{animation:none}
.nb-label small{display:block;font-size:12px;line-height:16px;color:#5f6166}
.nb-shimmer{color:transparent;background:linear-gradient(100deg,#777a80 36%,#d8d8d8 48%,#777a80 60%) 0 0/260% 100% no-repeat #777a80;-webkit-background-clip:text;background-clip:text;animation:nb-shimmer 3.2s linear infinite}
@keyframes nb-in{from{opacity:0;transform:translateY(-8px)}}
@keyframes nb-pop{from{opacity:0;transform:scale(.4)}}
@keyframes nb-shimmer{from{background-position:160% 0}to{background-position:-60% 0}}
@media(prefers-reduced-motion:reduce){.nb-step,.nb-step>img,.nb-shimmer{animation:none!important}}
.nb-card{margin:8px 0 16px;padding:16px;background:#fff;border:1px solid #f2f2f2;border-radius:8px}
.nb-card dl{margin:0 0 16px}
.nb-card dl div{display:grid;grid-template-columns:96px minmax(0,1fr);gap:16px;padding:8px 0;border-bottom:1px solid #f2f2f2}
.nb-card dt{color:#5f6166}
.nb-card dd{margin:0;overflow-wrap:anywhere}
.nb-card dd.nb-empty{color:#777a80}
.nb-form{position:sticky;bottom:0;padding:8px 0 16px;background:#f8f9fa}
.nb-form .nb-skip{margin-bottom:8px;height:32px;padding:0 16px;border:1px solid #f2f2f2;border-radius:48px;background:#fff;font:inherit;color:inherit;cursor:pointer}
.nb-form .nb-skip:hover{background:#f5f5f5}
.nb-field{display:flex;align-items:center;gap:8px;padding:7px 8px 7px 16px;background:#fff;border:1px solid #d8d8d8;border-radius:4px}
.nb-field:focus-within{border-color:#89b9ff;box-shadow:0 2px 8px rgba(0,0,0,.12)}
.nb-field input{flex:1;min-width:0;border:0;outline:0;background:none;font:inherit;line-height:24px}
.nb-field button{width:32px;height:32px;display:grid;place-items:center;padding:0;border:0;border-radius:2px;background:#0f67ea;color:#fff;cursor:pointer}
.nb-field button:disabled{background:#c5dbfa;cursor:default}
.nb-field .ms{width:16px;height:16px;font-size:16px;line-height:16px}
`
  document.head.append(style)

  window.createRow = () => `<button type="button" onclick="createBusiness()"><i class="av nb-av" aria-hidden="true"><span class="ms">add</span></i><span class="txt"><span class="who"><b>I don’t see my business</b></span><span class="about"><span class="addr">Create a new Google business profile</span></span></span></button>`

  const ai = '<img class="nb-ai" src="assets/ai-filled.svg" alt="AI">'
  const ASKS = {
    city: ['Which city are you in?', 'City', v => v.length > 2],
    phone: ['While you look, why don’t you add your mobile number? Just so your customers can contact you.', 'Mobile number', v => v.replace(/\D/g, '').length >= 8 && !/[a-z]/i.test(v)],
    street: ['What’s your street address? It helps people find you on the map.', 'Street address', v => v.length > 4],
    zip: ['And your PIN or ZIP code?', 'PIN / ZIP code', v => /^\d{5,6}$/.test(v.replace(/\s/g, ''))]
  }
  let run = 0

  window.createBusiness = function () {
    const typed = ((pop.open ? el('q') : el('find'))?.value || '').trim()
    if (!typed) return
    const mine = ++run
    biz = BIZ.manual(typed); BIZ.save(biz)
    area = biz.area || biz.city || biz.name
    stopSearch(); clearTimeout(loading); pop.close()
    el('brand').textContent = biz.name
    el('branch').textContent = biz.city || 'Location'
    stage('Dashboard')
    out.innerHTML = `<div class="nb"><div class="nb-thread" role="log" aria-live="polite"><div class="nb-you"></div></div><div class="nb-form" hidden><button type="button" class="nb-skip">Skip for now</button><form class="nb-field"><input autocomplete="off"><button type="submit" aria-label="Send" disabled><span class="ms" aria-hidden="true">arrow_forward</span></button></form></div></div>`
    window.scrollTo(0, 0)
    const root = out.firstElementChild, thread = root.querySelector('.nb-thread'), bar = root.querySelector('.nb-form')
    const form = bar.querySelector('form'), input = form.querySelector('input'), send = form.querySelector('button'), skip = bar.querySelector('.nb-skip')
    root.querySelector('.nb-you').textContent = typed
    const alive = () => run === mine && root.isConnected
    const wait = ms => new Promise(r => setTimeout(r, ms))
    const add = html => { const n = document.createElement('div'); n.innerHTML = html; thread.append(n); return n }
    const down = () => window.scrollTo({ top: document.documentElement.scrollHeight })
    const save = () => { biz.rev = (biz.rev || 0) + 1; BIZ.save(biz) }
    let asking = null, queue = []

    function next() {
      asking = queue.shift() || null
      if (!asking) {
        bar.hidden = true
        add(ai + '<p>That’s all I need for now. Review your profile, then connect Google to publish it. Nothing is live yet.</p><button type="button" class="bluej" onclick="fixes()">Review profile</button>')
        return down()
      }
      const [question, label] = ASKS[asking]
      add(ai + `<p>${question}</p>`)
      bar.hidden = false; input.value = ''; send.disabled = true
      input.placeholder = label; input.setAttribute('aria-label', label)
      input.focus({ preventScroll: true }); down()
    }

    const rows = () => [['Name', biz.name], ['Category', biz.category], ['City', biz.city], ['Description', biz.description], ['Phone', biz.phone], ['Street', biz.street], ['PIN / ZIP', biz.zip]]
      .map(([k, v]) => `<div><dt>${k}</dt><dd${v ? '' : ' class="nb-empty"'}>${v ? esc(v) : 'Not added yet'}</dd></div>`).join('')
    const fill = () => { const list = root.querySelector('.nb-card dl'); if (list) list.innerHTML = rows() }

    // Reasoning steps, animated as in the Reviews V2 onboarding
    async function build() {
      const list = add('<ul class="nb-steps"></ul>').firstChild
      const step = (icon, text) => {
        list.insertAdjacentHTML('beforeend', `<li class="nb-step"><img src="assets/${icon}.svg" alt=""><span class="nb-label"><span class="nb-shimmer">${text}</span></span></li>`)
        down(); return list.lastElementChild
      }
      const finish = (li, title, why) => {
        li.classList.add('done')
        li.querySelector('.nb-label').innerHTML = title + (why ? `<small>${why}</small>` : '')
        const img = li.querySelector('img')
        if (!img.src.includes('ai-filled')) img.src = 'assets/nb-check.svg'
      }
      const parent = step('ai-filled', 'Creating an optimized business profile for your business...')
      const work = [
        ['nb-step-competitor', 'researching your competitor ...', 'Researched businesses like yours', biz.category === 'Local Business' ? 'Your name doesn’t say what you sell, so I kept the category general' : `Your name points to “${esc(biz.category)}”, so I set it as the category`],
        ['nb-step-brand', 'updating your brand context ...', 'Updated your brand context', `I only have your name${biz.city ? ' and city' : ''}, so I wrote a short description from that`],
        ['nb-step-profile', 'filling in your business profile ...', 'Filled in what I could', 'I left your phone number and address empty, because I can’t know them']
      ]
      for (const [icon, busy, title, why] of work) {
        await wait(800); if (!alive()) return
        const li = step(icon, busy)
        await wait(900); if (!alive()) return
        finish(li, title, why); down()
      }
      await wait(500); if (!alive()) return
      finish(parent, 'Created your business profile')
      add(ai + `<p>Your business profile is almost ready.</p><div class="nb-card"><dl>${rows()}</dl><button type="button" class="bluej" onclick="fixes()">Review profile</button></div>`)
      queue = [...(biz.city ? [] : ['city']), 'phone', 'street', 'zip']
      await wait(600); if (!alive()) return
      next()
    }

    input.oninput = () => { send.disabled = !input.value.trim() }
    function said(text) {
      const n = add(''); n.className = 'nb-you'; n.textContent = text
      bar.hidden = true; down()
    }
    function answer(text, reply) {
      said(text)
      setTimeout(() => { if (!alive()) return; if (reply) add(ai + `<p>${reply}</p>`); next() }, 500)
    }
    form.onsubmit = e => {
      e.preventDefault()
      const value = input.value.trim()
      if (!value || !asking) return
      const [, label, ok] = ASKS[asking]
      if (!ok(value)) {
        queue.unshift(asking)
        return answer(value, `That doesn’t look like a ${label.toLowerCase().replace('pin / zip', 'PIN or ZIP')}. Try again, or skip it for now.`)
      }
      biz[asking] = asking === 'zip' ? value.replace(/\s/g, '') : value
      if (asking === 'city') { // the same generator fills state and map pin for a known city
        const m = BIZ.manual(`${biz.name} in ${value}`)
        area = biz.area = value; el('branch').textContent = value
        Object.assign(biz, { address: value, state: m.city.toLowerCase() === value.toLowerCase() ? m.state : '', lat: m.lat, lng: m.lng, description: `${biz.name} in ${value} offers ${biz.offers}.`, short: `${biz.category === 'Local Business' ? 'Local business' : biz.category} in ${value}.` })
      }
      save(); fill()
      answer(value, 'Added to your profile.')
    }
    skip.onclick = () => answer('Skip for now', 'No problem. You can add it later from your profile.')
    build()
  }
})()
