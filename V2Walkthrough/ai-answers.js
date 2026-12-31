// Canned AI Pilot answers for free-typed questions on Location Details.
// The reasons here mirror the notes shown under the fields in location.html; keep the two in step.
//   aiAnswer(question, biz, removed) -> HTML string
(function () {
  window.aiAnswer = function (question, biz, removed) {
    const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const q = String(question ?? '').toLowerCase();
    if (biz.manual) {
      const own = [
        [/publish|\blive\b|connect/, 'Nothing is published yet. Your details only go to Google after you connect your Google Business Profile.'],
        [/phone|mobile|contact|number/, biz.phone ? `Your profile shows ${esc(biz.phone)}. You can change it on this page.` : 'There’s no phone number yet. Add yours so customers can contact you.'],
        [/missing|complet|empty|left|address|zip|pin\b/, 'Check the phone number, street address, PIN or ZIP code and website. I can’t know these, so I only fill in what you give me.'],
        [/descri|\babout\b|categor/, 'I wrote these from your business name and city. Change anything that isn’t right.']
      ].find(([test]) => test.test(q));
      return `<p>${own ? own[1] : 'You picked “I don’t see my business”, so I only used what you typed. You can edit any field on this page.'}</p>`;
    }
    const category = esc(biz.category), listed = esc(biz.listed), extra = esc(biz.extra);
    const city = esc(biz.city), noun = esc(biz.noun);
    const amenities = (biz.amenities || []).map(esc).join(' and ');
    const generic = biz.listed === biz.category;
    const added = generic ? 'Retail' : extra;
    const p = (...t) => t.map(s => `<p>${s}</p>`).join('');
    const taken = (now, was) => p(`You took my suggestions off, so ${now}`, was);

    const primary = () => generic
      ? p('Your public profile doesn’t say what kind of business this is.', 'Pick the category that fits best, so nearby searches can match you.')
      : removed
        ? taken(`the primary category is back to “${listed}” from your Google profile.`, `I had suggested “${category}” because 8 of the 10 top-ranked ${noun} in ${city} use it.`)
        : p(`I suggested “${category}” instead of the “${listed}” on your Google profile.`, `8 of the 10 top-ranked ${noun} in ${city} use it, so nearby searches match it first.`);
    const secondary = () => generic
      ? p(`I added “${extra}” as a second way for people to find you.`, 'Change it if it doesn’t fit.')
      : p(`I kept “${listed}”, the category on your Google profile, so you still show up for those searches nearby.`);
    const additional = () => removed
      ? taken('the additional category I added is gone.', `I had added “${esc(added)}” to help you stand out.`)
      : p(`I added “${added}”. Only 2 of your 10 closest competitors list it, so it helps you stand out.`, 'Keep it only if it fits this location.');

    // First match wins, so the narrower phrase comes before the wider one
    const rules = [
      [/publish|go(es|ing)? live|\blive\b|connect/, () =>
        p('Nothing is published yet. Your details only go to Google after you connect your Google Business Profile.', 'Check them over first.')],
      [/\b(can|could|may|how (do|can|to))\b.*\b(edit|change|update|remove|delete|modify|undo)/, () =>
        p('Yes. You can edit the fields on this page, including anything I suggested.', 'Nothing is published until you connect Google.')],
      [/complet|percent|75|%|progress|score/, () =>
        p('Your profile shows 75% complete.', 'Email and the alternative phone number are empty. Services, hours, payment, media and social media aren’t filled in either.')],
      [/short (desc|summary|bio)|\bshort one\b/, () => removed
        ? taken('the short description is empty.', 'You can write your own, up to 150 characters.')
        : p('I wrote a short line about your business and kept it under 150 characters, so Google doesn’t cut it off in search results.')],
      [/descri|\babout\b.*(section|text)|\bbio\b/, () => removed
        ? taken('the description is empty.', 'Your profile had none to begin with. You can write your own.')
        : p('Your profile had no description, so I wrote one that says what you offer and where you are.', `People look for those details when comparing ${noun} in ${city}.`)],
      [/secondary/, secondary],
      [/additional|other categor|extra categor/, additional],
      [/primary|main categor/, primary],
      [/categor/, primary],
      [/amenit|parking|wi-?fi/, () => removed
        ? taken('the amenities I added are gone.', `I had added ${amenities} because many ${noun} near you list them.`)
        : p(`I added ${amenities}. Many of the ${noun} near you list them.`, 'Please confirm both before you publish.')],
      [/language|english|hindi/, () => removed
        ? taken('the language is blank.', 'Pick the one you want before publishing.')
        : p(`I set it to English, the language most reviews of ${city} ${noun} are written in.`)],
      [/social|instagram|facebook|\bhours?\b|timing|\bopen|\bclos(e|ing)\b|service|payment|\bupi\b|media|photo|image|logo|video/, () =>
        p('Services, hours, payment, media and social media aren’t filled in.', 'Those sections are outside this prototype.')],
      [/e-?mail/, () =>
        p('The email field is empty.', 'Add the address you want customers to use.')],
      [/phone|mobile|contact|number/, () =>
        p('The phone number shows 00000 00000, so please replace it with your real one.', 'The alternative number is empty.')],
      [/web ?site|\burl\b|\blink\b/, () => biz.website
        ? p(`The website shows ${esc(biz.website)}, taken from your public Google listing.`, 'Please check it’s the right one.')
        : p('The website field is empty. Adding one helps publishers verify your business.')],
      [/\bmap\b|\bpin\b|latitude|longitude|coordinate/, () =>
        p('The map pin, latitude and longitude come from your public Google listing.', 'If the spot looks wrong, use Adjust or edit the numbers.')],
      [/address|street|\bzip\b|post ?code|\bpin ?code\b|\bcity\b/, () =>
        p(`The address, ${esc(biz.street)}, ${city} ${esc(biz.zip)}, comes from your public Google listing.`, 'Please check it before you publish.')],
      [/\bname\b|nickname/, () =>
        p(`The name “${esc(biz.name)}” comes from your public Google listing.`, 'Edit it if your signboard says something different.')],
      [/missing|empty|blank|left|pending|not filled|fill/, () =>
        p('Email and the alternative phone number are empty.' + (removed ? ' So are the fields I had suggested text for.' : ''), 'Services, hours, payment, media and social media aren’t filled in either.')],
      [/accura|correct|\bright\b|trust|sure|source|where|data|\bfrom\b|wrong/, () => removed
        ? p('Your business details come from your public Google listing, and my suggestions are now off.', 'Please check everything before you publish.')
        : p('Your business details come from your public Google listing. Where I suggested something, a note under the field says why.', 'Please check everything before you publish.')],
      [/\b(edit|change|update|remove|delete|modify|undo)/, () =>
        p('You can edit the fields on this page, including anything I suggested.', 'Nothing is published until you connect Google.')],
    ];
    const hit = rules.find(([re]) => re.test(q));
    return hit ? hit[1]() : p('I can explain what’s on this page, what’s still missing and how publishing works.', 'Try asking: “How did you come up with this description?”');
  };
})();
