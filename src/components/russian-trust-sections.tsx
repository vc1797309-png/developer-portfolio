import { paymentFaqAnswers } from '../lib/portfolio-copy';

const guarantees = [
  {
    title: 'Договор',
    text: 'Фиксируем объём, сроки и цену письменно до старта.',
  },
  {
    title: 'Чек и законность',
    text: 'Работаю как самозанятый, чек на оплату.',
  },
  {
    title: 'Без предоплаты',
    text: 'Сначала показываю готовый сайт на тестовой ссылке; оплата — после приёмки.',
  },
  {
    title: '14 дней поддержки',
    text: 'После сдачи бесплатно исправляю ошибки и вношу мелкие правки.',
  },
];

const russianQuestions = [
  {
    question: 'Чем вы лучше конструктора Tilda за 900 ₽ в месяц?',
    answer: 'Конструктор — это инструмент, которым собирать сайт придётся вам самим: структура, тексты, настройки. Я делаю под ключ: вы платите один раз и получаете исходники. Дальше платите только хостинг (~400 ₽/мес) и домен (~300 ₽/год). Мой сайт дешевле конструктора уже на второй год.',
  },
  {
    question: 'Сколько времени занимает разработка?',
    answer: 'Сайт-визитка или лендинг — 3–4 дня, сайт компании — 5–7, многостраничный сайт или каталог — 10–14, портал — от 14 дней. Срок фиксируется в договоре.',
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
    answer: 'Да. В течение первого месяца я бесплатно помогу поменять цены, фото или контакты. Сайт написан на современном стандарте, поэтому при необходимости его сможет доработать любой специалист. Я передам все доступы и инструкцию.',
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
    answer: 'В Омске — да, могу встретиться в центре города. Также весь процесс спокойно ведётся в WhatsApp, Telegram или Max — так даже быстрее.',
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
    answer: 'A business-card site or landing page takes 3–4 days, a company website 5–7 days, a multi-page website or catalog 10–14 days, and a portal 14 days or more. The timeline is written into the agreement.',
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
    answer: 'Yes. During the first month, I’ll help update prices, photos, or contact details for free. The website follows modern development standards, so another professional can maintain it too. I’ll hand over all access and instructions.',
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
    answer: 'Yes, in Omsk I can meet in the city center. We can also handle the whole project through WhatsApp, Telegram, or Max.',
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

export default function RussianTrustSections({ language }: { language: 'ru' | 'en' }) {
  const questions = language === 'ru' ? russianQuestions : englishQuestions;

  return (
    <>
      {language === 'ru' && (
        <section className="section trust-section" aria-labelledby="guarantees-heading" data-testid="section-guarantees">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <p className="section-kicker">УСЛОВИЯ РАБОТЫ</p>
                <h2 id="guarantees-heading">Гарантии и порядок работы</h2>
              </div>
            </div>
            <div className="trust-grid">
              {guarantees.map(({ title, text }, index) => (
                <article className="trust-card reveal" key={title} data-testid={`card-guarantee-${index + 1}`}>
                  <span className="trust-card-index">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <p className="trust-note">
              Портфолио — 5 опубликованных сайтов и 8 концепций выше. Готов показать любой проект и рассказать, как он устроен.
            </p>
          </div>
        </section>
      )}

      <section className="section faq-section" aria-labelledby="faq-heading" data-testid="section-faq">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="section-kicker">FAQ</p>
              <h2 id="faq-heading">{language === 'ru' ? 'Частые вопросы' : 'Frequently asked questions'}</h2>
            </div>
          </div>
          <div className="faq-list">
            {questions.map(({ question, answer }, index) => (
              <details className="faq-item reveal" key={question} data-testid={`faq-item-${index + 1}`}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
