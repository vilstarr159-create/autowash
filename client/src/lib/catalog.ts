export const assets = {
  logo: "/manus-storage/public/async-images/FsynMXHJelUkpBzlvvmcZF/image-1.webp",
  hero: "/manus-storage/public/async-images/zQ4ZekH4OxeIcBP6jY2I20/image-1.webp",
  exterior:
    "/manus-storage/public/async-images/zQ4ZekH4OxeIcBP6jY2I20/image-2.webp",
  interior:
    "/manus-storage/public/async-images/zQ4ZekH4OxeIcBP6jY2I20/image-3.webp",
} as const;

export type ServiceCategory = "all" | "exterior" | "interior" | "complete";
export const categories: { id: ServiceCategory; label: string }[] = [
  { id: "all", label: "Всички услуги" },
  { id: "exterior", label: "Екстериор" },
  { id: "interior", label: "Интериор" },
  { id: "complete", label: "Комплексна грижа" },
];

export const services = [
  {
    id: "exterior",
    number: "01",
    category: "exterior" as ServiceCategory,
    title: "Външно почистване",
    label: "ЕКСТЕРИОР",
    description:
      "Грижа за видимото. Предложена програма за чисто купе, стъкла и джанти.",
    included: [
      "Измиване на купето",
      "Почистване на джанти и стъкла",
      "Внимателно подсушаване",
    ],
    image: assets.exterior,
    alt: "Илюстративно изображение на почистване на автомобил с пяна",
  },
  {
    id: "interior",
    number: "02",
    category: "interior" as ServiceCategory,
    title: "Интериор и освежаване",
    label: "ИНТЕРИОР",
    description:
      "Грижа за усещането. Предложено почистване на салона и пране на интериора.",
    included: [
      "Почистване на купето и багажника",
      "Грижа за интериорните повърхности",
      "Пране на салон по уточнен обхват",
    ],
    image: assets.interior,
    alt: "Илюстративно изображение на внимателно почистване на автомобилна седалка",
  },
  {
    id: "complete",
    number: "03",
    category: "complete" as ServiceCategory,
    title: "Комплексна грижа",
    label: "ОТВЪН И ОТВЪТРЕ",
    description:
      "Една идея, цялостен подход. Предложена комбинация от външно и вътрешно почистване.",
    included: [
      "Външно почистване",
      "Освежаване на интериора",
      "Индивидуално уточняване на детайлите",
    ],
    image: null,
    alt: "",
  },
];

export const vehicles = [
  { id: "car", label: "Лек автомобил" },
  { id: "suv", label: "Джип / SUV" },
  { id: "van", label: "Ван / бус" },
] as const;

export const packages = [
  {
    id: "exterior",
    title: "Отвън",
    subtitle: "Фокус върху екстериора",
    items: ["Купе и външни стъкла", "Джанти", "Подсушаване"],
    featured: false,
  },
  {
    id: "interior",
    title: "Отвътре",
    subtitle: "Фокус върху салона",
    items: [
      "Купе и багажник",
      "Интериорни повърхности",
      "Пране по уточнен обхват",
    ],
    featured: false,
  },
  {
    id: "complete",
    title: "Цялостно",
    subtitle: "Екстериор + интериор",
    items: [
      "Външно почистване",
      "Вътрешно почистване",
      "Индивидуално уточняване",
    ],
    featured: true,
  },
];

export const questions = [
  {
    question: "Как да запазя час?",
    answer:
      "В тази първа версия можеш да подготвиш локална чернова на запитване. Тя не се изпраща към автомивката и не потвърждава час. Реално записване ще бъде възможно след добавяне на потвърден канал за контакт.",
  },
  {
    question: "Какви са цените?",
    answer:
      "Ценоразписът предстои да бъде предоставен от автомивката. Показаните пакети са предложения за структура на услугите, а не окончателни оферти. Не са посочени непотвърдени суми или времетраене.",
  },
  {
    question: "Къде се намира автомивката?",
    answer:
      "Потвърденото седалище на Перла-72 ЕООД е в гр. Мартен, Витоша №20. Адресът на самата автомивка предстои да бъде потвърден. Не използвай фирменото седалище като адрес за посещение.",
  },
  {
    question: "Снимките показват ли реалния обект?",
    answer:
      "Не. Използваните изображения са оригинални илюстративни визуализации, създадени за тази концепция. Те не показват обекта, екипа или реални резултати от обслужване.",
  },
];
