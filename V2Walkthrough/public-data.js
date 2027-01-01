// Public Google reviews, shown below the recommendations card.
// Only fields the Places API (New) returns without the owner's sign-in. All values are fictional sample data.
//   publicData(container, business)  // a profile from biz.js
(function () {
  // Reviewer names are made up
  const NAMES = ['Aarav M.', 'Neha P.', 'Rohan D.', 'Isha K.', 'Kabir S.']

  const CSS = `
#publicData{margin-top:16px;background:#fff;border-radius:8px;padding:24px;font-size:14px;line-height:18px;color:#18181a}
#publicData h2{margin:0 0 12px;font-size:16px;line-height:20px;font-weight:400}
#publicData p{margin:4px 0 0;color:#5f6166}
/* Cards, banner and hover note as in Reviews V2 onboarding when Google sign-in is skipped */
#publicData .pd-card{background:#fff;border-radius:8px}
#publicData .pd-link{border:0;background:none;padding:0;color:#0f67ea;font:inherit;cursor:pointer}
#publicData .pd-link:hover{text-decoration:underline}
/* footer: the earlier Google prompt, without its grey background */
#publicData .pc-foot{display:flex;flex-wrap:wrap;align-items:center;gap:4px;min-height:41px}
#publicData .pc-foot img{margin-right:4px}
#publicData .pd-list{display:flex;flex-direction:column;gap:16px}
#publicData .pd-card{position:relative;display:flex;flex-direction:column;gap:8px;padding:16px 15px;border:1px solid #f2f2f2;transition:border-color .15s,box-shadow .15s}
#publicData .pd-card:hover,#publicData .pd-card:focus-within{z-index:3;margin-bottom:-48px;border-color:#89b9ff;box-shadow:0 8px 12px rgba(0,0,0,.12)}
#publicData .pd-by{display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-height:24px;font-size:12px;line-height:16px;color:#5f6166}
#publicData .pd-by b{font-weight:600}
#publicData .pd-dot{width:2px;height:2px;border-radius:50%;background:#c8c8c8}
#publicData .pd-card p{margin:0;line-height:22px}
#publicData .pd-gate{display:none;flex-wrap:wrap;align-items:center;gap:4px 8px;min-height:32px;margin-top:8px;padding:6px 8px;border-left:2px solid #89b9ff;border-radius:2px;background:#f2f5f5}
#publicData .pd-card:hover .pd-gate,#publicData .pd-card:focus-within .pd-gate{display:flex}
#publicData .pd-stars{display:inline-flex;gap:4px}
#publicData .pd-stars img{width:12px;height:12px}
@media(max-width:760px){#publicData .pd-card:hover,#publicData .pd-card:focus-within{margin-bottom:0}}
`

  function assets() {
    if (document.getElementById('publicDataStyle')) return
    const font = document.createElement('link')
    font.rel = 'stylesheet'
    // Includes the dashboard's own icon names (forum, language): this face takes over the same family.
    font.href = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20,400,0..1,0&icon_names=add,add_location,arrow_forward,call,cancel,check,check_circle,chevron_right,close,expand_more,forum,language,local_cafe,location_on,room_service,schedule,search,star&display=block'
    const style = document.createElement('style')
    style.id = 'publicDataStyle'
    style.textContent = CSS
    document.head.append(font, style)
  }

  const stars = n => `<span class="pd-stars" role="img" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5].map(i => `<img src="assets/review-star${i <= n ? '' : '-empty'}.svg" alt="">`).join('')}</span>`
  const dot = '<span class="pd-dot" aria-hidden="true"></span>'
  window.publicData = function (container, biz) {
    assets()
    container.querySelector('#publicData')?.remove()

    const reviews = biz.reviews.map(([rating, when, text], i) => {
      const mood = rating === 5 ? 'positive' : 'neutral'
      return `
      <article class="pd-card" tabindex="0">
        <div class="pd-by">
          <img src="assets/platform-gbp.svg" alt="Google" width="24" height="24">
          <b>${NAMES[i]}</b>${dot}<span>${when}</span>${dot}${stars(rating)}
          <img src="assets/sentiment-${mood}.svg" alt="${mood} sentiment" width="16" height="16">
        </div>
        <p>${BIZ.esc(text)}</p>
        <div class="pd-gate">
          <img src="assets/google-g-badge.svg" alt="" width="20" height="20">
          <span>To view &amp; manage replies,</span>
          <button type="button" class="pd-link">Connect Google Account</button>
        </div>
      </article>`
    }).join('')

    const section = document.createElement('section')
    section.id = 'publicData'
    section.setAttribute('aria-label', 'Google reviews')
    section.innerHTML = `
      <h2>Reviews</h2>
      <div class="pd-list">${reviews}</div>
      <div class="pc-foot">
        <img src="assets/google-g-mark.svg" alt="" width="16" height="16">
        <button type="button" class="pd-link">Connect Google Account</button>
        <span>to see and reply to ${biz.total - 5} more reviews</span>
      </div>`

    // Same stop as the top-bar button: the prototype ends before Google sign-in
    section.querySelectorAll('.pd-link').forEach(b => { b.onclick = () => document.getElementById('connect').click() })
    container.append(section)
  }
})()
