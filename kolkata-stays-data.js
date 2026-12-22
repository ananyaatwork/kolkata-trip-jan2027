// Kolkata stays: shared by Kolkata-Jan2027-stays.html and Kolkata-Jan2027-map.html.
// ---------- links ----------
const BK = slug => `https://www.booking.com/hotel/in/${slug}.en-gb.html?checkin=2027-01-02&checkout=2027-01-04&group_adults=2&no_rooms=1&selected_currency=INR`;
const AB = id => `https://www.airbnb.co.in/rooms/${id}?check_in=2027-01-02&check_out=2027-01-04&adults=2`;
const HW = (id, slug) => `https://www.hostelworld.com/hostels/p/${id}/${slug}/?from=2027-01-02&to=2027-01-04&guests=2&currency=INR`;
const AG = path => `https://www.agoda.com/en-gb/${path.includes("/hotel") ? path : path + "/hotel"}/kolkata-in.html?checkIn=2027-01-02&los=2&adults=2&rooms=1&currency=INR`;
const MMT = slug => `https://www.makemytrip.com/hotels/${slug}-details-kolkata.html?checkin=01022027&checkout=01042027&roomStayQualifier=2e0e`;
const SITE = {bk:"Booking.com", ab:"Airbnb", hw:"Hostelworld", ag:"Agoda", mm:"MakeMyTrip"};
// Hostelworld and Agoda list a per-night price before tax; the 2-night total adds India's 5% room GST.
const est = perNight => Math.round(perNight * 2 * 1.05);

