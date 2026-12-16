"use strict";

const heroReference = {
  "page": "https://group.mercedes-benz.com/investors/",
  "image": "https://group.mercedes-benz.com/bilder/produkte/pkw/mercedes-benz/s-klasse-2026/s-klasse-2026-09-w1680xh945-cutout.jpg"
};

// Classi di servizio scelte dal PM il 16/12/2026 (TL-24, assegnazione dei modelli rivista in TL-34). min e max sono i passeggeri che la classe ammette;
// passengers di ogni veicolo applica il limite della classe al numero di posti del veicolo (posti di riferimento
// meno il conducente) o, dove indicato, i valori dati dal PM (Express, Econoline, Sprinter, Crafter).
const vehicleClasses = Object.freeze([
  Object.freeze({ id: "first", it: "First Class", en: "First Class", min: 1, max: 2 }),
  Object.freeze({ id: "business", it: "Business Class", en: "Business Class", min: 1, max: 3 }),
  Object.freeze({ id: "comfort", it: "Comfort Class", en: "Comfort Class", min: 1, max: 4 }),
  Object.freeze({ id: "lounge", it: "Lounge Class", en: "Lounge Class", min: 2, max: null }),
  Object.freeze({ id: "special", it: "Special One", en: "Special One", note: "Group & Access", min: 6, max: 12 }),
]);

