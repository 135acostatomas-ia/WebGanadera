const WHATSAPP_NUMERO = "5491121773350";

const MINIMO_COMPRA = 60000;

function escapeHtml(s) {
  return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;");
}
function escapeArg(s) {
  return String(s).replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/"/g,"&quot;").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

function metaTrack(evento, datos, custom) {
  if (!window.fbq) return;
  try {
    if (custom) {
      fbq('trackCustom', evento, datos);
    } else {
      fbq('track', evento, datos);
    }
  } catch (e) {}
}

const CSV_URL = "assets/data/catalogo.csv";

// Imagen que se muestra cuando un producto todavia no tiene foto propia.
// Antes apuntaba a archivos cat-*.png que no existen en el repo, asi que las
// tarjetas sin foto quedaban rotas.
const IMG_PLACEHOLDER = "assets/img/ganadera-logo.png";


// Agrupa categorías del Sheet bajo los botones unificados del nav
const GRUPOS = {
  "EmbutidosAchuras": ["Embutidos", "Achuras"],
  "FiambreriaAlmacen": ["Fiambrería", "Almacén"]
};

// Carpeta real de assets/img para cada categoría del Sheet.
// Ojo: NO se deriva automáticamente del nombre (los acentos rompían la cuenta),
// así que si agregás una categoría nueva, sumala acá también.
const CARPETA_IMG = {
  "Vacuno": "vacuno",
  "Cerdo": "cerdo",
  "Pollo": "pollo",
  "Achuras": "achuras",
  "Elaborados": "elaborados",
  "Embutidos": "embutidos",
  "Almacén": "almacen-y-fiambreria",
  "Fiambrería": "almacen-y-fiambreria",
  "Combos": "combos",
};

// Imágenes propias de productos que se publican fuera de las carpetas del Sheet.
const IMAGENES_PRODUCTOS = {
  "Bondiola": "assets/img/productos/bondiola-bandeja.webp",
  "Costillar": "assets/img/productos/costillar-bandeja.webp",
  "Chiquizuela": "assets/img/vacuno/chiquizuela.webp",
  "Ribs de cerdo": "assets/img/cerdo/ribs-de-cerdo.webp",
  "Paleta de cerdo": "assets/img/cerdo/paleta-de-cerdo.webp",
  "Carre americano": "assets/img/cerdo/carre-americano.webp",
  "Colita de cuadril de cerdo": "assets/img/cerdo/colita-de-cuadril-cerdo.webp",
  "Hamburguesa de cerdo": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/productos/hamburguesa-de-cerdo-bandeja.webp?v=20260922-1",
  "Corazón": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/achuras/corazon.webp?v=20260922-1",
  "Tripa gorda": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/achuras/tripa-gorda.webp?v=20260922-2",
  "Seso": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/achuras/seso.webp?v=20260922-1",
  "Salchichas viena con piel": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/embutidos/salchichas-viena-con-piel.webp?v=20260922-1",
  "Chorizos de carne": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/embutidos/chorizos-de-carne.webp?v=20260922-1",
  "Chorizo colorado": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/embutidos/chorizo-colorado.webp?v=20260922-1",
  "Chorizo Colorado": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/embutidos/chorizo-colorado.webp?v=20260922-1",
  "Morcilla Asturiana": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/embutidos/morcilla-asturiana.webp?v=20260922-1",
  "Panceta Salada": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/panceta-salada-nueva.webp?v=20260922-1",
  "Panceta Ahumada": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/panceta-ahumada-nueva.webp?v=20260922-1",
  "Panceta Ahumada Cuero Mangiarotti": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/panceta-ahumada-cuero-mangiarotti.png?v=20261009-1",
  "Queso provolone Castelar": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/queso-provolin.webp?v=20260922-1",
  "Jamón Cocido Natural": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/jamon-cocido-natural.webp?v=20260922-1",
  "Jamón cocido Los Calvos 42": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/jamon-cocido-los-calvos-42.png?v=20261009-1",
  "Maderitas (iniciador de fuego)": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/maderitas-iniciador-de-fuego.webp?v=20260922-1",
  "Miel La Colmena x 1 kg": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/miel-la-colmena-1kg.jpg?v=20260929-1",
  "Dulce de Batata Esnaola Lata": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/dulce-de-batata-esnaola-lata.webp?v=20260928-2",
  "Dulce Choco Esnaola Lata": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/dulce-choco-esnaola-lata.jpg?v=20260930-1",
  "Dulce de Membrillo Esnaola Lata": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/dulce-de-membrillo-esnaola-lata.jpg?v=20260929-1",
  "Arroz Ala 500gr": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/arroz-ala-500gr.webp?v=20260924-1",
  "Puré de Tomate Marolio 520gr": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/pure-de-tomate-marolio-520gr.webp?v=20260924-1",
  "Puré Molto 520": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/pure-molto-520.webp?v=20260924-1",
  "Aceite Girasol Leira 900": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/aceite-girasol-leira-900.webp?v=20260924-1",
  "Aceite girasol Natura 900 cc": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/aceite-girasol-natura-900-cc.webp?v=20260924-1",
  "Longaniza Bastón para Fetear": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/longaniza-baston-para-fetear.webp?v=20260924-1",
  "Paleta Sandwich Mangiarotti": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/paleta-sandwich-mangiarotti.webp?v=20260924-1",
  "Queso gouda Melincue": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/queso-gouda-melincue.webp?v=20260924-1",
  "Salamín picado fino Los Calvos": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/salamin-picado-fino-los-calvos.webp?v=20260924-1",
  "Matambritos caseros de carne": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/elaborados/matambritos-caseros-de-carne.webp?v=20260924-1",
  "Matambritos caseros de pollo": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/elaborados/matambritos-caseros-de-pollo.png?v=20261009-1",
  "Rabo": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/achuras/rabo.webp?v=20260922-1",
  "Quijada": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/achuras/quijada.webp?v=20260924-1",
  "Rueda": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/achuras/rueda.webp?v=20260924-1",
  "Centro": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/achuras/centro.webp?v=20260924-1",
  "Nuggets": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/productos/nuggets-bandeja.webp?v=20260918-4",
  "Provoletta Parrillera en cazuela": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/almacen-y-fiambreria/provoletta-parrillera-cazuela.webp?v=20260918-2",
  // Combos y ofertas: reutilizan la foto del corte base (no hay carpeta propia).
  "Espinazo 3kg": "assets/img/vacuno/espinazo.jpg",
  "Pata y Muslo 3kg": "assets/img/pollo/pata_muslo_1.jpg",
  "Rebozadas de pollo 2kg": "assets/img/elaborados/milanesa_de_pollo_1.jpg",
  "Suprema 2kg": "assets/img/pollo/suprema.jpg",
  "Picada Especial 2kg": "assets/img/vacuno/carne-picada.jpg",
  "Osobuco 2kg": "assets/img/vacuno/osobuco_1.jpg",
  "Cuadrada 2kg": "assets/img/vacuno/cuadrada.jpg",
  "Bola de lomo 2kg": "assets/img/vacuno/bola_de_lomo.jpg",
  "Paleta 2kg": "assets/img/vacuno/paleta.jpg",
  "Roast beef 2kg": "assets/img/vacuno/roast_beef.jpg",
  "Carre 2kg": "assets/img/cerdo/carre_de_cerdo.jpg",
  "Matambrito 1kg": "assets/img/cerdo/matambrito_1.jpg",
  "Lomo 1kg": "assets/img/vacuno/lomo.jpg",
  "Asado 1kg": "assets/img/vacuno/asado.jpg",
  "Asado 5 costillas": "https://raw.githubusercontent.com/135acostatomas-ia/WebGanadera/main/assets/img/vacuno/asado-5-costillas.png?v=20261009-1",
  "Colita de cuadril 1kg": "assets/img/vacuno/colita_de_cuadril.jpg",
  "Matambre 1kg": "assets/img/vacuno/matambre_1.jpg",
  "Paleta 1kg": "assets/img/vacuno/paleta.jpg",
  "Cuadrada 1kg": "assets/img/vacuno/cuadrada.jpg",
  "Nalga 1kg": "assets/img/vacuno/nalga.jpg",
  "Bola de lomo 1kg": "assets/img/vacuno/bola_de_lomo.jpg",
  "Roast beef 1kg": "assets/img/vacuno/roast_beef.jpg",
  "Bife ancho 1kg": "assets/img/vacuno/bife_ancho.jpg",
  "Bife de chorizo 1kg": "assets/img/vacuno/bife_de_chorizo.jpg",
  "Ojo de bife 1kg": "assets/img/vacuno/ojo_de_bife.jpg",
  "Bife angosto 1kg": "assets/img/vacuno/bife_angosto.jpg",
  "Cuadril 1kg": "assets/img/vacuno/cuadril.jpg",
  "Marucha 1kg": "assets/img/vacuno/marucha.jpg",
};

// Productos que se venden por unidad/presentación y NO por kilo
const PRODUCTOS_POR_UNIDAD = new Set([
  "Tapa de Bife",
  "Provoletta Parrillera en cazuela",

  "Bolsa Sazón Knorr (varios)",
  "Bolsa Sazón Barbacoa",
  "Bolsa de Carbón Chico (3,5 kg)",
  "Bolsa de Carbón Grande (6 kg)",
  "Leña quebracho/espinillo 8 kg",
  "Maderitas (iniciador de fuego)",
  "Maple de Huevos N°1",
  "Huevos cajita x 1/2 doc",
  "Miel Pura x 500",
  "Miel Pura x 250",
  "Miel La Colmena x 1 kg",

  "Queso Rallado Sobre 40g La Quesera",
  "Queso Rallado Sobre x2 La Quesera",
  "Aceite Girasol Leira 900",
  "Aceite girasol Natura 900 cc",
  "Arroz Ala 500gr",
  "Puré de Tomate Marolio 520gr",
  "Puré Molto 520",

  "Chorizo colorado",
  "Chorizo Colorado",
  "Salamín picado fino Los Calvos",
  "Matambritos caseros de carne",
  "Matambritos caseros de pollo",
  "Lengua",
  "Centro",
  "Seso",
  "Rabo",
  "Gañote",
  "Cuajo",
  "Morcilla rosca",
  "Morcilla atada",
  "Morcilla vasca",
  "Morcilla Asturiana"
]);

// Productos de Almacén/Fiambrería que conservan su modalidad anterior.
const PRODUCTOS_FIAMBRERIA_ALMACEN_SIN_CAMBIOS = new Set([
  "Queso Rallado Suelto La Quesera",
  "Jamón Crudo Pino Dorado"
]);

// Pasos de venta específicos para productos vendidos por peso.
const PASOS_PERSONALIZADOS_POR_KG = {
  "Pan Baguetin (cong p hornear)": 0.5,
  "Provoletta La Quesera": 0.15,
  "Longaniza Bastón para Fetear": 0.1,
  "Dulce de Batata Esnaola Lata": 0.2,
  "Dulce Choco Esnaola Lata": 0.2,
  "Dulce de Membrillo Esnaola Lata": 0.2,
  "Panceta Salada": 0.1,
  "Panceta Ahumada": 0.1,
  "Nuggets": 0.25,
  "Papas Smile Caritas": 0.1
};

// Productos que se venden por unidad, aunque conservan el precio publicado por kilo.
const PRODUCTOS_UNIDAD_PESO_VARIABLE = {
  // Referencia comercial: costillar entero con tapa de unos 8 kg.
  // El peso real varía según la pieza y el recorte.
  "Costillar": {
    pesoEstimadoKg: 8,
    preparacionesUnidad: ["Entero"],
    avisoPresentacion: "1 unidad equivale a un costillar entero."
  },
  // Fabricante: horma de 3,9 a 4,5 kg; referencia: punto medio.
  // https://www.puntadelagua.com.ar/productos/queso-cremoso-horma/
  "Queso cremoso Punta de Agua (por horma)": {
    pesoEstimadoKg: 4.2,
    avisoPresentacion: "1 unidad equivale a una horma completa. Si la elegís cortada, recibís las 6 partes."
  },
  "Pollo Entero": {
    pesoEstimadoKg: 3.5
  },
  "Pata y Muslo": {
    pesoEstimadoKg: 0.6
  },
  "Colita": {
    pesoEstimadoKg: 1.5
  },
  "Picaña": {
    pesoEstimadoKg: 1.5
  },
  "Matambre": {
    pesoEstimadoKg: 2
  },
  "Tapa de nalga": {
    pesoEstimadoKg: 2
  },
  "Entraña": {
    pesoEstimadoKg: 0.5
  },
  "Lomo": {
    pesoEstimadoKg: 2
  },
  "Matambrito": {
    pesoEstimadoKg: 1.2
  },
  "Solomillo": {
    pesoEstimadoKg: 0.5
  }
};

// Recomendaciones breves para la vista de tarjetas del catálogo.
// Las claves respetan los nombres publicados en el Sheet.
const RECOMENDACIONES_PRODUCTOS = {
  "Asado": "Ideal para parrilla u horno, con cocción lenta para lograr una carne tierna.",
  "Vacío": "Excelente para parrilla u horno; conviene cocinarlo lentamente para conservar su jugosidad.",
  "Falda parrillera": "Recomendada para parrilla, horno o cocciones largas con mucho sabor.",
  "Tapa de asado": "Ideal para horno, parrilla o cacerola; queda muy bien marinada.",
  "Asado americano": "Corte fino y rápido, ideal para parrilla o plancha.",
  "Costillar": "Clásico para parrilla o asado al horno con cocción lenta.",
  "Nalga": "Corte magro, ideal para milanesas, bifes, escalopes o al horno.",
  "Bola de lomo": "Muy versátil para milanesas, bifes, horno o cacerola.",
  "Cuadrada": "Recomendada para milanesas, bifes y preparaciones al horno.",
  "Peceto": "Ideal para milanesas, vitel toné, mechado o cocción al horno.",
  "Palomita": "Buena para horno, estofados, carne mechada o cocciones lentas.",
  "Roast beef": "Perfecto para guisos, estofados, horno, hamburguesas o carne picada.",
  "Paleta": "Ideal para guisos, estofados, horno, milanesas o carne desmechada.",
  "Colita": "Excelente para horno o parrilla, entera o cortada en bifes.",
  "Matambre": "Clásico para parrilla, arrollado, pizza de matambre o cocción al horno.",
  "Osobuco del Rey": "Ideal para braseados, guisos y estofados de cocción prolongada.",
  "Tomahawk": "Corte grueso ideal para parrilla, sellado fuerte y cocción controlada.",
  "Lomo": "Muy tierno y magro; ideal para medallones, plancha, horno o con salsa.",
  "Cuadril": "Versátil para bifes, parrilla, plancha, horno o salteados.",
  "Ojo de bife": "Ideal para parrilla o plancha; se destaca por su terneza y jugosidad.",
  "Arañita": "Corte pequeño y sabroso, recomendado para parrilla o plancha.",
  "Picaña": "Excelente para parrilla u horno, aprovechando su capa de grasa para mayor sabor.",
  "Riñonada": "Ideal para bifes, plancha o parrilla por su terneza.",
  "Bife de chorizo": "Clásico para parrilla o plancha, servido en bifes gruesos.",
  "Bife ancho": "Muy sabroso para parrilla o plancha; ideal para quienes buscan jugosidad.",
  "Bife angosto": "Recomendado para parrilla, plancha o bifes a la criolla.",
  "Entraña": "Ideal para parrilla o plancha con cocción rápida.",
  "Tapa de nalga": "Buena para horno, milanesas, escalopes o carne rellena.",
  "Tapa de Bife": "Sabrosa y versátil para parrilla, plancha, horno o estofados.",
  "Tortuguita": "Ideal para guisos, estofados, horno o milanesas.",
  "Osobuco": "Perfecto para guisos, pucheros y estofados de cocción lenta.",
  "Espinazo": "Aporta mucho sabor a caldos, sopas, pucheros y guisos.",
  "Picada Especial": "Ideal para hamburguesas, albóndigas, pastel de papa, empanadas o salsas.",
  "Falda Puchero": "Especial para pucheros, caldos, sopas y guisos.",
  "Chiquizuela": "Recomendada para caldos, pucheros y cocciones largas.",
  "Carre": "Ideal para parrilla, plancha u horno, entero o cortado en chuletas.",
  "Carre americano": "Corte práctico para parrilla o plancha, de cocción rápida.",
  "Carre deshuesado": "Ideal para horno, bifes, rellenos o cocción a la cacerola.",
  "Pechito": "Excelente para parrilla u horno con cocción lenta hasta dorar.",
  "Bondiola": "Muy jugosa para parrilla, horno, braseado o sándwiches desmechados.",
  "Matambrito": "Ideal para parrilla o plancha; fino, sabroso y de cocción rápida.",
  "Churrasquito": "Perfecto para parrilla o plancha, marinado o con limón.",
  "Solomillo": "Corte tierno para medallones, plancha, horno o salsas.",
  "Ribs de cerdo": "Ideales para horno o parrilla, especialmente con salsa barbacoa.",
  "Paleta de cerdo": "Recomendada para horno, guisos, braseados o carne desmechada.",
  "Jamon": "Ideal para horno, bifes, milanesas o preparaciones rellenas.",
  "Pulpa de cerdo para milanesa": "Pulpa magra del jamón deshuesado, ideal para milanesas, bifes o salteados.",
  "Nalga de cerdo": "Corte magro para milanesas, bifes, horno o salteados.",
  "Peceto de cerdo": "Ideal para horno, medallones, milanesas o cocciones con salsa.",
  "Bola de lomo de cerdo": "Versátil para milanesas, bifes, salteados o cacerola.",
  "Cuadril de cerdo": "Recomendado para bifes, parrilla, horno o fajitas.",
  "Colita de cuadril de cerdo": "Excelente para horno, parrilla o plancha; jugosa y versátil.",
  "Cuadrada de cerdo": "Buena para milanesas, bifes, horno o salteados.",
  "Tortuguita de cerdo": "Ideal para horno, guisos, estofados o carne desmechada.",
  "Osobuco de cerdo": "Perfecto para guisos, estofados y cocciones lentas.",
  "Pollo Entero": "Ideal para horno, parrilla, spiedo, guisos o sopas.",
  "Pata y Muslo": "Jugoso y versátil para horno, parrilla, guisos o estofados.",
  "Pata y muslo deshuesado": "Ideal para plancha, parrilla, rellenos, arrollados o salteados.",
  "Suprema": "Perfecta para milanesas, plancha, horno, rellenos o salteados.",
  "Alitas": "Ideales para horno, parrilla o fritas, con salsas y marinadas.",
  "Mollejas": "Delicadas y crocantes a la parrilla o plancha, con limón.",
  "Chinchulín": "Clásico de parrilla; queda mejor bien dorado y crocante.",
  "Rueda": "Ideal para parrilla, cocida lentamente hasta quedar dorada.",
  "Riñón": "Recomendado para parrilla, plancha o preparaciones al vino.",
  "Tripa gorda": "Especial para parrilla, con cocción lenta y dorado final.",
  "Lengua": "Ideal hervida para lengua a la vinagreta, escabeche o salsas.",
  "Hígado": "Perfecto para plancha, bifes encebollados o paté casero.",
  "Corazón": "Ideal para brochettes, plancha o parrilla, previamente marinado.",
  "Centro": "Recomendado para parrilla, bien dorado por fuera.",
  "Mondongo": "Clásico para guisos, buseca y cocciones largas.",
  "Seso": "Ideal para buñuelos, frituras, tortillas o preparaciones suaves.",
  "Rabo": "Excelente para guisos, estofados y caldos de cocción prolongada.",
  "Quijada": "Ideal para guisos, braseados y carne desmechada.",
  "Rebozadas de peceto": "Prácticas para horno o fritura, ideales con puré, ensalada o en sándwich.",
  "Rebozadas de pollo": "Ideales para horno o fritura, acompañadas con ensalada o papas.",
  "Hamburguesa de carne": "Ideal para plancha, parrilla o sartén, en pan o al plato.",
  "Hamburguesa de pollo": "Buena para plancha, parrilla o sartén, en pan o al plato.",
  "Hamburguesa de cerdo": "Sabrosa para parrilla o plancha, ideal con quesos y salsas.",
  "Salchichas viena con piel": "Ideales para panchos, plancha, hervor o preparaciones rápidas.",
  "Chorizos de carne": "Clásicos para parrilla, choripán, guisos o salsa.",
  "Salchichas Parrilleras": "Ideales para parrilla o plancha, como entrada o en sándwich.",
  "Chorizo Puro cerdo": "Perfecto para parrilla, choripán o para sumar sabor a guisos.",
  "Morcilla rosca": "Ideal para parrilla y picadas calientes.",
  "Morcilla atada": "Clásica para parrilla, servida sola o en tostadas.",
  "Morcilla vasca": "Ideal para parrilla, picadas y entradas de sabor intenso.",
  "Morcilla Asturiana": "Especial para guisos, fabadas, parrilla o platos de cocción lenta.",
  "Chorizo colorado": "Aporta sabor a guisos, lentejas, salsas, pizzas y picadas.",
  "Nuggets": "Prácticos para horno, air fryer o fritura, con salsas para acompañar.",
  "Provoletta Parrillera en cazuela": "Lista para parrilla u horno; ideal como entrada caliente.",
  "Panceta Salada": "Ideal para guisos, salsas, rellenos, huevos o preparaciones al horno.",
  "Panceta Ahumada": "Perfecta para hamburguesas, pastas, salsas, rellenos o desayunos.",
  "Bolsa Sazón Knorr (varios)": "Práctica para condimentar carnes, pollo, vegetales y preparaciones al horno.",
  "Bolsa Sazón Barbacoa": "Ideal para marinar y condimentar carnes, pollo, costillas y preparaciones al horno.",
  "Maple de Huevos N°1": "Rendidor para desayunos, repostería, tortillas, rebozados y comidas familiares.",
  "Huevos cajita x 1/2 doc": "Prácticos para desayunos, tortillas, repostería, ensaladas y rebozados.",
  "Miel Pura x 500": "Ideal para tostadas, infusiones, yogur, postres, marinadas y aderezos.",
  "Miel Pura x 250": "Ideal para tostadas, infusiones, yogur, postres, marinadas y aderezos.",
  "Queso Barra Punta del Agua": "Ideal para sándwiches, tostados, picadas y gratinados.",
  "Queso cremoso Punta de Agua (por kg)": "Excelente para pizzas, tartas, empanadas, tostados y postres con dulce.",
  "Queso Cremoso Clarita": "Ideal para pizzas, tartas, empanadas, tostados y preparaciones gratinadas.",
  "Queso Sardo Cremoso Fresco Itati": "Ideal para picadas, pastas, gratinados o para rallar.",
  "Muzzarella Dom Tin": "Especial para pizzas, empanadas, tartas, milanesas y gratinados.",
  "Queso de Cerdo Mangiarotti": "Ideal para picadas, sándwiches, entradas frías o acompañar con pan.",
  "Queso Roquefort La Quesera": "Perfecto para picadas, salsas, pizzas, ensaladas o pastas.",
  "Queso Sardo Est. La Quesera": "Ideal para rallar, gratinar, pastas y picadas de sabor intenso.",
  "Queso Rallado Suelto La Quesera": "Listo para pastas, sopas, risottos, salsas y gratinados.",
  "Provoletta La Quesera": "Ideal para parrilla o plancha, con o sin condimentos.",
  "Queso Sardo Fresco La Quesera": "Ideal para picadas, pastas, gratinados o rallado suave.",
  "Queso Romanito La Quesera": "Perfecto para rallar, gratinar y sumar sabor a pastas o risottos.",
  "Queso Rallado Sobre 40g La Quesera": "Práctico para pastas, sopas, salsas y gratinados.",
  "Queso Rallado Sobre x2 La Quesera": "Práctico para pastas, sopas, salsas y gratinados.",
  "Queso Mar del Plata": "Ideal para picadas, sándwiches, tostados y gratinados.",
  "Queso provolone Castelar": "Ideal para parrilla, picadas, pastas, pizzas o gratinados.",
  "Jamón Crudo Pino Dorado": "Ideal para picadas, bruschettas, sándwiches, ensaladas y tablas con quesos.",
  "Jamón Cocido Junior Mangiarotti": "Práctico para sándwiches, tostados, pizzas, tartas y empanadas.",
  "Jamón Cocido Natural": "Ideal para sándwiches, picadas, tostados y preparaciones rellenas.",
  "Longaniza Puro Cerdo Mangiarotti": "Perfecta para picadas, tablas de fiambres, sándwiches y aperitivos.",
  "Paleta Sandwich Mangiarotti": "Ideal para sándwiches, tostados, pizzas y preparaciones rápidas.",
  "Panceta Ahumada Cuero Mangiarotti": "Excelente para guisos, pastas, salsas, rellenos y preparaciones al horno.",
  "Panceta Salada Mangiarotti": "Ideal para guisos, salsas, rellenos, tortillas y preparaciones al horno.",
  "Chorizo Colorado": "Aporta sabor a guisos, lentejas, pizzas, salsas y picadas.",
  "Longaniza Bastón para Fetear": "Ideal para picadas, tablas de fiambres, sándwiches y aperitivos."
  ,"Espinazo 3kg": "Ideal para preparar caldos, pucheros, sopas y guisos abundantes."
  ,"Pata y Muslo 3kg": "Rinde para horno, parrilla, guisos o comidas familiares."

  ,"Rebozadas de pollo 2kg": "Opción práctica y rendidora para horno o fritura."
  ,"Suprema 2kg": "Ideal para milanesas, plancha, horno o preparaciones rellenas."
  ,"Carre 2kg": "Ideal para parrilla, plancha u horno, entero o cortado en chuletas."
  ,"Matambrito 1kg": "Ideal para parrilla o plancha; fino, sabroso y de cocción rápida."
  ,"Lomo 1kg": "Muy tierno y magro; ideal para medallones, plancha, horno o con salsa."
  ,"Asado 1kg": "Ideal para parrilla u horno, con cocción lenta para lograr una carne tierna."
  ,"Colita de cuadril 1kg": "Excelente para horno o parrilla, entera o cortada en bifes."
  ,"Matambre 1kg": "Clásico para parrilla, arrollado, pizza de matambre o cocción al horno."
  ,"Picada Especial 2kg": "Rendidora para hamburguesas, albóndigas, empanadas o pastel de papa."
  ,"Osobuco 2kg": "Perfecto para guisos, pucheros y estofados abundantes."
  ,"Cuadrada 2kg": "Recomendada para milanesas, bifes y preparaciones al horno."
  ,"Bola de lomo 2kg": "Muy versátil para milanesas, bifes, horno o cacerola."
  ,"Paleta 2kg": "Ideal para guisos, estofados, horno, milanesas o carne desmechada."
  ,"Roast beef 2kg": "Perfecto para guisos, estofados, horno, hamburguesas o carne picada."
  ,"Paleta 1kg": "Ideal para guisos, estofados, horno, milanesas o carne desmechada."
  ,"Cuadrada 1kg": "Recomendada para milanesas, bifes y preparaciones al horno."
  ,"Nalga 1kg": "Corte magro, ideal para milanesas, bifes, escalopes o al horno."
  ,"Bola de lomo 1kg": "Ideal para milanesas, bifes, horno o cacerola."
  ,"Roast beef 1kg": "Perfecto para guisos, estofados, horno, hamburguesas o carne picada."
  ,"Bife ancho 1kg": "Muy sabroso para parrilla o plancha; ideal para quienes buscan jugosidad."
  ,"Bife de chorizo 1kg": "Clásico para parrilla o plancha, servido en bifes gruesos."
  ,"Ojo de bife 1kg": "Ideal para parrilla o plancha; se destaca por su terneza y jugosidad."
  ,"Bife angosto 1kg": "Recomendado para parrilla, plancha o bifes a la criolla."
  ,"Cuadril 1kg": "Versátil para bifes, parrilla, plancha, horno o salteados."
  ,"Marucha 1kg": "Sabrosa y versátil para parrilla, plancha, horno o estofados."
};

// Preparaciones disponibles para los productos que requieren elección de corte.
// Las claves coinciden con los nombres publicados en la hoja de productos.
const PREPARACIONES_PRODUCTOS = {
  "Queso cremoso Punta de Agua (por horma)": ["Entera", "Cortada en 6 partes"],
  "Costillar": ["Por peso", "Entero"],
  "Asado": ["Tira", "Banderita", "Marcado", "En una pieza"],
  "Colita": ["Entera", "Entera mechada"],
  "Lomo": ["Entero", "Churrasco grueso", "Churrasco fino"],
  "Bola de lomo": ["Cortado fino", "Cortado grueso", "En un trozo", "Picado"],
  "Paleta": ["En un trozo", "Picado", "Churrasco grueso", "Churrasco fino"],
  "Roast beef": ["En un trozo", "Picado", "Churrasco fino", "Churrasco grueso"],
  "Bife de chorizo": ["Churrasco fino", "Churrasco grueso", "En un trozo"],
  "Ojo de bife": ["Churrasco fino", "Churrasco grueso", "En un trozo"],
  "Peceto": ["Cortado fino", "Cortado grueso", "En un trozo"],
  "Tapa de asado": ["En un trozo", "Picado"],
  "Picaña": ["Entera", "Entera mechada"],
  "Cuadrada": ["Cortado fino", "Cortado grueso", "En un trozo", "Picado"],
  "Cuadril": ["Churrasco fino", "Churrasco grueso", "En un trozo"],
  "Nalga": ["Cortado fino", "Cortado grueso", "En un trozo", "Picado"],
  "Tapa de nalga": ["Entera", "Entera mechada"],
  "Riñonada": ["Churrasco fino", "Churrasco grueso", "En un trozo"],
  "Bondiola": ["Churrasco fino", "Churrasco grueso", "En un trozo"],
  "Carre": ["Churrasco fino", "Churrasco grueso"],
  "Carre deshuesado": ["Churrasco fino", "Churrasco grueso", "En un trozo"],
  "Cuadril de cerdo": ["Cortado fino", "Cortado grueso", "En un trozo"],
  "Jamon": ["Churrasco fino", "Churrasco grueso"],
  "Pulpa de cerdo para milanesa": ["Cortadas finas", "Cortadas gruesas", "En un trozo"],
  "Nalga de cerdo": ["Cortadas finas", "Cortadas gruesas", "En un trozo"],
  "Peceto de cerdo": ["Cortadas finas", "Cortadas gruesas", "En un trozo"],
  "Bola de lomo de cerdo": ["Cortadas finas", "Cortadas gruesas", "En un trozo"],
  "Cuadrada de cerdo": ["Cortadas finas", "Cortadas gruesas", "En un trozo"],
  "Tortuguita de cerdo": ["Cortadas finas", "Cortadas gruesas", "En un trozo"],
  "Suprema": ["Fileteada", "Entera", "Cortada mariposa"],
  "Pata y Muslo": ["Unidad con piel", "Unidad sin piel"],
  "Pollo Entero": ["Entero con piel", "Entero sin piel", "En 4 con piel", "En 4 sin piel", "En 8 con piel", "En 8 sin piel", "Rana"],
  "Longaniza Bastón para Fetear": ["En trozo", "Feteada"],
  "Panceta Salada": ["Por trozo", "Feteada"],
  "Panceta Ahumada": ["Por trozo", "Feteada"]
};

function preparacionesProducto(nombre) {
  return PREPARACIONES_PRODUCTOS[nombre]
    || PREPARACIONES_PRODUCTOS[nombreProductoBaseOferta(nombre)]
    || [];
}

function tieneMenuPreparacion(nombre) {
  return preparacionesProducto(nombre).length > 0;
}

function configuracionProductoUnidadPesoVariable(nombre) {
  return PRODUCTOS_UNIDAD_PESO_VARIABLE[nombre] || null;
}

function configuracionUnidadPesoVariable(nombre, preparacion = "") {
  const configuracion = configuracionProductoUnidadPesoVariable(nombre);
  if (!configuracion) return null;

  const preparacionesUnidad = configuracion.preparacionesUnidad;
  if (!preparacionesUnidad) return configuracion;

  return preparacionesUnidad.includes(preparacion) ? configuracion : null;
}

function esProductoUnidadPesoVariable(nombre, preparacion = "") {
  return Boolean(configuracionUnidadPesoVariable(nombre, preparacion));
}

function esProductoPorUnidad(nombre, categoria, preparacion = "") {
  if (categoria === "OFERTA") return false;
  return PRODUCTOS_POR_UNIDAD.has(nombre) || esProductoUnidadPesoVariable(nombre, preparacion);
}

function pasoProducto(nombre, categoria, preparacion = "") {
  if (categoria === "OFERTA") return kgDesdeNombre(nombre);
  if (esProductoPorUnidad(nombre, categoria, preparacion)) return 1;

  const pasoPersonalizado = PASOS_PERSONALIZADOS_POR_KG[nombre];
  if (pasoPersonalizado) return pasoPersonalizado;

  const esFiambreriaOAlmacen = categoria === "Fiambrería" || categoria === "Almacén";
  if (esFiambreriaOAlmacen && !PRODUCTOS_FIAMBRERIA_ALMACEN_SIN_CAMBIOS.has(nombre)) {
    return 0.1;
  }

  return 0.5;
}

function mostrarCantidad(cantidad, nombre, categoria, preparacion = "") {
  if (categoria === "OFERTA") {
    const kgPorPack = kgDesdeNombre(nombre);
    const packs = Math.round(cantidad / kgPorPack);
    const etiqueta = packs === 1 ? "pack" : "packs";
    return `${packs} ${etiqueta} (${cantidad.toLocaleString("es-AR")} kg)`;
  }

  if (esProductoPorUnidad(nombre, categoria, preparacion)) {
    const etiqueta = cantidad === 1 ? "unidad" : "unidades";
    return `${cantidad} ${etiqueta}`;
  }

  return `${cantidad.toLocaleString("es-AR")} kg`;
}

function precioUnitarioCarrito(item) {
  const configuracion = configuracionUnidadPesoVariable(item.nombre, item.preparacion || "");
  return configuracion
    ? Math.round(Number(item.precio) * configuracion.pesoEstimadoKg)
    : Number(item.precio);
}

function subtotalItemCarrito(item) {
  if (item.categoria === "OFERTA") {
    const kg = kgDesdeNombre(item.nombre);
    return Number(item.precio) * Math.round(item.cantidad / kg);
  }

  return precioUnitarioCarrito(item) * item.cantidad;
}


let carrito = JSON.parse(localStorage.getItem("carrito") || "[]");

// Normaliza la etiqueta anterior para que pedidos guardados no vuelvan a mostrar el emoji.
const ETIQUETA_OFERTA_ANTERIOR = "\u2B50\uFE0F OFERTA";
const ofertasConEtiquetaAnterior = carrito.some(item => item.categoria === ETIQUETA_OFERTA_ANTERIOR);
if (ofertasConEtiquetaAnterior) {
  carrito.forEach(item => {
    if (item.categoria === ETIQUETA_OFERTA_ANTERIOR) item.categoria = "OFERTA";
  });
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Migra selecciones anteriores en kilos al nuevo formato por pieza.
const MIGRACION_PRODUCTOS_POR_PIEZA = "productos-por-pieza-v1";
const TENIA_MIGRACION_PRODUCTOS_POR_PIEZA = localStorage.getItem(MIGRACION_PRODUCTOS_POR_PIEZA) === "1";
if (!TENIA_MIGRACION_PRODUCTOS_POR_PIEZA) {
  carrito.forEach(item => {
    const configuracion = configuracionUnidadPesoVariable(item.nombre, item.preparacion || "");
    if (!configuracion || item.nombre === "Pollo Entero" || item.nombre === "Queso cremoso Punta de Agua (por horma)") return;

    item.cantidad = Math.max(1, Math.round(Number(item.cantidad) / configuracion.pesoEstimadoKg));
  });
  localStorage.setItem(MIGRACION_PRODUCTOS_POR_PIEZA, "1");
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Repara carritos que llegaron a guardar por unidad productos o preparaciones que se venden por kilo.
const MIGRACION_CORRECCION_PIEZAS = "correccion-piezas-por-preparacion-v1";
if (localStorage.getItem(MIGRACION_CORRECCION_PIEZAS) !== "1") {
  if (TENIA_MIGRACION_PRODUCTOS_POR_PIEZA) {
    const pesosConfiguracionAnterior = {
      "Matambrito": 1.5,
      "Solomillo": 0.6,
      "Lomo": 1.7
    };

    carrito.forEach(item => {
      const pesoAnterior = pesosConfiguracionAnterior[item.nombre];
      const siguePorUnidad = configuracionUnidadPesoVariable(item.nombre, item.preparacion || "");
      if (!pesoAnterior || siguePorUnidad) return;

      item.cantidad = Math.round(Number(item.cantidad) * pesoAnterior * 10) / 10;
    });
  }

  localStorage.setItem(MIGRACION_CORRECCION_PIEZAS, "1");
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// El Lomo se vende completo incluso cuando se entrega cortado en churrascos.
const MIGRACION_LOMO_COMPLETO = "lomo-completo-todas-preparaciones-v1";
if (localStorage.getItem(MIGRACION_LOMO_COMPLETO) !== "1") {
  carrito.forEach(item => {
    if (
      item.nombre !== "Lomo" ||
      !item.preparacion ||
      item.preparacion === "Entero"
    ) return;

    item.cantidad = Math.max(1, Math.round(Number(item.cantidad) / 2));
  });

  localStorage.setItem(MIGRACION_LOMO_COMPLETO, "1");
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Matambrito y Solomillo se venden como piezas completas con precio publicado por kilo.
const MIGRACION_MATAMBRITO_SOLOMILLO_UNIDAD = "matambrito-solomillo-unidad-v1";
if (localStorage.getItem(MIGRACION_MATAMBRITO_SOLOMILLO_UNIDAD) !== "1") {
  const pesosEstimados = {
    "Matambrito": 1.2,
    "Solomillo": 0.5
  };

  carrito.forEach(item => {
    const pesoEstimado = pesosEstimados[item.nombre];
    if (!pesoEstimado) return;

    item.cantidad = Math.max(1, Math.round(Number(item.cantidad) / pesoEstimado));
  });

  localStorage.setItem(MIGRACION_MATAMBRITO_SOLOMILLO_UNIDAD, "1");
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Convierte las selecciones anteriores del queso por horma de kilos a hormas completas.
const MIGRACION_QUESO_POR_HORMA = "queso-punta-agua-por-horma-v1";
if (localStorage.getItem(MIGRACION_QUESO_POR_HORMA) !== "1") {
  carrito.forEach(item => {
    if (item.nombre !== "Queso cremoso Punta de Agua (por horma)") return;
    const configuracion = configuracionProductoUnidadPesoVariable(item.nombre);
    item.cantidad = Math.max(1, Math.round(Number(item.cantidad) / configuracion.pesoEstimadoKg));
    item.preparacion = item.preparacion || "Entera";
  });
  localStorage.setItem(MIGRACION_QUESO_POR_HORMA, "1");
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Unifica Marucha y Tapa de Bife en los carritos guardados.
const tapasDeBifeGuardadas = carrito.filter(item =>
  item.categoria === "Vacuno" && ["Marucha", "Tapa de Bife"].includes(item.nombre)
);
if (tapasDeBifeGuardadas.some(item => item.nombre === "Marucha" || !Number.isInteger(item.cantidad))
    || tapasDeBifeGuardadas.length > 1) {
  const [primera, ...duplicadas] = tapasDeBifeGuardadas;
  primera.nombre = "Tapa de Bife";
  primera.cantidad = tapasDeBifeGuardadas.reduce((total, item) =>
    total + Math.max(1, Math.round(item.cantidad)), 0
  );
  carrito = carrito.filter(item => !duplicadas.includes(item));
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

let todosLosProductos = [];
let vistaActual = localStorage.getItem("vista-catalogo") || null; // null = no eligió todavía
let productoModalActual = null;
let cantidadProductoModal = 0;
let cantidadProductoModalAjustada = false;
let productoModalTrigger = null;
let preparacionProductoModal = "";

// Separa una linea de CSV respetando las comillas.
// Hace falta porque hay nombres con coma adentro, como "Bolsa de Carbon Chico (3,5 kg)".
// Partir por comas a secas rompia esos productos.
function parseLineaCSV(linea) {
  const campos = [];
  let actual = "";
  let entreComillas = false;

  for (let i = 0; i < linea.length; i++) {
    const c = linea[i];
    if (entreComillas) {
      if (c === '"') {
        if (linea[i + 1] === '"') { actual += '"'; i++; }  // comilla escapada
        else entreComillas = false;
      } else {
        actual += c;
      }
    } else if (c === '"') {
      entreComillas = true;
    } else if (c === ",") {
      campos.push(actual);
      actual = "";
    } else {
      actual += c;
    }
  }
  campos.push(actual);
  return campos;
}

function parseCSV(text) {
  const lines = text.replace(/\r/g, "").trim().split("\n").slice(1);
  return lines
    .map(line => {
      const parts = parseLineaCSV(line);
      const nombre = parts[0]?.trim();
      const categoria = parts[1]?.trim();
      const precio = parts[2]?.trim();
      const imagen = parts[3]?.trim() || "";
      return { nombre, categoria, precio, imagen };
    })
    .filter(p => p.nombre && p.categoria && p.precio);
}

function formatPrecio(precio) {
  return Number(precio).toLocaleString("es-AR");
}

// ---- CARRITO ----

let modalidadPedido = localStorage.getItem("modalidadPedido") || "envio";

function obtenerTotalCarrito() {
  return carrito.reduce((s, i) => s + subtotalItemCarrito(i), 0);
}

function renderSelectorModalidad() {
  const footer = document.querySelector(".carrito-footer");
  const totalRow = footer?.querySelector(".carrito-total-row");
  if (!footer || !totalRow) return;

  let selector = footer.querySelector(".modalidad-selector");
  if (!selector) {
    selector = document.createElement("div");
    selector.className = "modalidad-selector";
    totalRow.parentNode.insertBefore(selector, totalRow);
  }

  selector.innerHTML = `
    <button type="button" class="modalidad-btn ${modalidadPedido === "envio" ? "active" : ""}" onclick="seleccionarModalidad('envio')">Envío</button>
    <button type="button" class="modalidad-btn ${modalidadPedido === "retiro" ? "active" : ""}" onclick="seleccionarModalidad('retiro')">Retiro en tienda</button>
  `;
}

function seleccionarModalidad(modalidad) {
  modalidadPedido = modalidad === "retiro" ? "retiro" : "envio";
  localStorage.setItem("modalidadPedido", modalidadPedido);
  renderSelectorModalidad();
  actualizarEstadoMinimo(obtenerTotalCarrito());
}

function renderAvisoPreciosCarrito() {
  const footer = document.querySelector(".carrito-footer");
  const totalRow = footer?.querySelector(".carrito-total-row");
  if (!footer || !totalRow) return;

  let aviso = document.getElementById("carrito-precios-aviso");
  if (!aviso) {
    aviso = document.createElement("p");
    aviso.id = "carrito-precios-aviso";
    aviso.className = "carrito-precios-aviso";
    aviso.textContent = "Los productos vendidos por peso tienen un importe estimado. El total definitivo puede variar según el peso real al preparar el pedido.";
    totalRow.parentNode.insertBefore(aviso, totalRow);
  }

  aviso.hidden = carrito.length === 0;
}


// GA4 uses the same subtotals as the visible cart (kg, pieces and offer packs).
let gaCarritoAnterior = null;
function gaItemCarrito(item) {
  const oferta = item.categoria === "OFERTA";
  const quantity = oferta
    ? Number(item.cantidad) / kgDesdeNombre(item.nombre)
    : Number(item.cantidad);
  return {
    item_id: item.nombre,
    item_name: item.nombre,
    item_category: oferta ? "Combos" : item.categoria,
    item_variant: item.preparacion || "",
    price: quantity > 0 ? subtotalItemCarrito(item) / quantity : 0,
    quantity,
    sale_unit: oferta ? "pack" : esProductoPorUnidad(item.nombre, item.categoria, item.preparacion || "") ? "unidad" : "kg"
  };
}
function gaTrackCarrito(evento, items = carrito.map(gaItemCarrito), extra = {}) {
  if (!window.ganaderaTrack) return;
  try {
    window.ganaderaTrack(evento, {
      currency: "ARS",
      value: Math.round(items.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100) / 100,
      items,
      modalidad: modalidadPedido,
      ...extra
    });
  } catch (_) {}
}
function gaRegistrarCambiosCarrito() {
  try {
    const actual = carrito.map(gaItemCarrito);
    // Loading an existing cart or repricing it is not a new addition.
    if (gaCarritoAnterior !== null) {
      const clave = item => JSON.stringify([item.item_id, item.item_variant]);
      const antes = new Map(gaCarritoAnterior.map(item => [clave(item), item]));
      const despues = new Map(actual.map(item => [clave(item), item]));
      const agregados = [], quitados = [];
      for (const [key, item] of despues) {
        const delta = Math.round((item.quantity - (antes.get(key)?.quantity || 0)) * 1000) / 1000;
        if (delta > 0) agregados.push({ ...item, quantity: delta });
      }
      for (const [key, item] of antes) {
        const delta = Math.round((item.quantity - (despues.get(key)?.quantity || 0)) * 1000) / 1000;
        if (delta > 0) quitados.push({ ...item, quantity: delta });
      }
      if (agregados.length) gaTrackCarrito("add_to_cart", agregados);
      if (quitados.length) gaTrackCarrito("remove_from_cart", quitados);
      if (agregados.length && !gaCarritoAnterior.length) gaTrackCarrito("cart_created", actual);
    }
    gaCarritoAnterior = actual;
  } catch (_) {}
}

function actualizarCarrito() {
  gaRegistrarCambiosCarrito();
  const cont = document.getElementById("carrito-items");
  const total = document.getElementById("carrito-total");
  const empty = document.getElementById("carrito-empty");
  const badges = [
    document.getElementById("float-carrito-badge"),
    document.getElementById("header-carrito-badge")
  ].filter(Boolean);
  const headerTotal = document.getElementById("header-carrito-total");

  if (!cont) return;

  renderSelectorModalidad();
  renderAvisoPreciosCarrito();

  const totalUnidades = Math.round(carrito.reduce((s, i) => s + i.cantidad, 0) * 100) / 100;
  const totalNum = carrito.reduce((s, i) => s + subtotalItemCarrito(i), 0);

  badges.forEach(badge => {
    badge.textContent = totalUnidades;
    badge.style.display = totalUnidades > 0 ? "flex" : "none";
  });

  if (headerTotal) {
    headerTotal.textContent = "$ " + totalNum.toLocaleString("es-AR");
  }

  if (carrito.length === 0) {
    empty.style.display = "block";
    cont.innerHTML = "";
    total.textContent = "$ 0";
    actualizarEstadoMinimo(0);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    return;
  }

  empty.style.display = "none";

  cont.innerHTML = carrito.map((item, idx) => {
    const esOferta = item.categoria === "OFERTA";
    const esUnidad = esProductoPorUnidad(item.nombre, item.categoria, item.preparacion || "");

    const step = esOferta
      ? kgDesdeNombre(item.nombre)
      : pasoProducto(item.nombre, item.categoria, item.preparacion || "");

    const cantidadTexto = esOferta
      ? mostrarCantidad(item.cantidad, item.nombre, item.categoria, item.preparacion || "")
      : esUnidad
        ? item.cantidad === 1
          ? "1 unidad"
          : `${item.cantidad} unidades`
        : `${item.cantidad} kg`;

    const catLabel = esOferta
      ? `<span class="ci-cat" style="color:var(--red);font-weight:700">OFERTA</span>`
      : `<span class="ci-cat">${escapeHtml(item.categoria)}</span>`;

    let subtotal;

    if (esOferta) {
      const kg = kgDesdeNombre(item.nombre);
      const packs = Math.round(item.cantidad / kg);
      subtotal = item.precio * packs;
    } else {
      subtotal = precioUnitarioCarrito(item) * item.cantidad;
    }

    return `
    <div class="carrito-item">
      <div class="ci-info">
        <span class="ci-nombre">${item.nombre}</span>
        ${item.preparacion ? `<span class="ci-preparacion">${item.preparacion}</span>` : ""}
        ${catLabel}
      </div>

      <div class="ci-controles">
        <button onclick="cambiarCantidad(${idx}, -${step})">−</button>
        <span>${cantidadTexto}</span>
        <button onclick="cambiarCantidad(${idx}, ${step})">+</button>
      </div>

      <div class="ci-precio">$ ${formatPrecio(subtotal)}</div>

      <button class="ci-borrar" onclick="eliminarItem(${idx})">✕</button>
    </div>`;
  }).join("");

  total.textContent = "$ " + totalNum.toLocaleString("es-AR");
  actualizarEstadoMinimo(totalNum);

  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Deshabilita el botón de WhatsApp y muestra cuánto falta hasta el mínimo de compra
function actualizarEstadoMinimo(totalNum) {
  const btn = document.querySelector(".btn-finalizar");
  if (!btn) return;

  let msg = document.getElementById("carrito-minimo-msg");
  if (!msg) {
    msg = document.createElement("div");
    msg.id = "carrito-minimo-msg";
    msg.className = "carrito-minimo-msg";
    btn.parentNode.insertBefore(msg, btn);
  }

  if (carrito.length === 0) {
    btn.classList.add("disabled");
    btn.disabled = true;
    msg.style.display = "none";
    return;
  }

  if (modalidadPedido === "retiro") {
    btn.classList.remove("disabled");
    btn.disabled = false;
    msg.style.display = "none";
    return;
  }

  const falta = MINIMO_COMPRA - totalNum;

  if (falta > 0) {
    btn.classList.add("disabled");
    btn.disabled = true;
    msg.style.display = "block";
    msg.textContent = `Te faltan $${falta.toLocaleString("es-AR")} para llegar al mínimo de compra ($${MINIMO_COMPRA.toLocaleString("es-AR")})`;
  } else {
    btn.classList.remove("disabled");
    btn.disabled = false;
    msg.style.display = "none";
  }
}

function agregarAlCarrito(btn, nombre, categoria, precio) {
  if (tieneMenuPreparacion(nombre)) {
    abrirProductoDetalle(encodeURIComponent(nombre));
    return;
  }

  const step = pasoProducto(nombre, categoria);
  const existente = carrito.find(i => i.nombre === nombre && !i.preparacion);

  if (existente) {
    existente.cantidad = Math.round((existente.cantidad + step) * 100) / 100;
  } else {
    carrito.push({
      nombre,
      categoria,
      precio: Number(precio),
      cantidad: step
    });
  }

  actualizarCarrito();
  metaTrack('AddToCart', {
    content_name: nombre,
    content_category: categoria,
    content_ids: [nombre],
    content_type: 'product',
    value: precioUnitarioCarrito({ nombre, categoria, precio: Number(precio), preparacion: '' }) * step,
    quantity: step,
    currency: 'ARS'
  });
  animarBadge();
  actualizarControlTarjeta(nombre, categoria, precio);
}

function actualizarControlTarjeta(nombre, categoria, precio) {
  const id = "prod-" + nombre.replace(/[^a-zA-Z0-9]/g, "-");
  const cont = document.getElementById(id);
  if (!cont) return;

  const items = carrito.filter(i => i.nombre === nombre);
  const item = items.find(i => !i.preparacion) || items[0];
  const nombreEscapado = nombre.replace(/'/g, "\\'");

  if (tieneMenuPreparacion(nombre)) {
    const unidades = items
      .filter(actual => esProductoPorUnidad(nombre, categoria, actual.preparacion || ""))
      .reduce((total, actual) => total + actual.cantidad, 0);
    const kilos = items
      .filter(actual => !esProductoPorUnidad(nombre, categoria, actual.preparacion || ""))
      .reduce((total, actual) => total + actual.cantidad, 0);
    const partesCantidad = [
      unidades > 0 ? mostrarCantidad(unidades, nombre, categoria, "Entero") : "",
      kilos > 0 ? `${kilos.toLocaleString("es-AR")} kg` : ""
    ].filter(Boolean);
    const resumen = partesCantidad.length
      ? `<span class="prod-preparaciones-resumen">${partesCantidad.join(" + ")} en el carrito</span>`
      : `<span class="prod-preparaciones-hint">Elegí cómo querés recibirlo</span>`;
    cont.innerHTML = `${resumen}<button class="btn-agregar" onclick="event.stopPropagation(); abrirProductoDetalle('${encodeURIComponent(nombre)}')">+ Agregar al carrito</button>`;
    return;
  }

  if (!item) {
    cont.innerHTML = `<button class="btn-agregar" onclick="event.stopPropagation(); agregarAlCarrito(this, '${nombreEscapado}', '${categoria}', '${precio}')">+ Agregar al carrito</button>`;
    return;
  }

  const cantidadTexto = mostrarCantidad(item.cantidad, nombre, categoria);

  cont.innerHTML = `
    <div class="prod-controles">
      <button onclick="event.stopPropagation(); restarEnTarjeta('${nombreEscapado}', '${categoria}', '${precio}')">−</button>
      <span>${cantidadTexto}</span>
      <button onclick="event.stopPropagation(); sumarEnTarjeta('${nombreEscapado}', '${categoria}', '${precio}')">+</button>
    </div>`;
}

function sumarEnTarjeta(nombre, categoria, precio) {
  const step = pasoProducto(nombre, categoria);
  const existente = carrito.find(i => i.nombre === nombre && !i.preparacion);

  if (existente) {
    existente.cantidad = Math.round((existente.cantidad + step) * 100) / 100;
  } else {
    carrito.push({
      nombre,
      categoria,
      precio: Number(precio),
      cantidad: step
    });
  }

  actualizarCarrito();
  metaTrack('AddToCart', {
    content_name: nombre,
    content_category: categoria,
    content_ids: [nombre],
    content_type: 'product',
    value: precioUnitarioCarrito({ nombre, categoria, precio: Number(precio), preparacion: '' }) * step,
    quantity: step,
    currency: 'ARS'
  });
  animarBadge();
  actualizarControlTarjeta(nombre, categoria, precio);
}

function restarEnTarjeta(nombre, categoria, precio) {
  const step = pasoProducto(nombre, categoria);
  const idx = carrito.findIndex(i => i.nombre === nombre && !i.preparacion);
  if (idx === -1) return;

  carrito[idx].cantidad = Math.round((carrito[idx].cantidad - step) * 100) / 100;

  if (carrito[idx].cantidad <= 0) {
    carrito.splice(idx, 1);
  }

  actualizarCarrito();
  actualizarControlTarjeta(nombre, categoria, precio);
}

function animarBadge() {
  [
    document.getElementById("float-carrito-badge"),
    document.getElementById("header-carrito-badge")
  ].filter(Boolean).forEach(badge => {
    badge.classList.remove("badge-bump");
    void badge.offsetWidth;
    badge.classList.add("badge-bump");
  });
}

function cambiarCantidad(idx, delta) {
  const item = carrito[idx] ? { ...carrito[idx] } : null;
  if (!item) return;
  carrito[idx].cantidad = Math.round((carrito[idx].cantidad + delta) * 100) / 100;
  if (carrito[idx].cantidad <= 0) carrito.splice(idx, 1);
  actualizarCarrito();
  actualizarControlItemCarrito(item);
}

function eliminarItem(idx) {
  const item = carrito[idx];
  carrito.splice(idx, 1);
  actualizarCarrito();
  if (item) actualizarControlItemCarrito(item);
}

function actualizarControlItemCarrito(item) {
  if (item.categoria === "OFERTA") {
    actualizarControlOferta(item.nombre, item.precio, kgDesdeNombre(item.nombre));
    return;
  }
  actualizarControlTarjeta(item.nombre, item.categoria, item.precio);
}

function abrirCarrito() {
  if (!document.getElementById("carrito-drawer").classList.contains("open")) gaTrackCarrito("view_cart");
  document.getElementById("carrito-drawer").classList.add("open");
  document.getElementById("carrito-overlay").classList.add("open");
  if (carrito.length > 0) {
    metaTrack('InitiateCheckout', {
      contents: carrito.map(i => ({ id: i.nombre, quantity: i.cantidad })),
      num_items: carrito.reduce((s, i) => s + i.cantidad, 0),
      value: obtenerTotalCarrito(),
      currency: 'ARS'
    });
  }
}

function cerrarCarrito() {
  document.getElementById("carrito-drawer").classList.remove("open");
  document.getElementById("carrito-overlay").classList.remove("open");
}

function limpiarAclaracionPedido(texto = "") {
  return String(texto).trim().replace(/^\(|\)$/g, "").trim();
}

function datosOfertaPedido(item) {
  const nombreSinPeso = item.nombre
    .replace(/\b\d+(?:[.,]\d+)?\s*kg\b/i, "")
    .replace(/\s+/g, " ")
    .trim();
  const aclaracionEnNombre = nombreSinPeso.match(/^(.*?)\s*\(([^()]*)\)\s*$/);
  const nombre = (aclaracionEnNombre ? aclaracionEnNombre[1] : nombreSinPeso).trim();
  const aclaraciones = [
    aclaracionEnNombre ? aclaracionEnNombre[2] : "",
    item.preparacion || "",
    "OFERTA"
  ].map(limpiarAclaracionPedido).filter(Boolean);

  return { nombre, aclaraciones };
}

function formatearLineaPedido(item) {
  if (item.categoria === "OFERTA") {
    const { nombre, aclaraciones } = datosOfertaPedido(item);
    const cantidad = Number(item.cantidad).toString();
    return `• ${cantidad} KG ${nombre} (${aclaraciones.join(", ")})`.toUpperCase();
  }

  if (esProductoPorUnidad(item.nombre, item.categoria, item.preparacion || "")) {
    const textoUnidad = item.cantidad === 1
      ? "1 unidad"
      : `${item.cantidad} unidades`;

    const precioLinea = precioUnitarioCarrito(item) * item.cantidad;
    const sufijoEstimado = esProductoUnidadPesoVariable(item.nombre, item.preparacion || "") ? " aprox." : "";
    return `• ${item.nombre}${item.preparacion ? ` — ${item.preparacion}` : ""}: ${textoUnidad} — ${formatPrecio(precioLinea)}${sufijoEstimado}`;
  }

  return `• ${item.nombre}${item.preparacion ? ` — ${item.preparacion}` : ""}: ${item.cantidad} kg — $${formatPrecio(item.precio * item.cantidad)}`;
}

function enviarPedidoConfirmado() {
  if (!carrito.length || (modalidadPedido === "envio" && obtenerTotalCarrito() < MINIMO_COMPRA)) return;
  const lineas = carrito.map(formatearLineaPedido).join("\n");

  const totalNum = carrito.reduce((s, i) => s + subtotalItemCarrito(i), 0);

  const modalidadTexto = modalidadPedido === "retiro" ? "Retiro en tienda" : "Envío";
  const texto = `Hola! Quiero hacer el siguiente pedido:\n\nModalidad: ${modalidadTexto}\n\n${lineas}\n\nTOTAL ESTIMADO: $${totalNum.toLocaleString("es-AR")}\n\nEl importe final se confirma al preparar y pesar el pedido.`;
  gaTrackCarrito("whatsapp_click", undefined, { source: "cart_checkout", has_cart: true });
  metaTrack('Lead', { value: totalNum, currency: 'ARS' });
  window.open(`https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`, "_blank");
}

function finalizarPedido() {
  if (carrito.length === 0) return;

  const totalActual = carrito.reduce((s, i) => s + subtotalItemCarrito(i), 0);

  if (modalidadPedido === "envio" && totalActual < MINIMO_COMPRA) return;

  if (todosLosProductos.length > 0) {
    const cambios = [];
    carrito.forEach(item => {
      const productoActual = todosLosProductos.find(p => p.nombre === item.nombre);
      if (!productoActual) return;
      const precioActual = Number(productoActual.precio);
      if (precioActual !== Number(item.precio)) {
        cambios.push({ nombre: item.nombre, precioViejo: Number(item.precio), precioNuevo: precioActual });
        item.precio = precioActual;
      }
    });

    if (cambios.length > 0) {
      localStorage.setItem("carrito", JSON.stringify(carrito));
      actualizarCarrito();
      mostrarModalCambioPrecios(cambios);
      return;
    }
  }

  enviarPedidoConfirmado();
}

function mostrarModalCambioPrecios(cambios) {
  let overlay = document.getElementById("precios-modal-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "precios-modal-overlay";
    overlay.className = "precios-modal-overlay";
    overlay.innerHTML = `
      <div class="precios-modal" role="dialog" aria-modal="true">
        <h3 class="precios-modal-titulo">Precios actualizados</h3>
        <p class="precios-modal-desc">Algunos precios cambiaron desde que armaste el carrito. El carrito fue actualizado con los valores vigentes.</p>
        <ul class="precios-modal-lista" id="precios-modal-lista"></ul>
        <div class="precios-modal-acciones">
          <button class="precios-modal-btn-cancelar" onclick="cerrarModalCambioPrecios()">Cancelar</button>
          <button class="precios-modal-btn-confirmar" onclick="cerrarModalCambioPrecios();enviarPedidoConfirmado()">Confirmar y enviar</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener("click", e => { if (e.target === overlay) cerrarModalCambioPrecios(); });
  }

  const lista = document.getElementById("precios-modal-lista");
  lista.innerHTML = cambios.map(c => `
    <li>
      <span class="precios-modal-nombre">${escapeHtml(c.nombre)}</span>
      <span class="precios-modal-precios"><s>$${formatPrecio(c.precioViejo)}</s><strong>$${formatPrecio(c.precioNuevo)}</strong></span>
    </li>
  `).join("");

  overlay.classList.add("open");
  document.body.classList.add("producto-modal-open");
}

function cerrarModalCambioPrecios() {
  const overlay = document.getElementById("precios-modal-overlay");
  if (overlay) overlay.classList.remove("open");
  document.body.classList.remove("producto-modal-open");
}

// ---- VISTA GRID / LIST ----

function elegirVista(v) {
  vistaActual = v;
  localStorage.setItem("vista-catalogo", v);
  const selector = document.getElementById("vista-selector");
  if (selector) selector.style.display = "none";
  aplicarVista(v);
  renderGridConVista();
}

function setVista(v) {
  vistaActual = v;
  localStorage.setItem("vista-catalogo", v);
  aplicarVista(v);
  renderGridConVista();
}

function aplicarVista(v) {
  const grid = document.getElementById("prod-grid");
  if (!grid) return;
  grid.classList.toggle("prod-grid-list", v === "list");
  document.getElementById("btn-vista-grid")?.classList.toggle("active", v === "grid");
  document.getElementById("btn-vista-list")?.classList.toggle("active", v === "list");
}

function renderGridConVista() {
  if (!todosLosProductos.length) return;
  const categorias = [...new Set(todosLosProductos.map(p => p.categoriaFiltro))];
  const urlCat = new URLSearchParams(window.location.search).get("cat");
  const cat = (urlCat && categorias.includes(urlCat)) ? urlCat : categorias[0];
  const filtrados = todosLosProductos.filter(p => p.categoriaFiltro === cat);
  document.getElementById("prod-grid").innerHTML = filtrados.map(tarjetaProducto).join("");
  carrito.forEach(item => actualizarControlTarjeta(item.nombre, item.categoria, item.precio));
}

// ---- PRODUCTOS ----

function obtenerImagenProducto(p) {
  if (IMAGENES_PRODUCTOS[p.nombre]) {
    return { src: IMAGENES_PRODUCTOS[p.nombre], fallback: IMG_PLACEHOLDER };
  }
  const carpeta = CARPETA_IMG[p.categoria] || p.categoria.toLowerCase().replace(/[^a-z]/g, "");
  const original = p.imagen
    ? `assets/img/${carpeta}/${p.imagen}`
    : IMG_PLACEHOLDER;

  if (!p.imagen || carpeta !== "almacen-y-fiambreria") {
    return { src: original, fallback: original };
  }

  return {
    src: `assets/img/optimized/almacen-y-fiambreria/${p.imagen.replace(/\.(png|jpe?g|webp)$/i, ".webp")}`,
    fallback: original
  };
}

function tarjetaProducto(p) {
  const imagenProducto = obtenerImagenProducto(p);

  const nombreEscapado = p.nombre.replace(/'/g, "\\'");
  const nombreCodificado = encodeURIComponent(p.nombre).replace(/'/g, "%27");
  const id = "prod-" + p.nombre.replace(/[^a-zA-Z0-9]/g, "-");
  const unidadPrecio = configuracionProductoUnidadPesoVariable(p.nombre)
    ? "/ kg"
    : esProductoPorUnidad(p.nombre, p.categoria)
      ? "/ unidad"
      : "/ kg";
  const recomendacion = vistaActual !== "list" ? RECOMENDACIONES_PRODUCTOS[p.nombre] : "";
  const recomendacionHtml = recomendacion
    ? `<p class="prod-recomendacion">${recomendacion}</p>`
    : "";

  return `
  <div class="prod-card" onclick="if (!event.target.closest('button')) abrirProductoDetalle('${nombreCodificado}')">
    <div class="prod-thumb"><img src="${imagenProducto.src}" alt="${p.nombre}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${imagenProducto.fallback}'"></div>
    <div class="prod-info">
      <div class="cat">${p.categoria}</div>
      <h4>${p.nombre}</h4>
      ${recomendacionHtml}
      <div class="prod-price"><span class="now">$ ${formatPrecio(p.precio)}</span><span class="kg">${unidadPrecio}</span></div>
      <div class="prod-cantidad" id="${id}">
        ${tieneMenuPreparacion(p.nombre) ? `<span class="prod-preparaciones-hint">Elegí cómo querés recibirlo</span>` : ""}
        <button class="btn-agregar" onclick="event.stopPropagation(); agregarAlCarrito(this, '${nombreEscapado}', '${p.categoria}', '${p.precio}')">
          + Agregar al carrito
        </button>
      </div>
    </div>
  </div>`;
}

function abrirProductoDetalle(nombreCodificado) {
  const nombre = decodeURIComponent(nombreCodificado);
  const producto = todosLosProductos.find(p => p.nombre === nombre);
  const overlay = document.getElementById("producto-modal-overlay");
  if (!producto || !overlay) return;

  const esOferta = producto.categoria === "Combos";
  productoModalActual = esOferta ? { ...producto, categoria: "OFERTA" } : producto;
  gaTrackCarrito("view_item", [gaItemCarrito({
    ...productoModalActual,
    cantidad: pasoProducto(productoModalActual.nombre, productoModalActual.categoria)
  })]);
  productoModalTrigger = document.activeElement;

  const opcionesPreparacion = preparacionesProducto(producto.nombre);
  const item = opcionesPreparacion.length
    ? null
    : carrito.find(i => i.nombre === producto.nombre && !i.preparacion);
  preparacionProductoModal = "";
  cantidadProductoModalAjustada = false;
  cantidadProductoModal = item
    ? item.cantidad
    : pasoProducto(productoModalActual.nombre, productoModalActual.categoria, preparacionProductoModal);

  const imagenProducto = obtenerImagenProducto(producto);
  const imagen = document.getElementById("producto-modal-imagen");
  imagen.src = imagenProducto.src;
  imagen.alt = producto.nombre;
  imagen.onerror = () => {
    imagen.onerror = null;
    imagen.src = imagenProducto.fallback;
  };

  document.getElementById("producto-modal-categoria").textContent = esOferta
    ? `OFERTA · PACK ${kgDesdeNombre(producto.nombre).toLocaleString("es-AR")} KG`
    : producto.categoria;
  document.getElementById("producto-modal-nombre").textContent = esOferta
    ? nombreProductoBaseOferta(producto.nombre)
    : producto.nombre;

  const recomendacion = document.getElementById("producto-modal-recomendacion");
  recomendacion.textContent = RECOMENDACIONES_PRODUCTOS[producto.nombre] || "";
  recomendacion.hidden = !recomendacion.textContent;

  document.getElementById("producto-modal-precio").textContent = `$ ${formatPrecio(producto.precio)}`;
  document.getElementById("producto-modal-unidad").textContent = esOferta
    ? "/ pack"
    : configuracionProductoUnidadPesoVariable(producto.nombre)
      ? "/ kg"
      : esProductoPorUnidad(producto.nombre, producto.categoria)
        ? "/ unidad"
        : "/ kg";
  let avisoUnidad = document.getElementById("producto-modal-aviso-unidad");
  if (!avisoUnidad) {
    avisoUnidad = document.createElement("p");
    avisoUnidad.id = "producto-modal-aviso-unidad";
    avisoUnidad.className = "producto-modal-aviso-unidad";
    document.querySelector(".producto-modal-compra")?.insertAdjacentElement("afterend", avisoUnidad);
  }

  actualizarPresentacionCompraProductoDetalle();
  const preparacion = document.getElementById("producto-modal-preparacion");
  const opciones = document.getElementById("producto-modal-preparacion-opciones");
  preparacion.hidden = opcionesPreparacion.length === 0;
  opciones.innerHTML = opcionesPreparacion.map(opcion => `
    <label class="producto-modal-preparacion-opcion">
      <input type="radio" name="producto-preparacion" value="${opcion}" onchange="seleccionarPreparacionProductoDetalle(this.value)">
      <span>${opcion}</span>
    </label>`).join("");

  const botonAgregar = document.getElementById("producto-modal-agregar");
  botonAgregar.textContent = item ? "Actualizar carrito" : "Agregar al carrito";
  botonAgregar.disabled = opcionesPreparacion.length > 0;

  actualizarCantidadProductoDetalle();
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("producto-modal-open");
  document.querySelector(".producto-modal-cerrar")?.focus();
}

function actualizarPresentacionCompraProductoDetalle() {
  if (!productoModalActual) return;

  const preparacion = preparacionProductoModal || "";
  const esOferta = productoModalActual.categoria === "OFERTA";
  const porUnidad = esProductoPorUnidad(
    productoModalActual.nombre,
    productoModalActual.categoria,
    preparacion
  );
  const paso = pasoProducto(
    productoModalActual.nombre,
    productoModalActual.categoria,
    preparacion
  );
  document.getElementById("producto-modal-paso").textContent = esOferta
    ? `Podés sumar o restar packs de ${paso.toLocaleString("es-AR")} kg.`
    : porUnidad
      ? "Podés sumar o restar de a 1 unidad."
      : `Podés sumar o restar de a ${paso.toLocaleString("es-AR")} kg.`;

  const avisoUnidad = document.getElementById("producto-modal-aviso-unidad");
  const configuracionUnidad = configuracionUnidadPesoVariable(
    productoModalActual.nombre,
    preparacion
  );
  if (configuracionUnidad) {
    avisoUnidad.textContent = `Venta por unidad. Peso aprox.: ${configuracionUnidad.pesoEstimadoKg.toLocaleString("es-AR")} kg. El precio final depende del peso real.`;
    if (configuracionUnidad.avisoPresentacion) {
      avisoUnidad.textContent += ` ${configuracionUnidad.avisoPresentacion}`;
    }
    avisoUnidad.hidden = false;
  } else {
    avisoUnidad.hidden = true;
  }
}

function seleccionarPreparacionProductoDetalle(preparacion) {
  if (!productoModalActual) return;
  const { nombre, categoria } = productoModalActual;
  const cambiaUnidad = esProductoPorUnidad(nombre, categoria, preparacionProductoModal)
    !== esProductoPorUnidad(nombre, categoria, preparacion);
  preparacionProductoModal = preparacion;

  const existente = carrito.find(i => i.nombre === nombre && i.preparacion === preparacion);
  if (cambiaUnidad) cantidadProductoModalAjustada = false;
  if (!cantidadProductoModalAjustada) {
    cantidadProductoModal = existente?.cantidad ?? pasoProducto(nombre, categoria, preparacion);
  }

  const botonAgregar = document.getElementById("producto-modal-agregar");
  botonAgregar.disabled = false;
  botonAgregar.textContent = existente ? "Actualizar carrito" : "Agregar al carrito";
  actualizarPresentacionCompraProductoDetalle();
  actualizarCantidadProductoDetalle();
}

function cambiarCantidadProductoDetalle(direccion) {
  if (!productoModalActual) return;
  const paso = pasoProducto(
    productoModalActual.nombre,
    productoModalActual.categoria,
    preparacionProductoModal
  );
  const nuevaCantidad = Math.round((cantidadProductoModal + direccion * paso) * 100) / 100;
  cantidadProductoModal = Math.max(paso, nuevaCantidad);
  cantidadProductoModalAjustada = true;
  actualizarCantidadProductoDetalle();
}

function actualizarCantidadProductoDetalle() {
  if (!productoModalActual) return;
  const paso = pasoProducto(
    productoModalActual.nombre,
    productoModalActual.categoria,
    preparacionProductoModal
  );
  const texto = mostrarCantidad(
    cantidadProductoModal,
    productoModalActual.nombre,
    productoModalActual.categoria,
    preparacionProductoModal
  );
  const itemModal = {
    ...productoModalActual,
    cantidad: cantidadProductoModal,
    preparacion: preparacionProductoModal
  };
  const total = productoModalActual.categoria === "OFERTA"
    ? subtotalItemCarrito(itemModal)
    : precioUnitarioCarrito(itemModal) * cantidadProductoModal;

  document.getElementById("producto-modal-cantidad-texto").textContent = texto;
  document.getElementById("producto-modal-total").textContent = `$ ${formatPrecio(total)}`;
  document.getElementById("producto-modal-restar").disabled = cantidadProductoModal <= paso;
}

function confirmarProductoDetalle() {
  if (!productoModalActual) return;

  const requierePreparacion = tieneMenuPreparacion(productoModalActual.nombre);
  if (requierePreparacion && !preparacionProductoModal) return;

  const existente = carrito.find(i =>
    i.nombre === productoModalActual.nombre &&
    (i.preparacion || "") === (preparacionProductoModal || "")
  );
  if (existente) {
    existente.cantidad = cantidadProductoModal;
  } else {
    carrito.push({
      nombre: productoModalActual.nombre,
      categoria: productoModalActual.categoria,
      precio: Number(productoModalActual.precio),
      cantidad: cantidadProductoModal,
      ...(preparacionProductoModal ? { preparacion: preparacionProductoModal } : {})
    });
  }

  actualizarCarrito();
  animarBadge();
  if (productoModalActual.categoria === "OFERTA") {
    actualizarControlOferta(
      productoModalActual.nombre,
      productoModalActual.precio,
      kgDesdeNombre(productoModalActual.nombre)
    );
  } else {
    actualizarControlTarjeta(productoModalActual.nombre, productoModalActual.categoria, productoModalActual.precio);
  }
  cerrarProductoDetalle();
}

function cerrarProductoDetalle() {
  const overlay = document.getElementById("producto-modal-overlay");
  if (!overlay?.classList.contains("open")) return;

  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("producto-modal-open");
  productoModalActual = null;
  preparacionProductoModal = "";

  if (productoModalTrigger && typeof productoModalTrigger.focus === "function") {
    productoModalTrigger.focus();
  }
  productoModalTrigger = null;
}

function renderFiltros(categorias, todos) {
  const grid = document.getElementById("prod-grid");
  if (!grid) return;

  const urlCat = new URLSearchParams(window.location.search).get("cat");
  const catActual = (urlCat && categorias.includes(urlCat)) ? urlCat : categorias[0];

  const selector = document.getElementById("vista-selector");

  if (vistaActual) {
    // Ya eligió antes — mostrar productos directamente
    if (selector) selector.style.display = "none";
    const filtrados = todos.filter(p => p.categoriaFiltro === catActual);
    grid.innerHTML = filtrados.map(tarjetaProducto).join("");
    aplicarVista(vistaActual);
    carrito.forEach(item => actualizarControlTarjeta(item.nombre, item.categoria, item.precio));
  } else {
    // Primera vez — mostrar selector, ocultar grid
    if (selector) selector.style.display = "flex";
    grid.innerHTML = "";
  }
}

function renderCarrusel(productos) {
  const track = document.getElementById("carrusel-track");
  if (!track) return;

  const urlCat = new URLSearchParams(window.location.search).get("cat");
  const categorias = [...new Set(productos.map(p => p.categoriaFiltro))];
  const categoriaActiva = window.location.pathname.includes("catalogo.html")
    ? ((urlCat && categorias.includes(urlCat)) ? urlCat : categorias[0])
    : null;

  const seleccionados = barajarProductos(
    categoriaActiva
      ? productos.filter(p => p.categoriaFiltro === categoriaActiva)
      : productos
  );

  pintarCarrusel(track, seleccionados, p => `catalogo.html?cat=${encodeURIComponent(p.categoriaFiltro)}&producto=${encodeURIComponent(p.nombre)}&detalle=1`);
}

function barajarProductos(productos) {
  const resultado = [...productos];
  for (let i = resultado.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [resultado[i], resultado[j]] = [resultado[j], resultado[i]];
  }
  return resultado;
}

function renderCarruselOfertas(combos) {
  const track = document.getElementById("carrusel-ofertas-track");
  if (!track) return;
  const seleccionados = [...combos].sort(() => Math.random() - 0.5);

  pintarCarrusel(track, seleccionados, p => `ofertas.html?producto=${encodeURIComponent(p.nombre)}`, true);
}

// Pinta un carrusel infinito a partir de una lista de productos.
// enlaceProducto(p) devuelve el destino del producto para cada tarjeta.
// esOferta=true muestra badge "OFERTA" y precio del pack en vez de categoría.
function pintarCarrusel(track, productos, enlaceProducto, esOferta) {
  if (!productos.length) return;

  const items = [...productos, ...productos];
  const mostrarCategoria = !window.location.pathname.includes("catalogo.html");

  track.innerHTML = items.map(p => {
    const imagenProducto = obtenerImagenProducto(p);
    const catLabel = esOferta
      ? `<span class="carrusel-badge-oferta">OFERTA</span>`
      : (mostrarCategoria ? `<div class="carrusel-card-cat">${p.categoria}</div>` : "");
    const recomendacion = RECOMENDACIONES_PRODUCTOS[p.nombre];
    const recomendacionHtml = recomendacion
      ? `<p class="carrusel-card-recomendacion">${recomendacion}</p>`
      : "";

    return `
      <a class="carrusel-card" href="${enlaceProducto(p)}">
        <img class="carrusel-card-img" src="${imagenProducto.src}" alt="${p.nombre}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${imagenProducto.fallback}'">
        <div class="carrusel-card-body">
          ${catLabel}
          <div class="carrusel-card-nombre">${p.nombre}</div>
          ${recomendacionHtml}
          ${esOferta ? `<div class="carrusel-card-precio">$ ${formatPrecio(p.precio)}</div>` : ""}
        </div>
      </a>`;
  }).join("");

  iniciarCarruselInteractivo(track);

  const section = track.closest(".carrusel-section");
  if (section) section.classList.add("loaded");
}

function iniciarCarruselInteractivo(track) {
  const wrap = track.parentElement;
  const section = track.closest(".carrusel-section");
  if (!wrap || !section || wrap.dataset.carruselListo) return;

  wrap.dataset.carruselListo = "true";
  wrap.tabIndex = 0;
  wrap.setAttribute("aria-label", "Carrusel de productos");

  const anterior = document.createElement("button");
  anterior.type = "button";
  anterior.className = "carrusel-nav-btn carrusel-nav-prev";
  anterior.setAttribute("aria-label", "Productos anteriores");
  anterior.innerHTML = "&#10094;";

  const siguiente = document.createElement("button");
  siguiente.type = "button";
  siguiente.className = "carrusel-nav-btn carrusel-nav-next";
  siguiente.setAttribute("aria-label", "Productos siguientes");
  siguiente.innerHTML = "&#10095;";

  section.append(anterior, siguiente);

  let autoplayTimer;
  let resumeTimer;
  let normalizarTimer;
  let arrastrando = false;
  let arrastreInicioX = 0;
  let scrollInicio = 0;
  let bloqueoClickHasta = 0;

  const mitadCarrusel = () => track.scrollWidth / 2;
  const distanciaPaso = () => {
    const card = track.firstElementChild;
    const cardW = card ? card.offsetWidth + 20 : 280;
    const visibles = Math.max(1, Math.floor(wrap.clientWidth / cardW));
    return Math.min(visibles, 3) * cardW;
  };

  function normalizarPosicion() {
    const mitad = mitadCarrusel();
    if (!mitad) return;
    if (wrap.scrollLeft >= mitad) wrap.scrollLeft -= mitad;
  }

  function moverCarrusel(direccion) {
    const mitad = mitadCarrusel();
    const distancia = distanciaPaso();

    if (direccion < 0 && wrap.scrollLeft < distancia) {
      wrap.scrollLeft += mitad;
    } else if (direccion > 0 && wrap.scrollLeft >= mitad - distancia) {
      wrap.scrollLeft -= mitad;
    }

    wrap.scrollBy({ left: direccion * distancia, behavior: "smooth" });
  }

  function pausarAutoplay() {
    clearInterval(autoplayTimer);
    clearTimeout(resumeTimer);
  }

  function iniciarAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => moverCarrusel(1), 3400);
  }

  function reanudarAutoplay() {
    pausarAutoplay();
    resumeTimer = setTimeout(iniciarAutoplay, 800);
  }

  anterior.addEventListener("click", () => {
    pausarAutoplay();
    moverCarrusel(-1);
    reanudarAutoplay();
  });

  siguiente.addEventListener("click", () => {
    pausarAutoplay();
    moverCarrusel(1);
    reanudarAutoplay();
  });

  wrap.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      pausarAutoplay();
      moverCarrusel(e.key === "ArrowLeft" ? -1 : 1);
      reanudarAutoplay();
    }
  });

  wrap.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    arrastrando = true;
    arrastreInicioX = e.clientX;
    scrollInicio = wrap.scrollLeft;
    wrap.classList.add("is-dragging");
    pausarAutoplay();
  });

  wrap.addEventListener("pointermove", e => {
    if (!arrastrando) return;
    const desplazamiento = e.clientX - arrastreInicioX;
    if (Math.abs(desplazamiento) > 5) {
      bloqueoClickHasta = Date.now() + 250;
      if (!wrap.hasPointerCapture(e.pointerId)) wrap.setPointerCapture(e.pointerId);
      wrap.scrollLeft = scrollInicio - desplazamiento;
      e.preventDefault();
    }
  });

  const terminarArrastre = e => {
    if (!arrastrando) return;
    arrastrando = false;
    wrap.classList.remove("is-dragging");
    if (wrap.hasPointerCapture(e.pointerId)) wrap.releasePointerCapture(e.pointerId);
    reanudarAutoplay();
  };

  wrap.addEventListener("pointerup", terminarArrastre);
  wrap.addEventListener("pointercancel", terminarArrastre);

  wrap.addEventListener("click", e => {
    if (Date.now() < bloqueoClickHasta) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  wrap.addEventListener("touchstart", pausarAutoplay, { passive: true });
  wrap.addEventListener("touchend", reanudarAutoplay, { passive: true });
  wrap.addEventListener("touchcancel", reanudarAutoplay, { passive: true });


  wrap.addEventListener("scroll", () => {
    clearTimeout(normalizarTimer);
    normalizarTimer = setTimeout(normalizarPosicion, 140);
  }, { passive: true });

  requestAnimationFrame(() => {
    if (window.matchMedia("(max-width:640px)").matches) {
      const card = track.firstElementChild;
      if (card) {
        const halfGap = Math.round((wrap.clientWidth - card.offsetWidth) / 2);
        const mitad = mitadCarrusel();
        if (mitad > halfGap) wrap.scrollLeft = mitad - halfGap;
      }
    }
    iniciarAutoplay();
  });
}

function abrirOfertas() {
  document.getElementById("ofertas-cols")?.scrollIntoView({ behavior: "smooth" });
}

function abrirCategoria(cat) {
  const decoded = decodeURIComponent(cat);
  const urlCat = new URLSearchParams(window.location.search).get("cat");
  if (urlCat === decoded) {
    document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" });
  } else {
    window.location.href = `catalogo.html?cat=${encodeURIComponent(decoded)}#productos`;
  }
}

// ---- OFERTAS (combos por columna de categoría origen) ----

// Mapa: nombre de combo → categoría a la que pertenece para agrupar en columnas
// Detecta por palabras clave en el nombre del producto
function categoriaCombo(nombre) {
  const n = nombre.toLowerCase();
  if (n.includes("pollo") || n.includes("pata") || n.includes("muslo") || n.includes("suprema") || n.includes("alita")) return "Pollo";
  if (n.includes("cerdo") || n.includes("carre") || n.includes("bondiola") || n.includes("matambrito")) return "Cerdo";
  if (n.includes("milanesa") || n.includes("rebozada") || n.includes("hamburguesa") || n.includes("nugget")) return "Elaborados";
  return "Vacuno"; // default: vacuno
}

// Extrae el gramaje del nombre (ej "3kg", "2kg", "1kg") → devuelve número
function kgDesdeNombre(nombre) {
  const match = nombre.match(/(\d+(?:[.,]\d+)?)\s*kg/i);
  return match ? parseFloat(match[1].replace(",", ".")) : 1;
}

function nombreProductoBaseOferta(nombre) {
  return String(nombre).replace(/\s+\d+(?:[.,]\d+)?\s*kg\s*$/i, "").trim();
}

function resumenOfertaEnCarrito(nombre, kg) {
  const cantidadKg = carrito
    .filter(item => item.nombre === nombre)
    .reduce((total, item) => total + Number(item.cantidad), 0);
  return Math.round(cantidadKg / kg);
}

function controlOfertaHtml(nombre, precio, kg) {
  const nombreEscapado = escapeArg(nombre);
  const precioEscapado = escapeArg(String(precio));
  const id = "oferta-" + nombre.replace(/[^a-zA-Z0-9]/g, "-");
  const packs = resumenOfertaEnCarrito(nombre, kg);

  if (tieneMenuPreparacion(nombre)) {
    const resumen = packs > 0
      ? `<span class="oferta-carrito-resumen">${packs} ${packs === 1 ? "pack" : "packs"} en el carrito</span>`
      : `<span class="oferta-preparacion-hint">Elegí cómo querés recibirlo</span>`;
    return `<div class="oferta-accion" id="${id}">${resumen}<button class="btn-oferta" onclick="event.stopPropagation(); abrirProductoDetalle('${encodeURIComponent(nombre)}')">Elegir presentación</button></div>`;
  }

  if (packs > 0) {
    return `<div class="oferta-controles" id="${id}">
      <button onclick="event.stopPropagation(); restarOferta('${nombreEscapado}', '${precioEscapado}', ${kg})" aria-label="Restar un pack">−</button>
      <span>${packs} ${packs === 1 ? "pack" : "packs"}</span>
      <button onclick="event.stopPropagation(); sumarOferta('${nombreEscapado}', '${precioEscapado}', ${kg})" aria-label="Sumar un pack">+</button>
    </div>`;
  }

  return `<button class="btn-oferta" id="${id}" onclick="event.stopPropagation(); agregarOferta('${nombreEscapado}', '${precioEscapado}', ${kg})">Agregar al carrito</button>`;
}

function tarjetaOferta(p) {
  const kg = kgDesdeNombre(p.nombre);
  const categoria = categoriaCombo(p.nombre);
  const imagenProducto = obtenerImagenProducto(p);
  const recomendacion = RECOMENDACIONES_PRODUCTOS[p.nombre] || RECOMENDACIONES_PRODUCTOS[nombreProductoBaseOferta(p.nombre)] || "";
  const nombreCodificado = encodeURIComponent(p.nombre).replace(/'/g, "%27");

  return `
  <article class="oferta-card" data-oferta-categoria="${categoria}" onclick="if (!event.target.closest('button')) abrirProductoDetalle('${nombreCodificado}')">
    <div class="oferta-imagen">
      <img src="${imagenProducto.src}" alt="${escapeHtml(nombreProductoBaseOferta(p.nombre))}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${imagenProducto.fallback}'">
      <span class="oferta-badge">OFERTA</span>
    </div>
    <div class="oferta-info">
      <div class="oferta-detalle">${categoria} · Pack de ${kg.toLocaleString("es-AR")} kg</div>
      <h3 class="oferta-nombre">${escapeHtml(nombreProductoBaseOferta(p.nombre))}</h3>
      ${recomendacion ? `<p class="oferta-recomendacion">${escapeHtml(recomendacion)}</p>` : ""}
      <div class="oferta-precio">$ ${formatPrecio(p.precio)} <span>/ pack</span></div>
      ${controlOfertaHtml(p.nombre, p.precio, kg)}
    </div>
  </article>`;
}

function filtrarOfertas(categoria, boton) {
  document.querySelectorAll(".ofertas-filtro").forEach(actual => {
    const activo = actual === boton;
    actual.classList.toggle("active", activo);
    actual.setAttribute("aria-pressed", String(activo));
  });
  document.querySelectorAll(".oferta-card").forEach(card => {
    card.hidden = categoria !== "Todas" && card.dataset.ofertaCategoria !== categoria;
  });
}

function filtrosOfertasHtml(combos) {
  const presentes = new Set(combos.map(p => categoriaCombo(p.nombre)));
  const categorias = ["Todas", "Vacuno", "Pollo", "Cerdo", "Elaborados"].filter(
    categoria => categoria === "Todas" || presentes.has(categoria)
  );
  return `<div class="ofertas-filtros" role="group" aria-label="Filtrar ofertas por tipo de carne">
    ${categorias.map((categoria, indice) => `<button class="ofertas-filtro${indice === 0 ? " active" : ""}" type="button" aria-pressed="${indice === 0}" onclick="filtrarOfertas('${categoria}', this)">${categoria}</button>`).join("")}
  </div>`;
}

function agregarOferta(nombre, precio, kg) {
  const existente = carrito.find(i => i.nombre === nombre && !i.preparacion);
  if (existente) {
    existente.cantidad = Math.round((existente.cantidad + kg) * 10) / 10;
  } else {
    carrito.push({ nombre, categoria: "OFERTA", precio: Number(precio), cantidad: kg });
  }
  actualizarCarrito();
  metaTrack('AddToCart', {
    content_name: nombre,
    content_category: 'Oferta',
    content_ids: [nombre],
    content_type: 'product',
    value: Number(precio),
    quantity: 1,
    currency: 'ARS'
  });
  animarBadge();
  actualizarControlOferta(nombre, precio, kg);
}

function sumarOferta(nombre, precio, kg) { agregarOferta(nombre, precio, kg); }

function restarOferta(nombre, precio, kg) {
  const idx = carrito.findIndex(i => i.nombre === nombre && !i.preparacion);
  if (idx === -1) return;
  carrito[idx].cantidad = Math.round((carrito[idx].cantidad - kg) * 10) / 10;
  if (carrito[idx].cantidad <= 0) carrito.splice(idx, 1);
  actualizarCarrito();
  actualizarControlOferta(nombre, precio, kg);
}

function actualizarControlOferta(nombre, precio, kg) {
  const id = "oferta-" + nombre.replace(/[^a-zA-Z0-9]/g, "-");
  const cont = document.getElementById(id);
  if (!cont) return;
  cont.outerHTML = controlOfertaHtml(nombre, precio, kg);
}

function renderOfertas(combos) {
  const cont = document.getElementById("ofertas-cols");
  if (!cont) return;
  cont.innerHTML = `${filtrosOfertasHtml(combos)}<div class="ofertas-grid">${combos.map(tarjetaOferta).join("")}</div>`;
}

async function renderProductos() {
  try {
    const res = await fetch(CSV_URL);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const text = await res.text();
    todosLosProductos = parseCSV(text);

    // Separo combos (van a ofertas) del resto (van al catálogo)
    const combos = todosLosProductos.filter(p => p.categoria === "Combos");
    const sinCombos = todosLosProductos.filter(p => p.categoria !== "Combos");

    // Calculo a qué botón de filtro (categoriaFiltro) pertenece cada producto,
    // agrupando según GRUPOS donde corresponda
    sinCombos.forEach(p => {
      let filtro = p.categoria;
      for (const [grupo, miembros] of Object.entries(GRUPOS)) {
        if (miembros.includes(p.categoria)) { filtro = grupo; break; }
      }
      p.categoriaFiltro = filtro;
    });

    // Orden fijo del nav para los botones de filtro
    const ORDEN_CATS = ["Vacuno", "Cerdo", "Pollo", "Elaborados", "EmbutidosAchuras", "FiambreriaAlmacen"];
    const presentes = new Set(sinCombos.map(p => p.categoriaFiltro));
    const categorias = ORDEN_CATS.filter(c => presentes.has(c));
    // Por si aparece alguna categoría nueva no contemplada en ORDEN_CATS
    presentes.forEach(c => { if (!categorias.includes(c)) categorias.push(c); });

    const cont = document.getElementById("prod-grid");
    if (cont) renderFiltros(categorias, sinCombos);
    
    initBuscador([...sinCombos, ...combos]);
    renderCarrusel(sinCombos);
    renderCarruselOfertas(combos);
    renderOfertas(combos);

    // Los enlaces compartidos con ?producto=... funcionan como enlaces profundos:
    // muestran la categoría y abren directamente la ficha con imagen y cantidad.
    const parametros = new URLSearchParams(window.location.search);
    const productoEnlazado = parametros.get("producto");
    if (productoEnlazado) {
      const esCatalogo = window.location.pathname.includes("catalogo");
      if (esCatalogo && document.getElementById("prod-grid") && !vistaActual) {
        elegirVista("grid");
      }
      highlightProducto(productoEnlazado, window.location.pathname.includes("ofertas"));
      if (esCatalogo) {
        abrirProductoDetalle(encodeURIComponent(productoEnlazado));
      }
    }
  } catch (e) {
    const cont = document.getElementById("prod-grid");
    if (cont) cont.innerHTML = `<p style="padding:20px;color:var(--red)">Error al cargar productos. Intentá recargar la página.</p>`;
    console.error("Error cargando CSV:", e);
  }
}

function setFloatWhatsApp() {
  const f = document.getElementById("wsp-float");
  if (f) {
    const texto = "Hola! Quiero hacer una consulta sobre los productos.";
    f.href = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
  }
}

function initHeroDots() {
  const dots = document.querySelectorAll(".hero-dots span");
  if (!dots.length) return;
  let i = 0;
  setInterval(() => {
    dots.forEach(d => d.classList.remove("active"));
    i = (i + 1) % dots.length;
    dots[i].classList.add("active");
  }, 3000);
}


function toggleMenu() {
  cerrarBuscadorMobile();
  const nav = document.getElementById("main-nav");
  if (nav) nav.classList.toggle("nav-open");
}

// ---- BANNER SLIDER ----
const bannerState = {};
const bannerDuraciones = {
  'banner-home': [6000, 5000, 5000, 10000]
};

function programarBanner(id) {
  const s = bannerState[id];
  if (!s) return;
  clearTimeout(s.timer);
  const duraciones = bannerDuraciones[id] || [];
  const demora = duraciones[s.current] || 4500;
  s.timer = setTimeout(() => moverBanner(id, 1), demora);
}

function initBanner(id) {
  const el = document.getElementById(id);
  if (!el) return;
  bannerState[id] = { current: 0, total: el.querySelectorAll('.banner-slide').length, timer: null };
  let startX = 0;
  el.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  el.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) moverBanner(id, dx < 0 ? 1 : -1);
  });
  programarBanner(id);
}

function moverBanner(id, dir) {
  const s = bannerState[id];
  if (!s) return;
  irASlide(id, (s.current + dir + s.total) % s.total);
}

function irASlide(id, idx) {
  const s = bannerState[id];
  if (!s) return;
  s.current = idx;
  document.getElementById(id + '-track').style.transform = `translateX(-${idx * 100}%)`;
  document.querySelectorAll('#' + id + '-dots span').forEach((d, i) => {
    d.classList.toggle('active', i === idx);
  });
  programarBanner(id);
}

// ---- BUSCADOR ----
let fuseBuscador = null;

function initBuscador(productos) {
  const Fuse = window.Fuse;
  if (!Fuse) return;
  fuseBuscador = new Fuse(productos, {
    keys: ["nombre", "categoria"],
    threshold: 0.35,
    minMatchCharLength: 2,
  });

  document.querySelectorAll(".search input").forEach(input => {
    const wrapper = input.closest(".search");
    let dropdown = wrapper.querySelector(".search-dropdown");
    if (!dropdown) {
      dropdown = document.createElement("div");
      dropdown.className = "search-dropdown";
      wrapper.appendChild(dropdown);
    }

    input.addEventListener("input", () => {
      const q = input.value.trim();
      if (q.length < 2) { dropdown.innerHTML = ""; dropdown.style.display = "none"; return; }
      const resultados = fuseBuscador.search(q).slice(0, 8);
      if (!resultados.length) {
        dropdown.innerHTML = `<div class="search-noresult">Sin resultados para "${q}"</div>`;
        dropdown.style.display = "block";
        return;
      }
      dropdown.innerHTML = resultados.map(r => {
        const p = r.item;
        const esCombo = p.categoria === "Combos";
        const label = esCombo ? "Oferta" : ({ "EmbutidosAchuras": "Embutidos y Achuras", "FiambreriaAlmacen": "Fiambrería y Almacén" }[p.categoriaFiltro] || p.categoriaFiltro || p.categoria);
        return `<div class="search-item" onclick="irAProducto('${encodeURIComponent(p.nombre)}','${encodeURIComponent(p.categoriaFiltro || p.categoria)}',${esCombo})">
          <span class="search-item-nombre">${escapeHtml(p.nombre)}</span>
          <span class="search-item-cat">${escapeHtml(label)}</span>
        </div>`;
      }).join("");
      dropdown.style.display = "block";
    });

    input.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        const q = input.value.trim();
        if (!q) return;
        const res = fuseBuscador ? fuseBuscador.search(q) : [];
        if (res.length) {
          const p = res[0].item;
          irAProducto(encodeURIComponent(p.nombre), encodeURIComponent(p.categoriaFiltro || p.categoria), p.categoria === "Combos");
        }
        dropdown.innerHTML = ""; dropdown.style.display = "none";
      }
      if (e.key === "Escape") { dropdown.innerHTML = ""; dropdown.style.display = "none"; }
    });

    document.addEventListener("click", e => {
      if (!wrapper.contains(e.target)) { dropdown.innerHTML = ""; dropdown.style.display = "none"; }
    });
  });

  document.querySelectorAll(".search button").forEach(btn => {
    btn.addEventListener("click", () => {
      const input = btn.closest(".search").querySelector("input");
      const q = input?.value.trim();
      if (!q || !fuseBuscador) return;
      const res = fuseBuscador.search(q);
      if (res.length) {
        const p = res[0].item;
        irAProducto(encodeURIComponent(p.nombre), encodeURIComponent(p.categoriaFiltro || p.categoria), p.categoria === "Combos");
      }
    });
  });
}

function irAProducto(nombreEnc, catEnc, esCombo) {
  cerrarBuscadorMobile();
  const nombre = decodeURIComponent(nombreEnc);
  const cat = decodeURIComponent(catEnc);

  document.querySelectorAll(".search input").forEach(i => i.value = "");
  document.querySelectorAll(".search-dropdown").forEach(d => { d.innerHTML = ""; d.style.display = "none"; });

  // Los combos/ofertas viven en ofertas.html, no en catalogo.html
  if (esCombo) {
    const estaEnOfertas = window.location.pathname.includes("ofertas.html");
    if (estaEnOfertas) {
      highlightProducto(nombre, true);
    } else {
      window.location.href = `ofertas.html?producto=${encodeURIComponent(nombre)}`;
    }
    return;
  }

  const estaEnCatalogo = window.location.pathname.includes("catalogo.html");
  const urlCatActual = new URLSearchParams(window.location.search).get("cat");

  if (estaEnCatalogo && urlCatActual === cat) {
    highlightProducto(nombre);
  } else {
    window.location.href = `catalogo.html?cat=${encodeURIComponent(cat)}&producto=${encodeURIComponent(nombre)}`;
  }
}

function highlightProducto(nombre, esCombo) {
  setTimeout(() => {
    const prefix = esCombo ? "oferta-" : "prod-";
    const claseCard = esCombo ? ".oferta-card" : ".prod-card";
    const id = prefix + nombre.replace(/[^a-zA-Z0-9]/g, "-");
    const card = document.getElementById(id)?.closest(claseCard) || document.getElementById(id);
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    const info = esCombo ? card : card.querySelector(".prod-info");
    if (!info) return;
    info.style.transition = "background 0.3s ease, border-top 0.3s ease";
    info.style.background = "#fff4f4";
    info.style.borderTop = "2px solid var(--red)";
    setTimeout(() => {
      info.style.transition = "background 1.5s ease, border-top 1.5s ease";
      info.style.background = "";
      info.style.borderTop = "";
    }, 2500);
  }, 600);
}

document.addEventListener("DOMContentLoaded", () => {
  actualizarCarrito();
  renderProductos();
  setFloatWhatsApp();
  initHeroDots();
  document.getElementById("carrito-overlay").addEventListener("click", cerrarCarrito);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") cerrarProductoDetalle();
  });
  ['banner-home','banner-mayorista'].forEach(initBanner);

  // ---- NAV ACTIVO ----
  const urlCat = new URLSearchParams(window.location.search).get("cat");
  const pagina = window.location.pathname.split("/").pop();
  document.querySelectorAll(".main-nav a").forEach(a => {
    const href = a.getAttribute("href");
    if (!href) return;
    if (urlCat && href.includes(`cat=${urlCat}`)) {
      a.classList.add("nav-active");
    } else if (!urlCat && href === pagina) {
      a.classList.add("nav-active");
    }
  });

  // ---- TÍTULO CATEGORÍA ----
  const tituloCat = document.getElementById("catalogo-titulo-texto");
  if (tituloCat && urlCat) {
    const label = {
      "EmbutidosAchuras": "Embutidos y Achuras",
      "FiambreriaAlmacen": "Fiambrería y Almacén"
    }[urlCat] || urlCat;
    tituloCat.textContent = label;
  }

});

(function initSteps(){
  const steps = [0,1,2,3].map(i => document.getElementById('env-step-'+i));
  if(!steps[0]) return;
  let cur = 0;
  function activate(i){
    steps.forEach((s,j)=>{
      s.classList.remove('active','done');
      if(j<i) s.classList.add('done');
      if(j===i) s.classList.add('active');
    });
  }
  activate(0);
  setInterval(()=>{ cur=(cur+1)%steps.length; activate(cur); },2200);
})();



/* =========================================================
   FORMULARIOS -> PLANILLA (Google Apps Script)
   Un solo endpoint recibe los dos formularios y escribe cada
   uno en su pestaña segun el campo "tipo".
   ========================================================= */
const FORMS_URL = "https://script.google.com/macros/s/AKfycbzSAq1rG-P0xz_pxe0WgkiUXMC8z3wLyiZAOaLOxf3y4uj7EUpUScp-Lgmfv7oFIUY/exec";

// Devuelve una promesa que se resuelve SOLO si la planilla confirmo el guardado.
function enviarAPlanilla(datos) {
  return fetch(FORMS_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" }, // evita el preflight CORS
    body: JSON.stringify(datos)
  })
  .then(r => r.json())
  .then(res => {
    if (!res || res.ok !== true) throw new Error(res && res.error ? res.error : "No se pudo guardar");
    return res;
  });
}

/* ---- SUGERENCIA DE LOCALIDAD (debajo de los mapas) ---- */
function enviarLocalidad(form) {
  const input = form.querySelector('input[name="localidad"]');
  const btn   = form.querySelector('button');
  const msg   = form.querySelector('.localidad-ask-msg');
  const localidad = input.value.trim();
  const web    = (form.querySelector('input[name="campo_extra_x"]')?.value || '').trim();

  msg.hidden = true;
  msg.classList.remove("error");
  if (!localidad) return false;

  btn.disabled = true;
  const textoOriginal = btn.textContent;
  btn.textContent = "Enviando...";

  enviarAPlanilla({ tipo: "localidad", localidad, web, pagina: location.pathname.split("/").pop() || "index.html" })
    .then(() => {
      metaTrack('SugerenciaLocalidad', {}, true);
      form.querySelector(".localidad-ask-row").style.display = "none";
      msg.textContent = "¡Gracias! Anotamos " + localidad + ". Lo tenemos en cuenta para ampliar la cobertura.";
      msg.hidden = false;
    })
    .catch(() => {
      btn.disabled = false;
      btn.textContent = textoOriginal;
      msg.textContent = "No pudimos enviar tu sugerencia. Probá de nuevo en un rato.";
      msg.classList.add("error");
      msg.hidden = false;
    });

  return false; // no recarga la pagina
}


function cerrarBuscadorMobile(devolverFoco = false) {
  const header = document.querySelector(".page-header");
  const toggle = header?.querySelector(".mobile-search-toggle");
  if (!header?.classList.contains("search-open")) return;
  header.classList.remove("search-open");
  toggle?.setAttribute("aria-expanded", "false");
  toggle?.setAttribute("aria-label", "Abrir buscador");
  header.querySelectorAll(".search-dropdown").forEach(d => { d.innerHTML = ""; d.style.display = "none"; });
  if (devolverFoco) toggle?.focus();
}

function toggleBuscadorMobile() {
  const header = document.querySelector(".page-header");
  if (!header) return;
  if (header.classList.contains("search-open")) {
    cerrarBuscadorMobile(true);
    return;
  }
  document.getElementById("main-nav")?.classList.remove("nav-open");
  header.classList.add("search-open");
  const toggle = header.querySelector(".mobile-search-toggle");
  toggle?.setAttribute("aria-expanded", "true");
  toggle?.setAttribute("aria-label", "Cerrar buscador");
  const input = header.querySelector(".search input");
  input?.focus();
  input?.dispatchEvent(new Event("input", { bubbles: true }));
}

document.addEventListener("click", event => {
  if (!event.target.closest(".page-header")) cerrarBuscadorMobile();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") cerrarBuscadorMobile(true);
});
window.matchMedia("(max-width:980px)").addEventListener("change", () => cerrarBuscadorMobile());
