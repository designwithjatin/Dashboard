// "I don't see my business" (PM): no metrics. The dashboard becomes a conversation: AI shows its
// steps, builds a part-filled profile, then asks for what it can't know. All replies are canned.
// Row wording and pattern follow the Reviews V2 onboarding.
(function () {
  const style = document.createElement('style')
  style.textContent = `
/* the "not listed" row looks as in the Reviews V2 onboarding: dashed circle, grey text */
button.nb-new .nb-av{display:grid;place-items:center;width:24px;height:24px;flex:none;background:none;border:1px dashed #d8d8d8;border-radius:50%}
button.nb-new b{font-size:14px;line-height:18px;font-weight:600;color:#5f6166}
button.nb-new .addr,button.nb-new small{font-size:12px;line-height:16px;color:#777a80}
.nb{width:min(640px,100%);margin:0 auto;min-height:calc(100dvh - 186px);display:flex;flex-direction:column;font-size:14px;line-height:18px;color:#18181a}
.nb-thread{flex:1;padding:8px 0 16px}
.nb .nb-thread p{margin:0;color:#18181a}
.nb-bot{margin:16px 0}
.nb-you{margin:16px 0 16px auto;width:fit-content;max-width:85%;padding:8px;border-radius:8px;background:#edf4ff;overflow-wrap:anywhere}
.nb-steps{list-style:none;margin:0;padding:0}
.nb-step{display:flex;align-items:center;gap:4px}
.nb-step+.nb-step,.nb-sum+.nb-steps .nb-step{position:relative;margin-top:20px}
.nb-step+.nb-step::before,.nb-sum+.nb-steps .nb-step::before{content:"";position:absolute;left:10px;top:-20px;width:1px;height:20px;background:#d8d8d8}
.nb-ic{display:flex;justify-content:center;align-items:center;width:20px;height:20px;flex:none}
.nb-ic img{width:12px;height:12px}
.nb-ic .nb-check{width:12px;height:12px;fill:none;stroke:#5f6166;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.nb-spark{width:15px;height:15px;fill:url(#nbg);overflow:visible}
.nb-label{min-width:0;font-style:italic;font-size:12px;line-height:16px;color:#777a80}
.nb-step.nb-lead .nb-label{font-size:14px;line-height:18px}
.nb-shimmer{color:transparent;background:linear-gradient(100deg,#777a80 36%,#d8d8d8 48%,#777a80 60%) 0 0/260% 100% no-repeat #777a80;-webkit-background-clip:text;background-clip:text;animation:nb-shimmer 3.2s linear infinite}
.nb-steps .nb-spark path:nth-child(1){transform-origin:10.43px 13.58px;animation:nb-big 2.6s ease-in-out infinite}
.nb-steps .nb-spark path:nth-child(2){transform-origin:18.29px 5.71px;animation:nb-small 2.6s ease-in-out -1.3s infinite}
.nb-sum{display:flex;align-items:center;gap:4px;height:20px;padding:0;border:0;background:none;font-family:inherit;line-height:16px;font-style:italic;font-size:12px;color:#777a80;cursor:pointer}
.nb-sum:hover{color:#5f6166}
.nb-sum>.nb-chev{width:16px;height:16px;fill:currentColor;transition:transform .15s}
.nb-sum[aria-expanded=true]>.nb-chev{transform:rotate(180deg)}
.nb-sum>.nb-spark{margin:0 2px}
.nb-steps.folded{display:none}
.nb-rise{animation:nb-rise .3s cubic-bezier(.23,1,.32,1) both}
@keyframes nb-rise{from{opacity:0;transform:translateY(8px)}}
@keyframes nb-shimmer{from{background-position:160% 0}to{background-position:-60% 0}}
@keyframes nb-big{0%,100%{transform:scale(.9) rotate(-6deg)}50%{transform:scale(1.15) rotate(6deg)}}
@keyframes nb-small{0%,100%{transform:scale(1.15) rotate(10deg);opacity:1}50%{transform:scale(.8) rotate(-10deg);opacity:.5}}
@media(prefers-reduced-motion:reduce){.nb *{animation:none!important;transition:none!important}}
/* design system tertiary (flat) button; its label lines up with the message */
.nb .nb-view{margin:8px 0 0 -16px;height:32px;padding:0 16px;border:0;border-radius:2px;background:none;font:inherit;color:#0f67ea;cursor:pointer}
.nb .nb-view:hover{background:#ecf3fd}
.nb-form{position:sticky;bottom:0;padding:24px 0 8px;background:linear-gradient(rgba(248,249,250,0),#f8f9fa 24px)}
.nb-field{display:flex;align-items:center;gap:8px;margin:0;padding:10px 8px 10px 16px;border:1.5px solid transparent;border-radius:8px;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(90deg,rgba(255,203,0,.45),rgba(15,103,234,.45)) border-box;box-shadow:0 2px 8px rgba(0,0,0,.08)}
.nb-field:focus-within{background:linear-gradient(#fff,#fff) padding-box,linear-gradient(90deg,rgba(255,203,0,.7),rgba(15,103,234,.7)) border-box;box-shadow:0 2px 8px rgba(0,0,0,.12)}
.nb-field>img{width:20px;height:20px;flex:none}
.nb-field input{flex:1;min-width:0;padding:0;border:0;outline:0;background:none;font:inherit;font-size:14px;line-height:18px}
.nb-field input::placeholder{color:#777a80}
.nb-field button{width:32px;height:32px;flex:none;display:grid;place-items:center;padding:0;border:0;border-radius:2px;background:#0f67ea;color:#fff;cursor:pointer}
.nb-field button:hover{background:#004fd2}
.nb-field button:disabled{background:#c5dbfa;cursor:default}
.nb-send{font-family:AskBarSymbols;font-weight:300;font-size:20px;line-height:20px;width:20px;height:20px;overflow:hidden;white-space:nowrap}
.nb-pills{display:flex;justify-content:center;padding-top:8px}
.nb-form .nb-skip{min-height:32px;padding:0 16px;border:1px solid #f2f2f2;border-radius:48px;background:#fff;font:inherit;color:inherit;cursor:pointer}
.nb-form .nb-skip:hover{background:#f5f5f5}
`
  document.head.append(style)

  window.createRow = () => `<button type="button" class="nb-new" onclick="createBusiness()"><i class="av nb-av" aria-hidden="true"><img src="assets/nb-add.svg" alt="" width="16" height="16"></i><span class="txt"><span class="who"><b>I don’t see my business</b></span><span class="about"><span class="addr">Create a new Google business profile</span></span></span></button>`

  // the twinkling spark from the earlier AI dashboard (AI Native Reports)
  const SPARK = '<svg class="nb-spark" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.857 13.5834C14.6412 13.5834 10.4285 9.35181 10.4285 4.15012C10.4285 9.35181 6.19905 13.5834 1 13.5834C6.19905 13.5834 10.4285 17.7983 10.4285 23C10.4285 17.7983 14.6412 13.5834 19.857 13.5834Z"/><path d="M23 5.71665C20.3921 5.71665 18.2857 3.60085 18.2857 1C18.2857 3.60085 16.171 5.71665 13.5715 5.71665C16.171 5.71665 18.2857 7.82409 18.2857 10.4249C18.2857 7.82409 20.3921 5.71665 23 5.71665Z"/></svg>'
  const CHECK = '<svg class="nb-check" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5 4.8 9 10 3.5"/></svg>'
  const CHEVRON = '<svg class="nb-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"/></svg>'
  document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><linearGradient id="nbg" gradientUnits="userSpaceOnUse" x1="19.9" y1="4.5" x2="7.87" y2="16.54"><stop stop-color="#0F67EA"/><stop offset=".32" stop-color="#FFCB00"/><stop offset="1" stop-color="#D97F02"/></linearGradient></svg>')
  const bot = html => `<div class="nb-bot nb-rise">${html}</div>`
  // Questions about the business, each with why it matters (pattern: Reviews V2 onboarding).
  // [question(biz), input placeholder, is the answer usable?]
  const ASKS = {
    city: [() => 'Which city are you in? It helps me write about the area and put you on the map.', 'City', v => v.length > 2],
    known: [b => b.category === 'Local Business'
      ? 'What do you sell or do? It tells people, and Google, when to show you.'
      : `${b.city || 'Your city'} is full of ${b.noun}, so what sets you apart matters. What do people come to yours for?`, 'For example: single-origin pour overs', v => v.length > 2],
    phone: [() => 'Add your mobile number so customers can call you straight from Google.', 'Mobile number', v => v.replace(/\D/g, '').length >= 8 && !/[a-z]/i.test(v)],
    street: [() => 'Where can people find you? Share your street address, with the PIN code if you have it handy.', 'Street address', v => v.length > 4],
    zip: [() => 'What’s the PIN or ZIP code there? Maps use it to place you correctly.', 'PIN / ZIP code', v => /^\d{5,6}$/.test(v.replace(/\s/g, ''))]
  }
  const PHONE = /\+?\d[\d ()-]{6,14}\d/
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
    out.innerHTML = `<div class="nb"><div class="nb-thread" role="log" aria-live="polite"><div class="nb-you"></div></div><div class="nb-form" hidden><form class="nb-field"><img src="assets/ai-filled.svg" alt=""><input autocomplete="off"><button type="submit" aria-label="Send" disabled><span class="nb-send" aria-hidden="true">send</span></button></form><div class="nb-pills"><button type="button" class="nb-skip">Skip for now</button></div></div></div>`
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

    function next(said = '', extra = '') {
      asking = queue.shift() || null
      if (!asking) {
        bar.hidden = true
        add(bot(`<p>${said} That’s all I need for now. Check your profile, then connect Google to publish it. Nothing is live yet.</p>${VIEW}`))
        return down()
      }
      const [question, label] = ASKS[asking]
      const text = (said ? said + (extra ? '<br>' : ' ') : '') + esc(question(biz))
      add(bot(`<p>${text}</p>${extra}`))
      bar.hidden = false; input.value = ''; send.disabled = true
      input.placeholder = label; input.setAttribute('aria-label', label)
      input.focus({ preventScroll: true }); down()
    }

    const VIEW = '<button type="button" class="nb-view" onclick="fixes()">View profile</button>'

    // Reasoning as on the earlier AI dashboard: steps arrive, each holds, the tick draws,
    // the steps fold into one line and the answer rises in
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches
    const anim = (node, frames, ms, more = {}) => node.animate(frames, { duration: still ? 0 : ms, delay: still ? 0 : more.delay || 0, easing: more.easing || 'cubic-bezier(0.33,1,0.68,1)', fill: 'both' }).finished
    async function build() {
      const work = [
        ['nb-step-competitor', 'researching businesses like yours ...', biz.category === 'Local Business' ? 'Kept the category general, as your name doesn’t say what you sell.' : `Set “${esc(biz.category)}” as your category, from your name.`],
        ['nb-step-brand', 'updating your brand context ...', `Wrote a description from your name${biz.city ? ' and city' : ''}.`],
        ['nb-step-profile', 'filling in your business profile ...', 'Left your phone number and address empty, as I can’t know them.']
      ]
      const turn = add(`<div class="nb-bot"><ol class="nb-steps"><li class="nb-step nb-lead"><span class="nb-ic">${SPARK}</span><span class="nb-label nb-shimmer">Creating your business profile...</span></li>${work.map(([icon, busy]) => `<li class="nb-step"><span class="nb-ic"><img src="assets/${icon}.svg" alt=""></span><span class="nb-label">${busy}</span></li>`).join('')}</ol></div>`).firstChild
      const list = turn.firstChild, [lead, ...steps] = list.children
      await Promise.all([...list.children].map((li, i) => anim(li, [{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }], 420, { delay: i * 800 })))
      for (const [i, [, , done]] of work.entries()) {
        await wait(still ? 0 : 1100); if (!alive()) return
        const label = steps[i].querySelector('.nb-label'), box = steps[i].querySelector('.nb-ic')
        await anim(label, [{ opacity: 1 }, { opacity: 0 }], 160)
        label.innerHTML = done; box.innerHTML = CHECK
        anim(label, [{ opacity: 0 }, { opacity: 1 }], 280)
        const tick = box.querySelector('path'), length = tick.getTotalLength()
        tick.style.strokeDasharray = length
        anim(tick, [{ strokeDashoffset: length }, { strokeDashoffset: 0 }], 380)
      }
      await wait(still ? 0 : 1200); if (!alive()) return
      list.getAnimations({ subtree: true }).forEach(a => a.effect.target !== list && a.effect.target.tagName === 'LI' && a.cancel())
      lead.remove(); list.classList.add('folded')
      list.insertAdjacentHTML('beforebegin', `<button type="button" class="nb-sum nb-rise" aria-expanded="false" aria-label="Show how I worked this out">${SPARK}<span>Created your business profile</span>${CHEVRON}</button>`)
      const sum = turn.firstChild
      sum.onclick = () => sum.setAttribute('aria-expanded', String(!list.classList.toggle('folded')))
      queue = [...(biz.city ? [] : ['city']), 'known', 'phone', 'street', 'zip']
      // one message: what was made, the first question, then View profile
      next('Your business profile is ready for review!', VIEW)
    }

    input.oninput = () => { send.disabled = !input.value.trim() }
    function said(text) {
      const n = add(''); n.className = 'nb-you'; n.textContent = text
      bar.hidden = true; down()
    }
    function answer(text, reply) {
      said(text)
      setTimeout(() => { if (alive()) next(reply) }, 700)
    }
    // "people come for our filter coffee" → the description is rewritten around it
    function describe(text) {
      const what = text.replace(/^(people (come|visit)( to us| here)? for|we(’|'| a)re (known|famous) for|known for|famous for|our)\s+/i, '').replace(/[\s,;:.!-]+$/, '')
      const kind = biz.category === 'Local Business' ? 'business' : biz.category.toLowerCase()
      const where = biz.city ? ` in ${biz.city}` : ''
      biz.description = /\b(we|our|i)\b/i.test(what)
        ? `${biz.name} is a ${kind}${where}. ${what[0].toUpperCase() + what.slice(1)}.`
        : `${biz.name} is a ${kind}${where}, known for ${what.charAt(0).toLowerCase() + what.slice(1)}.`
      biz.short = `${biz.category === 'Local Business' ? 'Local business' : biz.category}${where}, known for ${what}.`.slice(0, 150)
      biz.known = what
    }
    form.onsubmit = e => {
      e.preventDefault()
      let value = input.value.trim()
      if (!value || !asking) return
      if (/\?\s*$/.test(value)) { // a question is never saved as an answer
        queue.unshift(asking)
        return answer(value, 'You can change any of this later on your business profile.')
      }
      const typed = value, did = []
      // a phone number or PIN given along the way is picked up too, so it isn't asked again
      const number = asking !== 'phone' && asking !== 'zip' && value.match(PHONE)
      if (number && number[0].replace(/\D/g, '').length >= 8) {
        biz.phone = number[0]; queue = queue.filter(k => k !== 'phone'); did.push('added your number')
        value = value.replace(number[0], '').replace(/[\s,;:-]+$|^[\s,;:-]+|\b(and )?(call|phone|number|mobile)( us)?( is| on| at)?\s*$/gi, '').replace(/[\s,;:.-]+$/, '')
      }
      const pin = asking === 'street' && value.match(/\b\d{6}\b/)
      if (pin) { biz.zip = pin[0]; queue = queue.filter(k => k !== 'zip'); value = value.replace(pin[0], '').replace(/[\s,-]+$/, '') }
      const [, label, ok] = ASKS[asking]
      if (!ok(value)) {
        queue.unshift(asking)
        const need = { city: 'city name', known: 'few more words', phone: 'full mobile number', street: 'full street address', zip: 'PIN or ZIP code' }[asking]
        return answer(typed, `I need a ${need} for that.`)
      }
      if (asking === 'known') { describe(value); did.unshift('rewritten your description around that') }
      else if (asking === 'city') {
        const m = BIZ.manual(`${biz.name} in ${value}`) // the same generator fills state and map pin for a known city
        area = biz.area = value; el('branch').textContent = value
        Object.assign(biz, { city: value, address: value, state: m.city.toLowerCase() === value.toLowerCase() ? m.state : '', lat: m.lat, lng: m.lng, description: `${biz.name} in ${value} offers ${biz.offers}.`, short: `${biz.category === 'Local Business' ? 'Local business' : biz.category} in ${value}.` })
        did.unshift('added your city')
      } else if (asking === 'zip') { biz.zip = value.replace(/\s/g, ''); did.unshift('added your PIN code') }
      else { biz[asking] = value; did.unshift(asking === 'phone' ? 'added your number' : pin ? 'added your address and PIN code' : 'added your address') }
      save()
      answer(typed, `Thanks! I’ve ${did.join(' and ')}.`)
    }
    skip.onclick = () => { if (asking === 'street') queue = queue.filter(k => k !== 'zip'); answer('Skip for now', 'No problem, you can add it later.') }
    build()
  }
})()