// Each deal: [site, 2-night total, rating, reviews, url, isEstimate]. MakeMyTrip totals are its per-night price + its listed taxes, × 2.
// Re-checked 22 Dec 2026 for 2 adults (two women), 2–4 Jan 2027, within 2 km of Park Street. All prices are for both people, both nights.
const STAYS = [
 // ---- whole apartments (just the two of you) ----
 {n:"Modern Studio Apartment, Central Kolkata", kind:"whole", area:"Off Rafi Ahmed Kidwai Rd, Taltala", ll:[22.56228,88.3614], img:"airbnb-48457145.jpg",
  room:"Whole studio apartment", tier:"top", label:"★ Pick: best whole place",
  deals:[["ab",6399,"4.93★",269,AB("48457145")]],
  yes:["4.93 from 269 reviews; Superhost","Your own front door: nobody else shares the space","1.4 km from Park Street"], no:["₹3,200 each, so mid-budget"]},
 {n:"Stylish 1BHK, Central Kolkata", kind:"whole", area:"Near Ripon Street / Taltala", ll:[22.562,88.35983], img:"airbnb-969363089515879801.jpg",
  room:"Whole 1-bedroom flat", tier:"top", label:"★ Pick: highest-rated flat",
  deals:[["ab",7118,"4.97★",107,AB("969363089515879801")]],
  yes:["4.97 from 107 reviews; Guest favourite","Separate bedroom and living room"], no:["₹3,560 each"]},
 {n:"Gorgeous Apartment by Park Street", kind:"whole", area:"Off Park Street (Free School St side)", ll:[22.5569,88.3528], img:"airbnb-1679039650642735069.jpg",
  room:"Whole apartment", tier:"good", label:"Closest flat",
  deals:[["ab",6888,"4.83★",12,AB("1679039650642735069")]],
  yes:["400 m from Park Street; Guest favourite"], no:["Only 12 reviews"]},
 {n:"Ostro Inn Royal Studio", kind:"whole", area:"Shakespeare Sarani", ll:[22.5449,88.3547], img:"airbnb-1564335503549942067.jpg",
  room:"Whole studio apartment", tier:"good", label:"Smart, quiet street",
  deals:[["ab",7380,"4.84★",77,AB("1564335503549942067")]],
  yes:["Superhost; 77 reviews","Shakespeare Sarani is a busy, well-lit office street"], no:["₹3,690 each"]},
 // ---- private rooms ----
 {n:"Service Apartments, Park Street", kind:"private", area:"3A Ripon Street, 3rd floor", ll:[22.55359,88.35534], img:"service-apartment-park-street-calcutta.jpg",
  room:"Double room, breakfast included", tier:"top", label:"★ Pick: best-rated, female-traveller praise",
  deals:[["bk",6915,"9.2",232,BK("service-apartment-park-street-calcutta")]],
  yes:["9.2 from 232 reviews; staff 9.6, cleanliness 9.5","A guest review recommends it for solo female travellers","300 m from Park Street; breakfast included; free cancellation"], no:["₹6,177 if you sign in to Booking.com (free Genius discount)"]},
 {n:"Hotel AL Burj International", kind:"private", area:"Rafi Ahmed Kidwai Rd, off Park Street", ll:[22.55529,88.35742], img:"al-burj-international.jpg",
  room:"Double room", tier:"top", label:"★ Pick: best value room",
  deals:[["bk",3160,"8.4",39,BK("al-burj-international")]],
  yes:["₹1,580 each for both nights","8.4: cleanliness 8.6, location 9.1","600 m from Park Street; free cancellation"], no:["39 reviews: good, not huge"]},
 {n:"Hotel Tu Casa", kind:"private", area:"Syed Amir Ali Avenue, Park Circus side", ll:[22.54173,88.36548], img:"tu-casa-kolkata.jpg",
  room:"Double room", tier:"top", label:"★ Pick: friendliest staff",
  deals:[["bk",4807,"8.8",42,BK("tu-casa-kolkata")]],
  yes:["8.8; staff 9.6","A recent guest says they felt safe walking the main road to Mother House","₹4,347 with the free Genius sign-in"], no:["1.9 km from Park Street"]},
 {n:"YMCA Seacom Inn", kind:"private", area:"25 J.L. Nehru Road (Chowringhee)", ll:[22.55903,88.35087], img:"ymca-seacom-inn.jpg",
  room:"Double room (double or twin beds)", tier:"good", label:"Most reviewed, institutional-safe",
  deals:[["bk",6207,"7.9",848,BK("ymca-seacom-inn")]],
  yes:["848 reviews; a Dec 2026 guest called it big, quiet, safe and clean","On Chowringhee by the Maidan, 700 m from Park Street","₹5,613 with the free Genius sign-in"], no:["Old building; Wi-Fi rated 6.8"]},
 {n:"Yellowbrick BnB", kind:"private", area:"25 Ray Street, Elgin Road side", ll:[22.5369,88.35263], img:"yellowbrick-25-ray-street-bnb.jpg",
  room:"Double room, breakfast included", tier:"good", label:"Boutique B&B",
  deals:[["bk",6510,"8.8",28,BK("yellowbrick-25-ray-street-bnb")]],
  yes:["8.8; staff 9.6, comfort 9.2","Breakfast included; quiet residential lane"], no:["Non-refundable at this price","Asks for government ID at check-in"]},
 {n:"Hotel Airlines", kind:"private", area:"Kapalitola Lane, Bowbazar", ll:[22.56911,88.35680], img:"airlines-kolkata1.jpg",
  room:"Double room", tier:"good", label:"Cheap, solid reviews",
  deals:[["bk",3044,"7.9",98,BK("airlines-kolkata1")]],
  yes:["₹1,520 each","7.9 from 98 reviews; staff 8.6","Walk to Chinatown and Tiretta Bazaar (Day 2 breakfast)"], no:["Narrow old-city lane: fine by day, quiet late at night"]},
 {n:"Shaw Guest House", kind:"private", area:"Abdul Halim Lane, Taltala", ll:[22.55649,88.36477], img:"bm-shaw-guest-house.jpg",
  room:"Family room, 3 single beds", tier:"good", label:"Cheapest decent room",
  deals:[["bk",2788,"7.3",66,BK("bm-shaw-guest-house")]],
  yes:["₹1,390 each: the cheapest well-reviewed room","Cleanliness 8.0; free cancellation"], no:["Wi-Fi rated 5.0; side lane"]},
 {n:"Large Modern Room near Park Street", kind:"private", area:"Off Russell Street", ll:[22.55023,88.35077], img:"airbnb-49329192.jpg",
  room:"Private room in a flat", tier:"good", label:"Airbnb guest favourite",
  deals:[["ab",7700,"4.9★",332,AB("49329192")]],
  yes:["4.9 from 332 reviews","300 m from Park Street"], no:["Top of the range at ₹3,850 each"]},
 {n:"RawdonStays", kind:"private", area:"Rawdon Street, off Park Street", ll:[22.5462,88.3588], img:"airbnb-1391619648200416488.jpg",
  room:"Private room", tier:"good", label:"Quiet lane, great score",
  deals:[["ab",7100,"4.95★",19,AB("1391619648200416488")]],
  yes:["4.95; Guest favourite","Rawdon Street is a quiet, upmarket lane"], no:["19 reviews"]},
 {n:"Heritage Stay", kind:"private", area:"Near Ripon Street", ll:[22.55852,88.35753], img:"airbnb-1176438006817085733.jpg",
  room:"Private room in an old Kolkata home", tier:"good", label:"Old-house character",
  deals:[["ab",5399,"4.76★",157,AB("1176438006817085733")]],
  yes:["Superhost; 157 reviews","800 m from Park Street"], no:["Heritage means older bathrooms"]},
 {n:"Velora Stays", kind:"private", area:"Ballygunge, near Park Circus", ll:[22.5405,88.3632], img:"airbnb-1560000810596490661.jpg",
  room:"Private room", tier:"good", label:"Superhost, under ₹2k each",
  deals:[["ab",3657,"4.87★",31,AB("1560000810596490661")]],
  yes:["₹1,830 each; 4.87 from 31 reviews"], no:["1.8 km from Park Street"]},
 {n:"Studio Room near Quest Mall", kind:"private", area:"Park Circus, by Quest Mall", ll:[22.5449,88.3674], img:"airbnb-1262721584860637112.jpg",
  room:"Private studio room", tier:"good", label:"₹2,000 each",
  deals:[["ab",4000,"4.63★",30,AB("1262721584860637112")]],
  yes:["4.63 from 30 reviews; by Quest Mall"], no:["1.8 km from Park Street"]},
 {n:"Sukoon-e-Dil", kind:"private", area:"Ballygunge, by Quest Mall", ll:[22.54090,88.36597], img:"airbnb-1612455414119640404.jpg",
  room:"Small private room", tier:"warn", label:"Cheap, but small for two",
  deals:[["ab",2910,"4.74★",66,AB("1612455414119640404")]],
  yes:["₹1,455 each; Superhost"], no:["The host calls it a small room: tight for two","Right on the 2 km edge"]},
 {n:"Hotel Bengal", kind:"private", area:"Fazlul Haque Sarani, Park Circus side", ll:[22.54207,88.36462], img:"hw-hotel-bengal.jpg",
  room:"Private double (or 2 dorm beds for ≈₹1,890)", tier:"warn", label:"Cheap, mixed reviews",
  deals:[["hw",est(1349),"9.3",14,HW(295409,"hotel-bengal"),1],["bk",2807,"5.9",179,BK("bengal-guesthouse")]],
  yes:["Two dorm beds on Hostelworld are only ≈₹1,890 for both of you"], no:["Booking.com guests rate it 5.9 from 179 reviews"]},
 // ---- dorm beds (2 beds) ----
 {n:"Bohemian Backpackers", kind:"dorm", area:"Russell Street, Park Street", ll:[22.54998,88.35036], img:"bohemian-backpackers-kolkata-kolkata.jpg",
  room:"2 dorm beds, or a private 2-bed dorm room for ₹3,720", tier:"good", label:"Social hostel on Park Street",
  deals:[["bk",2418,"7.6",285,BK("bohemian-backpackers-kolkata-kolkata")],["mm",2440,"3.9★",277,MMT("bohemian_backpackers_5_mins_from_park_street"),1]],
  yes:["Location 9.2, staff 8.3","Booking.com also has a private 2-person dorm room for ₹3,720"], no:["Mixed dorms; facilities 7.5"]},
 {n:"Sky Backpackers", kind:"dorm", area:"Russell Street, 11th floor", ll:[22.54995,88.35039], img:"sky-backpackers-kolkata.jpg",
  room:"2 dorm beds", tier:"warn", label:"New, unproven",
  deals:[["bk",2730,"10",2,BK("sky-backpackers-kolkata")]],
  yes:["Park Street location; free cancellation"], no:["Only 2 reviews so far"]},
 {n:"The Pushpak Dorms @ Park Street", kind:"dorm", area:"Off Park Street, New Market side", ll:[22.5545,88.3528], approx:true, img:"mmt-pushpak.jpg",
  room:"2 dorm beds", tier:"warn", label:"Check dorm type",
  deals:[["mm",2848,"3.8★",109,MMT("the_pushpak_dorms_parkstreet"),1]],
  yes:["6 min walk to Park Street"], no:["Price is 2 × the 1-bed rate; pin is approximate; 3.8/5"]},
];

