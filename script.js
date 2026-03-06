const STORAGE_KEY = 'migrapro-content-v1';

const defaultData = {
  metaDescription: 'Миграционные услуги в Москве и Московской области: консультации, оформление РВП, ВНЖ, гражданства и трудовых документов.',
  order: ['hero', 'services', 'online', 'benefits', 'catalog', 'form'],
  fields: {
    brandTitle: 'МИГРАПРО',
    brandSubtitle: 'Российское миграционное агентство',
    phone: '+7 (495) 154-33-85',
    topbarCta: 'Бесплатная консультация',
    heroEyebrow: 'Миграционные услуги в Москве и Московской области',
    heroTitle: 'Помогаем иностранным гражданам в оформлении квоты на РВП, РВПО, ВНЖ, гражданства РФ',
    heroText: 'Консультации, юридическое сопровождение и государственные онлайн-сервисы для иностранных граждан и организаций.',
    heroCtaPrimary: 'Задать вопрос',
    heroCtaSecondary: 'Узнать подробнее',
    heroFeature1: 'Опытные специалисты',
    heroFeature2: 'Комплексная юридическая поддержка',
    heroFeature3: 'Гарантия правильности оформления',
    servicesEyebrow: 'Профессиональное сопровождение на всех этапах',
    servicesTitle: 'Услуги для иностранных граждан и организаций',
    onlineTitle: 'Государственные онлайн-сервисы для иностранных граждан',
    onlineText: 'Проверяйте статус документов и получайте важную информацию через удобные сервисы.',
    catalogTitle: 'Услуги по миграционным вопросам',
    formTitle: 'Заполните форму обратной связи',
    formText: 'Мы свяжемся с вами, уточним задачу и подскажем следующий шаг.',
    footerText: 'Миграционные услуги в Москве и Московской области. Помогаем с оформлением документов, консультируем и сопровождаем на всех этапах.',
    footerPhone: '+7 (495) 154-33-85',
    footerHours: 'пн–пт: 09:00–18:00',
    footerAddress: 'Московская область, Одинцовский р-н, п. Новоивановское, ул. Калинина 8'
  },
  services: [
    {
      title: 'Организациям',
      text: 'Полный спектр правовой поддержки для компаний, нанимающих иностранных специалистов. Включая оформление виз и разрешений на работу.',
      button: 'Узнать подробнее',
      accent: false
    },
    {
      title: 'Иностранным гражданам',
      text: 'Консультации и помощь иностранным гражданам в процессе получения РВП, ВНЖ, гражданства и легального пребывания в РФ.',
      button: 'Узнать подробнее',
      accent: true
    }
  ],
  online: [
    'Проверить готовность документов РВП',
    'Проверить готовность документов ВНЖ',
    'Проверка наличия розыскных дел',
    'Проверить действительность разрешения на работу и патента',
    'Узнать идентификационный номер налогоплательщика',
    'Запись в миграционный центр Сахарово'
  ],
  benefits: [
    {
      title: 'Правовая основа проживания',
      text: 'Позволяет легально находиться в РФ, дает возможность получить РВП и обеспечивает соблюдение миграционного законодательства.'
    },
    {
      title: 'Сопровождение на всех этапах',
      text: 'Проверяем документы, подсказываем дальнейшие шаги и бережно ведем клиента от консультации до получения результата.'
    },
    {
      title: 'Помощь с документами',
      text: 'Собираем полный пакет документов, объясняем требования и снижаем риск отказа за счет аккуратной подготовки.'
    }
  ],
  catalog: [
    { icon: 'Р', title: 'Квота на разрешение на временное проживание (РВП)', text: 'Квота РВП — это разрешение для иностранцев без особых оснований на проживание в России.', link: 'Подробнее' },
    { icon: 'В', title: 'Вид на жительство (ВНЖ)', text: 'Документ, позволяющий иностранцу легально жить и работать в России в течение пяти лет.', link: 'Подробнее' },
    { icon: 'Г', title: 'Гражданство РФ', text: 'Сопровождение по вопросам получения гражданства в общем и упрощенном порядке.', link: 'Подробнее' },
    { icon: 'Б', title: 'РВП по браку', text: 'Помощь в подготовке документов и сопровождение по вопросам получения РВП по браку.', link: 'Подробнее' },
    { icon: 'Д', title: 'РВП по детям', text: 'Подбираем корректное основание и объясняем все нюансы оформления.', link: 'Подробнее' },
    { icon: 'Р', title: 'Разрешение на работу / виза в РФ', text: 'Оформление приглашений, разрешений и документов для законного трудоустройства.', link: 'Подробнее' }
  ]
};

