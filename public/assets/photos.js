// Photo library, keyed by the `photo` field on each day in trip.js.
// All images are freely licensed on Wikimedia Commons and hotlinked with attribution.
// To swap one: replace src/credit/page. Days without a photo (or if an image fails) get painted fallback art.
(() => {
const C = "https://commons.wikimedia.org/wiki/File:";
const T = "https://thumb.wikimedia.org/wikipedia/commons/thumb/";
const U = "https://upload.wikimedia.org/wikipedia/commons/";

window.PHOTOS = {
  // ---- Italy ----
  "venice-grand-canal": {
    src: T + "5/51/View_of_the_Grand_Canal_from_Rialto_to_Ca%27Foscari.jpg/1920px-View_of_the_Grand_Canal_from_Rialto_to_Ca%27Foscari.jpg",
    alt: "The Grand Canal in Venice seen from the Rialto Bridge",
    credit: "Didier Descouens · CC BY-SA 4.0",
    page: C + "View_of_the_Grand_Canal_from_Rialto_to_Ca%27Foscari.jpg"
  },
  "st-marks": {
    src: T + "6/61/Venezia_Basilica_di_San_Marco_Fassade_2.jpg/1920px-Venezia_Basilica_di_San_Marco_Fassade_2.jpg",
    alt: "Facade of St Mark's Basilica, Venice",
    credit: "Zairon · Public domain",
    page: C + "Venezia_Basilica_di_San_Marco_Fassade_2.jpg"
  },
  "burano": {
    src: T + "f/f8/Burano_Venice_17.jpg/1920px-Burano_Venice_17.jpg",
    alt: "Brightly painted houses along a canal in Burano",
    credit: "kallerna · CC BY-SA 4.0",
    page: C + "Burano_Venice_17.jpg"
  },
  "florence-duomo": {
    src: T + "c/c7/Cattedrale_di_Santa_Maria_del_Fiore_%E2%80%93_Il_Duomo_di_Firenze.jpg/1920px-Cattedrale_di_Santa_Maria_del_Fiore_%E2%80%93_Il_Duomo_di_Firenze.jpg",
    alt: "Florence Cathedral and Brunelleschi's dome above the city",
    credit: "Gary Campbell-Hall · CC BY 2.0",
    page: C + "Cattedrale_di_Santa_Maria_del_Fiore_%E2%80%93_Il_Duomo_di_Firenze.jpg"
  },
  "uffizi": {
    src: T + "d/d7/Florence%2C_Italy_-_panoramio_%28125%29.jpg/1920px-Florence%2C_Italy_-_panoramio_%28125%29.jpg",
    alt: "The Uffizi Gallery courtyard, Florence",
    credit: "Arek N. · CC BY-SA 3.0",
    page: C + "Florence,_Italy_-_panoramio_(125).jpg"
  },
  "florence-dome": {
    src: T + "6/69/CampanileGiotto-01.jpg/1920px-CampanileGiotto-01.jpg",
    alt: "Giotto's bell tower beside Florence Cathedral",
    credit: "Thermos · CC BY-SA 2.5",
    page: C + "CampanileGiotto-01.jpg"
  },
  "san-gimignano": {
    src: T + "d/d4/1_Aerial_pano_san_gimignano_%282%29a.jpg/1920px-1_Aerial_pano_san_gimignano_%282%29a.jpg",
    alt: "Aerial view of San Gimignano's medieval towers",
    credit: "Chensiyuan · CC BY-SA 4.0",
    page: C + "1_Aerial_pano_san_gimignano_(2)a.jpg"
  },
  "umbria-hills": {
    src: T + "6/60/Lago_Trasimeno_wide_view.jpg/1920px-Lago_Trasimeno_wide_view.jpg",
    alt: "Lake Trasimeno and the surrounding Umbrian hills",
    credit: "Schwarzer Kater, edited by Daniel Case · CC BY 2.0",
    page: C + "Lago_Trasimeno_wide_view.jpg"
  },
  "cortona": {
    src: U + "b/bf/Cortona-vista01.jpg",
    alt: "View over the Tuscan valley from Cortona",
    credit: "Patrick Denker · CC BY 2.0",
    page: C + "Cortona-vista01.jpg"
  },
  "val-dorcia": {
    src: T + "b/b3/I_cipressi_della_Val_D%27Orcia.jpg/1920px-I_cipressi_della_Val_D%27Orcia.jpg",
    alt: "Cypress trees on a hill in the Val d'Orcia",
    credit: "Carlo Cattaneo fotografie · CC BY-SA 4.0",
    page: C + "I_cipressi_della_Val_D%27Orcia.jpg"
  },

  // ---- Egypt ----
  "cairo-nile": {
    src: U + "d/db/Cairo_From_Tower_%28cropped%29.jpg",
    alt: "Cairo and the Nile seen from the Cairo Tower",
    credit: "Wael El Sisi · CC BY-SA 3.0",
    page: C + "Cairo_From_Tower_(cropped).jpg"
  },
  "gem": {
    src: U + "2/27/CairoEgMuseumTaaMaskMostlyPhotographed.jpg",
    alt: "The gold funerary mask of Tutankhamun",
    credit: "Roland Unger · Public domain",
    page: C + "CairoEgMuseumTaaMaskMostlyPhotographed.jpg"
  },
  "giza": {
    src: T + "9/96/Pyramids_of_the_Giza_Necropolis.jpg/1920px-Pyramids_of_the_Giza_Necropolis.jpg",
    alt: "The three pyramids of Giza",
    credit: "KennyOMG · CC BY-SA 4.0",
    page: C + "Pyramids_of_the_Giza_Necropolis.jpg"
  },
  "khan-el-khalili": {
    src: T + "7/74/%D8%AE%D8%A7%D9%86_%D8%A7%D9%84%D8%AE%D9%84%D9%8A%D9%84%D9%8A_1.jpg/1920px-%D8%AE%D8%A7%D9%86_%D8%A7%D9%84%D8%AE%D9%84%D9%8A%D9%84%D9%8A_1.jpg",
    alt: "A lane in the Khan el-Khalili bazaar, Cairo",
    credit: "Heba Otefy · CC BY-SA 4.0",
    page: C + "%D8%AE%D8%A7%D9%86_%D8%A7%D9%84%D8%AE%D9%84%D9%8A%D9%84%D9%8A_1.jpg"
  },
  "luxor-west-bank": {
    src: T + "e/ee/Colossi_of_Memnon_May_2015_2.JPG/1920px-Colossi_of_Memnon_May_2015_2.JPG",
    alt: "The Colossi of Memnon on Luxor's West Bank",
    credit: "MusikAnimal · CC BY-SA 4.0",
    page: C + "Colossi_of_Memnon_May_2015_2.JPG"
  },
  "valley-of-kings": {
    src: T + "7/76/KV17%2C_the_tomb_of_Pharaoh_Seti_I_of_the_Nineteenth_Dynasty%2C_Valley_of_the_Kings%2C_Egypt_%2849846343021%29.jpg/1920px-KV17%2C_the_tomb_of_Pharaoh_Seti_I_of_the_Nineteenth_Dynasty%2C_Valley_of_the_Kings%2C_Egypt_%2849846343021%29.jpg",
    alt: "Painted walls inside the tomb of Seti I, Valley of the Kings",
    credit: "Carole Raddato · CC BY-SA 2.0",
    page: C + "KV17,_the_tomb_of_Pharaoh_Seti_I_of_the_Nineteenth_Dynasty,_Valley_of_the_Kings,_Egypt_(49846343021).jpg"
  },
  "karnak": {
    src: T + "6/60/Temple_de_Louxor_68.jpg/1920px-Temple_de_Louxor_68.jpg",
    alt: "Columns of the great hypostyle hall at Karnak",
    credit: "René Hourdry · CC BY-SA 4.0",
    page: C + "Temple_de_Louxor_68.jpg"
  },
  "dahabiya": {
    src: T + "9/97/Felucca_R02.jpg/1920px-Felucca_R02.jpg",
    alt: "A sailboat on the Nile",
    credit: "Marc Ryckaert · CC BY 3.0",
    page: C + "Felucca_R02.jpg"
  },
  "kom-ombo": {
    src: T + "b/bc/Kom_Ombo_Portal_04.jpg/1920px-Kom_Ombo_Portal_04.jpg",
    alt: "Carved portal at the Temple of Kom Ombo",
    credit: "Olaf Tausch · CC BY 3.0",
    page: C + "Kom_Ombo_Portal_04.jpg"
  },
  "philae": {
    src: T + "6/67/1977_bis_1980_wurde_die_Tempel_auf_der_Insel_Philae_auf_die_h%C3%B6her_gelegene_Insel_Agilka_versetzt._01.jpg/1920px-1977_bis_1980_wurde_die_Tempel_auf_der_Insel_Philae_auf_die_h%C3%B6her_gelegene_Insel_Agilka_versetzt._01.jpg",
    alt: "Philae Temple on its island near Aswan",
    credit: "Holger Uwe Schmitt · CC BY-SA 4.0",
    page: C + "1977_bis_1980_wurde_die_Tempel_auf_der_Insel_Philae_auf_die_h%C3%B6her_gelegene_Insel_Agilka_versetzt._01.jpg"
  },
  "abu-simbel": {
    src: T + "b/b5/Ramsis%2C_Aswan_Governorate%2C_Egypt_-_panoramio.jpg/1920px-Ramsis%2C_Aswan_Governorate%2C_Egypt_-_panoramio.jpg",
    alt: "The colossal statues of Ramesses II at Abu Simbel",
    credit: "youssef_alam · CC BY 3.0",
    page: C + "Ramsis,_Aswan_Governorate,_Egypt_-_panoramio.jpg"
  },
  "aswan-felucca": {
    src: T + "3/31/Aswan_Nile_R02.jpg/1920px-Aswan_Nile_R02.jpg",
    alt: "Feluccas on the Nile at Aswan",
    credit: "Marc Ryckaert · CC BY 3.0",
    page: C + "Aswan_Nile_R02.jpg"
  }
};
})();
