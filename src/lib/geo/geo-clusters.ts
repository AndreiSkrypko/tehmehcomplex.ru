import type { GeoCityDef, GeoClusterId, GeoFaq } from "./geo-types";

type ServiceLink = { slug: string; label: string };

type ClusterTemplate = {
  defaultRegionLabel?: string;
  bullets: string[];
  serviceLinks: ServiceLink[];
  buildDeliveryLead: (city: GeoCityDef) => string;
  buildFaq: (city: GeoCityDef) => GeoFaq[];
};

const MOSCOW_MO_SERVICES: ServiceLink[] = [
  { slug: "topmill-800s", label: "Фрезерование" },
  { slug: "metatec-1530b", label: "Лазерная резка" },
  { slug: "metatec-next-36x750-pro", label: "Токарные работы" },
  { slug: "svarochnye-raboty", label: "Сварка и сборка" },
];

const MOSCOW_MO_BULLETS = [
  "Работаем с юрлицами и ИП по договору, полный пакет документов",
  "Единичные детали, прототипы и серии до средних партий",
  "Латунь, бронза, сталь, алюминий, инженерные пластмассы",
  "Согласование ТЗ удалённо: STEP, PDF, образец",
];

function moscowMoFaq(city: GeoCityDef): GeoFaq[] {
  return [
    {
      question: "Где физически находится производство?",
      answer: `Цех «ТехМехКомплекс» расположен в Смоленске. Для заказчиков из ${city.cityNameIn} организуем отгрузку и доставку в ${city.cityNameTo} — при необходимости можно согласовать самовывоз со склада.`,
    },
    {
      question: "Как быстро можно получить расчёт?",
      answer:
        "Пришлите чертёж на почту или через форму на сайте — обычно отвечаем в течение 24–48 часов в рабочие дни.",
    },
    {
      question: "Можно ли заказать только обработку без доставки?",
      answer: "Да, заберёте готовую партию в Смоленске или укажете своего перевозчика.",
    },
  ];
}

export const GEO_CLUSTERS: Record<GeoClusterId, ClusterTemplate> = {
  "moscow-mo": {
    defaultRegionLabel: "Московская область",
    bullets: MOSCOW_MO_BULLETS,
    serviceLinks: MOSCOW_MO_SERVICES,
    buildDeliveryLead: (city) =>
      `Типовой срок доставки готовой партии в ${city.cityNameTo} — 1–2 рабочих дня после выпуска с ОТК, в зависимости от объёма и типа груза.`,
    buildFaq: moscowMoFaq,
  },
  northwest: {
    defaultRegionLabel: "Ленинградская область",
    bullets: [
      "Точность до ±0,02 мм по согласованному ТЗ",
      "Корпусные детали, листовые узлы, токарные тела вращения",
      "Сопровождение от правки чертежа до упаковки партии",
      "Повторные заказы с сохранением программ ЧПУ",
    ],
    serviceLinks: [
      { slug: "metatec-hbc-90-2500", label: "Гибка листа" },
      { slug: "obrabotka-latuni-i-bronzy", label: "Латунь и бронза" },
      { slug: "obrabotka-plastmass", label: "Пластмассы" },
      { slug: "lite-pod-davleniem", label: "Литьё под давлением" },
    ],
    buildDeliveryLead: (city) =>
      `Межрегиональная доставка в ${city.cityNameTo} — через транспортные компании по согласованию. Сроки зависят от тиража и приоритета заказа.`,
    buildFaq: (city) => [
      {
        question: "Работаете ли вы с НДС?",
        answer: "Да, работаем с юридическими лицами, выставляем счёт и закрывающие документы.",
      },
      {
        question: `Есть ли офис в ${city.cityNameLoc}?`,
        answer:
          "Производство и приём заказов — в Смоленске. Консультации по телефону, почте и мессенджерам, образцы и чертежи — в электронном виде.",
      },
    ],
  },
  central: {
    bullets: [
      "Мелкие серии и срочные доработки по чертежу",
      "Сварные конструкции после лазерной резки и гибки",
      "Контроль ключевых размеров перед отгрузкой",
    ],
    serviceLinks: [
      { slug: "topmill-800s", label: "Фрезерование" },
      { slug: "metatec-1530b", label: "Лазерная резка" },
      { slug: "svarochnye-raboty", label: "Сварка" },
    ],
    buildDeliveryLead: (city) =>
      `Доставка в ${city.cityNameTo} — по графику, согласованному при заказе; для соседних регионов часто 1–2 рабочих дня после ОТК.`,
    buildFaq: () => [
      {
        question: "Можно ли приехать на производство?",
        answer:
          "Да, визит возможен по предварительной договорённости — свяжитесь с нами по телефону или e-mail.",
      },
    ],
  },
};