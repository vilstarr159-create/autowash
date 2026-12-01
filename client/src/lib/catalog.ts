export const assets = {
  logo: "/manus-storage/public/async-images/FsynMXHJelUkpBzlvvmcZF/image-1.webp",
  hero: "/manus-storage/public/perla-self-service_fb794544.webp",
  exterior: "/manus-storage/public/perla-pink-foam_8b93e03b.webp",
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
    image: assets.exterior,
    alt: "Реална снимка от Перла: автомобил, покрит с розова пяна в клетка за миене",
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
    image: null,
    alt: "",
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
];

export const questions = [
  {
    question: "Какъв тип автомивка е Перла?",
    answer:
      "Перла е автомивка на самообслужване. Сам измиваш автомобила си в една от 4-те клетки и можеш да използваш една от 4-те прахосмукачки от последно поколение за интериора.",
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
    answer:
      "Точният адрес на обекта и работното време предстои да бъдат добавени. Седалището на Перла-72 ЕООД е в гр. Мартен, Витоша №20, но то не е потвърден адрес за посещение на автомивката. Не е потвърден денонощен режим.",
  },
  {
    question: "Снимките показват ли реалния обект?",
    answer:
      "Да. Снимките на фасадата и автомобила с розова пяна са реални снимки от обекта, предоставени за този сайт. Графичният символ при прахосмукачките е икона, а не снимка на оборудването.",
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
