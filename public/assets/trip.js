// Trip data. Edit this file to change the itinerary — no other code changes needed.
// Each day: base (stop name), title, slots (morning/afternoon/evening activities), eat, tip, photo (key into PHOTOS, optional).
// A trip may have prep: { decisions[], book[{ what, when }], checklist[], weather } — shown as a final "Plan & book" card.
// A day may have hidden: [{ title, note, book }] — luxury "hidden experiences", collapsed until tapped.
// A day may have move: { from, to, how } for a travel day.
// Each stop may have lat/lon (drawn on the route map in the grid view).
// Each stop may have hotel: { name, url, about } (chosen) and options: [{ name, url, about }] (shortlist).
// Kept month-level on purpose: the repo is public.

window.TRIPS = {
  italy: {
    id: "italy",
    name: "Italy",
    kicker: "Trip one · September 2027",
    tagline: "Lagoon light, Renaissance stone, and a castle in the Umbrian hills.",
    nights: 11,
    theme: "italy",
    prep: {
      decisions: [
        "Confirm Castello di Reschio for the estate nights.",
        "Pick the Florence hotel from the shortlist.",
        "Full 11 nights, or the shorter version (Venice 2, Florence 2, Reschio 3)?"
      ],
      book: [
        { what: "Flights and hotels", when: "As soon as dates are set; prefer refundable rates" },
        { what: "Castello di Reschio", when: "Early. First night's deposit; free cancellation 31+ days out" },
        { what: "Venice → Florence train", when: "60–90 days ahead for the best fares" },
        { what: "St Mark's Basilica", when: "Timed tickets open 90 days ahead" },
        { what: "Accademia (David)", when: "About 2 months ahead for September mornings" },
        { what: "Uffizi", when: "4–6 weeks ahead" },
        { what: "Doge's Palace", when: "30+ days ahead for the online price" },
        { what: "Duomo / Brunelleschi pass", when: "2–4 weeks ahead; dome climb is timed" },
        { what: "Driver for Reschio days", when: "Through the estate, a month or so ahead" },
        { what: "Hidden experiences: after-hours Uffizi and Accademia", when: "Specialist operators, 2–3 months ahead" },
        { what: "Enoteca Pinchiorri", when: "As soon as dates are set" }
      ],
      checklist: [
        "Florence museums close on Mondays — plan the Uffizi and Accademia around it.",
        "Shoulders and knees covered for St Mark's and the Duomo.",
        "Venice day-tripper access fee: overnight guests are generally exempt; check the 2027 rules.",
        "Comfortable shoes for Venice bridges and Florence cobbles.",
        "Download museum and train tickets to your phone before you go."
      ],
      weather: "September is warm — mid-to-upper 20s °C (upper 70s–low 80s °F) — with cooler evenings in the Umbrian hills. Harvest season, and still busy in Venice and Florence."
    },
    stops: [
      {
        name: "Venice", nights: 3, lat: 45.434, lon: 12.338,
        blurb: "Dorsoduro, on the Zattere waterfront — quiet, local, away from the San Marco crush.",
        hotel: {
          name: "Il Palazzo Experimental",
          url: "https://www.experimentalgroup.com/venice/il-palazzo-experimental",
          about: "A boutique hotel in a Venetian Gothic palazzo overlooking the Giudecca Canal."
        }
      },
      {
        name: "Florence", nights: 4, lat: 43.769, lon: 11.256,
        blurb: "Oltrarno for artisans and evenings; centre for museum mornings.",
        options: [
          { name: "Brunelleschi Hotel", url: "https://guide.michelin.com/en/hotels-stays/florence/hotel-brunelleschi-5427", about: "Built into a Byzantine tower steps from the Duomo, with a Michelin-starred restaurant." },
          { name: "Hotel Lungarno", url: "https://www.lungarnocollection.com/hotel-lungarno", about: "The Ferragamo family's riverside hotel by the Ponte Vecchio, full of 20th-century art." },
          { name: "Four Seasons Hotel Firenze", url: "https://www.fourseasons.com/florence/", about: "Two Renaissance palaces around the city's largest private garden, a calm walk from the centre." }
        ]
      },
      {
        name: "Reschio", nights: 4, lat: 43.247, lon: 12.144,
        blurb: "A 3,700-acre estate on the Tuscany–Umbria border, near Cortona and Lake Trasimeno.",
        hotel: { name: "Castello di Reschio", url: "https://www.reschio.com", about: "A restored castle with 36 rooms, horses, an olive and wine farm, and a spa. Still to confirm." }
      }
    ],
    days: [
      {
        base: "Venice", title: "Arrive by water", hidden: [{ title: "Your own water taxi, then the lagoon at sunset", note: "Skip the shared boat: a private wooden launch from the airport straight to the hotel's water door. Keep it for an hour at golden hour with a bottle of Prosecco aboard.", book: "Through the hotel once flights are set" }], move: { from: "Venice Marco Polo airport", to: "Dorsoduro", how: "Alilaguna water bus (about 75 min) or a private water taxi (about 30 min) to the hotel's side of the Zattere." }, photo: "venice-grand-canal",
        slots: [
          { when: "Afternoon", what: "Land at Marco Polo", note: "Water bus or private boat straight to the hotel. The first view of the lagoon is the point." },
          { when: "Evening", what: "Bacaro crawl", note: "Cicchetti and a spritz standing at the counter, Venetian style." }
        ],
        eat: "Cicchetti — baccalà on polenta, polpette, a glass of ombra.",
        tip: "Early night. Jet lag and Venice's bridges don't mix."
      },
      {
        base: "Venice", title: "Gold and power", photo: "st-marks",
        slots: [
          { when: "Morning", what: "St Mark's Basilica", note: "Timed entry, first slot. Look up: 8,000 m² of gold mosaic." },
          { when: "Late morning", what: "Doge's Palace", note: "Secret Itineraries tour if available; cross the Bridge of Sighs." },
          { when: "Afternoon", what: "Grand Canal on Line 1", note: "The slow vaporetto, end to end. Sit at the front." }
        ],
        eat: "Sarde in saor and baccalà mantecato, well away from the square.",
        tip: "Shoulders and knees covered for the Basilica."
      },
      {
        base: "Venice", title: "Markets and islands", photo: "burano",
        slots: [
          { when: "Morning", what: "Rialto Market", note: "Fish market at its busiest before 9." },
          { when: "Midday", what: "Peggy Guggenheim", note: "Or the Accademia if you want Titian over Pollock." },
          { when: "Afternoon", what: "Murano · Burano · Torcello", note: "Glass, painted houses, and Venice's oldest church. Pick two if energy is low." }
        ],
        eat: "Risotto al nero di seppia — squid-ink black.",
        tip: "A day vaporetto pass pays for itself."
      },
      {
        base: "Florence", title: "Over the Apennines", move: { from: "Venezia Santa Lucia", to: "Firenze Santa Maria Novella", how: "Frecciarossa or Italo, about 2h15 direct. Tickets open roughly 4 months out; cheapest 60–90 days ahead." }, photo: "florence-duomo",
        slots: [
          { when: "Morning", what: "Fast train to Florence", note: "Frecciarossa or Italo, about two hours, city centre to city centre." },
          { when: "Afternoon", what: "Oltrarno wander", note: "Cross to the left bank: Santo Spirito, workshops, quiet piazzas." },
          { when: "Evening", what: "Aperitivo in Santo Spirito", note: "The square fills up around sunset." }
        ],
        eat: "Schiacciata sandwich; Mercato Centrale for grazing.",
        tip: "Book trains 60–90 days out for the cheap fares."
      },
      {
        base: "Florence", title: "The Uffizi", hidden: [{ title: "The Uffizi after closing", note: "A private after-hours visit with your own art historian: Botticelli's Venus and the Leonardos with no one else in the room.", book: "Specialist operators only; 2–3 months ahead" }], photo: "uffizi",
        slots: [
          { when: "Morning", what: "Uffizi Gallery", note: "First slot, 3–4 hours. Botticelli's Venus, Caravaggio, Leonardo." },
          { when: "Afternoon", what: "Ponte Vecchio", note: "Then lose the crowds on the Oltrarno side." }
        ],
        eat: "Ribollita or pappa al pomodoro, with Chianti Classico.",
        tip: "Closed Mondays."
      },
      {
        base: "Florence", title: "David and the dome", hidden: [{ title: "David, alone", note: "An after-hours private visit to the Accademia: David and Michelangelo's unfinished Prisoners in an empty gallery.", book: "Specialist operators; 2–3 months ahead" }, { title: "Three Michelin stars", note: "Swap the bistecca for dinner at Enoteca Pinchiorri, three stars since 2004 and one of Europe's great wine cellars. Or Santa Elisabetta (two stars) inside the Brunelleschi Hotel.", book: "As soon as dates are set; dinner Tue–Sat, closed in August" }], photo: "florence-dome",
        slots: [
          { when: "Morning", what: "Accademia", note: "An hour with Michelangelo's David. Early slot beats the tour groups." },
          { when: "Afternoon", what: "Climb Brunelleschi's dome", note: "463 steps, timed entry, inside the double shell." }
        ],
        eat: "Bistecca alla fiorentina, to share, rare.",
        tip: "The Duomo pass covers dome, bell tower, baptistery and museum for 3 days."
      },
      {
        base: "Florence", title: "Tuscan towns", photo: "san-gimignano",
        slots: [
          { when: "All day", what: "Siena · San Gimignano · Chianti", note: "Coach tour or driver: towers, the Campo, a winery lunch." },
          { when: "Or", what: "Slow Florence", note: "Boboli Gardens, then sunset at Piazzale Michelangelo." }
        ],
        eat: "Hand-rolled pici; a proper tasting at a Chianti estate.",
        tip: "September is harvest — vineyards are at their best."
      },
      {
        base: "Reschio", title: "To the castle", hidden: [{ title: "Arrive by helicopter", note: "Turn the transfer into the show: a short private helicopter hop over Chianti, or a vintage car and driver the long way round.", book: "Ask the Reschio concierge" }], move: { from: "Florence", to: "Castello di Reschio", how: "Private driver, about 1h45. Or train to Terontola-Cortona, then a 30-minute taxi." }, photo: "umbria-hills",
        slots: [
          { when: "Morning", what: "Transfer to Reschio", note: "About 1h45 by car, or train to Terontola-Cortona plus taxi." },
          { when: "Afternoon", what: "Settle in", note: "Pool, spa, walk the estate roads." }
        ],
        eat: "Dinner on the estate.",
        tip: "A private driver makes this effortless."
      },
      {
        base: "Reschio", title: "Estate life", hidden: [{ title: "Truffle hunt and a table in the vines", note: "Out with a truffle hunter and his dog in the morning; in the evening, a private dinner set among the vines or olive trees, harvest-season food and the estate's own wine.", book: "Through the estate, a month or more ahead" }], photo: "cortona",
        slots: [
          { when: "Morning", what: "Ride or walk", note: "The estate is known for its horses." },
          { when: "Afternoon", what: "Cortona or Lake Trasimeno", note: "Hill-town views, or lunch by the water." }
        ],
        eat: "Harvest-season Umbrian food from the estate's own farm.",
        tip: "Confirm activity prices with the hotel ahead."
      },
      {
        base: "Reschio", title: "Val d'Orcia", photo: "val-dorcia",
        slots: [
          { when: "All day", what: "Val d'Orcia drive", note: "Cypress roads, Pienza's pecorino, Montepulciano's wine. 45–60 minutes away." },
          { when: "Or", what: "Do nothing", note: "A perfectly good choice at a place like this." }
        ],
        eat: "Pecorino di Pienza; Vino Nobile in Montepulciano.",
        tip: "Book a driver for the day so nobody has to skip the wine."
      },
      {
        base: "Reschio", title: "Last light", photo: "umbria-hills",
        slots: [
          { when: "Morning", what: "Final estate morning", note: "Spa, a long breakfast, packing." },
          { when: "Evening", what: "Farewell dinner", note: "" }
        ],
        eat: "Whatever the kitchen recommends.",
        tip: ""
      },
      {
        base: "Home", title: "Arrivederci", move: { from: "Reschio", to: "Florence (FLR) or Rome (FCO) airport", how: "Private driver: about 1h45 to Florence, 2h10 to Rome. Book with the estate." }, photo: null,
        slots: [
          { when: "Morning", what: "Drive to the airport", note: "Florence about 1h45, or Rome Fiumicino about 2h10." }
        ],
        eat: "", tip: ""
      }
    ]
  },

  egypt: {
    id: "egypt",
    name: "Egypt",
    kicker: "Trip two · Fall 2027",
    tagline: "Pyramids at dawn, tombs in the West Bank hills, and four slow days under sail.",
    nights: 12,
    theme: "egypt",
    prep: {
      decisions: [
        "Timing: Al Mourad lists no November 2027 sailing yet — enquire, or move the trip to October.",
        "Cairo base: Nile Plaza for the city, or Mena House for the pyramids.",
        "Aswan hotel: Old Cataract or Mövenpick.",
        "Abu Simbel day trip: yes or no.",
        "Cairo 3 or 4 nights."
      ],
      book: [
        { what: "Al Mourad dahabiya", when: "Send the enquiry now; sailings are limited" },
        { what: "Al Moudira and Cairo hotel", when: "Early, on refundable rates" },
        { what: "Flights home and domestic flights", when: "Once dates are fixed and schedules are out" },
        { what: "Private guide, drivers, Abu Simbel", when: "2–3 months ahead" },
        { what: "Grand Egyptian Museum", when: "Timed tickets online, about 6 weeks ahead" },
        { what: "Hidden experiences: Sphinx enclosure, private Abu Simbel flight, private guide", when: "Specialist operator, 2–3+ months ahead (permits)" },
        { what: "Egypt e-Visa", when: "At least 7 days ahead, at visa2egypt.gov.eg" }
      ],
      checklist: [
        "Passport valid for 6+ months after the trip.",
        "Travel insurance.",
        "Small cash for tips throughout — guides, drivers, boat crew.",
        "Get in writing whether the cruise covers temple entrance tickets.",
        "Modest dress for mosques; a scarf helps.",
        "Hat, sunglasses, sunscreen; early starts beat the heat.",
        "Great Pyramid interior tickets are limited — be at the gate at opening."
      ],
      weather: "November is the sweet spot: around 29 °C (84 °F) by day in Luxor and Aswan, cool nights near 14 °C (57 °F). October runs hotter."
    },
    stops: [
      {
        name: "Cairo", nights: 4, lat: 30.044, lon: 31.236,
        blurb: "The Grand Egyptian Museum, Giza, and the old city. Stay on the Nile for the city, or at Giza for the pyramids.",
        options: [
          { name: "Four Seasons Cairo at Nile Plaza", url: "https://www.fourseasons.com/caironp/", about: "On the Corniche in Garden City, minutes from the old Egyptian Museum, with Nile views." },
          { name: "Marriott Mena House", url: "https://www.marriott.com/en-us/hotels/caimn-marriott-mena-house-cairo/overview/", about: "A historic palace hotel at the foot of the Giza pyramids, close to the GEM." }
        ]
      },
      {
        name: "Luxor", nights: 2, lat: 25.687, lon: 32.639,
        blurb: "The quiet West Bank, among fields, about 4 km from the Valley of the Kings.",
        hotel: { name: "Al Moudira", url: "https://www.moudira.com", about: "A palace-style Relais & Châteaux hotel in spring-fed gardens, with a pool and spa." }
      },
      {
        name: "The Nile", nights: 4, lat: 24.978, lon: 32.873,
        blurb: "Four nights under sail from Luxor to Aswan on a small traditional boat. Meals and guided visits aboard.",
        hotel: { name: "Al Mourad dahabiya", url: "https://www.al-mourad.com", about: "No November 2027 sailing listed yet; an enquiry is needed for the chosen dates." }
      },
      {
        name: "Aswan", nights: 2, lat: 24.089, lon: 32.899,
        blurb: "Feluccas, Nubian villages, and the road to Abu Simbel.",
        options: [
          { name: "Old Cataract", url: "https://www.mandarinoriental.com/en/aswan/old-cataract", about: "The 1899 palace on the Nile, now run by Mandarin Oriental, with a renovation underway." },
          { name: "Mövenpick Resort Aswan", url: "https://www.movenpick.com/en/africa/egypt/aswan/resort-aswan", about: "On Elephantine Island mid-river, a short boat ride from town." }
        ]
      }
    ],
    days: [
      {
        base: "Cairo", title: "Arrive in Cairo", move: { from: "Cairo International Airport", to: "Hotel", how: "Pre-booked private transfer. Allow 45–90 min depending on traffic and which side of the city." }, photo: "cairo-nile",
        slots: [
          { when: "Evening", what: "Private transfer", note: "Straight to the hotel — Garden City on the Nile, or Giza by the pyramids." }
        ],
        eat: "Something light; early night.",
        tip: "Have the e-Visa printed. Cash for tips from day one."
      },
      {
        base: "Cairo", title: "The Grand Egyptian Museum", photo: "gem",
        slots: [
          { when: "All day", what: "Grand Egyptian Museum", note: "The full Tutankhamun collection together for the first time, plus the Grand Staircase." }
        ],
        eat: "Lunch at the museum; dinner at the hotel.",
        tip: "Timed tickets online only, on sale about 6 weeks ahead."
      },
      {
        base: "Cairo", title: "The pyramids", hidden: [{ title: "Between the Sphinx's paws", note: "Before the plateau opens, a private visit with special permits: stand inside the Sphinx enclosure, normally closed to visitors, and see chambers in the Great Pyramid that the public route skips.", book: "Specialist Egypt operator with ministry permits; 2–3+ months ahead" }, { title: "Dinner facing the pyramids", note: "Dinner on the terrace at Mena House as the pyramids light up, even if you're staying on the Nile.", book: "A week or two ahead" }], photo: "giza",
        slots: [
          { when: "Early", what: "Giza Plateau", note: "Arrive at opening. The Great Pyramid, Khafre, Menkaure and the panorama point." },
          { when: "Late morning", what: "The Sphinx", note: "Optional: inside the Great Pyramid's Grand Gallery." }
        ],
        eat: "Lunch with a pyramid view.",
        tip: "Interior tickets sell out — buy at the gate first thing."
      },
      {
        base: "Cairo", title: "Old Cairo", photo: "khan-el-khalili",
        slots: [
          { when: "Morning", what: "Citadel and Muhammad Ali Mosque", note: "The best view over the city." },
          { when: "Afternoon", what: "Khan el-Khalili", note: "The 14th-century bazaar; mint tea at El Fishawy." }
        ],
        eat: "Koshari, ful and ta'ameya — Cairo street classics.",
        tip: "A private guide and car keeps this easy."
      },
      {
        base: "Luxor", title: "Fly south", move: { from: "Cairo", to: "Luxor West Bank", how: "EgyptAir, about 1h. Then about 20 min by car from Luxor airport to Al Moudira." }, photo: "luxor-west-bank",
        slots: [
          { when: "Morning", what: "Fly Cairo → Luxor", note: "About an hour." },
          { when: "Afternoon", what: "Al Moudira", note: "Gardens and pool on the West Bank, a world away from Cairo." }
        ],
        eat: "Dinner at Al Moudira.",
        tip: ""
      },
      {
        base: "Luxor", title: "Valley of the Kings", hidden: [{ title: "The great tombs, privately", note: "A private Egyptologist for the day, plus the premium tickets for Seti I's tomb and Nefertari's tomb, the two most beautiful painted tombs in Egypt.", book: "Guide 2–3 months ahead; tomb tickets with the guide" }], photo: "valley-of-kings",
        slots: [
          { when: "Early", what: "Valley of the Kings", note: "Three tombs on the ticket; add Seti I — the most beautiful." },
          { when: "Late morning", what: "Temple of Hatshepsut", note: "Terraces cut into the cliffs at Deir el-Bahari." }
        ],
        eat: "Long lunch back at the hotel.",
        tip: "Go at opening; it's hot by 11."
      },
      {
        base: "The Nile", title: "Karnak, then cast off", hidden: [{ title: "The whole boat to yourselves", note: "Charter Al Mourad outright so it's only the two of you, your crew and your guide. It may also be the way to sail in November when no scheduled departure is listed.", book: "Ask in the Al Mourad enquiry" }], move: { from: "Al Moudira", to: "Al Mourad, Luxor", how: "Car and a short Nile crossing to the East Bank temples, then on to the boat. Confirm the pick-up with Al Mourad." }, photo: "karnak",
        slots: [
          { when: "Morning", what: "Karnak", note: "The Hypostyle Hall: 134 columns, some 21 m tall." },
          { when: "Afternoon", what: "Luxor Temple", note: "Then board Al Mourad." },
          { when: "Evening", what: "First night aboard", note: "" }
        ],
        eat: "All meals aboard, local wine and beer included.",
        tip: "Confirm whether entrance tickets are included in the cruise."
      },
      {
        base: "The Nile", title: "Under sail", photo: "dahabiya",
        slots: [
          { when: "All day", what: "Sail south", note: "Temple stops along the way per Al Mourad's route." }
        ],
        eat: "Aboard.",
        tip: "Bring a book. This is the slow part, on purpose."
      },
      {
        base: "The Nile", title: "Kom Ombo", photo: "kom-ombo",
        slots: [
          { when: "Day", what: "Kom Ombo · Gebel el-Silsila", note: "A double temple to the crocodile god and the falcon god; ancient sandstone quarries." }
        ],
        eat: "Aboard.",
        tip: ""
      },
      {
        base: "Aswan", title: "Philae", move: { from: "Al Mourad, Aswan", to: "Hotel", how: "Disembark in the morning; a short car or boat ride to the hotel (Mövenpick is on Elephantine Island)." }, photo: "philae",
        slots: [
          { when: "Morning", what: "Arrive in Aswan", note: "Disembark." },
          { when: "Afternoon", what: "Philae Temple", note: "The island temple to Isis, reached by small boat." },
          { when: "Evening", what: "Dinner on the Corniche", note: "" }
        ],
        eat: "Riverside dinner.",
        tip: ""
      },
      {
        base: "Aswan", title: "Abu Simbel", hidden: [{ title: "Fly to Abu Simbel for sunrise", note: "A private flight instead of 3.5 hours each way by road: Ramesses II's colossi in early light, back for lunch.", book: "Specialist operator, 2–3 months ahead" }], photo: "abu-simbel",
        slots: [
          { when: "All day", what: "Abu Simbel", note: "Ramesses II's four colossi. About 3.5 hours each way by road." },
          { when: "Or", what: "Slow Aswan", note: "A felucca at sunset and a Nubian village." }
        ],
        eat: "Nubian dinner.",
        tip: "Leave before dawn to beat the heat and the convoys."
      },
      {
        base: "Aswan", title: "Tea at the Cataract", hidden: [{ title: "Dinner on a private felucca", note: "Sail at dusk with Nubian musicians and dinner aboard, then a nightcap on the Old Cataract terrace.", book: "Through the hotel concierge" }], photo: "aswan-felucca",
        slots: [
          { when: "Afternoon", what: "Old Cataract terrace", note: "Tea where Agatha Christie wrote, looking over the river." },
          { when: "Evening", what: "Souk, then farewell dinner", note: "" }
        ],
        eat: "", tip: ""
      },
      {
        base: "Home", title: "Ma'a as-salama", move: { from: "Aswan", to: "Cairo, then home", how: "EgyptAir, about 1h20. Leave a long buffer, or an overnight in Cairo, before the flight home." }, photo: null,
        slots: [
          { when: "Morning", what: "Fly Aswan → Cairo, then home", note: "Leave a buffer for the connection." }
        ],
        eat: "", tip: ""
      }
    ]
  }
};
