import { useState, type KeyboardEvent } from 'react';
import { ChevronRight } from 'lucide-react';
import { paymentFaqAnswers } from '../lib/portfolio-copy';

const russianQuestions = [
  {
    question: 'Чем вы лучше конструктора Tilda за 900 ₽ в месяц?',
    answer: 'Конструктор — это инструмент, которым собирать сайт придётся вам самим: структура, тексты, настройки. Я делаю под ключ: вы платите один раз и получаете исходники. Дальше платите только хостинг (~400 ₽/мес) и домен (~300 ₽/год). Мой сайт дешевле конструктора уже на второй год.',
  },
  {
    question: 'Сколько времени занимает разработка?',
    answer: 'Лендинг — 3–5 рабочих дней, сайт компании — 5–8, каталог — 8–12, базовая CRM — 10–14, отраслевая ERP — 15–25 рабочих дней. Это базовые сроки; дополнительные модули увеличивают смету и срок. Итоговые условия фиксируем в договоре.',
  },
  {
    question: 'У меня нет фото и текстов. Это проблема?',
    answer: 'Нет. Фото — отснимем телефоном по моему чек-листу или возьмём сток. Структуру и тексты подготовлю с нуля под ваш бизнес.',
  },
  {
    question: 'Как происходит оплата?',
    answer: paymentFaqAnswers.ru,
  },
  {
    question: 'Кому принадлежит сайт после сдачи?',
    answer: 'Вам полностью: исходники, GitHub-репозиторий, домен на ваше имя, хостинг на ваш аккаунт. Я не держу сайт «в заложниках».',
  },
  {
    question: 'Смогу ли я дорабатывать сайт без вас?',
    answer: 'Если в проект входит визуальная панель, цены и фото можно менять без кода. В течение первого месяца я бесплатно помогу с первыми обновлениями; далее техническое сопровождение подключается отдельно. Все доступы и инструкцию передаю.',
  },
  {
    question: 'Что входит в 14 дней поддержки?',
    answer: 'Исправление ошибок, мелкие правки текстов и настроек, консультации. После — поддержка от 3 000 ₽/мес или разовые правки.',
  },
  {
    question: 'Хостинг и домен — сколько это стоит?',
    answer: 'Хостинг от ~400 ₽/мес, домен .ru от ~300 ₽/год. Оплачивается напрямую провайдеру (например, Beget). Помогу зарегистрировать и настроить.',
  },
  {
    question: 'Вы делаете сайты для моей сферы?',
    answer: 'В портфолио выше есть концепции для пекарен, кофеен, барбершопов, автосервисов, фотостудий и столярных мастерских. Если вашей сферы нет — первая консультация покажет, как я её вижу.',
  },
  {
    question: 'Встречаемся ли лично?',
    answer: 'В Омске — да, могу встретиться в центре города. Основные каналы связи — Email и MAX; Telegram и WhatsApp остаются дополнительными.',
  },
  {
    question: 'Первая консультация — правда бесплатно?',
    answer: 'Да. Обсудим задачу, я назову цену и срок. Если не подойдёт — вы ничего не теряете.',
  },
  {
    question: 'Работаете за пределами Омска?',
    answer: 'Да, удалённо по всей России и СНГ. На сайте есть английская версия.',
  },
];

