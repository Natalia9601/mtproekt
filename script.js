(function () {
  "use strict";

  /* ============================================================
     Константи та довідники
     ============================================================ */

  const CART_KEY = "tuning_plus_cart_v2";
  const FAV_KEY = "tuning_plus_favorites_v1";
  const ORDER_ENDPOINT = "send-order.php";
  const MAX_QTY = 99;
  const MAX_VISIBLE_MATCHES = 120;

  const CAR_MODELS_BY_MAKE = window.TP_CAR_MODELS || {};

  const CAR_SPECIFIC_CATEGORIES = {
    lighting: {
      label: "Оптика та світло під авто",
      subcategories: [
        "Фари та ліхтарі",
        "Міні-лінзи та бі-лінзи",
        "Денні ходові вогні (DRL)",
      ],
    },
    exterior: {
      label: "Зовнішній тюнінг (екстер'єр)",
      subcategories: [
        "Сплітери та дифузори",
        "Решітки радіатора",
        "Накладки на бампер та пороги",
      ],
    },
    exhaust: {
      label: "Вихлопні системи",
      subcategories: ["Кетбек та даунпайп системи", "Насадки на вихлоп"],
    },
  };

  const UNIVERSAL_CATEGORIES = {
    led_lamps: {
      label: "Універсальні LED-лампи",
      subcategories: [
        "Цоколь H1",
        "Цоколь H3",
        "Цоколь H4",
        "Цоколь H7",
        "Цоколь H8",
        "Цоколь H9",
        "Цоколь H11",
        "Цоколь H16",
        "Цоколь H19",
        "Цоколь HB3 / HB4",
      ],
    },
    interior: {
      label: "Салон та аксесуари",
      subcategories: [
        "Накладки на педалі",
        "Підсвітка салону",
        "Аксесуари та догляд",
      ],
    },
  };

  const ALL_CATEGORIES = { ...CAR_SPECIFIC_CATEGORIES, ...UNIVERSAL_CATEGORIES };

  const PRODUCTS = [
    {
      id: "k12-h7",
      title: "LED лампи серії K12 75W (H7)",
      category: "led_lamps",
      subcategory: "Цоколь H7",
      brand: "K12",
      universal: true,
      cars: [],
      sku: "6123",
      price: 2800,
      oldPrice: 3100,
      badge: "Хіт",
      image: "assets/products/led-h7.svg",
      description:
        "6400LM, 6000K, 12V, CAN BUS (<90%), гарантія 24 міс. Ціна за комплект.",
    },
    {
      id: "k12-h4",
      title: "LED лампи серії K12 75W (H4)",
      category: "led_lamps",
      subcategory: "Цоколь H4",
      brand: "K12",
      universal: true,
      cars: [],
      sku: "6116",
      price: 2990,
      oldPrice: null,
      badge: "Топ",
      image: "assets/products/led-h4.svg",
      description:
        "6400LM, 6000K, 12V, CAN BUS (<90%), гарантія 24 міс. Ціна за комплект.",
    },
    {
      id: "m65-pro-h7",
      title: "LED лампи серії M65 PRO 65W (H7)",
      category: "led_lamps",
      subcategory: "Цоколь H7",
      brand: "M65 PRO",
      universal: true,
      cars: [],
      sku: "6260",
      price: 2300,
      oldPrice: 2550,
      badge: "EMC фільтр",
      image: "assets/products/led-m65-h7.svg",
      description:
        "5500LM, 6000K, 12-30V, CAN BUS та EMC фільтр, гарантія 24 міс.",
    },
    {
      id: "ml45-h4",
      title: "LED Міні-лінзи ML45 45W (H4)",
      category: "lighting",
      subcategory: "Міні-лінзи та бі-лінзи",
      brand: "ML45",
      universal: true,
      cars: [],
      sku: "6918",
      price: 2200,
      oldPrice: null,
      badge: "СТГ",
      image: "assets/products/ml45-h4.svg",
      description:
        "3500LM, 6000K, чітка світлотіньова межа у рефлекторній фарі, 12 міс.",
    },
    {
      id: "exhaust-catback",
      title: "Спортивний вихлопний комплект",
      category: "exhaust",
      subcategory: "Кетбек та даунпайп системи",
      brand: "Tuning Plus Pro",
      universal: false,
      cars: [
        "Audi A4 B9 (2015–2024 рр.)",
        "Audi A5 (2016–2025 рр.)",
        "BMW 3 серія F30/F31 (2012–2019 рр.)",
      ],
      sku: "EX-104",
      price: 12500,
      oldPrice: 13800,
      badge: "-9%",
      image: "assets/products/exhaust-catback.svg",
      description:
        "Нержавіюча сталь, глибокий спортивний звук, комплект кріплень.",
    },
    {
      id: "front-splitter",
      title: "Сплітер переднього бампера",
      category: "exterior",
      subcategory: "Сплітери та дифузори",
      brand: "CarbonLab",
      universal: false,
      cars: [
        "Audi A4 B8 (2007–2015 рр.)",
        "Audi A6 C8 (2018–2025 рр.)",
      ],
      sku: "EXT-208",
      price: 3600,
      oldPrice: null,
      badge: "Новинка",
      image: "assets/products/front-splitter.svg",
      description:
        "Глянцевий чорний ABS-пластик, стійкий до подряпин та вологи.",
    },
    {
      id: "pedals-set",
      title: "Накладки на педалі (комплект)",
      category: "interior",
      subcategory: "Накладки на педалі",
      brand: "Tuning Plus Pro",
      universal: true,
      cars: [],
      sku: "INT-302",
      price: 1150,
      oldPrice: null,
      badge: null,
      image: "assets/products/pedals-set.svg",
      description:
        "Алюміній із гумовими вставками проти ковзання для МКПП / АКПП.",
    },
    {
      id: "interior-ambient",
      title: "LED-підсвітка салону Ambient",
      category: "interior",
      subcategory: "Підсвітка салону",
      brand: "Tuning Plus Pro",
      universal: true,
      cars: [],
      sku: "INT-415",
      price: 890,
      oldPrice: 1090,
      badge: "Новинка",
      image: "assets/products/interior-ambient.svg",
      description:
        "RGB-стрічка з пультом, 4 зони, живлення 12V, монтаж без втручання в електрику.",
    },
    {
      id: "drl-led",
      title: "Денні ходові вогні DRL Slim",
      category: "lighting",
      subcategory: "Денні ходові вогні (DRL)",
      brand: "K12",
      universal: true,
      cars: [],
      sku: "LGT-770",
      price: 1490,
      oldPrice: null,
      badge: "Хіт",
      image: "assets/products/drl-led.svg",
      description:
        "Універсальні DRL 2×12 LED, автоматичне вмикання, вологозахист IP67.",
    },
    {
      id: "exhaust-tip",
      title: "Насадка на вихлоп Sport",
      category: "exhaust",
      subcategory: "Насадки на вихлоп",
      brand: "Tuning Plus Pro",
      universal: true,
      cars: [],
      sku: "EX-220",
      price: 990,
      oldPrice: null,
      badge: null,
      image: "assets/products/exhaust-tip.svg",
      description:
        "Хромована насадка 63–89 мм, кріплення гвинтом, стійка до нагрівання.",
    },
    {
      id: "grille-sport",
      title: "Спортивна решітка радіатора",
      category: "exterior",
      subcategory: "Решітки радіатора",
      brand: "CarbonLab",
      universal: false,
      cars: [
        "BMW 3 серія G20/G21 (2018– рр.)",
        "Audi A4 B9 (2015–2024 рр.)",
      ],
      sku: "EXT-330",
      price: 4200,
      oldPrice: 4800,
      badge: "Топ",
      image: "assets/products/grille-sport.svg",
      description:
        "Глянцева чорна решітка з сіткою, повний комплект кріплень, сумісна з OEM-бампером.",
    },
    {
      id: "gs-g7pro-h1",
      title: "LED лампи Global Solution G7-PRO 15W (H1)",
      category: "led_lamps",
      subcategory: "Цоколь H1",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G7-PRO-H1",
      price: 1426,
      oldPrice: null,
      badge: "Хіт",
      image: "assets/products/gs-g7pro.svg",
      description:
        "12–24 В, 6000K, 15 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g7pro-h3",
      title: "LED лампи Global Solution G7-PRO 15W (H3)",
      category: "led_lamps",
      subcategory: "Цоколь H3",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G7-PRO-H3",
      price: 1426,
      oldPrice: null,
      badge: "Хіт",
      image: "assets/products/gs-g7pro.svg",
      description:
        "12–24 В, 6000K, 15 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g7pro-h7",
      title: "LED лампи Global Solution G7-PRO 15W (H7)",
      category: "led_lamps",
      subcategory: "Цоколь H7",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G7-PRO-H7",
      price: 1426,
      oldPrice: null,
      badge: "Хіт",
      image: "assets/products/gs-g7pro.svg",
      description:
        "12–24 В, 6000K, 15 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g7pro-h11",
      title: "LED лампи Global Solution G7-PRO 15W (H11)",
      category: "led_lamps",
      subcategory: "Цоколь H11",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G7-PRO-H11",
      price: 1426,
      oldPrice: null,
      badge: "Хіт",
      image: "assets/products/gs-g7pro.svg",
      description:
        "12–24 В, 6000K, 15 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g8-h1",
      title: "LED лампи Global Solution G8 15W (H1)",
      category: "led_lamps",
      subcategory: "Цоколь H1",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G8-H1",
      price: 1124,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g8.svg",
      description:
        "12–24 В, 6000K, 15 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g8-h4",
      title: "LED лампи Global Solution G8 15W (H4)",
      category: "led_lamps",
      subcategory: "Цоколь H4",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G8-H4",
      price: 1124,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g8.svg",
      description:
        "12–24 В, 6000K, 15 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g8-h7",
      title: "LED лампи Global Solution G8 15W (H7)",
      category: "led_lamps",
      subcategory: "Цоколь H7",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G8-H7",
      price: 1124,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g8.svg",
      description:
        "12–24 В, 6000K, 15 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g8-h8",
      title: "LED лампи Global Solution G8 15W (H8)",
      category: "led_lamps",
      subcategory: "Цоколь H8",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G8-H8",
      price: 1124,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g8.svg",
      description:
        "12–24 В, 6000K, 15 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g8-h9",
      title: "LED лампи Global Solution G8 15W (H9)",
      category: "led_lamps",
      subcategory: "Цоколь H9",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G8-H9",
      price: 1124,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g8.svg",
      description:
        "12–24 В, 6000K, 15 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g8-h11",
      title: "LED лампи Global Solution G8 15W (H11)",
      category: "led_lamps",
      subcategory: "Цоколь H11",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G8-H11",
      price: 1124,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g8.svg",
      description:
        "12–24 В, 6000K, 15 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g8-h16",
      title: "LED лампи Global Solution G8 15W (H16)",
      category: "led_lamps",
      subcategory: "Цоколь H16",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G8-H16",
      price: 1124,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g8.svg",
      description:
        "12–24 В, 6000K, 15 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g12-h1",
      title: "LED лампи Global Solution G12 30W (H1)",
      category: "led_lamps",
      subcategory: "Цоколь H1",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G12-H1",
      price: 1314,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g12.svg",
      description:
        "12–24 В, 6000K, 30 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g12-h3",
      title: "LED лампи Global Solution G12 30W (H3)",
      category: "led_lamps",
      subcategory: "Цоколь H3",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G12-H3",
      price: 1314,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g12.svg",
      description:
        "12–24 В, 6000K, 30 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g12-h4",
      title: "LED лампи Global Solution G12 30W (H4)",
      category: "led_lamps",
      subcategory: "Цоколь H4",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G12-H4",
      price: 1807,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g12.svg",
      description:
        "12–24 В, 6000K, 30 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g12-h7",
      title: "LED лампи Global Solution G12 30W (H7)",
      category: "led_lamps",
      subcategory: "Цоколь H7",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G12-H7",
      price: 1314,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g12.svg",
      description:
        "12–24 В, 6000K, 30 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g12-h8",
      title: "LED лампи Global Solution G12 30W (H8)",
      category: "led_lamps",
      subcategory: "Цоколь H8",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G12-H8",
      price: 1314,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g12.svg",
      description:
        "12–24 В, 6000K, 30 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g12-h9",
      title: "LED лампи Global Solution G12 30W (H9)",
      category: "led_lamps",
      subcategory: "Цоколь H9",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G12-H9",
      price: 1314,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g12.svg",
      description:
        "12–24 В, 6000K, 30 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g12-h11",
      title: "LED лампи Global Solution G12 30W (H11)",
      category: "led_lamps",
      subcategory: "Цоколь H11",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G12-H11",
      price: 1314,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g12.svg",
      description:
        "12–24 В, 6000K, 30 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g12-h16",
      title: "LED лампи Global Solution G12 30W (H16)",
      category: "led_lamps",
      subcategory: "Цоколь H16",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G12-H16",
      price: 1314,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g12.svg",
      description:
        "12–24 В, 6000K, 30 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g13-h1",
      title: "LED лампи Global Solution G13 32W (H1)",
      category: "led_lamps",
      subcategory: "Цоколь H1",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G13-H1",
      price: 1643,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g13.svg",
      description:
        "12–24 В, 6000K, 32 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g13-h3",
      title: "LED лампи Global Solution G13 32W (H3)",
      category: "led_lamps",
      subcategory: "Цоколь H3",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G13-H3",
      price: 1643,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g13.svg",
      description:
        "12–24 В, 6000K, 32 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g13-h4",
      title: "LED лампи Global Solution G13 32W (H4)",
      category: "led_lamps",
      subcategory: "Цоколь H4",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G13-H4",
      price: 2079,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g13.svg",
      description:
        "12–24 В, 6000K, 32 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g13-h7",
      title: "LED лампи Global Solution G13 32W (H7)",
      category: "led_lamps",
      subcategory: "Цоколь H7",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G13-H7",
      price: 1643,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g13.svg",
      description:
        "12–24 В, 6000K, 32 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g13-h8",
      title: "LED лампи Global Solution G13 32W (H8)",
      category: "led_lamps",
      subcategory: "Цоколь H8",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G13-H8",
      price: 1643,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g13.svg",
      description:
        "12–24 В, 6000K, 32 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g13-h9",
      title: "LED лампи Global Solution G13 32W (H9)",
      category: "led_lamps",
      subcategory: "Цоколь H9",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G13-H9",
      price: 1643,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g13.svg",
      description:
        "12–24 В, 6000K, 32 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g13-h11",
      title: "LED лампи Global Solution G13 32W (H11)",
      category: "led_lamps",
      subcategory: "Цоколь H11",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G13-H11",
      price: 1643,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g13.svg",
      description:
        "12–24 В, 6000K, 32 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g13-h16",
      title: "LED лампи Global Solution G13 32W (H16)",
      category: "led_lamps",
      subcategory: "Цоколь H16",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G13-H16",
      price: 1643,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g13.svg",
      description:
        "12–24 В, 6000K, 32 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g19-h1",
      title: "LED лампи Global Solution G19 55W (H1)",
      category: "led_lamps",
      subcategory: "Цоколь H1",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G19-H1",
      price: 2530,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g19.svg",
      description:
        "12–24 В, 6000K, 55 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g19-h4",
      title: "LED лампи Global Solution G19 55W (H4)",
      category: "led_lamps",
      subcategory: "Цоколь H4",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G19-H4",
      price: 2738,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g19.svg",
      description:
        "12–24 В, 6000K, 55 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g19-h7",
      title: "LED лампи Global Solution G19 55W (H7)",
      category: "led_lamps",
      subcategory: "Цоколь H7",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G19-H7",
      price: 2530,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g19.svg",
      description:
        "12–24 В, 6000K, 55 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g19-h11",
      title: "LED лампи Global Solution G19 55W (H11)",
      category: "led_lamps",
      subcategory: "Цоколь H11",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G19-H11",
      price: 2530,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g19.svg",
      description:
        "12–24 В, 6000K, 55 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g33-h1",
      title: "LED лампи Global Solution G33 20W (H1)",
      category: "led_lamps",
      subcategory: "Цоколь H1",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G33-H1",
      price: 1380,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g33.svg",
      description:
        "12–24 В, 6000K, 20 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g33-h3",
      title: "LED лампи Global Solution G33 20W (H3)",
      category: "led_lamps",
      subcategory: "Цоколь H3",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G33-H3",
      price: 1725,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g33.svg",
      description:
        "12–24 В, 6000K, 20 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g33-h4",
      title: "LED лампи Global Solution G33 20W (H4)",
      category: "led_lamps",
      subcategory: "Цоколь H4",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G33-H4",
      price: 1380,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g33.svg",
      description:
        "12–24 В, 6000K, 20 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g33-h7",
      title: "LED лампи Global Solution G33 20W (H7)",
      category: "led_lamps",
      subcategory: "Цоколь H7",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G33-H7",
      price: 1380,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g33.svg",
      description:
        "12–24 В, 6000K, 20 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g33-h11",
      title: "LED лампи Global Solution G33 20W (H11)",
      category: "led_lamps",
      subcategory: "Цоколь H11",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G33-H11",
      price: 1380,
      oldPrice: null,
      badge: null,
      image: "assets/products/gs-g33.svg",
      description:
        "12–24 В, 6000K, 20 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g65-h4",
      title: "LED лампи Global Solution G65 65W (H4)",
      category: "led_lamps",
      subcategory: "Цоколь H4",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G65-H4",
      price: 2742,
      oldPrice: null,
      badge: "Новинка",
      image: "assets/products/gs-g65.svg",
      description:
        "9–60 В, 6000K, 65 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g65-h7",
      title: "LED лампи Global Solution G65 65W (H7)",
      category: "led_lamps",
      subcategory: "Цоколь H7",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G65-H7",
      price: 2742,
      oldPrice: null,
      badge: "Новинка",
      image: "assets/products/gs-g65.svg",
      description:
        "9–60 В, 6000K, 65 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
    {
      id: "gs-g65-h19",
      title: "LED лампи Global Solution G65 65W (H19)",
      category: "led_lamps",
      subcategory: "Цоколь H19",
      brand: "Global Solution",
      universal: true,
      cars: [],
      sku: "GS-G65-H19",
      price: 3082,
      oldPrice: null,
      badge: "Новинка",
      image: "assets/products/gs-g65.svg",
      description:
        "9–60 В, 6000K, 65 Вт, ближнє/дальнє світло та протитуманки, гарантія 12 міс. Комплект (2 лампи).",
    },
  ];

  const FALLBACK_IMAGE =
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">' +
        '<rect width="600" height="400" fill="#e4e4e7"/>' +
        '<text x="300" y="205" font-family="Arial, sans-serif" font-size="30" fill="#71717a" text-anchor="middle">Тюнінг Плюс</text>' +
        "</svg>",
    );

  const moneyFormatter = new Intl.NumberFormat("uk-UA", {
    maximumFractionDigits: 0,
  });
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ============================================================
     Утиліти
     ============================================================ */

  const $ = (id) => document.getElementById(id);
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function normalize(value) {
    return String(value || "")
      .replace(/[\u2013\u2014\u2212]/g, "-")
      .replace(/\s+/g, " ")
      .toLowerCase()
      .trim();
  }

  function formatPrice(value) {
    const number = Number(value);
    return Number.isFinite(number) && number > 0
      ? moneyFormatter.format(number) + " грн"
      : "Ціну уточнюйте";
  }

  function readJSON(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (error) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      /* приватний режим або переповнене сховище — просто ігноруємо */
    }
  }

  function debounce(fn, wait) {
    let timer = 0;
    return function () {
      const args = arguments;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => fn.apply(null, args), wait);
    };
  }

  function smoothScrollTo(element) {
    if (!element) return;
    element.scrollIntoView({
      behavior: reduceMotion.matches ? "auto" : "smooth",
      block: "start",
    });
  }

  function createSvgHeart() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute(
      "d",
      "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z",
    );
    svg.appendChild(path);
    return svg;
  }

  /* ============================================================
     Стан
     ============================================================ */

  const state = {
    make: "",
    model: "",
    carSearch: "",
    category: "all",
    subcategory: "",
    catSearch: "",
    badge: "",
    brand: "",
    search: "",
    sort: "default",
  };

  let cart = [];
  let favorites = [];
  let currentModalProduct = null;

  /* ============================================================
     DOM
     ============================================================ */

  const el = {
    productGrid: $("productGrid"),
    topProductsGrid: $("topProductsGrid"),
    newProductsGrid: $("newProductsGrid"),
    productsHeading: $("productsHeading"),
    resultInfo: $("resultInfo"),
    emptyState: $("emptyState"),
    sortSelect: $("sortSelect"),

    searchForm: $("searchForm"),
    searchInput: $("searchInput"),

    guidedForm: $("guidedSearchForm"),
    carTrigger: $("carPickerTrigger"),
    carLabel: $("carPickerLabel"),
    carClear: $("clearCarBtn"),
    carDropdown: $("carPickerDropdown"),
    carInput: $("carFilterInput"),
    carBody: $("carDrillBody"),

    catTrigger: $("catPickerTrigger"),
    catLabel: $("catPickerLabel"),
    catDropdown: $("catPickerDropdown"),
    catInput: $("catFilterInput"),
    catBody: $("catTreeList"),
    catAllBtn: $("pickAllCategoriesBtn"),
    catContext: $("catCarContextName"),

    resetAllBtn: $("resetAllSearchBtn"),
    draftSummary: $("draftSummaryText"),

    brandSelect: $("resultBrandSelect"),
    brandChips: $("resultBrandChips"),
    otherBrandsPanel: $("otherBrandsPanel"),
    otherBrandChips: $("otherBrandChips"),
    toggleOtherBrands: $("toggleOtherBrandsBtn"),
    activeBrandLabel: $("activeBrandLabel"),

    cartItems: $("cartItems"),
    cartTotal: $("cartTotal"),
    cartCount: $("cartCount"),
    cartBubble: $("cartBubble"),
    cartPanel: $("cartPanel"),
    favPanel: $("favPanel"),
    favItems: $("favItems"),
    favCount: $("favCount"),
    favBubble: $("favBubble"),
    openCart: $("openCart"),
    headerCart: $("headerCart"),
    openFav: $("openFav"),
    headerFav: $("headerFav"),
    checkoutBtn: $("checkoutBtn"),
    checkoutModal: $("checkoutModal"),
    checkoutForm: $("checkoutForm"),
    formMessage: $("formMessage"),
    backdrop: $("backdrop"),

    productModal: $("productModal"),
    closeProductModal: $("closeProductModal"),
    modalImage: $("modalProductImg"),
    modalCat: $("modalProductCat"),
    modalTitle: $("modalProductTitle"),
    modalFitment: $("modalProductFitment"),
    modalPrice: $("modalProductPrice"),
    modalDesc: $("modalProductDesc"),
    modalAddCart: $("modalAddCart"),

    lightbox: $("imageLightbox"),
    closeLightbox: $("closeLightbox"),
    lightboxImage: $("lightboxImg"),

    menuToggle: $("menuToggle"),
    mainNav: $("mainNav"),

    quickContact: $("quickContact"),
    quickContactToggle: $("quickContactToggle"),
  };

  /* ============================================================
     Фільтрація
     ============================================================ */

  function categoryLabel(key) {
    return (ALL_CATEGORIES[key] && ALL_CATEGORIES[key].label) || "";
  }

  function productHaystack(product) {
    return normalize(
      [
        product.title,
        product.sku,
        product.brand,
        product.description,
        product.subcategory,
        categoryLabel(product.category),
        (product.cars || []).join(" "),
        product.badge,
      ].join(" "),
    );
  }

  function matchesCar(product) {
    if (!state.make && !state.model) return true;
    if (product.universal) return true;

    const cars = Array.isArray(product.cars) ? product.cars : [];
    if (!cars.length) return false;

    if (state.model) {
      const target = normalize(state.model);
      return cars.some((car) => normalize(car) === target);
    }

    const targetMake = normalize(state.make);
    const makeModels = new Set(
      (CAR_MODELS_BY_MAKE[state.make] || []).map((model) => normalize(model)),
    );

    return cars.some((car) => {
      const value = normalize(car);
      return value.startsWith(targetMake + " ") || makeModels.has(value);
    });
  }

  function baseFiltered(ignoreBrand) {
    const query = normalize(state.search);

    return PRODUCTS.filter((product) => {
      if (state.category !== "all" && product.category !== state.category) {
        return false;
      }
      if (state.subcategory && product.subcategory !== state.subcategory) {
        return false;
      }
      if (state.badge && product.badge !== state.badge) return false;
      if (!ignoreBrand && state.brand && product.brand !== state.brand) {
        return false;
      }
      if (!matchesCar(product)) return false;
      if (query && !productHaystack(product).includes(query)) return false;
      return true;
    });
  }

  function sortProducts(items) {
    const copy = items.slice();
    if (state.sort === "price-asc") {
      copy.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (state.sort === "price-desc") {
      copy.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (state.sort === "title-asc") {
      copy.sort((a, b) => String(a.title).localeCompare(String(b.title), "uk"));
    }
    return copy;
  }

  /* ============================================================
     Рендер каталогу
     ============================================================ */

  function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.id = product.id;

    if (product.badge) {
      const badge = document.createElement("span");
      badge.className = "product-card__badge";
      badge.textContent = product.badge;
      card.appendChild(badge);
    }

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.className = "favorite-btn";
    favBtn.dataset.favId = product.id;
    const isFav = favorites.includes(product.id);
    favBtn.classList.toggle("active", isFav);
    favBtn.setAttribute("aria-pressed", String(isFav));
    favBtn.setAttribute(
      "aria-label",
      isFav ? "Прибрати з обраного" : "Додати в обране",
    );
    favBtn.appendChild(createSvgHeart());
    favBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleFavorite(product.id);
    });
    card.appendChild(favBtn);

    const imgWrap = document.createElement("div");
    imgWrap.className = "product-card__img-wrap";

    const img = document.createElement("img");
    img.className = "product-card__image";
    img.src = product.image || FALLBACK_IMAGE;
    img.alt = product.title;
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "1";
      img.src = FALLBACK_IMAGE;
    });
    imgWrap.appendChild(img);

    const body = document.createElement("div");
    body.className = "product-card__body";

    const title = document.createElement("h3");
    title.className = "product-card__title";
    title.textContent = product.title;

    const desc = document.createElement("p");
    desc.className = "product-card__desc";
    desc.textContent = product.description || "";

    const footer = document.createElement("div");
    footer.className = "product-card__footer";

    const priceBox = document.createElement("div");
    priceBox.className = "product-card__price-box";

    const price = document.createElement("span");
    price.className = "product-card__price";
    price.textContent = formatPrice(product.price);
    priceBox.appendChild(price);

    if (product.oldPrice && Number(product.oldPrice) > Number(product.price)) {
      const oldPrice = document.createElement("span");
      oldPrice.className = "product-card__old-price";
      oldPrice.textContent = formatPrice(product.oldPrice);
      priceBox.appendChild(oldPrice);
    }

    const actions = document.createElement("div");
    actions.className = "product-card__actions";

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "product-card__btn product-card__btn--ghost";
    detailsBtn.textContent = "Деталі";
    detailsBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      openProductModal(product);
    });

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "add-cart";
    addBtn.textContent = "В кошик";
    addBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      addToCart(product, true);
    });

    actions.append(detailsBtn, addBtn);
    footer.append(priceBox, actions);
    body.append(title, desc, footer);
    card.append(imgWrap, body);

    card.addEventListener("click", (event) => {
      if (event.target.closest("button")) return;
      openProductModal(product);
    });

    return card;
  }

  function renderProducts(container, items) {
    if (!container) return;
    container.replaceChildren();
    const fragment = document.createDocumentFragment();
    items.forEach((product) => fragment.appendChild(createProductCard(product)));
    container.appendChild(fragment);
  }

  function updateHeading(count) {
    if (!el.productsHeading) return;

    let heading = "Популярні товари";
    if (state.model) {
      heading = "Товари для " + state.model;
    } else if (state.make) {
      heading = "Товари для марки " + state.make;
    } else if (state.subcategory) {
      heading = state.subcategory;
    } else if (state.category !== "all" && categoryLabel(state.category)) {
      heading = categoryLabel(state.category);
    } else if (state.badge) {
      heading = state.badge === "Новинка" ? "Новинки" : "Добірка: " + state.badge;
    } else if (state.search.trim()) {
      heading = "Пошук: «" + state.search.trim() + "»";
    }
    el.productsHeading.textContent = heading;

    if (el.resultInfo) {
      el.resultInfo.textContent =
        "Знайдено: " +
        count +
        (state.brand ? " • " + state.brand : "");
    }
  }

  function updateSummaryText() {
    if (!el.draftSummary) return;
    const parts = [];

    if (state.model) parts.push("Авто: " + state.model);
    else if (state.make) parts.push("Марка: " + state.make);

    if (state.subcategory) {
      parts.push("Підкатегорія: " + state.subcategory);
    } else if (state.category !== "all" && categoryLabel(state.category)) {
      parts.push("Категорія: " + categoryLabel(state.category));
    }
    if (state.badge) parts.push("Добірка: " + state.badge);
    if (state.brand) parts.push("Бренд: " + state.brand);
    if (state.search.trim()) parts.push("Пошук: «" + state.search.trim() + "»");

    el.draftSummary.textContent = parts.length
      ? parts.join(" • ")
      : "Оберіть марку та модель або натисніть «Показати товари».";
  }

  function updateCarContext() {
    if (!el.catContext) return;
    el.catContext.textContent = state.model
      ? state.model
      : state.make
        ? "Марка: " + state.make
        : "Усі авто / універсально";
  }

  function renderCatalog() {
    if (!el.productGrid) return;

    const pool = baseFiltered(true);
    const brandsInPool = new Set(pool.map((product) => product.brand));

    if (state.brand && !brandsInPool.has(state.brand)) {
      state.brand = "";
    }

    const items = sortProducts(
      pool.filter((product) => !state.brand || product.brand === state.brand),
    );

    updateHeading(items.length);
    updateSummaryText();
    updateCarContext();
    renderBrandControls(pool);

    if (el.emptyState) el.emptyState.hidden = items.length > 0;
    renderProducts(el.productGrid, items);
  }

  function renderShowcases() {
    if (el.topProductsGrid) {
      const topItems = PRODUCTS.filter((product) =>
        ["Хіт", "Топ", "-9%", "СТГ"].includes(product.badge),
      ).slice(0, 4);
      renderProducts(el.topProductsGrid, topItems);
    }

    if (el.newProductsGrid) {
      const newItems = PRODUCTS.filter((product) =>
        ["Новинка", "EMC фільтр"].includes(product.badge),
      ).slice(0, 4);
      renderProducts(el.newProductsGrid, newItems);
    }
  }

  /* ============================================================
     Бренди
     ============================================================ */

  function createBrandChip(label, value, count, active, other) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "brand-chip" + (active ? " active" : "");
    if (other) chip.classList.add("muted-brand");
    chip.dataset.brand = value;
    chip.setAttribute("aria-pressed", String(active));
    chip.textContent = label;
    if (count != null) {
      const badge = document.createElement("b");
      badge.textContent = count;
      chip.appendChild(badge);
    }
    return chip;
  }

  function renderBrandControls(pool) {
    if (!el.brandChips || !el.brandSelect) return;

    const counts = new Map();
    pool.forEach((product) => {
      counts.set(product.brand, (counts.get(product.brand) || 0) + 1);
    });

    const brands = Array.from(counts.keys()).sort((a, b) =>
      a.localeCompare(b, "uk"),
    );

    el.brandSelect.replaceChildren();
    const allOption = document.createElement("option");
    allOption.value = "";
    allOption.textContent = "Усі фірми";
    el.brandSelect.appendChild(allOption);
    brands.forEach((brand) => {
      const option = document.createElement("option");
      option.value = brand;
      option.textContent = brand + " (" + counts.get(brand) + ")";
      el.brandSelect.appendChild(option);
    });
    el.brandSelect.value = state.brand;

    el.brandChips.replaceChildren();
    el.brandChips.appendChild(
      createBrandChip("Усі фірми", "", pool.length, state.brand === "", false),
    );
    brands.forEach((brand) => {
      el.brandChips.appendChild(
        createBrandChip(
          brand,
          brand,
          counts.get(brand),
          state.brand === brand,
          false,
        ),
      );
    });

    if (el.activeBrandLabel) {
      el.activeBrandLabel.textContent = state.brand || "Усі фірми";
    }

    if (el.otherBrandsPanel && el.otherBrandChips) {
      const allBrands = Array.from(
        new Set(PRODUCTS.map((product) => product.brand)),
      )
        .filter((brand) => !counts.has(brand))
        .sort((a, b) => a.localeCompare(b, "uk"));

      el.otherBrandChips.replaceChildren();
      allBrands.forEach((brand) => {
        const total = PRODUCTS.filter(
          (product) => product.brand === brand,
        ).length;
        el.otherBrandChips.appendChild(
          createBrandChip(brand, brand, total, false, true),
        );
      });

      if (el.toggleOtherBrands) {
        el.toggleOtherBrands.disabled = allBrands.length === 0;
        if (allBrands.length === 0) {
          el.otherBrandsPanel.hidden = true;
          el.toggleOtherBrands.setAttribute("aria-expanded", "false");
          el.toggleOtherBrands.classList.remove("active");
        }
      }
    }
  }

  /* ============================================================
     Модальне вікно товару та лайтбокс
     ============================================================ */

  function openProductModal(product) {
    if (!el.productModal || !product) return;
    currentModalProduct = product;

    if (el.modalImage) {
      delete el.modalImage.dataset.fallbackApplied;
      el.modalImage.src = product.image || FALLBACK_IMAGE;
      el.modalImage.alt = product.title;
    }
    if (el.modalCat) {
      const category = categoryLabel(product.category);
      el.modalCat.textContent = [category, product.subcategory]
        .filter(Boolean)
        .join(" • ");
    }
    if (el.modalTitle) el.modalTitle.textContent = product.title;
    if (el.modalFitment) {
      el.modalFitment.textContent =
        product.universal || !product.cars || !product.cars.length
          ? "Універсальне рішення — підходить для більшості авто."
          : "Сумісність: " + product.cars.join("; ");
    }
    if (el.modalPrice) {
      const current = formatPrice(product.price);
      const old =
        product.oldPrice && Number(product.oldPrice) > Number(product.price)
          ? ' <span class="product-modal-old">' + formatPrice(product.oldPrice) + "</span>"
          : "";
      el.modalPrice.innerHTML = current + old;
    }
    if (el.modalDesc) el.modalDesc.textContent = product.description || "";
    if (el.modalAddCart) {
      el.modalAddCart.textContent = "Додати в кошик • " + formatPrice(product.price);
    }

    el.productModal.classList.add("open");
    el.productModal.setAttribute("aria-hidden", "false");
    syncBodyLock();
    if (el.closeProductModal) el.closeProductModal.focus({ preventScroll: true });
  }

  function closeProductModal() {
    if (!el.productModal) return;
    el.productModal.classList.remove("open");
    el.productModal.setAttribute("aria-hidden", "true");
    currentModalProduct = null;
    syncBodyLock();
  }

  function openLightbox(src, alt) {
    if (!el.lightbox || !el.lightboxImage) return;
    el.lightboxImage.src = src || FALLBACK_IMAGE;
    el.lightboxImage.alt = alt || "";
    el.lightbox.classList.add("open");
    el.lightbox.setAttribute("aria-hidden", "false");
    syncBodyLock();
    if (el.closeLightbox) el.closeLightbox.focus({ preventScroll: true });
  }

  function closeLightbox() {
    if (!el.lightbox) return;
    el.lightbox.classList.remove("open");
    el.lightbox.setAttribute("aria-hidden", "true");
    syncBodyLock();
  }

  /* ============================================================
     Кошик
     ============================================================ */

  function loadCart() {
    const stored = readJSON(CART_KEY, []);
    if (!Array.isArray(stored)) {
      cart = [];
      return;
    }
    cart = stored
      .filter((item) => item && item.id && Number(item.price) >= 0)
      .map((item) => ({
        id: String(item.id),
        title: String(item.title || "Товар"),
        price: Number(item.price) || 0,
        image: String(item.image || FALLBACK_IMAGE),
        sku: String(item.sku || ""),
        qty: clamp(Number.parseInt(item.qty, 10) || 1, 1, MAX_QTY),
      }));
  }

  function saveCart() {
    writeJSON(CART_KEY, cart);
  }

  function cartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function cartTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function addToCart(product, openAfter) {
    if (!product) return;
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.qty = clamp(existing.qty + 1, 1, MAX_QTY);
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: Number(product.price) || 0,
        image: product.image || FALLBACK_IMAGE,
        sku: product.sku || "",
        qty: 1,
      });
    }

    saveCart();
    updateCartUI();
    showToast("Додано в кошик: " + product.title);
    if (openAfter) openPanel(el.cartPanel);
  }

  function changeCartQty(id, delta) {
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;

    item.qty = clamp(item.qty + delta, 0, MAX_QTY);
    if (item.qty === 0) {
      cart = cart.filter((entry) => entry.id !== id);
    }

    saveCart();
    updateCartUI();
  }

  function removeFromCart(id) {
    cart = cart.filter((entry) => entry.id !== id);
    saveCart();
    updateCartUI();
  }

  function createCartRow(item) {
    const row = document.createElement("div");
    row.className = "cart-row";

    const img = document.createElement("img");
    img.src = item.image || FALLBACK_IMAGE;
    img.alt = item.title;
    img.addEventListener("error", () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "1";
      img.src = FALLBACK_IMAGE;
    });

    const info = document.createElement("div");
    info.className = "cart-row-info";

    const title = document.createElement("div");
    title.className = "cart-row-title";
    title.textContent = item.title;

    const price = document.createElement("div");
    price.className = "cart-row-price";
    price.textContent = formatPrice(item.price * item.qty);

    const controls = document.createElement("div");
    controls.className = "qty-controls";

    const minus = document.createElement("button");
    minus.type = "button";
    minus.className = "qty-btn";
    minus.textContent = "−";
    minus.setAttribute("aria-label", "Зменшити кількість");
    minus.addEventListener("click", () => changeCartQty(item.id, -1));

    const qty = document.createElement("span");
    qty.className = "qty-value";
    qty.textContent = item.qty;

    const plus = document.createElement("button");
    plus.type = "button";
    plus.className = "qty-btn";
    plus.textContent = "+";
    plus.setAttribute("aria-label", "Збільшити кількість");
    plus.addEventListener("click", () => changeCartQty(item.id, 1));

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-btn";
    remove.textContent = "Видалити";
    remove.addEventListener("click", () => removeFromCart(item.id));

    controls.append(minus, qty, plus, remove);
    info.append(title, price, controls);
    row.append(img, info);
    return row;
  }

  function updateCartUI() {
    const count = cartCount();

    if (el.cartCount) el.cartCount.textContent = count;
    if (el.cartBubble) el.cartBubble.textContent = count;
    if (el.cartTotal) el.cartTotal.textContent = formatPrice(cartTotal());
    if (el.checkoutBtn) el.checkoutBtn.disabled = cart.length === 0;

    if (!el.cartItems) return;
    el.cartItems.replaceChildren();

    if (cart.length === 0) {
      const empty = document.createElement("p");
      empty.className = "panel-empty";
      empty.textContent = "Кошик порожній. Додайте товар із каталогу.";
      el.cartItems.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    cart.forEach((item) => fragment.appendChild(createCartRow(item)));
    el.cartItems.appendChild(fragment);
  }

  /* ============================================================
     Обране
     ============================================================ */

  function loadFavorites() {
    const stored = readJSON(FAV_KEY, []);
    const validIds = new Set(PRODUCTS.map((product) => product.id));
    favorites = Array.isArray(stored)
      ? stored.map(String).filter((id) => validIds.has(id))
      : [];
  }

  function saveFavorites() {
    writeJSON(FAV_KEY, favorites);
  }

  function toggleFavorite(id) {
    const index = favorites.indexOf(id);
    if (index >= 0) {
      favorites.splice(index, 1);
      showToast("Видалено з обраного");
    } else {
      favorites.push(id);
      showToast("Додано в обране");
    }
    saveFavorites();
    renderFavoritesUI();
  }

  function renderFavoritesUI() {
    if (el.favCount) el.favCount.textContent = favorites.length;
    if (el.favBubble) {
      el.favBubble.textContent = favorites.length;
      el.favBubble.hidden = favorites.length === 0;
    }

    if (!el.favItems) return;
    el.favItems.replaceChildren();

    if (favorites.length === 0) {
      const empty = document.createElement("p");
      empty.className = "panel-empty";
      empty.textContent =
        "Обране порожнє. Натисніть на сердечко біля товару, щоб зберегти його.";
      el.favItems.appendChild(empty);
      syncFavoriteButtons();
      return;
    }

    const fragment = document.createDocumentFragment();
    favorites.forEach((id) => {
      const product = PRODUCTS.find((entry) => entry.id === id);
      if (!product) return;

      const row = document.createElement("div");
      row.className = "cart-row";

      const img = document.createElement("img");
      img.src = product.image || FALLBACK_IMAGE;
      img.alt = product.title;
      img.addEventListener("error", () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = "1";
        img.src = FALLBACK_IMAGE;
      });

      const info = document.createElement("div");
      info.className = "cart-row-info";

      const title = document.createElement("div");
      title.className = "cart-row-title";
      title.textContent = product.title;

      const price = document.createElement("div");
      price.className = "cart-row-price";
      price.textContent = formatPrice(product.price);

      const controls = document.createElement("div");
      controls.className = "qty-controls";

      const add = document.createElement("button");
      add.type = "button";
      add.className = "qty-btn qty-btn--wide";
      add.textContent = "В кошик";
      add.addEventListener("click", () => addToCart(product, true));

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "remove-btn";
      remove.textContent = "Прибрати";
      remove.addEventListener("click", () => toggleFavorite(product.id));

      controls.append(add, remove);
      info.append(title, price, controls);
      row.append(img, info);
      fragment.appendChild(row);
    });

    el.favItems.appendChild(fragment);
    syncFavoriteButtons();
  }

  function syncFavoriteButtons() {
    document.querySelectorAll("[data-fav-id]").forEach((button) => {
      const active = favorites.includes(button.dataset.favId);
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
      button.setAttribute(
        "aria-label",
        active ? "Прибрати з обраного" : "Додати в обране",
      );
    });
  }

  /* ============================================================
     Панелі, модальні вікна, блокування скролу
     ============================================================ */

  function syncBodyLock() {
    const overlays = [
      el.cartPanel,
      el.favPanel,
      el.checkoutModal,
      el.productModal,
      el.lightbox,
    ];
    const anyOpen = overlays.some(
      (overlay) => overlay && overlay.classList.contains("open"),
    );
    document.body.classList.toggle("lock", anyOpen);
  }

  function syncBackdrop() {
    if (!el.backdrop) return;
    const anyOpen =
      (el.cartPanel && el.cartPanel.classList.contains("open")) ||
      (el.favPanel && el.favPanel.classList.contains("open")) ||
      (el.checkoutModal && el.checkoutModal.classList.contains("open"));
    el.backdrop.classList.toggle("open", Boolean(anyOpen));
  }

  function openPanel(panel) {
    if (!panel) return;
    closePanels();
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    syncBackdrop();
    syncBodyLock();
    const closeButton = panel.querySelector("[data-close]");
    if (closeButton) closeButton.focus({ preventScroll: true });
  }

  function closePanels() {
    [el.cartPanel, el.favPanel].forEach((panel) => {
      if (!panel) return;
      panel.classList.remove("open");
      panel.setAttribute("aria-hidden", "true");
    });
    syncBackdrop();
    syncBodyLock();
  }

  function openCheckout() {
    if (!el.checkoutModal) return;
    if (cart.length === 0) {
      showToast("Спочатку додайте товар у кошик");
      return;
    }
    closePanels();
    if (el.formMessage) el.formMessage.hidden = true;
    el.checkoutModal.classList.add("open");
    el.checkoutModal.setAttribute("aria-hidden", "false");
    syncBackdrop();
    syncBodyLock();
    const nameInput = el.checkoutForm && el.checkoutForm.querySelector('[name="name"]');
    if (nameInput) nameInput.focus({ preventScroll: true });
  }

  function closeCheckout() {
    if (!el.checkoutModal) return;
    el.checkoutModal.classList.remove("open");
    el.checkoutModal.setAttribute("aria-hidden", "true");
    syncBackdrop();
    syncBodyLock();
  }

  /* ============================================================
     Сповіщення
     ============================================================ */

  let toastTimer = 0;
  let toastElement = null;

  function showToast(message) {
    if (!toastElement) {
      toastElement = document.createElement("div");
      toastElement.className = "tp-toast";
      toastElement.setAttribute("role", "status");
      toastElement.setAttribute("aria-live", "polite");
      document.body.appendChild(toastElement);
    }

    toastElement.textContent = message;
    toastElement.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastElement.classList.remove("show");
    }, 2600);
  }

  /* ============================================================
     Вибір авто
     ============================================================ */

  function setDropdown(trigger, dropdown, open) {
    if (!dropdown) return;
    dropdown.style.display = open ? "block" : "none";
    dropdown.classList.toggle("open", open);
    if (trigger) trigger.setAttribute("aria-expanded", String(open));
  }

  function closeAllDropdowns() {
    setDropdown(el.carTrigger, el.carDropdown, false);
    setDropdown(el.catTrigger, el.catDropdown, false);
  }

  function makeOptionButton(label, onClick, className, isActive) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className || "picker-option-btn";
    button.textContent = label;
    if (isActive) button.classList.add("active");
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      onClick();
    });
    return button;
  }

  function renderCarList() {
    if (!el.carBody) return;
    el.carBody.replaceChildren();

    const query = normalize(state.carSearch);
    const makes = Object.keys(CAR_MODELS_BY_MAKE).sort((a, b) =>
      a.localeCompare(b, "uk"),
    );

    if (!makes.length) {
      const empty = document.createElement("p");
      empty.className = "picker-empty";
      empty.textContent = "Довідник марок тимчасово недоступний.";
      el.carBody.appendChild(empty);
      return;
    }

    if (state.make && !query) {
      const back = makeOptionButton(
        "← Усі марки",
        () => {
          state.make = "";
          state.model = "";
          state.carSearch = "";
          if (el.carInput) el.carInput.value = "";
          if (el.carLabel) el.carLabel.textContent = "Оберіть марку або модель";
          updateCarContext();
          renderCarList();
          renderCatalog();
        },
        "picker-back-btn",
      );
      el.carBody.appendChild(back);

      const models = CAR_MODELS_BY_MAKE[state.make] || [];
      models.forEach((model) => {
        el.carBody.appendChild(
          makeOptionButton(
            model,
            () => {
              state.model = model;
              state.carSearch = "";
              if (el.carInput) el.carInput.value = "";
              if (el.carLabel) el.carLabel.textContent = model;
              closeAllDropdowns();
              updateCarContext();
              renderCatalog();
            },
            "picker-option-btn",
            state.model === model,
          ),
        );
      });
      return;
    }

    if (query) {
      const matches = [];

      makes.forEach((make) => {
        if (normalize(make).includes(query)) {
          matches.push({ type: "make", make: make, label: make + " (усі моделі)" });
        }
        (CAR_MODELS_BY_MAKE[make] || []).forEach((model) => {
          if (normalize(model).includes(query)) {
            matches.push({ type: "model", make: make, model: model, label: model });
          }
        });
      });

      if (!matches.length) {
        const empty = document.createElement("p");
        empty.className = "picker-empty";
        empty.textContent = "Нічого не знайдено. Спробуйте інший запит.";
        el.carBody.appendChild(empty);
        return;
      }

      matches.slice(0, MAX_VISIBLE_MATCHES).forEach((match) => {
        el.carBody.appendChild(
          makeOptionButton(match.label, () => {
            state.make = match.make;
            state.model = match.type === "model" ? match.model : "";
            state.carSearch = "";
            if (el.carInput) el.carInput.value = "";
            if (el.carLabel) {
              el.carLabel.textContent = state.model || state.make;
            }
            updateCarContext();
            if (match.type === "make") {
              renderCarList();
              renderCatalog();
            } else {
              closeAllDropdowns();
              renderCatalog();
            }
          }),
        );
      });
      return;
    }

    makes.forEach((make) => {
      const count = (CAR_MODELS_BY_MAKE[make] || []).length;
      el.carBody.appendChild(
        makeOptionButton(
          make + " (" + count + ")",
          () => {
            state.make = make;
            state.model = "";
            state.carSearch = "";
            if (el.carInput) el.carInput.value = "";
            if (el.carLabel) el.carLabel.textContent = make;
            updateCarContext();
            renderCarList();
            renderCatalog();
          },
          "picker-option-btn",
          state.make === make && !state.model,
        ),
      );
    });
  }

  /* ============================================================
     Вибір категорії
     ============================================================ */

  function renderCatList() {
    if (!el.catBody) return;
    el.catBody.replaceChildren();

    const query = normalize(state.catSearch);
    let visible = 0;

    Object.entries(ALL_CATEGORIES).forEach(([key, category]) => {
      const subcategories = Array.isArray(category.subcategories)
        ? category.subcategories
        : [];
      const categoryMatches = normalize(category.label).includes(query);
      const matchingSubs = query
        ? subcategories.filter((sub) => normalize(sub).includes(query))
        : subcategories;

      if (!categoryMatches && matchingSubs.length === 0) return;
      visible += 1;

      const row = document.createElement("div");
      row.className = "cat-tree-row";

      const catButton = document.createElement("button");
      catButton.type = "button";
      catButton.className = "cat-tree-cat";
      catButton.textContent = category.label;
      const isActiveCat =
        state.category === key && !state.subcategory;
      catButton.classList.toggle("active", isActiveCat);
      catButton.addEventListener("click", (event) => {
        event.stopPropagation();
        applyCategory(key, "");
      });
      row.appendChild(catButton);
      el.catBody.appendChild(row);

      const subsBox = document.createElement("div");
      subsBox.className = "cat-tree-subs";
      matchingSubs.forEach((sub) => {
        const subButton = document.createElement("button");
        subButton.type = "button";
        subButton.className = "cat-tree-sub";
        subButton.textContent = sub;
        const isActiveSub =
          state.category === key && state.subcategory === sub;
        subButton.classList.toggle("active", isActiveSub);
        subButton.addEventListener("click", (event) => {
          event.stopPropagation();
          applyCategory(key, sub);
        });
        subsBox.appendChild(subButton);
      });
      el.catBody.appendChild(subsBox);
    });

    if (!visible) {
      const empty = document.createElement("p");
      empty.className = "picker-empty";
      empty.textContent = "Категорій не знайдено.";
      el.catBody.appendChild(empty);
    }
  }

  function updateCategoryLabel() {
    if (!el.catLabel) return;
    const category = ALL_CATEGORIES[state.category];
    el.catLabel.textContent = category
      ? state.subcategory
        ? category.label + " — " + state.subcategory
        : category.label
      : "Категорія та підкатегорія";
  }

  function applyCategory(categoryKey, subcategory) {
    state.category = categoryKey || "all";
    state.subcategory = subcategory || "";
    updateCategoryLabel();
    closeAllDropdowns();
    renderCatalog();
  }

  /* ============================================================
     Скидання та швидкі дії
     ============================================================ */

  function resetAllFilters() {
    state.make = "";
    state.model = "";
    state.carSearch = "";
    state.category = "all";
    state.subcategory = "";
    state.catSearch = "";
    state.badge = "";
    state.brand = "";
    state.search = "";
    state.sort = "default";

    if (el.carLabel) el.carLabel.textContent = "Оберіть марку або модель";
    if (el.catLabel) el.catLabel.textContent = "Категорія та підкатегорія";
    if (el.carInput) el.carInput.value = "";
    if (el.catInput) el.catInput.value = "";
    if (el.searchInput) el.searchInput.value = "";
    if (el.sortSelect) el.sortSelect.value = "default";
    if (el.brandSelect) el.brandSelect.value = "";

    closeAllDropdowns();
    updateCarContext();
    renderCatalog();
  }

  function scrollToProducts() {
    smoothScrollTo(document.getElementById("products"));
  }

  function handleQuickAction(button) {
    if (!button) return false;

    if (button.hasAttribute("data-reset-all") || button.hasAttribute("data-quick-all")) {
      resetAllFilters();
      scrollToProducts();
      return true;
    }

    if (button.dataset.quickCat) {
      state.category = button.dataset.quickCat;
      state.subcategory = button.dataset.quickSub || "";
      state.badge = "";
      state.search = "";
      if (el.searchInput) el.searchInput.value = "";
      updateCategoryLabel();
      renderCatalog();
      scrollToProducts();
      return true;
    }

    if (button.dataset.quickBadge) {
      state.category = "all";
      state.subcategory = "";
      state.badge = button.dataset.quickBadge;
      state.search = "";
      if (el.searchInput) el.searchInput.value = "";
      updateCategoryLabel();
      renderCatalog();
      scrollToProducts();
      return true;
    }

    if (button.dataset.quickQuery != null) {
      state.search = button.dataset.quickQuery;
      state.category = "all";
      state.subcategory = "";
      state.badge = "";
      state.brand = "";
      if (el.searchInput) el.searchInput.value = state.search;
      updateCategoryLabel();
      renderCatalog();
      scrollToProducts();
      return true;
    }

    return false;
  }

  /* ============================================================
     Відправлення замовлення
     ============================================================ */

  function showFormMessage(text, isError) {
    if (!el.formMessage) return;
    el.formMessage.hidden = false;
    el.formMessage.textContent = text;
    el.formMessage.classList.toggle("is-error", Boolean(isError));
  }

  async function postOrder(payload) {
    if (window.location.protocol === "file:") {
      throw new Error(
        "Сайт відкрито як файл. Запустіть локальний сервер (OpenServer, XAMPP або php -S localhost:8000), щоб надсилати заявки.",
      );
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(ORDER_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const text = await response.text();
      let data = null;
      try {
        data = text ? JSON.parse(text) : null;
      } catch (error) {
        data = null;
      }

      if (!response.ok || !data || data.ok !== true) {
        const reason =
          (data && data.error) || "Помилка надсилання (" + response.status + ")";
        throw new Error(reason);
      }

      return data;
    } catch (error) {
      if (error && error.name === "AbortError") {
        throw new Error("Перевищено час очікування. Перевірте з'єднання.");
      }
      throw error;
    } finally {
      window.clearTimeout(timeout);
    }
  }

  function buildOrderItems() {
    return cart
      .map((item, index) => {
        const sku = item.sku ? " [" + item.sku + "]" : "";
        return (
          index +
          1 +
          ". " +
          item.title +
          sku +
          " — " +
          item.qty +
          " шт. × " +
          formatPrice(item.price)
        );
      })
      .join("\n");
  }

  async function handleCheckoutSubmit(event) {
    event.preventDefault();
    if (!el.checkoutForm) return;

    if (cart.length === 0) {
      showFormMessage("Кошик порожній — додайте товар перед оформленням.", true);
      return;
    }

    const formData = new FormData(el.checkoutForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const comment = String(formData.get("comment") || "").trim();
    const company = String(formData.get("company") || "").trim();

    if (company) {
      showFormMessage("Заявку не надіслано. Спробуйте ще раз.", true);
      return;
    }

    if (name.length < 2) {
      showFormMessage("Вкажіть ім'я (мінімум 2 символи).", true);
      return;
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 15) {
      showFormMessage("Вкажіть коректний номер телефону.", true);
      return;
    }

    if (!el.checkoutForm.reportValidity()) return;

    const submitButton = el.checkoutForm.querySelector('button[type="submit"]');
    const initialLabel = submitButton ? submitButton.textContent : "";
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Надсилаємо…";
    }

    try {
      await postOrder({
        name: name,
        phone: phone,
        comment: comment,
        items: buildOrderItems(),
        total: formatPrice(cartTotal()),
      });

      cart = [];
      saveCart();
      updateCartUI();
      el.checkoutForm.reset();
      showFormMessage(
        "Дякуємо! Заявку надіслано. Менеджер зв'яжеться з вами найближчим часом.",
        false,
      );
      showToast("Замовлення надіслано");

      window.setTimeout(() => {
        closeCheckout();
        if (el.formMessage) el.formMessage.hidden = true;
      }, 2400);
    } catch (error) {
      showFormMessage(
        error && error.message
          ? error.message
          : "Не вдалося надіслати заявку. Спробуйте пізніше.",
        true,
      );
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = initialLabel;
      }
    }
  }

  /* ============================================================
     Мобільне меню, навігація, швидкий зв'язок
     ============================================================ */

  function closeMenu() {
    if (!el.mainNav || !el.menuToggle) return;
    el.mainNav.classList.remove("open");
    el.menuToggle.setAttribute("aria-expanded", "false");
    el.menuToggle.setAttribute("aria-label", "Відкрити меню");
  }

  function initMobileMenu() {
    if (!el.menuToggle || !el.mainNav) return;

    el.menuToggle.addEventListener("click", () => {
      const open = el.mainNav.classList.toggle("open");
      el.menuToggle.setAttribute("aria-expanded", String(open));
      el.menuToggle.setAttribute(
        "aria-label",
        open ? "Закрити меню" : "Відкрити меню",
      );
    });

    el.mainNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) closeMenu();
    });
  }

  function initActiveNav() {
    if (!el.mainNav) return;
    const links = Array.from(el.mainNav.querySelectorAll('a[href^="#"]'));
    const sections = links
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if (!sections.length) return;

    let ticking = false;
    const update = () => {
      const threshold = window.scrollY + 160;
      let current = sections[0];

      sections.forEach((section) => {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= threshold) current = section;
      });

      links.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + current.id,
        );
      });
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      },
      { passive: true },
    );

    update();
  }

  function initQuickContact() {
    if (!el.quickContact || !el.quickContactToggle) return;
    const media = window.matchMedia("(max-width: 768px)");

    const apply = () => {
      const collapsed = media.matches;
      el.quickContact.classList.toggle("collapsed", collapsed);
      el.quickContactToggle.setAttribute(
        "aria-expanded",
        String(!collapsed),
      );
    };

    el.quickContactToggle.addEventListener("click", () => {
      const collapsed = el.quickContact.classList.toggle("collapsed");
      el.quickContactToggle.setAttribute(
        "aria-expanded",
        String(!collapsed),
      );
    });

    if (media.addEventListener) media.addEventListener("change", apply);
    apply();
  }

  /* ============================================================
     Ініціалізація подій
     ============================================================ */

  function initEvents() {
    if (el.carTrigger && el.carDropdown) {
      el.carTrigger.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        const willOpen = el.carDropdown.style.display !== "block";
        closeAllDropdowns();
        if (willOpen) {
          renderCarList();
          setDropdown(el.carTrigger, el.carDropdown, true);
          if (el.carInput) {
            el.carInput.focus({ preventScroll: true });
          }
        }
      });
    }

    if (el.carInput) {
      el.carInput.addEventListener("click", (event) => event.stopPropagation());
      el.carInput.addEventListener("input", () => {
        state.carSearch = el.carInput.value || "";
        renderCarList();
      });
    }

    if (el.carClear) {
      el.carClear.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        state.make = "";
        state.model = "";
        state.carSearch = "";
        if (el.carInput) el.carInput.value = "";
        if (el.carLabel) el.carLabel.textContent = "Оберіть марку або модель";
        closeAllDropdowns();
        updateCarContext();
        renderCatalog();
      });
    }

    if (el.catTrigger && el.catDropdown) {
      el.catTrigger.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        const willOpen = el.catDropdown.style.display !== "block";
        closeAllDropdowns();
        if (willOpen) {
          renderCatList();
          setDropdown(el.catTrigger, el.catDropdown, true);
          if (el.catInput) el.catInput.focus({ preventScroll: true });
        }
      });
    }

    if (el.catInput) {
      el.catInput.addEventListener("click", (event) => event.stopPropagation());
      el.catInput.addEventListener("input", () => {
        state.catSearch = el.catInput.value || "";
        renderCatList();
      });
    }

    if (el.catAllBtn) {
      el.catAllBtn.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        state.catSearch = "";
        if (el.catInput) el.catInput.value = "";
        applyCategory("all", "");
      });
    }

    if (el.resetAllBtn) {
      el.resetAllBtn.addEventListener("click", resetAllFilters);
    }

    if (el.guidedForm) {
      el.guidedForm.addEventListener("submit", (event) => {
        event.preventDefault();
        closeAllDropdowns();
        renderCatalog();
        scrollToProducts();
      });
    }

    if (el.searchForm) {
      el.searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        state.search = el.searchInput ? el.searchInput.value || "" : "";
        renderCatalog();
        scrollToProducts();
      });
    }

    const renderSoon = debounce(renderCatalog, 120);

    if (el.searchInput) {
      el.searchInput.addEventListener("input", () => {
        state.search = el.searchInput.value || "";
        renderSoon();
      });
    }

    if (el.sortSelect) {
      el.sortSelect.addEventListener("change", () => {
        state.sort = el.sortSelect.value || "default";
        renderCatalog();
      });
    }

    if (el.brandSelect) {
      el.brandSelect.addEventListener("change", () => {
        state.brand = el.brandSelect.value || "";
        renderCatalog();
      });
    }

    if (el.brandChips) {
      el.brandChips.addEventListener("click", (event) => {
        const chip = event.target.closest("[data-brand]");
        if (!chip) return;
        state.brand = chip.dataset.brand || "";
        renderCatalog();
      });
    }

    if (el.otherBrandChips) {
      el.otherBrandChips.addEventListener("click", (event) => {
        const chip = event.target.closest("[data-brand]");
        if (!chip) return;
        const brand = chip.dataset.brand || "";
        resetAllFilters();
        state.brand = brand;
        renderCatalog();
      });
    }

    if (el.toggleOtherBrands && el.otherBrandsPanel) {
      el.toggleOtherBrands.addEventListener("click", () => {
        const willShow = el.otherBrandsPanel.hidden;
        el.otherBrandsPanel.hidden = !willShow;
        el.toggleOtherBrands.setAttribute("aria-expanded", String(willShow));
        el.toggleOtherBrands.classList.toggle("active", willShow);
      });
    }

    [el.openCart, el.headerCart].forEach((button) => {
      if (button) {
        button.addEventListener("click", () => openPanel(el.cartPanel));
      }
    });

    [el.openFav, el.headerFav].forEach((button) => {
      if (button) {
        button.addEventListener("click", () => {
          renderFavoritesUI();
          openPanel(el.favPanel);
        });
      }
    });

    [el.cartPanel, el.favPanel].forEach((panel) => {
      if (!panel) return;
      panel.querySelectorAll("[data-close]").forEach((button) => {
        button.addEventListener("click", closePanels);
      });
    });

    if (el.backdrop) {
      el.backdrop.addEventListener("click", () => {
        closePanels();
        closeCheckout();
      });
    }

    if (el.checkoutBtn) {
      el.checkoutBtn.addEventListener("click", openCheckout);
    }

    if (el.checkoutModal) {
      el.checkoutModal.querySelectorAll("[data-modal-close]").forEach((button) => {
        button.addEventListener("click", closeCheckout);
      });
      el.checkoutModal.addEventListener("click", (event) => {
        if (event.target === el.checkoutModal) closeCheckout();
      });
    }

    if (el.checkoutForm) {
      el.checkoutForm.addEventListener("submit", handleCheckoutSubmit);
    }

    if (el.productModal) {
      if (el.closeProductModal) {
        el.closeProductModal.addEventListener("click", closeProductModal);
      }
      el.productModal.addEventListener("click", (event) => {
        if (event.target === el.productModal) closeProductModal();
      });
    }

    if (el.modalImage) {
      el.modalImage.addEventListener("click", () => {
        if (el.modalImage.getAttribute("src")) {
          openLightbox(el.modalImage.src, el.modalImage.alt);
        }
      });
    }

    if (el.modalAddCart) {
      el.modalAddCart.addEventListener("click", () => {
        if (!currentModalProduct) return;
        addToCart(currentModalProduct, true);
        closeProductModal();
      });
    }

    if (el.lightbox) {
      if (el.closeLightbox) {
        el.closeLightbox.addEventListener("click", closeLightbox);
      }
      el.lightbox.addEventListener("click", (event) => {
        if (event.target === el.lightbox) closeLightbox();
      });
    }

    document.addEventListener("click", (event) => {
      if (
        !event.target.closest(".car-picker-wrap") &&
        !event.target.closest(".cat-picker-wrap")
      ) {
        closeAllDropdowns();
      }

      const quickButton = event.target.closest(
        "[data-reset-all], [data-quick-all], [data-quick-cat], [data-quick-badge], [data-quick-query]",
      );
      if (quickButton) handleQuickAction(quickButton);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;

      if (el.lightbox && el.lightbox.classList.contains("open")) {
        closeLightbox();
        return;
      }
      if (el.productModal && el.productModal.classList.contains("open")) {
        closeProductModal();
        return;
      }
      if (el.checkoutModal && el.checkoutModal.classList.contains("open")) {
        closeCheckout();
        return;
      }
      if (
        (el.cartPanel && el.cartPanel.classList.contains("open")) ||
        (el.favPanel && el.favPanel.classList.contains("open"))
      ) {
        closePanels();
        return;
      }
      closeAllDropdowns();
      closeMenu();
    });
  }

  /* ============================================================
     Старт
     ============================================================ */

  function init() {
    if (!el.productGrid) {
      console.warn("Тюнінг Плюс: контейнер каталогу #productGrid не знайдено.");
      return;
    }

    loadCart();
    loadFavorites();
    initEvents();
    initMobileMenu();
    initActiveNav();
    initQuickContact();

    renderShowcases();
    renderCatalog();
    updateCartUI();
    renderFavoritesUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
