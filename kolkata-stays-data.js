// Kolkata stays: shared by Kolkata-Jan2027-stays.html and Kolkata-Jan2027-map.html.
// ---------- links ----------
const BK = slug => `https://www.booking.com/hotel/in/${slug}.en-gb.html?checkin=2027-01-02&checkout=2027-01-04&group_adults=2&no_rooms=1&selected_currency=INR`;
const AB = id => `https://www.airbnb.co.in/rooms/${id}?check_in=2027-01-02&check_out=2027-01-04&adults=2`;
const HW = (id, slug) => `https://www.hostelworld.com/hostels/p/${id}/${slug}/?from=2027-01-02&to=2027-01-04&guests=2&currency=INR`;
const AG = path => `https://www.agoda.com/en-gb/${path.includes("/hotel") ? path : path + "/hotel"}/kolkata-in.html?checkIn=2027-01-02&los=2&adults=2&rooms=1&currency=INR`;
const MMT = slug => `https://www.makemytrip.com/hotels/${slug}-details-kolkata.html?checkin=01022027&checkout=01042027&roomStayQualifier=2e0e`;
const GG = q => `https://www.google.com/travel/search?q=${encodeURIComponent(q + " Kolkata")}&hl=en-IN&gl=in&curr=INR`;
const SITE = {bk:"Booking.com", ab:"Airbnb", hw:"Hostelworld", ag:"Agoda", mm:"MakeMyTrip", gg:"Google Hotels"};
// Hostelworld and Agoda list a per-night price before tax; the 2-night total adds India's 5% room GST.
const est = perNight => Math.round(perNight * 2 * 1.05);

