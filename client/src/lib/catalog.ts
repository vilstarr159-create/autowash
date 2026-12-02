export const assets = {
  logo: "/images/perla-logo.png",
  hero: "/manus-storage/public/perla-self-service_fb794544.webp",
  exterior: "/manus-storage/public/perla-pink-foam_8b93e03b.webp",
  siteExterior: "/images/perla-exterior-sign.webp",
  washBay: "/images/perla-wash-bay.webp",
  controlPanel: "/images/perla-control-panel.webp",
  instructions: "/images/perla-instructions.webp",
} as const;

export const location = {
  address: "гр. Мартен, 7058, ул. „Капитан Петко войвода“ №19",
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("ул. Капитан Петко войвода 19, 7058 Мартен, България")}`,
} as const;

export type ServiceCategory = "all" | "exterior" | "interior";
export const categories: { id: ServiceCategory; label: string }[] = [
  { id: "all", label: "Всичко" },
  { id: "exterior", label: "Клетки за миене" },
  { id: "interior", label: "Прахосмукачки" },
];

export const services = [
  {
    id: "exterior",
    number: "01",
    category: "exterior" as ServiceCategory,
    title: "4 клетки за миене",
    label: "ИЗМИЙ САМ",
    description:
      "Ти управляваш миенето. Четири клетки за външно почистване на автомобила на самообслужване.",
    included: [
      "4 клетки за миене",
      "Самообслужване на място",
      "Следвай указанията на панела в избраната клетка",
    ],
    image: assets.washBay,
    alt: "Реална снимка от Перла: вътрешността на клетка за миене с панел за управление",
  },
  {
    id: "interior",
    number: "02",
    category: "interior" as ServiceCategory,
    title: "4 прахосмукачки",
    label: "ОСВЕЖИ ИНТЕРИОРА",
    description:
      "Последно поколение оборудване за твоята грижа отвътре. Четири прахосмукачки за почистване на интериора на самообслужване.",
    included: [
      "4 прахосмукачки от последно поколение",
      "Почистване на интериора от теб",
      "Ползвай оборудването според указанията на място",
    ],
    image: assets.controlPanel,
    alt: "Близък кадър на панел за управление с бутони и обозначения на автомивката",
  },
];

export const gallery = [
  {
    src: assets.hero,
    title: "Обектът на Перла",
    caption: "Реалният обект · автомивка на самообслужване",
    alt: "Фасадата и клетките на автомивка Перла с табела за самообслужване",
    width: 1800,
    height: 1350,
  },
  {
    src: assets.exterior,
    title: "Миене в действие",
    caption: "Розова пяна · реална снимка от клетка за миене",
    alt: "Автомобил, покрит с розова пяна в клетка на автомивка Перла",
    width: 472,
    height: 752,
  },
  {
    src: assets.siteExterior,
    title: "Фасадата с табелата",
    caption: "Външният изглед на реалния обект",
    alt: "Фасадата на автомивка Перла с табела и клетки за самообслужване",
    width: 1536,
    height: 2048,
  },
  {
    src: assets.washBay,
    title: "Клетка за миене",
    caption: "Вътрешен изглед към клетка 3",
    alt: "Вътрешността на клетка 3 за миене с панел за разплащане и подов сифон",
    width: 1536,
    height: 2048,
  },
  {
    src: assets.controlPanel,
    title: "Панел за управление",
    caption: "Бутони и режими на място",
    alt: "Близък кадър на панел за управление с бутони и обозначения на автомивката",
    width: 1536,
    height: 2048,
  },
  {
    src: assets.instructions,
    title: "Инструкции в клетката",
    caption: "Указанията, които следваш на място",
    alt: "Табло с инструкции и панел за управление в клетка 3 на автомивката",
    width: 900,
    height: 748,
  },
];

export const questions = [
  {
    question: "Какъв тип автомивка е Перла?",
    answer:
      "Перла е автомивка на самообслужване. Сам измиваш автомобила си на място и можеш да използваш прахосмукачките за почистване на интериора.",
  },
  {
    question: "Мога ли да запазя час през сайта?",
    answer:
      "Сайтът не предлага записване за час. Миенето и почистването с прахосмукачка са на самообслужване на място.",
  },
  {
    question: "Какви са цените и начините на плащане?",
    answer:
      "Ценоразписът и начините на плащане предстои да бъдат предоставени. Преди използване провери актуалните условия и указания на място. В сайта не са посочени непотвърдени суми или продължителност.",
  },
  {
    question: "Къде се намира автомивката и кога работи?",
    answer: `Автомивката се намира на ${location.address}. Използвай връзката за навигация в секцията за посещение. Работното време предстои да бъде добавено; не е потвърден денонощен режим. Фирменото седалище на Витоша №20 е различно от адреса на обекта.`,
  },
  {
    question: "Снимките показват ли реалния обект?",
    answer:
      "Да. Кадрите на фасадата, клетката, панелите и автомобила с розова пяна са реални снимки, предоставени за този сайт. Графичният символ при прахосмукачките е икона, а не снимка на оборудването.",
  },
];

// Compatibility exports for unused legacy concept modules, not active offers.
export const vehicles = [
  { id: "car", label: "Лек автомобил" },
  { id: "suv", label: "Джип / SUV" },
  { id: "van", label: "Ван / бус" },
] as const;
export const packages = [
  {
    id: "exterior",
    title: "Отвън",
    subtitle: "Архивирано предложение",
    items: ["Не е активна оферта"],
    featured: false,
  },
  {
    id: "interior",
    title: "Отвътре",
    subtitle: "Архивирано предложение",
    items: ["Не е активна оферта"],
    featured: false,
  },
];