function loadData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || structuredClone(defaultData);
  } catch {
    return structuredClone(defaultData);
  }
}

function setMeta(description) {
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', description);
}

function createServiceCard(item) {
  const article = document.createElement('article');
  article.className = `service-card${item.accent ? ' service-card--accent' : ''}`;
  article.innerHTML = `
    <h3>${item.title}</h3>
    <p>${item.text}</p>
    <button class="btn ${item.accent ? 'btn--secondary' : 'btn--primary'}" type="button">${item.button}</button>
  `;
  return article;
}

function createOnlineCard(title) {
  const article = document.createElement('article');
  article.className = 'online-card';
  article.innerHTML = `<div class="online-card__arrow">↗</div><h3>${title}</h3><p>Быстрый доступ к важной информации и статусам документов.</p>`;
  return article;
}

function createBenefitCard(item) {
  const article = document.createElement('article');
  article.className = 'benefit-card';
  article.innerHTML = `<div class="benefit-card__media"></div><h3>${item.title}</h3><p>${item.text}</p>`;
  return article;
}

function createCatalogCard(item) {
  const article = document.createElement('article');
  article.className = 'catalog-card';
  article.innerHTML = `<div class="catalog-card__icon">${item.icon}</div><h3>${item.title}</h3><p>${item.text}</p><a href="#form" class="btn-link">${item.link}</a>`;
  return article;
}

function renderPage() {
  const data = loadData();
  setMeta(data.metaDescription);
  const page = document.getElementById('page');
  page.innerHTML = '';

  const templates = {
    hero: 'hero-template',
    services: 'services-template',
    online: 'online-template',
    benefits: 'benefits-template',
    catalog: 'catalog-template',
    form: 'form-template'
  };

  data.order.forEach((key) => {
    const tpl = document.getElementById(templates[key]);
    if (!tpl) return;
    page.appendChild(tpl.content.cloneNode(true));
  });

  document.querySelectorAll('[data-field]').forEach((node) => {
    const value = data.fields[node.dataset.field];
    if (typeof value === 'string') node.textContent = value;
  });

  const panes = document.querySelector('.service-panes');
  if (panes) data.services.forEach((item) => panes.appendChild(createServiceCard(item)));
  const onlineGrid = document.querySelector('.online-grid');
  if (onlineGrid) data.online.forEach((item) => onlineGrid.appendChild(createOnlineCard(item)));
  const benefitsGrid = document.querySelector('.benefits__grid');
  if (benefitsGrid) data.benefits.forEach((item) => benefitsGrid.appendChild(createBenefitCard(item)));
  const catalogGrid = document.querySelector('.catalog-grid');
  if (catalogGrid) data.catalog.forEach((item) => catalogGrid.appendChild(createCatalogCard(item)));

  wireActions();
}

function wireActions() {
  document.querySelectorAll('[data-scroll]').forEach((button) => {
    button.addEventListener('click', () => {
      const target = document.querySelector(button.dataset.scroll);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const burger = document.querySelector('.burger');
  const mobile = document.getElementById('mobile-menu');
  if (burger && mobile) {
    burger.addEventListener('click', () => {
      const opened = mobile.classList.toggle('is-open');
      mobile.hidden = !opened;
      burger.setAttribute('aria-expanded', String(opened));
    });
  }

  const form = document.querySelector('.contact-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Форма отправлена. В тестовом проекте можно подключить реальный backend или CMS.');
  });
}

renderPage();
