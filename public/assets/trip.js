// Trip data. Edit this file to change the itinerary — no other code changes needed.
// Each day: base (stop name), title, slots (morning/afternoon/evening activities), eat, tip, photo (key into PHOTOS, optional).
// Each stop may have hotel: { name, url, about }.
// Kept month-level on purpose: the repo is public.

window.TRIPS = {
  italy: {
    id: "italy",
    name: "Italy",
    kicker: "Trip one · September 2027",
    tagline: "Lagoon light, Renaissance stone, and a castle in the Umbrian hills.",
    nights: 11,
    theme: "italy",
    stops: [
      {
        name: "Venice", nights: 3,
        blurb: "Dorsoduro, on the Zattere waterfront — quiet, local, away from the San Marco crush.",
        hotel: {
          name: "Il Palazzo Experimental",
          url: "https://www.experimentalgroup.com/venice/il-palazzo-experimental",
          about: "Boutique hotel in a Venetian Gothic palazzo on Fondamenta Zattere, looking across the Giudecca Canal. Ristorante Adriatica downstairs, the Experimental Cocktail Club, and a garden. About 15 minutes' walk from Santa Lucia station."
        }
      },
      { name: "Florence", nights: 4, blurb: "Oltrarno for artisans and evenings; centre for museum mornings." },
      { name: "Reschio", nights: 4, blurb: "Castello di Reschio, a 3,700-acre estate on the Tuscany–Umbria border." }
    ],
    days: [
      {
        base: "Venice", title: "Arrive by water", photo: "venice-grand-canal",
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
        base: "Florence", title: "Over the Apennines", photo: "florence-duomo",
        slots: [
          { when: "Morning", what: "Fast train to Florence", note: "Frecciarossa or Italo, about two hours, city centre to city centre." },
          { when: "Afternoon", what: "Oltrarno wander", note: "Cross to the left bank: Santo Spirito, workshops, quiet piazzas." },
          { when: "Evening", what: "Aperitivo in Santo Spirito", note: "The square fills up around sunset." }
        ],
        eat: "Schiacciata sandwich; Mercato Centrale for grazing.",
        tip: "Book trains 60–90 days out for the cheap fares."
      },
      {
        base: "Florence", title: "The Uffizi", photo: "uffizi",
        slots: [
          { when: "Morning", what: "Uffizi Gallery", note: "First slot, 3–4 hours. Botticelli's Venus, Caravaggio, Leonardo." },
          { when: "Afternoon", what: "Ponte Vecchio", note: "Then lose the crowds on the Oltrarno side." }
        ],
        eat: "Ribollita or pappa al pomodoro, with Chianti Classico.",
        tip: "Closed Mondays."
      },
      {
        base: "Florence", title: "David and the dome", photo: "florence-dome",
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
        base: "Reschio", title: "To the castle", photo: "umbria-hills",
        slots: [
          { when: "Morning", what: "Transfer to Reschio", note: "About 1h45 by car, or train to Terontola-Cortona plus taxi." },
          { when: "Afternoon", what: "Settle in", note: "Pool, spa, walk the estate roads." }
        ],
        eat: "Dinner on the estate.",
        tip: "A private driver makes this effortless."
      },
      {
        base: "Reschio", title: "Estate life", photo: "cortona",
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
        base: "Home", title: "Arrivederci", photo: null,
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
    stops: [
      { name: "Cairo", nights: 4, blurb: "The Grand Egyptian Museum, Giza, and the old city." },
      { name: "Luxor", nights: 2, blurb: "Al Moudira, a garden hotel on the West Bank near the Valley of the Kings." },
      { name: "The Nile", nights: 4, blurb: "Al Mourad, a private-feeling dahabiya sailing Luxor to Aswan." },
      { name: "Aswan", nights: 2, blurb: "Feluccas, Nubian villages, and the road to Abu Simbel." }
    ],
    days: [
      {
        base: "Cairo", title: "Arrive in Cairo", photo: "cairo-nile",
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
        base: "Giza", title: "The pyramids", photo: "giza",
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
        base: "Luxor", title: "Fly south", photo: "luxor-west-bank",
        slots: [
          { when: "Morning", what: "Fly Cairo → Luxor", note: "About an hour." },
          { when: "Afternoon", what: "Al Moudira", note: "Gardens and pool on the West Bank, a world away from Cairo." }
        ],
        eat: "Dinner at Al Moudira.",
        tip: ""
      },
      {
        base: "Luxor", title: "Valley of the Kings", photo: "valley-of-kings",
        slots: [
          { when: "Early", what: "Valley of the Kings", note: "Three tombs on the ticket; add Seti I — the most beautiful." },
          { when: "Late morning", what: "Temple of Hatshepsut", note: "Terraces cut into the cliffs at Deir el-Bahari." }
        ],
        eat: "Long lunch back at the hotel.",
        tip: "Go at opening; it's hot by 11."
      },
      {
        base: "The Nile", title: "Karnak, then cast off", photo: "karnak",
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
        base: "Aswan", title: "Philae", photo: "philae",
        slots: [
          { when: "Morning", what: "Arrive in Aswan", note: "Disembark." },
          { when: "Afternoon", what: "Philae Temple", note: "The island temple to Isis, reached by small boat." },
          { when: "Evening", what: "Dinner on the Corniche", note: "" }
        ],
        eat: "Riverside dinner.",
        tip: ""
      },
      {
        base: "Aswan", title: "Abu Simbel", photo: "abu-simbel",
        slots: [
          { when: "All day", what: "Abu Simbel", note: "Ramesses II's four colossi. About 3.5 hours each way by road." },
          { when: "Or", what: "Slow Aswan", note: "A felucca at sunset and a Nubian village." }
        ],
        eat: "Nubian dinner.",
        tip: "Leave before dawn to beat the heat and the convoys."
      },
      {
        base: "Aswan", title: "Tea at the Cataract", photo: "aswan-felucca",
        slots: [
          { when: "Afternoon", what: "Old Cataract terrace", note: "Tea where Agatha Christie wrote, looking over the river." },
          { when: "Evening", what: "Souk, then farewell dinner", note: "" }
        ],
        eat: "", tip: ""
      },
      {
        base: "Home", title: "Ma'a as-salama", photo: null,
        slots: [
          { when: "Morning", what: "Fly Aswan → Cairo, then home", note: "Leave a buffer for the connection." }
        ],
        eat: "", tip: ""
      }
    ]
  }
};