// ---------- derived ----------
const PARK = [22.5530, 88.3520], AIRPORT = [22.6547, 88.4467];
const km = (a, b) => { const R=6371, r=Math.PI/180, dLa=(b[0]-a[0])*r, dLo=(b[1]-a[1])*r;
  const h=Math.sin(dLa/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dLo/2)**2; return 2*R*Math.asin(Math.sqrt(h)); };
const score10 = d => d[2] ? (d[2].includes("★") ? parseFloat(d[2]) * 2 : parseFloat(d[2])) : 0;
STAYS.forEach(s => {
  s.deals.sort((a, b) => a[1] - b[1]);
  s.best = s.deals[0];
  s.total = s.best[1];
  s.sites = s.deals.map(d => d[0]);
  s.reviews = s.deals.reduce((t, d) => t + (d[3] || 0), 0);
  // Review-weighted score across sites; few reviews counts for less.
  const w = s.deals.filter(d => d[3]);
  s.score = w.length ? w.reduce((t, d) => t + score10(d) * d[3], 0) / s.reviews : 0;
  s.rank = s.score - (s.reviews < 20 ? 1.5 : 0) - (s.reviews === 0 ? 5 : 0);
  s.dist = s.ll ? km(PARK, s.ll) : null;
  s.air = s.ll ? km(AIRPORT, s.ll) : null;
});

