// Sample businesses for the prototype. No backend: results are generated from what the user types,
// using the same generator as the Reviews V2 onboarding (copied 2026-12-31). All values are fictional.
//   BIZ.search(query) -> up to 4 profiles   BIZ.save(profile)   BIZ.load() -> the picked profile
(function () {
    const CITIES = {
      Bangalore: { state: 'Karnataka', pin: '560', aka: ['bengaluru', 'blr'], areas: ['Indiranagar', 'Koramangala', 'HSR Layout', 'Jayanagar', 'Whitefield', 'JP Nagar'] },
      Jaipur: { state: 'Rajasthan', pin: '302', aka: [], areas: ['Vaishali Nagar', 'C-Scheme', 'Malviya Nagar', 'Mansarovar', 'Raja Park', 'Tonk Road'] },
      Mumbai: { state: 'Maharashtra', pin: '400', aka: ['bombay'], areas: ['Bandra West', 'Andheri West', 'Lower Parel', 'Colaba', 'Powai', 'Juhu'] },
      'New Delhi': { state: 'Delhi', pin: '110', aka: ['delhi'], areas: ['Hauz Khas', 'Connaught Place', 'Saket', 'Rajouri Garden', 'Defence Colony', 'Lajpat Nagar'] },
      Pune: { state: 'Maharashtra', pin: '411', aka: [], areas: ['Koregaon Park', 'Baner', 'Kalyani Nagar', 'Aundh', 'Viman Nagar', 'Kothrud'] },
      Hyderabad: { state: 'Telangana', pin: '500', aka: [], areas: ['Banjara Hills', 'Jubilee Hills', 'Gachibowli', 'Madhapur', 'Kondapur', 'Begumpet'] },
      Chennai: { state: 'Tamil Nadu', pin: '600', aka: ['madras'], areas: ['Adyar', 'T. Nagar', 'Anna Nagar', 'Besant Nagar', 'Nungambakkam', 'Velachery'] },
      Kolkata: { state: 'West Bengal', pin: '700', aka: ['calcutta'], areas: ['Park Street', 'Salt Lake', 'Ballygunge', 'New Town', 'Gariahat', 'Alipore'] },
      Ahmedabad: { state: 'Gujarat', pin: '380', aka: [], areas: ['Navrangpura', 'Satellite', 'Prahlad Nagar', 'Bodakdev', 'Thaltej', 'Vastrapur'] },
      Gurugram: { state: 'Haryana', pin: '122', aka: ['gurgaon'], areas: ['DLF Phase 4', 'Sector 29', 'Golf Course Road', 'Sohna Road', 'Cyber City', 'Sector 56'] },
    };
    // Other cities: right state and PIN prefix, with common neighbourhood names
    const GENERIC_AREAS = ['MG Road', 'Civil Lines', 'Model Town', 'Station Road', 'City Centre', 'Sector 5'];
    [
      ['Indore', 'Madhya Pradesh', '452'], ['Bhopal', 'Madhya Pradesh', '462'], ['Lucknow', 'Uttar Pradesh', '226'],
      ['Noida', 'Uttar Pradesh', '201'], ['Agra', 'Uttar Pradesh', '282'], ['Varanasi', 'Uttar Pradesh', '221'],
      ['Chandigarh', 'Chandigarh', '160'], ['Ludhiana', 'Punjab', '141'], ['Amritsar', 'Punjab', '143'],
      ['Dehradun', 'Uttarakhand', '248'], ['Kochi', 'Kerala', '682'], ['Thiruvananthapuram', 'Kerala', '695'],
      ['Coimbatore', 'Tamil Nadu', '641'], ['Madurai', 'Tamil Nadu', '625'], ['Mysuru', 'Karnataka', '570'],
      ['Mangaluru', 'Karnataka', '575'], ['Goa', 'Goa', '403'], ['Surat', 'Gujarat', '395'],
      ['Vadodara', 'Gujarat', '390'], ['Nagpur', 'Maharashtra', '440'], ['Nashik', 'Maharashtra', '422'],
      ['Visakhapatnam', 'Andhra Pradesh', '530'], ['Vijayawada', 'Andhra Pradesh', '520'], ['Bhubaneswar', 'Odisha', '751'],
      ['Patna', 'Bihar', '800'], ['Ranchi', 'Jharkhand', '834'], ['Raipur', 'Chhattisgarh', '492'],
      ['Guwahati', 'Assam', '781'], ['Udaipur', 'Rajasthan', '313'], ['Jodhpur', 'Rajasthan', '342'],
    ].forEach(([c, state, pin]) => (CITIES[c] = { state, pin, aka: [], areas: GENERIC_AREAS }));
    CITIES.Mysuru.aka = ['mysore'];
    CITIES.Mangaluru.aka = ['mangalore'];
    CITIES.Visakhapatnam.aka = ['vizag'];
    CITIES.Thiruvananthapuram.aka = ['trivandrum'];
    CITIES.Kochi.aka = ['cochin'];
    // City centre coordinates — the map pin (and Latitude/Longitude) sit near these
    const COORDS = {
      Bangalore: [12.9716, 77.5946], Jaipur: [26.9124, 75.7873], Mumbai: [19.0760, 72.8777],
      'New Delhi': [28.6139, 77.2090], Pune: [18.5204, 73.8567], Hyderabad: [17.3850, 78.4867],
      Chennai: [13.0827, 80.2707], Kolkata: [22.5726, 88.3639], Ahmedabad: [23.0225, 72.5714],
      Gurugram: [28.4595, 77.0266], Indore: [22.7196, 75.8577], Bhopal: [23.2599, 77.4126],
      Lucknow: [26.8467, 80.9462], Noida: [28.5355, 77.3910], Agra: [27.1767, 78.0081],
      Varanasi: [25.3176, 82.9739], Chandigarh: [30.7333, 76.7794], Ludhiana: [30.9010, 75.8573],
      Amritsar: [31.6340, 74.8723], Dehradun: [30.3165, 78.0322], Kochi: [9.9312, 76.2673],
      Thiruvananthapuram: [8.5241, 76.9366], Coimbatore: [11.0168, 76.9558], Madurai: [9.9252, 78.1198],
      Mysuru: [12.2958, 76.6394], Mangaluru: [12.9141, 74.8560], Goa: [15.4909, 73.8278],
      Surat: [21.1702, 72.8311], Vadodara: [22.3072, 73.1812], Nagpur: [21.1458, 79.0882],
      Nashik: [19.9975, 73.7898], Visakhapatnam: [17.6868, 83.2185], Vijayawada: [16.5062, 80.6480],
      Bhubaneswar: [20.2961, 85.8245], Patna: [25.5941, 85.1376], Ranchi: [23.3441, 85.3096],
      Raipur: [21.2514, 81.6296], Guwahati: [26.1445, 91.7362], Udaipur: [24.5854, 73.7125],
      Jodhpur: [26.2389, 73.0243],
    };

    // Neighbourhood coordinates for the 10 detailed cities
    const AREA_COORDS = {
      Indiranagar: [12.9784, 77.6408], Koramangala: [12.9352, 77.6245], 'HSR Layout': [12.9116, 77.6474],
      Jayanagar: [12.9308, 77.5838], Whitefield: [12.9698, 77.7500], 'JP Nagar': [12.9063, 77.5857],
      'Vaishali Nagar': [26.9115, 75.7435], 'C-Scheme': [26.9076, 75.8043], 'Malviya Nagar': [26.8549, 75.8243],
      Mansarovar: [26.8505, 75.7628], 'Raja Park': [26.8986, 75.8291], 'Tonk Road': [26.8634, 75.7975],
      'Bandra West': [19.0596, 72.8295], 'Andheri West': [19.1363, 72.8277], 'Lower Parel': [18.9977, 72.8376],
      Colaba: [18.9067, 72.8147], Powai: [19.1176, 72.9060], Juhu: [19.1075, 72.8263],
      'Hauz Khas': [28.5494, 77.2001], 'Connaught Place': [28.6315, 77.2167], Saket: [28.5245, 77.2066],
      'Rajouri Garden': [28.6492, 77.1222], 'Defence Colony': [28.5733, 77.2307], 'Lajpat Nagar': [28.5677, 77.2433],
      'Koregaon Park': [18.5362, 73.8940], Baner: [18.5590, 73.7868], 'Kalyani Nagar': [18.5463, 73.9033],
      Aundh: [18.5580, 73.8075], 'Viman Nagar': [18.5679, 73.9143], Kothrud: [18.5074, 73.8077],
      'Banjara Hills': [17.4156, 78.4347], 'Jubilee Hills': [17.4325, 78.4073], Gachibowli: [17.4401, 78.3489],
      Madhapur: [17.4483, 78.3915], Kondapur: [17.4630, 78.3637], Begumpet: [17.4447, 78.4664],
      Adyar: [13.0012, 80.2565], 'T. Nagar': [13.0418, 80.2341], 'Anna Nagar': [13.0850, 80.2101],
      'Besant Nagar': [13.0003, 80.2667], Nungambakkam: [13.0569, 80.2425], Velachery: [12.9815, 80.2180],
      'Park Street': [22.5535, 88.3520], 'Salt Lake': [22.5867, 88.4171], Ballygunge: [22.5276, 88.3653],
      'New Town': [22.5958, 88.4795], Gariahat: [22.5180, 88.3658], Alipore: [22.5293, 88.3307],
      Navrangpura: [23.0365, 72.5611], Satellite: [23.0300, 72.5170], 'Prahlad Nagar': [23.0120, 72.5108],
      Bodakdev: [23.0389, 72.5114], Thaltej: [23.0504, 72.5050], Vastrapur: [23.0383, 72.5290],
      'DLF Phase 4': [28.4646, 77.0816], 'Sector 29': [28.4677, 77.0610], 'Golf Course Road': [28.4560, 77.1000],
      'Sohna Road': [28.4080, 77.0418], 'Cyber City': [28.4950, 77.0895], 'Sector 56': [28.4253, 77.1031],
    };

    // With no location in the query, results spread across these
    const MAJOR_CITIES = ['Bangalore', 'Mumbai', 'New Delhi', 'Pune', 'Hyderabad', 'Chennai'];

    // Whole words only (plurals allowed), so "space" isn't read as "spa" or "chair" as "hair"
    const words = (...w) => new RegExp(`(?<![a-z])(?:${w.join('|')})(?:e?s)?(?![a-z])`);
    const CATEGORIES = [
      { match: words('co-? ?working', 'cowork', 'workspace', 'shared office', 'office space', 'hot ?desk'), category: 'Coworking Space', noun: 'coworking spaces' },
      { match: words('coffee', 'caf[eé]', 'espresso', 'brew', 'twc', 'third wave'), category: 'Coffee Shop', noun: 'cafés' },
      { match: words('ice ?cream', 'gelato', 'dessert', 'waffle', 'sweet'), category: 'Dessert Shop', noun: 'dessert shops' },
      { match: words('bakery', 'bakeries', 'bake', 'cake', 'patisserie', 'bread'), category: 'Bakery', noun: 'bakeries' },
      { match: words('pizza', 'burger', 'restaurant', 'kitchen', 'biryani', 'dhaba', 'bistro', 'diner', 'food', 'eatery', 'eateries'), category: 'Restaurant', noun: 'restaurants' },
      { match: words('salon', 'hair', 'spa', 'beauty', 'nail', 'barber'), category: 'Beauty Salon', noun: 'salons' },
      { match: words('gym', 'fitness', 'yoga', 'crossfit', 'pilates'), category: 'Fitness Centre', noun: 'gyms' },
      { match: words('clinic', 'dental', 'dentist', 'doctor', 'physio', 'hospital'), category: 'Medical Clinic', noun: 'clinics' },
      { match: words('hotel', 'stay', 'resort', 'hostel', 'homestay'), category: 'Hotel', noun: 'hotels' },
      { match: words('boutique', 'clothing', 'fashion', 'apparel', 'saree', 'wear'), category: 'Clothing Store', noun: 'stores' },
      { match: words('candle', 'gift', 'decor', 'craft'), category: 'Gift Shop', noun: 'gift shops' },
      { match: words('school', 'academy', 'class', 'coaching', 'tuition'), category: 'Coaching Centre', noun: 'coaching centres' },
    ];
    const STREETS = ['Main Road', '100 Feet Road', 'Ring Road', 'Station Road', 'Market Street', 'Park Avenue', 'Link Road'];

    // Small deterministic hash so a query always produces the same listings
    const hash = str => [...str].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
    const pick = (arr, n) => arr[n % arr.length];
    const titleCase = t => (t === t.toLowerCase() ? t.replace(/\b\w/g, c => c.toUpperCase()) : t);

    function parseQuery(q) {
      const text = q.replace(/\s+/g, ' ').trim();
      const lower = text.toLowerCase();

      // Name: quoted text, "called/named X", or the opening phrase
      const name = (text.match(/[“"]([^”"]{2,60})[”"]/)
        || text.match(/(?:called|named|name is)\s+([^,.]+?)(?=\s+(?:in|at|and|we|which|located|based|near)\b|[,.]|$)/i)
        || text.match(/^(?:my business is |we are |i run |i own |this is )?([^,.]+?)(?=\s+(?:in|at|near)\s|[,.]|$)/i)
        || [, text])[1].trim().split(' ').slice(0, 6).join(' ');

      // Location: a known area wins (it implies the city), then a known city,
      // then any capitalised place after "in/at/near" (used as-is)
      let city, area;
      for (const [c, info] of Object.entries(CITIES)) {
        const hitArea = info.areas !== GENERIC_AREAS && info.areas.find(a => lower.includes(a.toLowerCase()));
        if (hitArea) { city = c; area = hitArea; break; }
        if ([c.toLowerCase(), ...info.aka].some(k => new RegExp(`\\b${k}\\b`).test(lower))) city = city || c;
      }
      if (!city) {
        const place = text.match(/\b(?:in|at|near|from)\s+([A-Z][a-zA-Z]+(?:\s[A-Z][a-zA-Z]+)?)/);
        if (place) city = place[1];
      }

      const cat = CATEGORIES.find(c => c.match.test(lower)) || { category: 'Local Business', noun: 'businesses' };
      return { name: titleCase(name), city, area, ...cat };
    }

    function buildResults(q) {
      const p = parseQuery(q);
      const h = hash(q.toLowerCase());
      const infoFor = c => CITIES[c] || { state: '', pin: '', aka: [], areas: ['City Centre', 'Main Market', 'Old Town'] };

      // Where each listing sits: one city (with branches across its neighbourhoods),
      // or — with no location typed — spread across major cities
      let spots;
      if (p.city) {
        const areas = infoFor(p.city).areas;
        const home = p.area || pick(areas, h);
        const rest = areas.filter(a => a !== home);
        spots = [home, home, rest[0], rest[1]].map(area => ({ city: p.city, area }));
      } else {
        const start = h % MAJOR_CITIES.length;
        const cities = [0, 0, 1, 2].map(k => MAJOR_CITIES[(start + k) % MAJOR_CITIES.length]);
        spots = cities.map((city, i) => ({ city, area: pick(CITIES[city].areas, h + Math.max(i - 1, 0) * 7) }));
      }

      const address = (i, { city, area }) => {
        const info = infoFor(city);
        const n = (h >>> (i * 3)) % 90 + 4;
        const unit = pick(['Shop No', 'Ground Floor, Plot No', '1st Floor, No', 'Unit'], h + i);
        const pin = info.pin ? ' ' + info.pin + String((h + i * 17) % 90 + 1).padStart(3, '0') : '';
        const region = info.state ? `, ${info.state}${pin}` : '';
        return { text: `${unit} ${n}, ${pick(STREETS, h + i)}, ${area}, ${city}${region}`, state: info.state, zip: pin.trim() };
      };

      // Search finds Google listings only (Facebook can't be searched; it's connected
      // through the Facebook Page pill). Main listing, then more branches. Branch names
      // drop a trailing city ("Third Wave Coffee Jaipur" → "Third Wave Coffee C-Scheme")
      // and use the city when branches are in different cities.
      const cityWords = [...new Set(spots.map(s => s.city))].flatMap(c => [c, ...infoFor(c).aka]);
      const base = p.name.replace(new RegExp(`\\s+(${cityWords.join('|')})$`, 'i'), '');
      const platforms = ['gbp', 'gbp', 'gbp', 'gbp'];
      return {
        parsed: p,
        list: spots.map((spot, i) => {
          const addr = address(i === 0 ? 0 : i, spot);
          const suffix = p.city ? spot.area : spot.city;
          // Pin near the neighbourhood (~400 m) when we know it, else near the city centre (~2 km)
          const known = AREA_COORDS[spot.area];
          const centre = known || COORDS[spot.city];
          const spread = known ? 80 : 400;
          const nudge = k => ((hash(spot.area + k) % (spread * 2)) - spread) / 20000;
          const [lat, lng] = centre ? [centre[0] + nudge('lat'), centre[1] + nudge('lng')].map(v => v.toFixed(4)) : ['', ''];
          return { name: i === 0 ? p.name : `${base} ${suffix}`, category: p.category, noun: p.noun,
            platform: platforms[i], address: addr.text, city: spot.city, state: addr.state, zip: addr.zip, lat, lng };
        }).filter((r, i, all) => all.findIndex(o => o.name === r.name) === i),  // one card per listing
      };
    }


    // What each kind of business gets on its profile:
    // [category on Google, extra category, amenities, what it offers, review themes, five review texts]
    const KINDS = {
      'Coffee Shop': ['Café', 'Coffee Store', ['Parking', 'Free Wi-Fi'], 'specialty coffee, from rich espresso to cold brew',
        'People mention the coffee, the friendly team and comfortable seating. Waiting time and busy tables come up too.',
        ['Good cold brew and a calm corner to work from in the afternoon.', 'Coffee was nice, but we waited a while for our order on a Sunday.', 'Friendly team. They helped me pick beans to take home.', 'Comfortable seating and a good cappuccino. Gets busy in the evening.', 'Nice sandwiches with the coffee. Parking took a few minutes.']],
      'Dessert Shop': ['Food Store', 'Ice Cream Shop', ['Takeaway', 'Seating'], 'fresh desserts, ice cream and waffles',
        'People mention the flavours, generous portions and friendly staff. Queues and limited seating come up too.',
        ['Lovely flavours and generous portions.', 'Tasty waffles, but we queued for a while on a weekend.', 'The staff let us try a few flavours before choosing.', 'Good desserts. There were not many places to sit.', 'Packed our takeaway neatly. Will order again.']],
      'Bakery': ['Food Store', 'Cake Shop', ['Takeaway', 'Home delivery'], 'breads, cakes and bakes made fresh every day',
        'People mention the fresh bakes, custom cakes and helpful staff. Items selling out early comes up too.',
        ['The bread was fresh and soft.', 'Ordered a cake, it looked and tasted great.', 'Good puffs, but several items had sold out by evening.', 'Helpful staff and fair prices.', 'Delivery took a little longer than expected.']],
      'Restaurant': ['Food', 'Family Restaurant', ['Parking', 'Home delivery'], 'freshly cooked meals to dine in or order at home',
        'People mention the food, the portions and polite service. Waiting time and weekend crowds come up too.',
        ['Tasty food and good portions.', 'We waited a while for a table on Saturday.', 'Polite service and a clean dining area.', 'Good flavours, though the menu could use more options.', 'Home delivery arrived warm and well packed.']],
      'Beauty Salon': ['Salon', 'Hair Salon', ['Parking', 'Online appointments'], 'hair, skin and beauty services by a trained team',
        'People mention skilled staff, clean premises and good results. Waiting despite a booking comes up too.',
        ['Very happy with my haircut.', 'Had to wait even though I had booked a time.', 'Clean salon and careful staff.', 'Good facial. A little pricey.', 'They explained the options before starting.']],
      'Fitness Centre': ['Health & Fitness', 'Gym', ['Parking', 'Changing rooms'], 'strength, cardio and group training for every level',
        'People mention the trainers, the equipment and the energy. Crowding at peak hours comes up too.',
        ['The trainers are patient and attentive.', 'Gets crowded after six in the evening.', 'Good equipment, well kept.', 'Enjoyable group classes.', 'Changing rooms could be bigger.']],
      'Medical Clinic': ['Health', 'Health Consultant', ['Parking', 'Online appointments'], 'consultations and care by experienced practitioners',
        'People mention caring staff and clear explanations. Waiting time comes up too.',
        ['The doctor explained everything clearly.', 'The wait was longer than my appointment time.', 'Clean clinic and kind staff.', 'Easy to book a visit.', 'Good follow-up after the consultation.']],
      'Hotel': ['Lodging', 'Guest House', ['Parking', 'Free Wi-Fi'], 'comfortable rooms and friendly service for every stay',
        'People mention clean rooms, helpful staff and the location. Noise and check-in waits come up too.',
        ['Clean room and a comfortable bed.', 'Check-in took longer than expected.', 'Helpful staff at the front desk.', 'Handy location, some street noise at night.', 'Good breakfast and quick service.']],
      'Clothing Store': ['Shop', 'Boutique', ['Parking', 'Trial rooms'], 'a wide choice of clothing for everyday and special occasions',
        'People mention the collection, fitting help and fair prices. Sizes being out of stock comes up too.',
        ['Nice collection and good fabric.', 'My size was not available in two designs.', 'Staff helped me find a good fit.', 'Fair prices for the quality.', 'Trial rooms had a short queue.']],
      'Gift Shop': ['Store', 'Home Goods Store', ['Parking', 'Gift wrapping'], 'gifts and decor for every occasion',
        'People mention the variety, gift wrapping and helpful staff. Prices come up too.',
        ['Found a lovely gift here.', 'Some items felt a bit expensive.', 'Neat gift wrapping at the counter.', 'Good variety of decor.', 'Staff had useful suggestions.']],
      'Coaching Centre': ['School', 'Tutoring Service', ['Parking', 'Demo classes'], 'guided classes and coaching in small batches',
        'People mention supportive teachers and clear lessons. Batch timings come up too.',
        ['Teachers clear doubts patiently.', 'Batch timings were hard to fit around school.', 'Good study material.', 'Small batches help a lot.', 'Regular updates for parents.']],
      'Coworking Space': ['Office Space Rental', 'Business Centre', ['Free Wi-Fi', 'Meeting rooms'], 'desks, private cabins and meeting rooms for teams of any size',
        'People mention fast Wi-Fi, quiet desks and a helpful team. Meeting room availability comes up too.',
        ['Fast Wi-Fi and comfortable desks.', 'Meeting rooms fill up quickly.', 'Helpful front desk team.', 'Quiet enough for calls in the cabins.', 'Parking can be tight in the mornings.']],
      'Local Business': ['Local Business', 'Store', ['Parking', 'Card payments'], 'products and services for people nearby',
        'People mention helpful staff and good service. Waiting time comes up too.',
        ['Helpful staff and good service.', 'We had to wait a little.', 'Easy to find and well organised.', 'Fair prices.', 'Would visit again.']]
    };
    // A second and third sentence for the suggested description, drawn from what each kind is known for
    const MORE = {
      'Coffee Shop': 'Drop in for a morning cappuccino or settle into a comfortable seat with your laptop, and pair your cup with a fresh sandwich. Our friendly team can also help you pick beans to brew at home.',
      'Dessert Shop': 'Choose from a range of flavours, with generous portions for sharing or treating yourself. Our staff are happy to let you try before you pick, and we pack takeaway orders with care.',
      'Bakery': 'Pick up soft bread for the week or order a custom cake for your next celebration. Our team will help you choose, with fair prices on everyday favourites.',
      'Restaurant': 'Join us for a relaxed meal with family and friends, with generous portions and attentive service. If you are staying in, we deliver your order warm and well packed.',
      'Beauty Salon': 'From haircuts to facials, our team talks you through the options before starting. Book ahead and enjoy your visit in a clean, comfortable space.',
      'Fitness Centre': 'Train with patient, attentive coaches on well-kept equipment, or join a group class to stay motivated. Beginners and regulars are both welcome.',
      'Medical Clinic': 'We take the time to explain your diagnosis and next steps clearly, in a clean and calm setting. Booking a visit is simple, and we follow up after your consultation.',
      'Hotel': 'Settle into a clean room with a comfortable bed and start the day with a good breakfast. Our front desk team is on hand to help throughout your stay.',
      'Clothing Store': 'Browse quality fabrics at fair prices, from daily wear to festive outfits. Our staff can help you find the right fit and you can try it on before you buy.',
      'Gift Shop': 'Find something thoughtful for birthdays, weddings and housewarmings. Tell us who it is for and we will suggest ideas, then wrap it neatly at the counter.',
      'Coaching Centre': 'Small batches give every student time to ask questions and clear doubts. We share study material and keep parents updated on progress.',
      'Coworking Space': 'Work from a comfortable desk, take calls in a quiet cabin or book a meeting room for your team. Our front desk helps keep the day running smoothly.',
      'Local Business': 'Visit us for helpful service and fair prices from a team that takes time to understand what you need.'
    };
    const WHEN = ['2 weeks ago', 'a month ago', '3 months ago', '5 months ago', '8 months ago'];
    const STARS = [5, 3, 5, 4, 4];
    const AREA_ZIP = { Navrangpura: '380009', Bodakdev: '380054', 'Prahlad Nagar': '380015' };

    function profile(r) {
      const h = hash((r.name + r.address).toLowerCase());
      const [listed, extra, amenities, offers, themes, texts] = KINDS[r.category];
      // "..., Area, City, State PIN": the area is the part just before the city
      const parts = r.address.split(', ');
      const at = parts.lastIndexOf(r.city);
      const area = parts[at - 1] || r.city;
      return {
        key: r.name + '|' + r.address, name: r.name, category: r.category, noun: r.noun, listed, extra, amenities, offers, themes,
        area, city: r.city, state: r.state || r.city, zip: AREA_ZIP[area] || r.zip || '100001',
        street: parts.slice(0, at).join(', '), address: r.address,
        lat: Number(r.lat || 23.0225), lng: Number(r.lng || 72.5714), id: String(10000 + h % 90000),
        rating: (39 + h % 8) / 10, total: 40 + h % 200,
        website: 'https://' + (r.name.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'business') + '.example.com',
        description: `${r.name} in ${area}, ${r.city} offers ${offers}. ${MORE[r.category]}`,
        short: `${r.category === 'Local Business' ? 'Local business' : r.category} in ${area}, ${r.city}.`.slice(0, 150),
        reviews: texts.map((text, i) => [STARS[i], WHEN[i], text])
      };
    }

    const search = q => buildResults(q).list.map(profile);
    let current;
    // "I don't see my business": only what the typed text tells us. No phone, address, rating or reviews.
    function manual(q) {
      const p = parseQuery(q);
      // Keep the whole typed name ("Dr. Mehta Dental"), up to a comma or "in / at / near"
      p.name = titleCase(q.replace(/\s+/g, ' ').trim().split(/,| (?:in|at|near) /i)[0]);
      const [listed, extra, amenities, offers, themes] = KINDS[p.category];
      const city = p.city || '';
      const centre = COORDS[city];
      const place = p.area ? `${p.area}, ${city}` : city;
      return {
        manual: true, key: 'manual|' + q, name: p.name, category: p.category, noun: p.noun, listed: p.category, extra, amenities, offers, themes,
        area: p.area || city || p.name, city, state: (CITIES[city] || {}).state || '', zip: '', street: '', address: city, phone: '', website: '',
        lat: centre ? centre[0] : 0, lng: centre ? centre[1] : 0, id: String(10000 + hash(q) % 90000), rating: 0, total: 0, reviews: [],
        description: `${p.name}${place ? ' in ' + place : ''} offers ${offers}.`,
        short: `${p.category === 'Local Business' ? 'Local business' : p.category}${place ? ' in ' + place : ''}.`.slice(0, 150)
      };
    }

    window.BIZ = {
      search, manual,
      save(b) { current = b; try { sessionStorage.setItem('sp-biz', JSON.stringify(b)) } catch {} },
      // Falls back to a sample café when a page is opened on its own
      load() {
        try { const s = sessionStorage.getItem('sp-biz'); if (s) return JSON.parse(s) } catch {}
        return current || search('Third Wave Coffee Navrangpura')[0];
      },
      esc: t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
    };
})();