// Each deal: [site, 2-night total, rating, reviews, url, isEstimate]. MakeMyTrip totals are its per-night price + its listed taxes, × 2.
// Re-checked 22 Dec 2026 for 2 adults (two women), 2–4 Jan 2027, within 2 km of Park Street. All prices are for both people, both nights.
const STAYS = [
 {n:"Hotel AL Burj International", type:"hotel", kind:"private", area:"Rafi Ahmed Kidwai Rd, off Park Street", ll:[22.55529,88.35742], img:"al-burj-international.jpg",
  room:"Double room", tier:"top", label:"★ Pick: best value room",
  deals:[["bk",3160,"8.4",39,BK("al-burj-international")]],
  yes:["₹1,580 each for both nights","8.4: cleanliness 8.6, location 9.1","600 m from Park Street; free cancellation"], no:["39 reviews: good, not huge"]},
 {n:"Hotel Airlines", type:"hotel", kind:"private", area:"Kapalitola Lane, Bowbazar", ll:[22.56911,88.35680], img:"airlines-kolkata1.jpg",
  room:"Double room", tier:"good", label:"Cheap, solid reviews",
  deals:[["bk",3044,"7.9",98,BK("airlines-kolkata1")]],
  yes:["₹1,520 each","7.9 from 98 reviews; staff 8.6","Walk to Chinatown and Tiretta Bazaar (Day 2 breakfast)"], no:["Narrow old-city lane: fine by day, quiet late at night"]},
 {n:"Shaw Guest House", type:"hotel", kind:"private", area:"Abdul Halim Lane, Taltala", ll:[22.55649,88.36477], img:"bm-shaw-guest-house.jpg",
  room:"Family room, 3 single beds", tier:"good", label:"Cheapest decent room",
  deals:[["bk",2788,"7.3",66,BK("bm-shaw-guest-house")]],
  yes:["₹1,390 each: the cheapest well-reviewed room","Cleanliness 8.0; free cancellation"], no:["Wi-Fi rated 5.0; side lane"]},
 {n:"Velora Stays", type:"homestay", kind:"private", area:"Ballygunge, near Park Circus", ll:[22.5405,88.3632], img:"airbnb-1560000810596490661.jpg",
  room:"Private room", tier:"good", label:"Superhost, under ₹2k each",
  deals:[["ab",3657,"4.87★",31,AB("1560000810596490661")]],
  yes:["₹1,830 each; 4.87 from 31 reviews"], no:["1.8 km from Park Street"]},
 {n:"Studio Room near Quest Mall", type:"homestay", kind:"private", area:"Park Circus, by Quest Mall", ll:[22.5449,88.3674], img:"airbnb-1262721584860637112.jpg",
  room:"Private studio room", tier:"good", label:"₹2,000 each",
  deals:[["ab",4000,"4.63★",30,AB("1262721584860637112")]],
  yes:["4.63 from 30 reviews; by Quest Mall"], no:["1.8 km from Park Street"]},
 {n:"Sukoon-e-Dil", type:"homestay", kind:"private", area:"Ballygunge, by Quest Mall", ll:[22.54090,88.36597], img:"airbnb-1612455414119640404.jpg",
  room:"Small private room", tier:"warn", label:"Cheap, but small for two",
  deals:[["ab",2910,"4.74★",66,AB("1612455414119640404")]],
  yes:["₹1,455 each; Superhost"], no:["The host calls it a small room: tight for two","Right on the 2 km edge"]},
 {n:"Bohemian Backpackers", type:"hostel", kind:"dorm", area:"Russell Street, Park Street", ll:[22.54998,88.35036], img:"bohemian-backpackers-kolkata-kolkata.jpg",
  room:"2 dorm beds, or a private 2-bed dorm room for ₹3,720", tier:"good", label:"Social hostel on Park Street",
  deals:[["bk",2418,"7.6",285,BK("bohemian-backpackers-kolkata-kolkata")],["mm",2440,"3.9★",277,MMT("bohemian_backpackers_5_mins_from_park_street"),1]],
  yes:["Location 9.2, staff 8.3","Booking.com also has a private 2-person dorm room for ₹3,720"], no:["Mixed dorms; facilities 7.5"]},
 {n:"Sky Backpackers", type:"hostel", kind:"dorm", area:"Russell Street, 11th floor", ll:[22.54995,88.35039], img:"sky-backpackers-kolkata.jpg",
  room:"2 dorm beds", tier:"warn", label:"New, unproven",
  deals:[["bk",2730,"10",2,BK("sky-backpackers-kolkata")]],
  yes:["Park Street location; free cancellation"], no:["Only 2 reviews so far"]},
 {n:"The Pushpak Dorms @ Park Street", type:"hostel", kind:"dorm", area:"Off Park Street, New Market side", ll:[22.5545,88.3528], approx:true, img:"mmt-pushpak.jpg",
  room:"2 dorm beds", tier:"warn", label:"Check dorm type",
  deals:[["mm",2848,"3.8★",109,MMT("the_pushpak_dorms_parkstreet"),1]],
  yes:["6 min walk to Park Street"], no:["Price is 2 × the 1-bed rate; pin is approximate; 3.8/5"]},
 {n:"Hotel Bengal · dorm beds", type:"hostel", kind:"dorm", area:"Fazlul Haque Sarani, Park Circus side", ll:[22.54207,88.36462], img:"hw-hotel-bengal.jpg",
  room:"2 beds in a 6-bed mixed dorm, attached bathroom", tier:"warn", label:"Cheapest beds in 2 km",
  deals:[["hw",est(898),"9.3",14,HW(295409,"hotel-bengal"),1]],
  yes:["About ₹940 each for both nights","18 dorm beds free for your dates"], no:["Mixed dorm","Booking.com guests rate the property 5.9 from 179 reviews"]},
 {n:"Hotel Bengal · private double", type:"hostel", kind:"private", area:"Fazlul Haque Sarani, Park Circus side", ll:[22.54207,88.36462], img:"hw-hotel-bengal.jpg",
  room:"Private double with attached bathroom (3-bed family room ≈₹3,400)", tier:"warn", label:"Cheap private room, mixed reviews",
  deals:[["hw",est(1349),"9.3",14,HW(295409,"hotel-bengal"),1],["bk",2807,"5.9",179,BK("bengal-guesthouse")]],
  yes:["Your own room for about ₹1,400 each"], no:["Booking.com: 5.9 from 179 reviews, so read recent ones first"]},
 {n:"Scholars Motel Dormitory", type:"hostel", kind:"dorm", area:"Near Esplanade, New Market area", ll:[22.5585,88.3535], approx:true, img:"",
  room:"2 dorm beds", tier:"warn", label:"Cheap central beds",
  deals:[["mm",1464,"3.6★",197,MMT("scholars_motel_dormitory_near_esplanade"),1]],
  yes:["About ₹730 each; walk to Esplanade and New Market"], no:["3.6/5: very basic","Price is 2 × the 1-bed rate; pin is approximate"]},
 {n:"Centerpoint Guest House", type:"hotel", kind:"private", area:"20 Mirza Ghalib (Free School) Street", ll:[22.55832,88.35461], img:"centerpoint-guest-house.jpg",
  room:"Twin room", tier:"warn", label:"Cheapest private room in 2 km",
  deals:[["bk",1674,"6.0",61,BK("centerpoint-guest-house")]],
  yes:["₹837 each for both nights","600 m from Park Street; location 8.0"], no:["Rated 6.0: very basic; backpacker street"]},
 {n:"Hotel GB International", type:"hotel", kind:"private", area:"Collin Lane, off Mirza Ghalib St", ll:[22.55557,88.3560], img:"globe-international-kolkata.jpg",
  room:"Triple room (single + double bed)", tier:"warn", label:"Cheap, friendly staff",
  deals:[["bk",2232,"6.1",47,BK("globe-international-kolkata")]],
  yes:["₹1,116 each; staff 7.8, comfort 7.4"], no:["Rated 6.1 overall; narrow lane"]},
 {n:"Hotel Angina", type:"hotel", kind:"private", area:"7/1 Marquis Street", ll:[22.55669,88.35502], img:"angina.jpg",
  room:"Double room", tier:"warn", label:"Lots of reviews, average",
  deals:[["bk",3213,"6.3",188,BK("angina")]],
  yes:["188 reviews; 500 m from Park Street"], no:["Cleanliness 6.4"]},
 {n:"Hotel O Sarat Bose Road", type:"hotel", kind:"private", area:"Mullen Street, off Elgin Road", ll:[22.53608,88.35457], img:"oyo-2838-near-elgin-road.jpg",
  room:"Room for 2 (large double bed)", tier:"warn", label:"OYO, quieter south side",
  deals:[["bk",3627,"6.4",92,BK("oyo-2838-near-elgin-road")]],
  yes:["Location 8.4; Wi-Fi 8.8","Near Elgin Road and the Bhowanipore food streets"], no:["Rated 6.4"]},
 // ---- found on Google Hotels / Agoda, 22 Dec (2 adults) ----
 {n:"Saba Guest House", type:"hotel", kind:"private", area:"Collin Lane area, off Mirza Ghalib St", ll:[22.55544,88.35601], img:"",
  room:"Standard double AC room", tier:"top", label:"★ Pick: cheapest well-rated room",
  deals:[["gg",1626,"4.7★",268,GG("Saba Guest House"),1]],
  yes:["≈₹810 each for both nights","4.7 from 268 Google reviews","Free cancellation until 31 Dec (Agoda); official site ≈₹900/night"], no:["Google's price; open it to see the exact total","Busy backpacker lanes off Park Street"]},
 {n:"Khaja Habib Hotel", type:"hotel", kind:"private", area:"New Market area", ll:[22.5590,88.3530], approx:true, img:"agoda-862010.jpg",
  room:"Double room, private bathroom", tier:"warn", label:"Cheapest, but a members' price",
  deals:[["ag",est(324),"7.9",788,AG("khaja-habib-hotel"),1]],
  yes:["7.9 from 788 Agoda reviews","≈₹680 for both of you with a free Agoda sign-in"], no:["Without the sign-in it's ≈₹2,520","Agoda showed only 1 room left; smoking allowed","Pin is approximate"]},
 {n:"Bombay Backpackers", type:"hostel", kind:"dorm", area:"Kanchana Building, 7/1 Russell Street, 14th floor", ll:[22.54996,88.35040], img:"g-bombay.jpg",
  room:"2 dorm beds", tier:"good", label:"Best-reviewed hostel in 2 km",
  deals:[["gg",2414,"4.2★",379,GG("Bombay Backpackers"),1]],
  yes:["4.2 from 379 Google reviews","On Russell Street, 400 m from Park Street; rooftop view","Free cancellation until 2 Jan (Goibibo, MakeMyTrip)"], no:["Mixed 8-bed dorms"]},
 {n:"The Premier Inn", type:"hotel", kind:"private", area:"Off Park Street, by Ripon Street", ll:[22.55352,88.35722], img:"g-premier-inn.jpg",
  room:"Double room", tier:"good", label:"1,200 Google reviews",
  deals:[["gg",2732,"4.1★",1200,GG("The Premier Inn Park Street"),1]],
  yes:["≈₹1,370 each","4.1 from about 1,200 Google reviews","Free cancellation until 31 Dec–1 Jan on most sites"], no:["2-star hotel: plain"]},
 {n:"Sunflower Guesthouse", type:"hotel", kind:"private", area:"7 Royd Street", ll:[22.5500,88.3560], approx:true, img:"g-sunflower.jpg",
  room:"Double room in a heritage building", tier:"good", label:"Old Calcutta building",
  deals:[["gg",2580,"3.9★",661,GG("Sunflower Guesthouse Royd Street"),1]],
  yes:["≈₹1,290 each; 661 Google reviews","Walk to the Indian Museum and Park Street"], no:["3.9: dated rooms"]},
 {n:"Sapphire Guest House", type:"hotel", kind:"private", area:"60A Park Street (Park Circus end)", ll:[22.5480,88.3627], approx:true, img:"g-sapphire.jpg",
  room:"Double room", tier:"good", label:"On Park Street itself",
  deals:[["gg",3038,"4.3★",238,GG("Sapphire Guest House"),1]],
  yes:["4.3 from 238 Google reviews","Free cancellation until 1 Jan on Hotels.com / Expedia"], no:["Price varies by site: ₹1,519–2,625 a night"]},
 {n:"Flavours of India", type:"hotel", kind:"private", area:"AJC Bose Road, Mullick Bazar", ll:[22.5466,88.3637], approx:true, img:"g-flavours.jpg",
  room:"Double room", tier:"good", label:"Many reviews",
  deals:[["gg",3462,"4.0★",883,GG("Flavours of India"),1]],
  yes:["4.0 from 883 Google reviews"], no:["On a busy main road"]},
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

