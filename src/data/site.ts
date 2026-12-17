// All facts come from veon/client.json (company.contacts, company.products_services — price list /cini/,
// facts W-F005 hours and same-day visit, W-F008 warranty) and the client's own texts (audit/pages/home.txt).
// Nothing here is invented: no counters, reviews, certificates or "free measurement".

export const contacts = {
  phoneDisplay: "(068) 225-32-32",
  phoneHref: "tel:+380682253232",
  messengerDisplay: "+38 067 881 97 30",
  telegram: "https://t.me/+380678819730",
  viber: "viber://chat?number=%2B380678819730",
  email: "zakaz@remontvikon.com.ua",
  emailHref: "mailto:zakaz@remontvikon.com.ua",
  address: "м. Київ, вул. Гетьмана Павла Полуботка, 52",
  addressExtra: "бізнес-центр «Беарс», офіс 105",
  map: "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("вул. Гетьмана Павла Полуботка, 52, Київ"),
  hours: "щодня 08:00–19:00",
} as const;

export const futureNote = "Розділ у розробці";

/** Parts of the window schematic that a symptom lights up. */
export type Part = "petli" | "sklo" | "ruchka" | "zapir" | "ushchilnyuvach" | "pidvikonnya";

export interface PriceLine { label: string; price: string; }
export interface Symptom { id: string; label: string; part: Part; text: string; prices: PriceLine[]; }

export const symptoms: Symptom[] = [
  {
    id: "s-tretsya", label: "Стулка треться або нещільно прилягає", part: "petli",
    text: "Як правило, допомагає регулювання фурнітури. Якщо ущільнювач зношений, майстер замінить його.",
    prices: [
      { label: "Регулювання вікна", price: "від 450 грн" },
      { label: "Заміна ущільнювача", price: "від 100 грн/м.п." },
    ],
  },
  {
    id: "s-dme", label: "Дме біля стулки або підвіконня", part: "ushchilnyuvach",
    text: "Точну причину протягу визначить діагностика на місці. Часто це ущільнювач або регулювання.",
    prices: [
      { label: "Виїзд і діагностика", price: "від 500 грн" },
      { label: "Заміна ущільнювача", price: "від 100 грн/м.п." },
    ],
  },
  {
    id: "s-ruchka", label: "Зламалася ручка", part: "ruchka",
    text: "Майстер відремонтує ручку або встановить нову.",
    prices: [{ label: "Заміна ручки, без матеріалу", price: "від 120 грн" }],
  },
  {
    id: "s-zaklynylo", label: "Стулку заклинило", part: "zapir",
    text: "Майстер налаштує фурнітуру, якщо спрацював блокіратор, або виконає аварійне відкривання.",
    prices: [{ label: "Аварійне відкривання", price: "від 700 грн" }],
  },
  {
    id: "s-dveri", label: "Балконні двері затирають або заклинило", part: "petli",
    text: "Потрібне регулювання пластикових дверей.",
    prices: [{ label: "Регулювання балконних дверей", price: "від 525 грн" }],
  },
  {
    id: "s-sklo", label: "Тріснув склопакет", part: "sklo",
    text: "Склопакет замінюють. Ціну самого склопакета назвуть після заміру: вона залежить від розміру.",
    prices: [{ label: "Установка склопакета в ПВХ", price: "від 300 грн" }],
  },
  {
    id: "s-petlya", label: "Скрипить або тріщить петля", part: "petli",
    text: "Петлю змащують, налаштовують або замінюють.",
    prices: [{ label: "Регулювання вікна", price: "від 450 грн" }],
  },
  {
    id: "s-pidvikonnya", label: "Пошкоджене підвіконня", part: "pidvikonnya",
    text: "Тріщини, прогини чи здуття: підвіконня замінюють або реставрують.",
    prices: [{ label: "Установка підвіконня", price: "від 300 грн/м.п." }],
  },
];