const fleet = [
  {"name":"Mercedes-Benz Classe S","category":"first","image":"https://s1.cdn.autoevolution.com/images/gallery/mercedes-benz-s-class-w223-v223-2020-6966_94.jpg","page":"https://www.autoevolution.com/cars/mercedes-benz-s-class-w223-v223-2020.html","referenceSeats":4,"passengers":[1,2]},
  {"name":"Bentley Flying Spur","category":"first","image":"https://images.collectingcars.com/060319/0A6A4523.jpg?auto=format%2Ccompress&cs=srgb&fit=clip&q=85&w=2000","page":"https://collectingcars.com/for-sale/2017-bentley-flying-spur-v8-s","referenceSeats":4,"passengers":[1,2]},
  {"name":"Bentley Mulsanne","category":"first","image":"https://f7432d8eadcf865aa9d9-9c672a3a4ecaaacdf2fee3b3e6fd2716.ssl.cf3.rackcdn.com/C395/U5029/IMG_59071-large.jpg","page":"https://www.top555.co.uk/stock/details/bentley-mulsanne-u5029/","referenceSeats":4,"passengers":[1,2]},
  {"name":"Hongqi H9","category":"first","image":"https://kolesa-uploads.ru/r/880x/85dfef3c-334f-4fd6-a23a-65099480ad96/3-l71a6566-result.jpg","page":"https://www.kolesa.ru/test-drive/deliuks-bez-variantov-test-draiv-hongqi-h9","referenceSeats":4,"passengers":[1,2]},
  {"name":"Audi S8","category":"first","image":"https://cms-assets.autoscout24.com/uaddx06iwzdz/6yjRJNsWoGROOFanxsf2Lv/45836017711c56addd921f3d077af5f7/Audi-S8-Front.jpg?w=1100","page":"https://www.autoscout24.de/informieren/testberichte/audi/s8/erster-test-audi-s8-flottes-flaggschiff/","referenceSeats":5,"passengers":[1,2]},
  {"name":"BMW 7 Series","category":"first","image":"https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/BMW_7-Series_%28G70%29_750e_1X7A1895_%28Hintergrund_retuschiert%29.jpg/1280px-BMW_7-Series_%28G70%29_750e_1X7A1895_%28Hintergrund_retuschiert%29.jpg","page":"https://commons.wikimedia.org/wiki/File:BMW_7-Series_(G70)_750e_1X7A1895_(Hintergrund_retuschiert).jpg","alternate":{"image":"https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/BMW_7-Series_%28G70%29_750e_1X7A1899.jpg/1280px-BMW_7-Series_%28G70%29_750e_1X7A1899.jpg","page":"https://commons.wikimedia.org/wiki/File:BMW_7-Series_(G70)_750e_1X7A1899.jpg"},"referenceSeats":5,"passengers":[1,2]},
  {"name":"Hongqi H5","category":"business","image":"https://resizer.mail.ru/p/bcfd9058-1eda-5d88-8f0d-828140451578/AQAB2Q9XWgH_KdZ4hQcivmK_AcvW_U8bDKwvJAeltag07OmzpHGRfKDZJ2i-lBJpzkj8O-lIwA3bTevxlG8WyGTCxaE.png","page":"https://auto.mail.ru/article/104305-v-rossii-poyavilsya-ochen-chernyij-sedan-hongqi-h5/","referenceSeats":5,"passengers":[1,3]},
  {"name":"BYD Han","category":"business","image":"assets/fleet/byd-han.jpg","page":"PM","alternate":{"image":"https://image.made-in-china.com/2f0j00zpDkngFtvIrG/Hot-Sale-Chinese-New-Energy-Car-Byd-Han-4WD-610km-Electric-Car-EV-for-Sale.jpg","page":"https://oulongauto.en.made-in-china.com/product/LQgURErCopYU/China-Hot-Sale-Chinese-New-Energy-Car-Byd-Han-4WD-610km-Electric-Car-EV-for-Sale.html"},"referenceSeats":5,"passengers":[1,3]},
  {"name":"BMW iX","category":"business","image":"https://ik.imagekit.io/joinsteer/prod/10920901/joinsteer-leasing-BMW-ix-sport-edition-excellence-ce7c658e-1d73-4b77-8c9a-fb67f0796cd7.jpg","page":"https://www.joinsteer.com/details/bmw-ix-sport-edition-excellence-837499","referenceSeats":5,"passengers":[1,3]},
  {"name":"Audi Q7","category":"business","image":"https://www.sydneylimousineservice.com/img/fleets/audi-q7/front.png","page":"https://sydneylimousineservice.com/fleets/audi-q7.php","referenceSeats":5,"passengers":[1,3]},
  {"name":"Li Auto L7","category":"business","image":"https://bycars.by/upload/iblock/40a/lqj83cl8px82wjpkyzzd9q2k0ip0jsb1.jpg","page":"https://bycars.by/auto/avto-v-nalichii/li-auto-l7-komplektatsiya-ultra-chernyy-na-chernom/","referenceSeats":5,"passengers":[1,3]},
  {"name":"EXEED VX","category":"business","image":"https://avatars.mds.yandex.net/get-autoru-vos/2023290/fab98b06158e3c6df9cd992259849239/1200x900","page":"https://auto.ru/cars/new/group/exeed/vx/23791733/23791939/1128543272-7132506d/","referenceSeats":6,"passengers":[1,3]},
  {"name":"Audi A7","category":"comfort","image":"https://www.automoli.com/common/vehicles/_assets/img/gallery/f117/audi-a7-sportback-c7-facelift-2014.jpg","page":"https://www.automoli.com/tr/vehicles/audi/a7/a7-sportback-c7-facelift-2014-4168/","referenceSeats":5,"passengers":[1,4]},
  {"name":"Cadillac CTS","category":"comfort","image":"https://cdnimages.dealersgpt.com/primegalleria/1G6AW5SX5G0101297/800/2.jpg","page":"https://www.primegalleriainc.com/used-2016-CADILLAC-CTS-SEDAN-AWD-fredericksburg-virginia-22405/vd/647821","referenceSeats":5,"passengers":[1,4]},
  {"name":"Chrysler 300C","category":"comfort","image":"https://imagecdnsa.zigwheels.qa/large/gallery/exterior/7/99/chrysler-300c-full-front-view.jpg","page":"https://www.zigwheels.qa/new-cars/chrysler/300c","referenceSeats":5,"passengers":[1,4]},
  {"name":"Ford Fusion","category":"comfort","image":"https://zopsoftware-asset.b-cdn.net/upload/31a53a2e5135868857689c266057d638/1723926932_61511ad4c15bc5056041.jpg?auto_optimize=medium","page":"https://www.goldenautosales.ca/inventory/2018-ford-fusion-special-edition/465/","referenceSeats":5,"passengers":[1,4]},
  {"name":"BYD Destroyer 05","category":"comfort","image":"https://www.dubicars.com/images/ee2851/w_1300x760/gulf-motors/17411dde-c771-44ed-a1b2-f50b66c877a5.jpeg","page":"https://www.dubicars.com/2025-byd-destroyer-05-glory-edition-55-luxury-edition-937541.html","referenceSeats":5,"passengers":[1,4]},
  {"name":"Changan CS95","category":"comfort","image":"https://atic-motors.ru/upload/iblock/f98/hex5g6kxdyyor27fmbd55unfb192ql04.jpeg","page":"https://atic-motors.ru/product/avtomobili-v-nalichii-novye/changan-cs95-/","referenceSeats":7,"passengers":[1,4]},
  {"name":"Chevrolet Traverse","category":"comfort","image":"assets/fleet/chevrolet-traverse.jpg","page":"PM","alternate":{"image":"https://dbz-images.dubizzle.com/images/2026/01/28/9d38d1ea31e046e2a956c93ab26f4be9-.jpeg?impolicy=dpc","page":"https://abudhabi.dubizzle.com/motors/used-cars/chevrolet/traverse/"},"referenceSeats":7,"passengers":[1,4]},
  {"name":"FAW Bestune T99","category":"comfort","image":"https://avatars.mds.yandex.net/get-autoru-vos/4466296/440aa35901917a65ca0f5078962f1a3f/584x438","page":"https://auto.ru/cars/used/sale/faw/bestune_t99/1129304779-54a74507/","referenceSeats":5,"passengers":[1,4]},
  {"name":"Cadillac Escalade","category":"lounge","image":"https://licenseplate.ae/storage/listings/0/cadillac-escalade-62-at-rwd-420-hp-0-1789492345.webp","page":"https://licenseplate.ae/cars/brands/cadillac","alternate":{"image":"https://dimg.donga.com/wps/NEWS/IMAGE/2024/09/02/126811569.1.jpg","page":"https://www.donga.com/news/It/article/all/20240902/126811664/1"},"referenceSeats":7,"passengers":[2,6]},
  {"name":"Li Auto L9","category":"lounge","image":"https://global-image-pub.guazistatic-global.com/qnbdp7206xbf9b82b81ed041529e90710dd0313f6f1768195344.jpg?x-bce-process=image%2Fresize%2Cm_fill%2Cw_750%2Ch_500%2Fformat%2Cf_jpg%2Fquality%2Cq_80","page":"https://ru.guazi.com/products/li-auto-l9-2024-15l-black-35200km-at-6-seats-lyz6aw27b5.html","referenceSeats":6,"passengers":[2,5]},
  {"name":"Mercedes-Benz Classe V","category":"lounge","image":"https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/The_frontview_of_Mercedes-Benz_V_220_d_long_%28W447%29.jpg/1280px-The_frontview_of_Mercedes-Benz_V_220_d_long_%28W447%29.jpg","page":"https://commons.wikimedia.org/wiki/File:The_frontview_of_Mercedes-Benz_V_220_d_long_(W447).jpg","alternate":{"image":"https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/2023_Mercedes-Benz_V-Class_300d_%28W447%29_IMG_9812.jpg/1280px-2023_Mercedes-Benz_V-Class_300d_%28W447%29_IMG_9812.jpg","page":"https://commons.wikimedia.org/wiki/File:2023_Mercedes-Benz_V-Class_300d_(W447)_IMG_9812.jpg"},"referenceSeats":6,"passengers":[2,5]},
  {"name":"Chevrolet Express Explorer Limited SE","category":"lounge","image":"https://veh-markets.com/uploads/postfotos/2012-chevrolet-express-awd-explorer-conversion-van-2.jpg","page":"https://veh-markets.com/cars/chevrolet-c/434860-2012-chevrolet-express-awd-explorer-conversion-van.html","referenceSeats":7,"passengers":[3,6]},
  {"name":"Ford Econoline Conversion Van","category":"lounge","image":"https://cdn-ds.com/stock/2009-Ford-E-150-Explorer-Limited-SE-Conversion-Wheelchair-Red-Deer-AB/seo/8201-1FDNE14L39DA03249/sz_256646/df7ba2d0dd3c709829202acb041fda60.jpg","page":"https://www.reddeermotors.com/vehicle-details/used-2009-ford-e-150-explorer-limited-se-conversion-wheelchair-red-deer-ab-id-35684791","alternate":{"image":"https://images.classic.com/vehicles/9935e8bc79bda66e46229ee0a5787770.jpeg?fit=crop&h=676&w=1200","page":"https://www.classic.com/veh/1997-ford-e150-1fdee146vhb02044-pGJXyAW/"},"passengers":[3,6]},
  {"name":"Zeekr 009","category":"lounge","image":"https://www.datocms-assets.com/162225/1750921700-exterior-phantom-black-v2-mo.jpg?auto=format","page":"https://www.zeekrlife.com/en-ph/models/009/","alternate":{"image":"https://imgcdn.oto.com/large/gallery/color/195/3129/zeekr-009-color-524688.jpg","page":"https://www.zigwheels.co.id/en/mobil-baru/zeekr/009/"},"referenceSeats":6,"passengers":[2,5]},
  {"name":"Mercedes-Benz Sprinter","category":"special","image":"assets/fleet/mercedes-sprinter.jpg","page":"PM","alternate":{"image":"https://i.infocar.ua/i/2/5515/92441/1920x.jpg","page":"https://mercedes-sprinter.infocar.ua/sprinter-tourer_id5515.html"},"wheelchairAvailable":true,"passengers":[6,12]},
  {"name":"Volkswagen Crafter","category":"special","image":"assets/fleet/volkswagen-crafter.jpg","page":"PM","alternate":{"image":"https://pokataem.by/assets/images/products/57/krafter7.jpg","page":"https://pokataem.by/avtopark/microavtobus/volkswagen-crafter-%2818-mest%29"},"wheelchairAvailable":true,"passengers":[6,12]}
];

// TL-34: in «Tutti» i modelli sono mescolati tra le classi. Ogni classe viene mescolata (Fisher–Yates), poi si
// prende di volta in volta dalla classe con più modelli rimasti, evitando quando possibile la stessa classe di
// prima. Restituisce gli indici di `list`; `random` si può sostituire nei test.
function mixedOrder(list, random = Math.random) {
  const groups = new Map();
  list.forEach((car, index) => {
    if (!groups.has(car.category)) groups.set(car.category, []);
    groups.get(car.category).push(index);
  });
  for (const indexes of groups.values()) {
    for (let i = indexes.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [indexes[i], indexes[j]] = [indexes[j], indexes[i]];
    }
  }
  const order = [];
  let previous = null;
  while (order.length < list.length) {
    const open = [...groups.entries()].filter(([, indexes]) => indexes.length > 0);
    const allowed = open.filter(([category]) => category !== previous);
    const pool = allowed.length > 0 ? allowed : open;
    const most = Math.max(...pool.map(([, indexes]) => indexes.length));
    const tied = pool.filter(([, indexes]) => indexes.length === most);
    const [category, indexes] = tied[Math.floor(random() * tied.length)];
    order.push(indexes.pop());
    previous = category;
  }
  return order;
}
