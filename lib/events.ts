export const eventTypes = ["openClass", "workshop", "hackathon", "webinar"] as const;
export type EventType = (typeof eventTypes)[number];

// Preview schedule: replace with confirmed event information before announcing dates.
export const events = [
  { id: "web-start", type: "openClass", date: "2026-11-07", time: "11:00", duration: "90", online: false },
  { id: "design-lab", type: "workshop", date: "2026-11-14", time: "14:00", duration: "120", online: false },
  { id: "career-talk", type: "webinar", date: "2026-11-21", time: "19:00", duration: "60", online: true },
  { id: "build-together", type: "hackathon", date: "2026-11-28", time: "10:00", duration: "360", online: false },
  { id: "data-lab", type: "workshop", date: "2026-12-05", time: "14:00", duration: "120", online: false },
] as const;

export const eventCopy = {
  az: {
    nav: "Tədbirlər", title: "Birlikdə öyrənək, birlikdə yaradaq.", description: "Container Academy-də açıq dərslər, praktiki workshoplar, hakatonlar və vebinarlar. Tədbirlər təqvimini kəşf edin və icmamıza qoşulun.",
    calendar: "Tədbirlər təqvimi", all: "Bütün növlər", allDates: "Bütün tarixlər", previous: "Əvvəlki ay", next: "Növbəti ay", empty: "Bu seçimə uyğun tədbir yoxdur.", reset: "Filtrləri sıfırla", count: "tədbir", online: "Onlayn", campus: "Akademiyada", minutes: "dəq.", timezone: "Saatlar Bakı vaxtı ilə göstərilir (UTC+4).", inquiry: "İştirak barədə soruş", demo: "Nümunə proqram", notice: "Bu təqvim nümunədir. Tarixlər və iştirak şərtləri hələ təsdiqlənməyib. Ətraflı məlumat üçün bizimlə əlaqə saxlayın.",
    community: "İcmanın bir hissəsi ol", communityText: "İdeyalarını paylaş, yeni insanlarla tanış ol və birlikdə öyrən. Növbəti tədbirlər barədə məlumat almaq üçün bizimlə əlaqə saxla.", contact: "Bizimlə əlaqə", selected: "Seçilmiş tarix",
    types: { openClass: "Açıq dərs", workshop: "Workshop", hackathon: "Hakaton", webinar: "Vebinar" },
    items: {
      "web-start": { title: "İlk veb səhifəni birlikdə quraq", text: "HTML və CSS ilə tanış ol, sadə səhifə hazırla və proqramlaşdırma barədə suallarını ver." },
      "design-lab": { title: "Figma ilə ideyadan prototipə", text: "İstifadəçi axını, ekran dizaynı və kliklənən prototip üzərində praktik məşğələ." },
      "career-talk": { title: "İT karyerasına ilk addım", text: "İstiqamət seçimi, öyrənmə planı və ilk portfolio haqqında onlayn söhbət." },
      "build-together": { title: "İdeyanı komanda ilə məhsula çevir", text: "Komanda qur, problemi seç və kiçik prototip hazırla. Sonda həllini təqdim et." },
      "data-lab": { title: "Məlumatdan ilk nəticəyə", text: "Sadə məlumat dəsti üzərində təmizləmə, təhlil və vizuallaşdırma məşğələsi." },
    },
  },
  en: {
    nav: "Events", title: "Learn together. Create together.", description: "Open classes, hands-on workshops, hackathons and webinars at Container Academy. Explore the events calendar and connect with our community.",
    calendar: "Events calendar", all: "All types", allDates: "All dates", previous: "Previous month", next: "Next month", empty: "No events match your selection.", reset: "Reset filters", count: "events", online: "Online", campus: "At the academy", minutes: "min", timezone: "Times are shown in Baku time (UTC+4).", inquiry: "Ask about attending", demo: "Sample schedule", notice: "This is a sample calendar. Dates and attendance details are not confirmed. Contact us for more information.",
    community: "Be part of the community", communityText: "Share ideas, meet new people and learn together. Contact us to find out about future events.", contact: "Contact us", selected: "Selected date",
    types: { openClass: "Open class", workshop: "Workshop", hackathon: "Hackathon", webinar: "Webinar" },
    items: {
      "web-start": { title: "Build your first web page together", text: "Explore HTML and CSS, build a simple page and ask your programming questions." },
      "design-lab": { title: "From idea to prototype in Figma", text: "A practical session on user flows, screen design and clickable prototypes." },
      "career-talk": { title: "Your first step into an IT career", text: "An online conversation about choosing a direction, planning your learning and building a portfolio." },
      "build-together": { title: "Turn an idea into a team project", text: "Form a team, choose a problem and build a small prototype. Present your solution at the end." },
      "data-lab": { title: "From data to your first insight", text: "Practice cleaning, analyzing and visualizing a simple dataset." },
    },
  },
  ru: {
    nav: "События", title: "Учимся и создаём вместе.", description: "Открытые уроки, практические воркшопы, хакатоны и вебинары Container Academy. Изучайте календарь событий и присоединяйтесь к сообществу.",
    calendar: "Календарь событий", all: "Все форматы", allDates: "Все даты", previous: "Предыдущий месяц", next: "Следующий месяц", empty: "Нет событий по выбранным фильтрам.", reset: "Сбросить фильтры", count: "событий", online: "Онлайн", campus: "В академии", minutes: "мин", timezone: "Время указано по Баку (UTC+4).", inquiry: "Узнать об участии", demo: "Пример программы", notice: "Это пример календаря. Даты и условия участия ещё не подтверждены. Свяжитесь с нами для уточнения.",
    community: "Станьте частью сообщества", communityText: "Делитесь идеями, знакомьтесь и учитесь вместе. Свяжитесь с нами, чтобы узнать о будущих событиях.", contact: "Связаться с нами", selected: "Выбранная дата",
    types: { openClass: "Открытый урок", workshop: "Воркшоп", hackathon: "Хакатон", webinar: "Вебинар" },
    items: {
      "web-start": { title: "Создадим первую веб-страницу вместе", text: "Познакомьтесь с HTML и CSS, создайте простую страницу и задайте вопросы." },
      "design-lab": { title: "От идеи к прототипу в Figma", text: "Практика пользовательских сценариев, дизайна экранов и интерактивных прототипов." },
      "career-talk": { title: "Первый шаг к карьере в ИТ", text: "Онлайн-встреча о выборе направления, плане обучения и первом портфолио." },
      "build-together": { title: "Превратите идею в командный проект", text: "Соберите команду, выберите проблему, создайте прототип и представьте решение." },
      "data-lab": { title: "От данных к первым выводам", text: "Практика очистки, анализа и визуализации небольшого набора данных." },
    },
  },
};

export function getEventCopy(locale: string) {
  return eventCopy[locale as keyof typeof eventCopy] ?? eventCopy.az;
}
