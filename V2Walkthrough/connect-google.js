/* Connect Google Business Profile: prototype only, copied from AI Onboarding Reviews.
   No real sign-in and no network: picking any row just continues.
   window.connectGoogle({ business: { name, address }, onConnected({ name, address, optIn }) }) */
(() => {
  const GROUPS = ['Barista Coffee', 'Nothing Before Coffee', 'Sleepy Owl Coffee', 'Blue Tokai Coffee', 'Chaayos'];
  const GENERIC = ['MG Road', 'Civil Lines', 'Model Town', 'Station Road', 'City Centre', 'Sector 5'];
  // [city, state, other spellings, areas]
  const CITIES = [
    ['Bangalore', 'Karnataka', ['bengaluru'], ['Indiranagar', 'Koramangala', 'HSR Layout', 'Jayanagar', 'Whitefield', 'JP Nagar']],
    ['Jaipur', 'Rajasthan', [], ['Vaishali Nagar', 'C-Scheme', 'Malviya Nagar', 'Mansarovar', 'Raja Park', 'Tonk Road']],
    ['Mumbai', 'Maharashtra', ['bombay'], ['Bandra West', 'Andheri West', 'Lower Parel', 'Colaba', 'Powai', 'Juhu']],
    ['New Delhi', 'Delhi', ['delhi'], ['Hauz Khas', 'Connaught Place', 'Saket', 'Rajouri Garden', 'Defence Colony', 'Lajpat Nagar']],
    ['Pune', 'Maharashtra', [], ['Koregaon Park', 'Baner', 'Kalyani Nagar', 'Aundh', 'Viman Nagar', 'Kothrud']],
    ['Hyderabad', 'Telangana', [], ['Banjara Hills', 'Jubilee Hills', 'Gachibowli', 'Madhapur', 'Kondapur', 'Begumpet']],
    ['Chennai', 'Tamil Nadu', ['madras'], ['Adyar', 'T. Nagar', 'Anna Nagar', 'Besant Nagar', 'Nungambakkam', 'Velachery']],
    ['Kolkata', 'West Bengal', ['calcutta'], ['Park Street', 'Salt Lake', 'Ballygunge', 'New Town', 'Gariahat', 'Alipore']],
    ['Ahmedabad', 'Gujarat', [], ['Navrangpura', 'Satellite', 'Prahlad Nagar', 'Bodakdev', 'Thaltej', 'Vastrapur']],
    ['Gurugram', 'Haryana', ['gurgaon'], ['DLF Phase 4', 'Sector 29', 'Golf Course Road', 'Sohna Road', 'Cyber City', 'Sector 56']],
    ...[['Indore', 'Madhya Pradesh'], ['Bhopal', 'Madhya Pradesh'], ['Lucknow', 'Uttar Pradesh'], ['Noida', 'Uttar Pradesh'],
      ['Agra', 'Uttar Pradesh'], ['Varanasi', 'Uttar Pradesh'], ['Chandigarh', 'Chandigarh'], ['Ludhiana', 'Punjab'],
      ['Amritsar', 'Punjab'], ['Dehradun', 'Uttarakhand'], ['Kochi', 'Kerala'], ['Thiruvananthapuram', 'Kerala'],
      ['Coimbatore', 'Tamil Nadu'], ['Madurai', 'Tamil Nadu'], ['Mysuru', 'Karnataka'], ['Mangaluru', 'Karnataka'],
      ['Goa', 'Goa'], ['Surat', 'Gujarat'], ['Vadodara', 'Gujarat'], ['Nagpur', 'Maharashtra'], ['Nashik', 'Maharashtra'],
      ['Visakhapatnam', 'Andhra Pradesh'], ['Vijayawada', 'Andhra Pradesh'], ['Bhubaneswar', 'Odisha'], ['Patna', 'Bihar'],
      ['Ranchi', 'Jharkhand'], ['Raipur', 'Chhattisgarh'], ['Guwahati', 'Assam'], ['Udaipur', 'Rajasthan'],
      ['Jodhpur', 'Rajasthan']].map(([c, s]) => [c, s, [], GENERIC]),
  ];

  const CSS = `
#gc-root { position: relative; z-index: 1000; font: 14px/18px "Source Sans Pro", "Source Sans 3", system-ui, sans-serif; color: #18181A; text-align: left; -webkit-font-smoothing: antialiased; }
#gc-root * { box-sizing: border-box; margin: 0; padding: 0; letter-spacing: normal; }
#gc-root [hidden] { display: none !important; }
#gc-root img { display: block; }
#gc-root button, #gc-root input { font: inherit; color: inherit; }
#gc-root :focus-visible { outline: 2px solid #0F67EA; outline-offset: 2px; }

#gc-root .gc-gauth { position: fixed; inset: 0; z-index: 2; overflow: auto; display: flex; flex-direction: column; align-items: center; justify-content: safe center; padding: 24px; background: #F0F4F9; font-family: "Google Sans", Roboto, Arial, sans-serif; color: #1F1F1F; }
#gc-root .gc-gauth__card { flex-shrink: 0; width: min(1040px, 100%); border-radius: 28px; background: #fff; overflow: hidden; outline: 0; }
#gc-root .gc-gauth__bar { display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-bottom: 1px solid #C4C7C5; font-size: 14px; line-height: 20px; color: #444746; }
#gc-root .gc-gauth__body { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; padding: 36px 36px 64px; }
#gc-root .gc-gauth__intro img { margin: 12px 0 0 9px; }
#gc-root .gc-gauth__intro h2 { margin-top: 18px; font: 400 44px/52px "Google Sans", Roboto, Arial, sans-serif; color: #1F1F1F; }
#gc-root .gc-gauth__side { padding-top: 24px; }
#gc-root .gc-gauth__list { list-style: none; }
#gc-root .gc-gauth__list li { border-bottom: 1px solid #C4C7C5; }
#gc-root .gc-gauth__account { width: 100%; display: flex; align-items: center; gap: 12px; padding: 12px 0; border: 0; background: none; text-align: left; cursor: pointer; transition: background-color 150ms ease; }
#gc-root .gc-gauth__account:hover { background: #F8FAFD; }
#gc-root .gc-gauth__avatar { width: 28px; height: 28px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: #0B57D0; color: #fff; font-size: 14px; font-weight: 500; }
#gc-root .gc-gauth__account b { display: block; font-size: 14px; font-weight: 500; line-height: 20px; }
#gc-root .gc-gauth__account small { display: block; font-size: 12px; line-height: 16px; color: #444746; }
#gc-root .gc-gauth__other { width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; }
#gc-root .gc-gauth__legal { margin-top: 36px; font-size: 14px; line-height: 20px; color: #444746; }
#gc-root .gc-gauth__legal a { color: #0B57D0; text-decoration: none; }
#gc-root .gc-gauth__foot { width: min(1040px, 100%); display: flex; justify-content: space-between; padding: 24px 16px 0; font-size: 12px; color: #1F1F1F; }
#gc-root .gc-gauth__lang { display: inline-flex; align-items: center; gap: 12px; }
#gc-root .gc-gauth__links { display: flex; gap: 32px; }
#gc-root .gc-gauth__links a { color: #1F1F1F; text-decoration: none; }

#gc-root .gc-modal { position: fixed; inset: 0; z-index: 1; }
#gc-root .gc-modal__overlay { position: absolute; inset: 0; background: rgba(24, 24, 26, 0.64); }
#gc-root .gc-modal__panel { position: absolute; left: 50%; top: 39px; width: min(1386px, calc(100vw - 54px)); height: min(721px, calc(100vh - 78px)); margin-left: calc(min(1386px, calc(100vw - 54px)) / -2); display: flex; flex-direction: column; border-radius: 8px; background: #F8F9FA; box-shadow: 0 12px 16px rgba(0, 0, 0, 0.16); outline: 0; }
#gc-root .gc-modal__head { display: flex; align-items: center; justify-content: space-between; padding: 16px; }
#gc-root .gc-modal__tab { display: flex; flex-direction: column; gap: 4px; }
#gc-root .gc-modal__tab::after { content: ""; height: 4px; background: #FFCB00; }
#gc-root .gc-modal__label { display: flex; align-items: center; gap: 4px; padding: 0 8px; font-size: 14px; line-height: 18px; font-weight: 400; }
#gc-root .gc-close { width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; border: 0; border-radius: 4px; background: none; cursor: pointer; }
#gc-root .gc-close:hover { background: #F2F5F5; }
#gc-root .gc-modal__body { flex: 1; min-height: 0; display: flex; padding: 0 16px; }
#gc-root .gc-modal__foot { display: flex; align-items: center; justify-content: flex-end; gap: 16px; padding: 16px; }
#gc-root .gc-btn { height: 32px; min-width: 100px; padding: 0 16px; border: 0; border-radius: 2px; background: #0F67EA; color: #fff; cursor: pointer; transition: background-color 150ms ease; }
#gc-root .gc-btn:hover { background: #004FD2; }
#gc-root .gc-btn:active { background: #0037BA; }
#gc-root .gc-check { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; }
#gc-root .gc-check input { appearance: none; -webkit-appearance: none; width: 16px; height: 16px; background: url("assets/checkbox-off.svg") center / contain no-repeat; cursor: pointer; }
#gc-root .gc-check input:checked { background-image: url("assets/checkbox-on.svg"); }
#gc-root .gc-connect { flex: 1; min-width: 0; min-height: 0; display: flex; background: #fff; border-radius: 8px; overflow: hidden; }
#gc-root .gc-groups { width: 308px; flex-shrink: 0; border-right: 1px solid #F2F2F2; overflow-y: auto; }
#gc-root .gc-groups__title { padding: 16px 15px; border-bottom: 1px solid #F2F2F2; font-weight: 600; color: #5F6166; }
#gc-root .gc-groups ul { list-style: none; padding: 8px 0; display: flex; flex-direction: column; gap: 8px; }
#gc-root .gc-group { display: block; width: 100%; height: 34px; padding: 0 8px 0 13px; border: 0; border-left: 2px solid transparent; background: none; text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer; }
#gc-root .gc-group:hover { background: #F8F9FA; }
#gc-root .gc-group.is-active { border-left-color: #0F67EA; background: #EDF4FF; font-weight: 600; }
#gc-root .gc-group:focus-visible { outline-offset: -2px; }
#gc-root .gc-locations { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 16px; padding: 16px 16px 16px 30px; overflow-y: auto; }
#gc-root .gc-search { width: 277px; max-width: 100%; height: 32px; flex-shrink: 0; display: flex; align-items: center; padding: 4px 8px; border: 1px solid #F2F5F5; border-radius: 2px; background: #F2F5F5; }
#gc-root .gc-search:focus-within { background: #fff; border-color: #89B9FF; }
#gc-root .gc-search input { flex: 1; min-width: 0; height: auto; border: 0; outline: 0; border-radius: 0; background: none; box-shadow: none; }
#gc-root .gc-search input::placeholder { color: #5F6166; }
#gc-root .gc-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 30px; }
#gc-root .gc-card { min-width: 0; height: 70px; display: flex; align-items: center; gap: 8px; padding: 16px; border: 1px solid #F2F2F2; border-radius: 4px; background: #fff; text-align: left; cursor: pointer; transition: border-color 150ms ease, box-shadow 150ms ease; }
#gc-root .gc-card img { width: 32px; height: 32px; flex-shrink: 0; border-radius: 50%; }
#gc-root .gc-card:hover { border-color: #D8D8D8; }
#gc-root .gc-card.is-selected { border-color: #698EC4; box-shadow: 0 9px 15px rgba(0, 0, 0, 0.08); }
#gc-root .gc-card__text { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
#gc-root .gc-card__name, #gc-root .gc-card__addr { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
#gc-root .gc-card__addr { font-size: 12px; line-height: 16px; color: #5F6166; }
#gc-root .gc-empty { color: #777A80; }
`;

  const HTML = `
<div class="gc-gauth">
  <div class="gc-gauth__card" role="dialog" aria-modal="true" aria-labelledby="gc-gauth-title">
    <div class="gc-gauth__bar"><img src="assets/gc-google-g-color.svg" alt="" width="16" height="17">Sign in with Google</div>
    <div class="gc-gauth__body">
      <div class="gc-gauth__intro">
        <img src="assets/socialpilot-wordmark.svg" alt="SocialPilot" width="133" height="31">
        <h2 id="gc-gauth-title">Choose an account</h2>
      </div>
      <div class="gc-gauth__side">
        <ul class="gc-gauth__list">
          <li><button class="gc-gauth__account" type="button" data-account>
            <span class="gc-gauth__avatar" aria-hidden="true">J</span>
            <span><b>John Doe</b><small>john.doe@gmail.com</small></span>
          </button></li>
          <li><button class="gc-gauth__account" type="button" data-account>
            <span class="gc-gauth__other" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.2" stroke="#444746" stroke-width="1.6"/><circle cx="12" cy="10" r="3" stroke="#444746" stroke-width="1.6"/><path d="M6.5 18.2c1.3-2 3.2-3 5.5-3s4.2 1 5.5 3" stroke="#444746" stroke-width="1.6"/></svg></span>
            <span><b>Use another account</b></span>
          </button></li>
        </ul>
        <p class="gc-gauth__legal">Before using this app, you can review SocialPilot’s <a href="#" data-dead>Privacy Policy</a> and <a href="#" data-dead>Terms of Service</a>.</p>
      </div>
    </div>
  </div>
  <div class="gc-gauth__foot">
    <span class="gc-gauth__lang">English (United States)<svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 3.5 5 6.5 8 3.5" fill="#444746"/></svg></span>
    <span class="gc-gauth__links"><a href="#" data-dead>Help</a><a href="#" data-dead>Privacy</a><a href="#" data-dead>Terms</a></span>
  </div>
</div>
<div class="gc-modal" hidden>
  <div class="gc-modal__overlay" data-close></div>
  <div class="gc-modal__panel" role="dialog" aria-modal="true" aria-labelledby="gc-title" tabindex="-1">
    <header class="gc-modal__head">
      <div class="gc-modal__tab"><span class="gc-modal__label" id="gc-title"><img src="assets/gbp-store.svg" alt="" width="16" height="16">Connect Google Business Profile</span></div>
      <button class="gc-close" type="button" data-close aria-label="Close"><img src="assets/close-24.svg" alt="" width="24" height="24"></button>
    </header>
    <div class="gc-modal__body">
      <div class="gc-connect">
        <nav class="gc-groups" aria-label="GBP groups">
          <p class="gc-groups__title">GBP Groups</p>
          <ul></ul>
        </nav>
        <div class="gc-locations">
          <label class="gc-search"><input type="search" placeholder="Search" aria-label="Search locations"><img src="assets/search-24.svg" alt="" width="24" height="24"></label>
          <div class="gc-grid" role="radiogroup" aria-label="Locations"></div>
        </div>
      </div>
    </div>
    <footer class="gc-modal__foot">
      <label class="gc-check"><input type="checkbox" checked><span>Opt-in for listings</span></label>
      <button class="gc-btn" type="button" data-connect>Connect</button>
    </footer>
  </div>
</div>`;

  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function placeOf(address) {
    const text = address.toLowerCase();
    const hit = CITIES.find(([c, , aka]) => [c.toLowerCase(), ...aka].some(n => new RegExp(`\\b${n}\\b`).test(text)));
    if (hit) return { city: hit[0], state: hit[1], areas: hit[3] };
    const last = address.split(',').pop().trim();
    return { city: last, state: '', areas: ['City Centre', 'Main Market', 'Old Town'] };
  }

  let open = false;
  window.connectGoogle = ({ business, onConnected } = {}) => {
    if (open) return;
    open = true;
    const biz = { name: business?.name || 'Your business', address: business?.address || '' };
    const { city, state, areas } = placeOf(biz.address);
    const where = area => [area, city, state].filter(Boolean).join(', ');
    function locationsFor(gi) {
      if (gi === 0) {  // the given business first, then branches in other areas
        const list = [biz];
        areas.filter(a => !biz.name.endsWith(a) && !biz.address.includes(a))
          .forEach(a => list.length < 8 && list.push({ name: `${biz.name} ${a}`, address: where(a) }));
        return list;
      }
      return areas.slice(0, 4 + gi % 3).map(a => ({ name: `${GROUPS[gi - 1]} ${a}`, address: where(a) }));
    }

    const opener = document.activeElement;
    const behind = [...document.body.children].filter(n => !n.inert);
    const overflow = document.body.style.overflow;
    const root = document.createElement('div');
    root.id = 'gc-root';
    root.innerHTML = `<style>${CSS}</style>${HTML}`;
    behind.forEach(n => (n.inert = true));
    document.body.style.overflow = 'hidden';
    document.body.append(root);

    const $ = s => root.querySelector(s);
    const gauth = $('.gc-gauth'), modal = $('.gc-modal'), panel = $('.gc-modal__panel');
    const groups = $('.gc-groups ul'), grid = $('.gc-grid'), search = $('.gc-search input');
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const fade = (el, from, to, ms, fromT, toT) => el.animate(
      [{ opacity: from, ...(fromT && { transform: fromT }) }, { opacity: to, ...(toT && { transform: toT }) }],
      { duration: still.matches ? 0 : ms, easing: to ? 'cubic-bezier(0.33, 1, 0.68, 1)' : 'cubic-bezier(0.32, 0, 0.67, 0)', fill: 'both' });
    let groupIndex = 0, selected = 0;

    function renderGroups() {
      groups.innerHTML = [biz.name, ...GROUPS].map((n, i) =>
        `<li><button type="button" class="gc-group${i === groupIndex ? ' is-active' : ''}" data-i="${i}" aria-current="${i === groupIndex}">${esc(n)}</button></li>`).join('');
    }
    function renderLocations() {
      const q = search.value.trim().toLowerCase();
      const locs = locationsFor(groupIndex).map((l, i) => ({ ...l, i }))
        .filter(l => !q || (l.name + ' ' + l.address).toLowerCase().includes(q));
      const tabbable = locs.some(l => l.i === selected) ? selected : locs[0]?.i;
      grid.innerHTML = locs.length ? locs.map(l => `
        <button type="button" class="gc-card${l.i === selected ? ' is-selected' : ''}" role="radio" aria-checked="${l.i === selected}" tabindex="${l.i === tabbable ? 0 : -1}" data-i="${l.i}">
          <img src="assets/${l.i === selected ? 'check-circle-selected.svg' : 'location-photo.png'}" alt="" width="32" height="32">
          <span class="gc-card__text"><span class="gc-card__name">${esc(l.name)}</span><span class="gc-card__addr">${esc(l.address)}</span></span>
        </button>`).join('') : '<p class="gc-empty">No locations match your search.</p>';
    }
    function pick(i) {
      selected = i;
      renderLocations();
      grid.querySelector(`[data-i="${i}"]`).focus();
    }

    function close() {
      open = false;
      removeEventListener('keydown', onKey, true);
      root.remove();
      behind.forEach(n => (n.inert = false));
      document.body.style.overflow = overflow;
      if (opener?.isConnected) opener.focus();
    }

    function onKey(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();  // the page's own Escape handlers stay out of it
        return close();
      }
      if (e.key === 'Tab') {  // keep focus inside the top layer
        const layer = gauth.isConnected && !gauth.inert ? gauth : modal;
        const items = [...layer.querySelectorAll('button, input, a[href]')].filter(n => n.tabIndex >= 0);
        const edge = e.shiftKey ? items[0] : items[items.length - 1];
        if (document.activeElement === edge || !items.includes(document.activeElement)) {
          e.preventDefault();
          items[e.shiftKey ? items.length - 1 : 0].focus();
        }
        return;
      }
      const card = e.target.closest?.('#gc-root .gc-card');
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (card && step) {
        e.preventDefault();
        const cards = [...grid.querySelectorAll('.gc-card')];
        pick(+cards[(cards.indexOf(card) + step + cards.length) % cards.length].dataset.i);
      }
    }
    addEventListener('keydown', onKey, true);

    root.addEventListener('click', e => {
      e.stopPropagation();  // page-level "click outside" handlers stay out of it
      const t = e.target;
      if (t.closest('[data-dead]')) return e.preventDefault();
      if (t === gauth || t.closest('[data-close]')) return close();
      if (t.closest('[data-account]')) {  // "signed in": now choose the profile
        if (!modal.hidden) return;
        gauth.inert = true;
        modal.hidden = false;
        fade($('.gc-modal__overlay'), 0, 1, 260);
        fade(panel, 0, 1, 260, 'translateY(8px) scale(0.99)', 'none');
        panel.focus();
        fade(gauth, 1, 0, 180).finished.then(() => gauth.remove());
        return;
      }
      const group = t.closest('.gc-group');
      if (group) {
        groupIndex = +group.dataset.i;
        selected = 0;
        renderGroups();
        renderLocations();
        return groups.querySelector(`[data-i="${groupIndex}"]`).focus();
      }
      const card = t.closest('.gc-card');
      if (card) return pick(+card.dataset.i);
      if (t.closest('[data-connect]')) {
        const loc = locationsFor(groupIndex)[selected];
        const result = { name: loc.name, address: loc.address, optIn: $('.gc-check input').checked };
        close();
        onConnected?.(result);
      }
    });
    search.addEventListener('input', renderLocations);

    renderGroups();
    renderLocations();
    fade(gauth, 0, 1, 260);
    fade($('.gc-gauth__card'), 0, 1, 340, 'translateY(8px)', 'none');
    $('[data-account]').focus();
  };
})();