const englishQuestions = [
  {
    question: 'Why choose a custom website over Tilda at 900 ₽ per month?',
    answer: 'A website builder is a tool you still have to use yourself: planning the structure, writing copy, and configuring the site. I build it for you, with the source files handed over. You then pay only for hosting (about 400 ₽/month) and a domain (about 300 ₽/year).',
  },
  {
    question: 'How long does development take?',
    answer: 'A landing page takes 3–5 business days, a company website 5–8, a catalog 8–12, a basic CRM 10–14, and an industry ERP 15–25 business days. These are base timelines; add-on modules increase the estimate. The final terms go into the agreement.',
  },
  {
    question: 'I don’t have photos or copy. Is that a problem?',
    answer: 'No. We can take photos with a phone using my checklist or choose stock images. I can also write original copy for your business.',
  },
  {
    question: 'How does payment work?',
    answer: paymentFaqAnswers.en,
  },
  {
    question: 'Who owns the website after handoff?',
    answer: 'You do: the source files, GitHub repository, domain, and hosting account are yours. The website is not locked to one developer.',
  },
  {
    question: 'Can I update the website without you?',
    answer: 'If the project includes a visual admin panel, you can update prices and photos without code. I’ll help with the first updates during the initial month; ongoing technical maintenance is available separately. I hand over all access and instructions.',
  },
  {
    question: 'What does the 14-day support period include?',
    answer: 'Bug fixes, small text and settings changes, and consultations. After that, ongoing support can be arranged separately.',
  },
  {
    question: 'How much do hosting and a domain cost?',
    answer: 'Hosting starts at about 400 ₽ per month, and a .ru domain at about 300 ₽ per year. You pay the provider directly; I can help register and configure them.',
  },
  {
    question: 'Do you build websites for my industry?',
    answer: 'The portfolio includes concepts for bakeries, coffee shops, barbershops, auto repair shops, photo studios, and woodworking businesses. If your industry is different, a free consultation can help us explore the right approach.',
  },
  {
    question: 'Can we meet in person?',
    answer: 'Yes, in Omsk I can meet in the city center. Email and MAX are my primary contact channels; Telegram and WhatsApp are alternatives.',
  },
  {
    question: 'Is the first consultation really free?',
    answer: 'Yes. We’ll discuss the project, and I’ll share the likely price and timeline. If it is not a fit, you owe nothing.',
  },
  {
    question: 'Do you work outside Omsk?',
    answer: 'Yes, remotely across Russia and the CIS. The website also has an English version.',
  },
];

export const faqQuestionsByLanguage = {
  ru: russianQuestions,
  en: englishQuestions,
} as const;

export default function RussianTrustSections({ language }: { language: 'ru' | 'en' }) {
  const questions = faqQuestionsByLanguage[language];
  const [activeCategory, setActiveCategory] = useState(0);
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);
  const categories = language === 'ru'
    ? ['Цены и оплата', 'Сроки и процесс', 'Права и поддержка']
    : ['Pricing and payment', 'Timeline and process', 'Rights and support'];
  const questionGroups = [[0, 3, 7, 10], [1, 2, 8, 9], [4, 5, 6, 11]];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % categories.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index + categories.length - 1) % categories.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = categories.length - 1;
    else return;
    event.preventDefault();
    setActiveCategory(nextIndex);
    setOpenQuestion(null);
    document.getElementById(`faq-tab-${nextIndex}`)?.focus();
  };

  return (
    <>
      <section className="section faq-section" id="faq" aria-labelledby="faq-heading" data-testid="section-faq">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="section-kicker">{language === 'ru' ? '08 — ЧАСТЫЕ ВОПРОСЫ' : '08 — FAQ'}</p>
              <h2 id="faq-heading">{language === 'ru' ? 'Частые вопросы' : 'Frequently asked questions'}</h2>
            </div>
          </div>
          <div className="faq-tabs" role="tablist" aria-label={language === 'ru' ? 'Категории вопросов' : 'Question categories'}>
            {categories.map((category, index) => (
              <button
                className={`faq-tab${activeCategory === index ? ' is-active' : ''}`}
                id={`faq-tab-${index}`}
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === index}
                aria-controls={`faq-panel-${index}`}
                tabIndex={activeCategory === index ? 0 : -1}
                onClick={() => { setActiveCategory(index); setOpenQuestion(null); }}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                data-testid={`faq-tab-${index + 1}`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="faq-list">
            {questionGroups.map((group, categoryIndex) => (
              <div
                className="faq-panel"
                id={`faq-panel-${categoryIndex}`}
                key={categoryIndex}
                role="tabpanel"
                aria-labelledby={`faq-tab-${categoryIndex}`}
                tabIndex={0}
                hidden={activeCategory !== categoryIndex}
              >
                {group.map((index) => {
                  const { question, answer } = questions[index];
                  const isOpen = openQuestion === index;
                  return (
                    <div className={`faq-item reveal${isOpen ? ' is-open' : ''}`} key={question} data-testid={`faq-item-${index + 1}`}>
                      <h3 className="faq-question">
                        <button
                          id={`faq-question-${index}`}
                          type="button"
                          data-testid={`button-faq-question-${index + 1}`}
                          aria-expanded={isOpen}
                          aria-controls={`faq-answer-${index}`}
                          onClick={() => setOpenQuestion(isOpen ? null : index)}
                        >
                          {question}<ChevronRight size={17} aria-hidden="true" />
                        </button>
                      </h3>
                      <div className={`faq-answer${isOpen ? ' is-open' : ''}`} id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} aria-hidden={!isOpen}>
                        <div className="faq-answer-inner"><p>{answer}</p></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