/** Hero callouts: the four details a visitor recognises, each leads to its symptom. */
export const callouts = [
  { part: "petli" as Part, label: "Петлі, регулювання", price: "від 450 грн", target: "s-tretsya", y: 98 },
  { part: "sklo" as Part, label: "Склопакет", price: "від 300 грн", target: "s-sklo", y: 196 },
  { part: "ruchka" as Part, label: "Ручка", price: "від 120 грн", target: "s-ruchka", y: 290 },
  { part: "zapir" as Part, label: "Заклинило стулку", price: "від 700 грн", target: "s-zaklynylo", y: 392 },
];

/** Price list /cini/: eight frequent jobs, prices in UAH «від», work only. */
export const priceRows = [
  { job: "Регулювання вікна", unit: "шт", price: 450 },
  { job: "Регулювання балконних дверей", unit: "шт", price: 525 },
  { job: "Аварійне відкривання", unit: "шт", price: 700 },
  { job: "Заміна ручки віконної", unit: "шт", price: 120 },
  { job: "Заміна ущільнювача", unit: "м.п.", price: 100 },
  { job: "Установка склопакета в ПВХ", unit: "шт", price: 300 },
  { job: "Заміна фурнітури на стулці", unit: "шт", price: 1200 },
  { job: "Захисний дитячий замок", unit: "шт", price: 500 },
];

/** Service directions (company.business_lines) and 2–3 typical jobs. Prices live only in the price block (#tsiny);
 *  `from` is kept for the future service pages and matches company.products_services. */
export const services = [
  { name: "Регулювання і ремонт вікон", works: "регулювання, усунення продування, аварійне відкривання", from: "від 450 грн" },
  { name: "Фурнітура", works: "заміна фурнітури, ручки, дитячі замки", from: "від 120 грн" },
  { name: "Склопакети", works: "у ПВХ, дерев'яні та алюмінієві вікна", from: "від 300 грн" },
  { name: "Пластикові та вхідні двері", works: "регулювання, доводчики, замки", from: "від 525 грн" },
  { name: "Москітні сітки", works: "встановлення і ремонт", from: "від 80 грн/м.п." },
  { name: "Монтаж і герметизація", works: "монтаж вікон, теплий монтаж, герметизація швів", from: "монтаж від 750 грн/м²" },
  { name: "Підвіконня, відливи, козирки", works: "встановлення, шумоізоляція козирка", from: "від 200 грн/м.п." },
  { name: "Обслуговування вікон", works: "розбирання, змазка і чистка фурнітури", from: "від 1050 грн" },
];

export const steps = [
  { title: "Дзвінок або повідомлення", text: "Домовляємося про зручний час візиту." },
  { title: "Виїзд і діагностика", text: "Майстер приїжджає в день звернення й оглядає вікно." },
  { title: "Ціна до початку робіт", text: "Майстер називає вартість, рішення за вами.", key: true },
  { title: "Ремонт на місці", text: "Якщо деталі не треба замовляти, ремонтуємо одразу. Інакше привозимо їх наступного візиту." },
  { title: "Перевірка разом", text: "Разом перевіряємо результат, і ви приймаєте роботу." },
];

export const faq = [
  {
    q: "Що робити, якщо не закривається пластикове вікно?",
    a: "Перевірте, чи немає сторонніх предметів у рамі або ущільнювачах. Не допомогло? Можливо, вікно просіло: тут потрібне професійне регулювання.",
  },
  {
    q: "Що робити, якщо гумки на вікнах пропускають холод?",
    a: "Очистіть ущільнювачі від пилу й змастіть силіконовим спреєм. Якщо гумки зношені або мають тріщини, їх треба замінити.",
  },
  {
    q: "Як відремонтувати пластикове вікно?",
    a: "Спершу визначте проблему: фурнітура, ущільнювачі чи герметичність. Механізм регулюють гвинтами на петлях, зношені ущільнювачі міняють, тріснутий склопакет замінюють.",
  },
  {
    q: "Як позбутися конденсату на пластикових вікнах?",
    a: "Тримайте вологість у межах 40–60%, частіше провітрюйте і не закривайте батареї шторами. Перевірте ущільнювачі: зношені гумки сприяють конденсату.",
  },
];
