// Prototype only: the profile icon opens a list of dashboard scenarios.
(() => {
  const root = new URL('../../', document.currentScript.src);
  const groups = [
    ['Phase 1 · No AI', [
      ['phase1', 'Cafe Owner, Opted In']
    ]],
    ['Trial · Bundle', [
      ['opted-in', 'Opted In'],
      ['new-gbp', 'New GBP Profile'],
      ['auth-skipped', 'Auth Skipped'],
      ['onboarding-skipped', 'Onboarding Skipped']
    ]],
    ['Converted', [
      ['reputation-only', 'Reputation Only'],
      ['listings-only', 'Listings Only'],
      ['bundle', 'Bundle']
    ]]
  ];
  // scenarios with their own screen; the rest still show the main dashboard
  const designed = { 'phase1': 'prototypes/versions/phase1-opted-in.html', 'opted-in': 'prototypes/versions/AI Native.html', 'new-gbp': 'prototypes/versions/scenario-new-business.html', 'auth-skipped': 'prototypes/versions/scenario-auth-skipped.html', 'reputation-only': 'prototypes/versions/scenario-reputation-only.html', 'listings-only': 'prototypes/versions/scenario-listings-only.html' };

  const button = document.querySelector('header button[aria-label="Profile"]');
  if (!button) return;
  const asked = new URLSearchParams(location.search).get('scenario');
  const current = asked || Object.keys(designed).find(key => location.pathname.endsWith(designed[key])) || 'opted-in';

  const style = document.createElement('style');
  style.textContent = `
    .scn{position:relative;display:inline-flex}
    .scn-menu{position:absolute;right:0;top:calc(100% + 8px);z-index:40;width:264px;padding:8px;background:#fff;border:1px solid #D8D8D8;border-radius:8px;box-shadow:0 8px 12px rgba(0,0,0,.12);text-align:left}
    .scn-menu[hidden]{display:none}
    .scn-menu p{margin:0;padding:8px 8px 4px;font-size:12px;line-height:16px;color:#777A80}
    .scn-menu p ~ p{margin-top:8px;border-top:1px solid #F2F2F2;padding-top:15px}
    .scn-menu a{display:grid;grid-template-columns:1fr auto;column-gap:8px;padding:8px;border-radius:4px;font-size:14px;line-height:18px;color:#18181A;text-decoration:none}
    .scn-menu a:hover,.scn-menu a:focus-visible{background:#F5F5F5}
    .scn-menu a[aria-current]{background:#ECF3FD}
    .scn-menu em{grid-column:2;grid-row:1;font-style:normal;font-size:12px;line-height:18px;color:#777A80}`;
  document.head.append(style);

  const wrap = document.createElement('span');
  wrap.className = 'scn';
  button.before(wrap);
  const menu = document.createElement('nav');
  menu.className = 'scn-menu';
  menu.setAttribute('aria-label', 'Scenarios');
  menu.hidden = true;
  menu.innerHTML = groups.map(([title, items]) => `<p>${title}</p>` + items.map(([key, name]) => {
    const url = new URL(designed[key] || designed['opted-in'], root);
    if (key !== 'opted-in') url.searchParams.set('scenario', key);
    return `<a href="${url}"${key === current ? ' aria-current="true"' : ''}>${name}${designed[key] ? '' : '<em>To design</em>'}</a>`;
  }).join('')).join('');
  wrap.append(button, menu);

  const open = on => { menu.hidden = !on; button.setAttribute('aria-expanded', on); };
  open(false);
  button.addEventListener('click', () => open(menu.hidden));
  document.addEventListener('click', e => { if (!wrap.contains(e.target)) open(false); }, true);
  wrap.addEventListener('keydown', e => { if (e.key === 'Escape') { open(false); button.focus(); } });
})();
