// Dashboard after Connect Google (PM): same page, nothing removed. Overview, then Profile suggestions, Reviews, Feedback received and Live campaigns as equal cards.
// Loaded after the dashboard scripts; the sign-in and profile picker live in connect-google.js.
(() => {
  let connectedKey = null
  const isConnected = () => !!biz && connectedKey === biz.key
  const unanswered = () => Math.min(12, biz.total) // sample figure

  const style = document.createElement('style')
  style.textContent = `
.cx-card h2{margin:0;font-size:16px;line-height:20px;font-weight:400}
.pc-stats.four{grid-template-columns:repeat(4,minmax(0,1fr))}
@media(max-width:600px){.pc-stats.four{grid-template-columns:repeat(2,minmax(0,1fr))}.pc-stats.four>div:nth-child(3){border:0}}
.cx-card{display:flex;flex-direction:column}
.cx-empty{flex:1;min-height:96px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:4px;font-size:14px;line-height:18px}
.cx-empty span{font-size:12px;line-height:16px;color:#5f6166}
.cx-card .rec-cta{align-self:flex-start}
#publicData .pd-reply{margin-left:auto;padding:0;border:0;background:none;color:#0f67ea;font:400 14px/18px "Source Sans 3",sans-serif;cursor:pointer}
#publicData .pd-gate{display:none!important}
/* no gate once connected, so hovering a review must not shift the others to make room for it */
#publicData .pd-list .pd-card{margin:0!important}`

  const note = (title, text) => openBox(title, '<p>' + text + '</p>')
  const actions = {
    reply: () => note('Reply to review', 'Writing and sending replies is outside this walkthrough.'),
    reviews: () => note('All reviews', 'The full reviews inbox is outside this walkthrough.'),
    feedback: () => note('Request feedback', 'Sending a feedback request is outside this walkthrough.'),
    campaign: () => note('Create a campaign', 'Campaign setup is outside this walkthrough.'),
    contacts: () => note('Import contacts', 'Import is outside this walkthrough.')
  }

  const empty = (title, text, cta, act) => '<section class="panelj cx-card"><h2>' + title[0] + '</h2><div class="cx-empty"><b>' + title[1] + '</b><span>' + text + '</span></div><div class="pc-foot"><button type="button" class="rec-cta" data-cx="' + act + '">' + cta + '<span class="ms" aria-hidden="true">arrow_forward</span></button></div></section>'

  const baseSetup = window.setupCard
  window.setupCard = function () {
    if (!isConnected()) return baseSetup()
    const step = (t, c) => '<div class="stepj' + (c ? ' ' + c : '') + '">' + (c === 'done' ? '<span class="ms fill done-ic" aria-label="Completed">check_circle</span>' : '') + t + '</div>'
    return '<section class="panelj gs"><div class="between"><h3>Getting started</h3><div class="rowj"><small>2 of 4 completed</small><button class="quietj" type="button" onclick="dismissSetup()">Dismiss</button></div></div><div class="stepsj"><div>' + step('Add a location', 'done') + step('Connect review platforms', 'done') + step('Import contacts', 'now') + step('Create a campaign') + '</div><div class="copyj"><h2>Import your contacts</h2><p>Add your customers so you can ask them for reviews and feedback.</p><div class="buttons"><button class="bluej" type="button" data-cx="contacts">Import contacts</button></div></div></div></section>'
  }

  function decorate() {
    const stats = out.querySelector('.pc-stats'), reviews = out.querySelector('#publicData')
    if (!stats || !reviews) return
    if (!style.isConnected) document.head.append(style)
    stats.classList.add('four') // unanswered is its own metric once connected (PM)
    stats.insertAdjacentHTML('beforeend', '<div><p class="pc-num">' + unanswered() + '</p><p>Unreplied reviews</p></div>')

    reviews.querySelectorAll('.pd-by').forEach(by => by.insertAdjacentHTML('beforeend', '<button type="button" class="pd-reply" data-cx="reply">Reply</button>'))
    reviews.querySelector('.pc-foot').innerHTML = '<button type="button" class="rec-cta" data-cx="reviews">View all ' + biz.total + ' reviews<span class="ms" aria-hidden="true">arrow_forward</span></button>'

    out.querySelector('.pc-split').insertAdjacentHTML('afterend', '<div class="pc-split">' +
      empty(['Feedback received', 'No feedback yet'], 'Private feedback from your customers shows here.', 'Request feedback', 'feedback') +
      empty(['Live campaigns', 'No live campaigns'], 'Ask customers for reviews by email or SMS.', 'Create a campaign', 'campaign') + '</div>')
  }

  const baseProfile = window.profile
  window.profile = function () {
    baseProfile()
    if (isConnected()) decorate()
  }

  function connect() {
    window.connectGoogle?.({
      business: { name: biz.name, address: biz.address || [biz.area, biz.city].filter(Boolean).join(', ') },
      onConnected() {
        connectedKey = biz.key
        document.getElementById('connect').hidden = true
        const onDashboard = !out.hidden
        profile()
        if (onDashboard) window.scrollTo(0, 0)
        const mini = document.querySelector('#mini')
        if (mini) {
          mini.querySelector('summary small').textContent = '2 of 4'
          mini.querySelector('.trackj i').style.width = '50%'
        }
      }
    })
  }

  // Connect Google: Getting started, the review links (they press #connect) and the top bar
  document.addEventListener('click', e => {
    const act = e.target.closest('[data-cx]')
    if (act) return actions[act.dataset.cx]()
    const button = e.target.closest('.gs .cn:not(.ghostj), #connect')
    if (button && biz && !isConnected()) connect()
  })
  // the top bar button only makes sense until Google is connected
  new MutationObserver(() => { const b = document.getElementById('connect'); if (isConnected() && !b.hidden) b.hidden = true })
    .observe(document.getElementById('connect'), { attributes: true, attributeFilter: ['hidden'] })
})()
