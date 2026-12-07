import { FormEvent, useEffect, useState } from "react";

const services = [
  {
    number: "01",
    label: "Digital audit",
    title: "Комплексный digital-аудит",
    description:
      "Исследуем цифровую инфраструктуру медицинской организации, выявляем точки роста, анализируем конкурентов, рекламные каналы, сайт, SEO, геосервисы и пользовательский путь.",
    items: [
      "Маркетинговый аудит",
      "Аудит сайта",
      "SEO-аудит",
      "Анализ конкурентов",
      "Аудит аналитики",
      "Оптимизация конверсии",
    ],
  },
  {
    number: "02",
    label: "Internet promotion",
    title: "Продвижение в интернете",
    description:
      "Разрабатываем стратегию привлечения целевой аудитории и повышаем эффективность цифровых каналов.",
    items: [
      "SEO-продвижение",
      "Контекстная реклама",
      "Performance-маркетинг",
      "Управление репутацией",
      "Digital-аналитика",
      "Маркетинговая стратегия",
    ],
  },
  {
    number: "03",
    label: "Geo & portals",
    title: "Геосервисы и медицинские порталы",
    description:
      "Управляем присутствием клиники в цифровых сервисах, где пациенты ищут медицинские услуги.",
    items: [
      "Яндекс Карты",
      "2ГИС",
      "Google Maps",
      "Медицинские справочники",
      "Специализированные порталы",
      "Local SEO",
      "Отзывы и репутация",
    ],
  },
  {
    number: "04",
    label: "Web development",
    title: "Дизайн и разработка сайтов",
    description:
      "Создаем современные, функциональные и конверсионные сайты для медицинских организаций с учетом актуальных требований законодательства РФ.",
    items: [
      "UX/UI-дизайн",
      "Корпоративные сайты",
      "Сайты медицинских клиник",
      "Лендинги",
      "Редизайн",
      "Адаптивная разработка",
      "Техническое SEO",
      "Оптимизация конверсии",
    ],
  },
  {
    number: "05",
    label: "Video production",
    title: "Видеопродакшен",
    description:
      "Создаем видеоконтент, который помогает медицинским брендам формировать доверие и экспертное позиционирование.",
    items: [
      "Креативные концепции",
      "Сценарии",
      "Съёмка и монтаж",
      "Интервью с врачами",
      "Презентации клиник",
      "Образовательный контент",
      "Короткие видео",
    ],
  },
  {
    number: "06",
    label: "Social & video",
    title: "Социальные сети и видеоканалы",
    description:
      "Развиваем цифровые площадки медицинских брендов, формируем контент-систему и обеспечиваем регулярное продвижение.",
    items: [
      "SMM-стратегия",
      "Контент-планирование",
      "Ведение каналов",
      "Управление YouTube",
      "Продвижение видеоплатформ",
      "Короткие видео",
      "Дистрибуция контента",
      "Комьюнити-менеджмент",
    ],
  },
];

const process = [
  ["01", "Анализ", "Аудируем текущую digital-инфраструктуру и определяем точки роста."],
  ["02", "Стратегия", "Формируем позиционирование, маркетинговую стратегию и план действий."],
  ["03", "Реализация", "Запускаем сайты, рекламные кампании, контент и digital-инструменты."],
  ["04", "Оптимизация", "Изучаем данные, тестируем гипотезы и повышаем эффективность."],
  ["05", "Развитие", "Масштабируем результат и формируем долгосрочную систему продвижения."],
];

const cases = [
  {
    type: "Сайт медицинской клиники",
    title: "Цифровая экосистема частной клиники",
    className: "case-green",
  },
  {
    type: "Digital-стратегия",
    title: "Система продвижения стоматологии",
    className: "case-purple",
  },
  {
    type: "Продвижение бренда",
    title: "Позиционирование healthcare-бренда",
    className: "case-mixed",
  },
  { type: "Видеоконтент", title: "Экспертный видеоканал для врачей", className: "case-video" },
];

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <a className="brand" href="#top" aria-label="Deswin — на главную">
      <img src="/deswin-logo.svg" alt="" />
      {!compact && <span>DESWIN</span>}
    </a>
  );
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d={diagonal ? "M5 15 15 5M7 5h8v8" : "M3 10h14M12 5l5 5-5 5"} />
    </svg>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="Абстрактная визуализация медицинской аналитики">
      <div className="visual-grid" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="core">
        <div className="core-cross">
          <span />
          <span />
        </div>
        <div className="core-ring" />
      </div>
      <div className="data-card data-a">
        <span>Потенциал канала</span>
        <strong>+ digital</strong>
        <i />
      </div>
      <div className="data-card data-b">
        <span>Система роста</span>
        <div className="bars">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="pulse-dot dot-a" />
      <div className="pulse-dot dot-b" />
      <div className="visual-index">D / 06</div>
    </div>
  );
}

function LegalModal({ type, onClose }: { type: "privacy" | "consent"; onClose: () => void }) {
  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-title"
      onMouseDown={onClose}
    >
      <div className="legal-modal" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-close" type="button" onClick={onClose} aria-label="Закрыть">
          ×
        </button>
        <span className="eyebrow">Правовая информация</span>
        <h2 id="legal-title">
          {type === "privacy"
            ? "Политика конфиденциальности"
            : "Согласие на обработку персональных данных"}
        </h2>
        <p>
          {type === "privacy"
            ? "Настоящий раздел описывает общий подход ИП Озерова к обработке данных, переданных через формы сайта. Данные используются только для связи по обращению, подготовки предложения и исполнения договорных отношений."
            : "Отправляя форму, пользователь добровольно предоставляет согласие ИП Озерова на обработку указанных имени, телефона, email, названия организации и комментария в целях обработки обращения и обратной связи."}
        </p>
        <p>
          Обработка может включать сбор, запись, систематизацию, хранение, уточнение и удаление
          данных. Согласие действует до достижения целей обработки или его отзыва.
        </p>
        <p>
          Для отзыва согласия или уточнения информации направьте запрос на{" "}
          <a href="mailto:design@yandex.ru">design@yandex.ru</a>.
        </p>
        <div className="legal-note">
          Материал является шаблоном и подлежит последующей юридической проверке перед публикацией
          сайта.
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [legal, setLegal] = useState<"privacy" | "consent" | null>(null);

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const nextErrors: Record<string, string> = {};
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const email = String(form.get("email") || "").trim();

    if (!name) nextErrors.name = "Укажите ваше имя";
    if (!phone && !email) nextErrors.phone = "Укажите телефон или email";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Проверьте правильность email";
    }
    if (!form.get("consent")) nextErrors.consent = "Необходимо согласие на обработку данных";

    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length > 0) return;

    const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;
    if (!endpoint) {
      setFormError("Форма ещё не подключена. Пожалуйста, свяжитесь с нами по телефону или email.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          organization: String(form.get("organization") || "").trim(),
          phone,
          email,
          service: String(form.get("service") || ""),
          comment: String(form.get("comment") || "").trim(),
          consent: Boolean(form.get("consent")),
          source: "deswin-website",
          website: String(form.get("website") || ""),
        }),
      });

      if (!response.ok) throw new Error(`Contact endpoint returned ${response.status}`);
      setSubmitted(true);
      formElement.reset();
    } catch {
      setFormError("Не удалось отправить заявку. Попробуйте ещё раз или свяжитесь с нами по телефону или email.");
    } finally {
      setSubmitting(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className={menuOpen ? "nav open" : "nav"} aria-label="Основная навигация">
            <a href="#services" onClick={closeMenu}>
              Услуги
            </a>
            <a href="#healthcare" onClick={closeMenu}>
              Медицинский маркетинг
            </a>
            <a href="#cases" onClick={closeMenu}>
              Проекты
            </a>
            <a href="#about" onClick={closeMenu}>
              О нас
            </a>
            <a href="#contact" onClick={closeMenu}>
              Контакты
            </a>
            <a className="nav-mobile-cta" href="#contact" onClick={closeMenu}>
              Обсудить проект <Arrow />
            </a>
          </nav>
          <a className="button button-small header-cta" href="#contact">
            Обсудить проект <Arrow />
          </a>
          <button
            className={menuOpen ? "menu-button active" : "menu-button"}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Открыть меню"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero section">
          <div className="hero-glow" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <div className="credibility">
                <i /> 6+ лет опыта в digital
              </div>
              <h1>
                Digital-маркетинг
                <br />
                для <em>медицинского</em>
                <br />
                бизнеса
              </h1>
              <p>
                Более 6 лет помогаем медицинским организациям привлекать пациентов, усиливать бренд
                и превращать цифровые каналы в стабильный источник роста.
              </p>
              <div className="hero-actions">
                <a className="button" href="#contact">
                  Обсудить проект <Arrow />
                </a>
                <a className="text-link" href="#services">
                  Наши услуги <Arrow diagonal />
                </a>
              </div>
            </div>
            <HeroVisual />
          </div>
          <div className="container hero-foot">
            <span>Healthcare</span>
            <span>Strategy</span>
            <span>Technology</span>
            <span>Creative production</span>
          </div>
        </section>

        <section className="section trust" id="about">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <span className="eyebrow">Экспертиза / 01</span>
                <h2>
                  Мы понимаем специфику
                  <br />
                  медицинского маркетинга
                </h2>
              </div>
              <p>
                Продвижение медицинских организаций требует не только маркетинговой экспертизы, но и
                понимания отраслевых ограничений, доверия пациентов и требований законодательства.
              </p>
            </div>
            <div className="expertise-grid">
              {[
                ["6+", "лет опыта"],
                ["Health", "Экспертиза в медицинском маркетинге"],
                ["360°", "Комплексный digital-подход"],
                ["РФ", "Учет требований законодательства"],
              ].map(([value, text], index) => (
                <div className="expertise-item" key={text}>
                  <span>0{index + 1}</span>
                  <strong>{value}</strong>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Услуги / 02</span>
              <h2>
                Все инструменты роста —<br />
                <em>в одной системе</em>
              </h2>
            </div>
            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <div className="service-top">
                    <span>{service.number}</span>
                    <small>{service.label}</small>
                    <div className="service-icon">↗</div>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section healthcare" id="healthcare">
          <div className="container healthcare-layout">
            <div className="healthcare-copy">
              <span className="eyebrow">Healthcare / 03</span>
              <h2>
                Медицинский маркетинг — <em>наша специализация</em>
              </h2>
              <p>
                Мы работаем с особенностями медицинской отрасли: доверием пациентов, экспертностью
                врачей, сложными услугами и законодательными ограничениями.
              </p>
              <a className="text-link" href="#contact">
                Обсудить задачу <Arrow diagonal />
              </a>
            </div>
            <div className="healthcare-map">
              <div className="scan-line" />
              <div className="health-core">
                <span>DESWIN</span>
                <strong>
                  HEALTH
                  <br />
                  SYSTEM
                </strong>
              </div>
              {[
                "Поведение аудитории",
                "Позиционирование бренда",
                "Привлечение пациентов",
                "Личный бренд врача",
                "Сайты для медицины",
                "Healthcare-контент",
                "Правовые требования",
              ].map((item, index) => (
                <div className={`health-node node-${index + 1}`} key={item}>
                  <i />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section process-section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <span className="eyebrow">Процесс / 04</span>
                <h2>
                  От анализа к<br />
                  <em>системному росту</em>
                </h2>
              </div>
              <p>
                Выстраиваем прозрачный процесс, в котором каждое решение опирается на данные, задачи
                бизнеса и понимание медицинской отрасли.
              </p>
            </div>
            <div className="process">
              {process.map(([number, title, description]) => (
                <div className="process-step" key={number}>
                  <div className="process-number">{number}</div>
                  <div className="process-dot" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section why">
          <div className="container why-layout">
            <div className="why-title">
              <span className="eyebrow">Подход / 05</span>
              <h2>
                Почему
                <br />
                <em>Deswin</em>
              </h2>
              <div className="why-mark">
                <img src="/deswin-logo.svg" alt="" />
              </div>
            </div>
            <div className="why-list">
              {[
                ["01", "6+ лет опыта", "Практический опыт в digital-маркетинге."],
                [
                  "02",
                  "Специализация на медицине",
                  "Понимаем особенности продвижения медицинских организаций.",
                ],
                [
                  "03",
                  "Комплексный подход",
                  "Объединяем стратегию, разработку, рекламу и контент.",
                ],
                [
                  "04",
                  "Ответственность за результат",
                  "Принимаем решения на основе аналитики, целей бизнеса и эффективности каналов.",
                ],
              ].map(([number, title, text]) => (
                <div className="why-item" key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <i>↗</i>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section cases" id="cases">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <span className="eyebrow">Проекты / 06</span>
                <h2>
                  Digital-проекты,
                  <br />
                  <em>которые формируют рост</em>
                </h2>
              </div>
              <p>
                Направления проектной работы. Визуальные концепции представлены как демонстрационные
                материалы и не относятся к реальным клиентам.
              </p>
            </div>
            <div className="case-grid">
              {cases.map((project, index) => (
                <article className="case-card" key={project.title}>
                  <div className={`case-visual ${project.className}`}>
                    <div className="mock-window">
                      <div className="mock-head">
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="mock-body">
                        <span>КОНЦЕПЦИЯ {String(index + 1).padStart(2, "0")}</span>
                        <b>
                          {index === 0
                            ? "Здоровье начинается с доверия"
                            : index === 1
                              ? "Система точной коммуникации"
                              : index === 2
                                ? "Экспертность в каждой детали"
                                : "Говорим о сложном понятно"}
                        </b>
                        <div className="mock-line" />
                        <div className="mock-line short" />
                      </div>
                    </div>
                    <div className="case-orb" />
                    <span className="placeholder-label">Демонстрационная концепция</span>
                  </div>
                  <div className="case-info">
                    <div>
                      <span>{project.type}</span>
                      <h3>{project.title}</h3>
                    </div>
                    <b>↗</b>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="contact-glow" />
          <div className="container">
            <div className="contact-heading">
              <span className="eyebrow">Новый проект / 07</span>
              <h2>
                Ваш следующий этап роста
                <br />
                <em>начинается здесь</em>
              </h2>
              <p>
                Расскажите о своей медицинской организации. Мы изучим задачу и предложим оптимальное
                решение.
              </p>
            </div>
            <div className="contact-layout">
              <div className="contact-aside">
                <div>
                  <small>Email</small>
                  <a href="mailto:design@yandex.ru">
                    design@yandex.ru <Arrow diagonal />
                  </a>
                </div>
                <div>
                  <small>Телефон</small>
                  <a href="tel:+79818278776">
                    +7 (981) 827-87-76 <Arrow diagonal />
                  </a>
                </div>
                <p>
                  Санкт-Петербург
                  <br />
                  Работаем по всей России
                </p>
              </div>
              <form className="contact-form" onSubmit={submitForm} noValidate>
                <div className="contact-honeypot" aria-hidden="true">
                  <label htmlFor="contact-website">Оставьте это поле пустым</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
                {submitted ? (
                  <div className="success-message" role="status">
                    <div className="success-icon">✓</div>
                    <span>Заявка принята</span>
                    <h3>Спасибо! Ваша заявка отправлена.</h3>
                    <p>Мы свяжемся с вами, чтобы обсудить задачу.</p>
                    <button type="button" className="text-link" onClick={() => setSubmitted(false)}>
                      Отправить ещё одну заявку <Arrow />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="field-grid">
                      <label className={errors.name ? "field error" : "field"}>
                        <span>Имя *</span>
                        <input
                          name="name"
                          placeholder="Как к вам обращаться"
                          aria-invalid={!!errors.name}
                        />
                        {errors.name && <small>{errors.name}</small>}
                      </label>
                      <label className="field">
                        <span>Название организации</span>
                        <input name="organization" placeholder="Название клиники или компании" />
                      </label>
                      <label className={errors.phone ? "field error" : "field"}>
                        <span>Телефон *</span>
                        <input
                          name="phone"
                          type="tel"
                          placeholder="+7 (___) ___-__-__"
                          aria-invalid={!!errors.phone}
                        />
                        {errors.phone && <small>{errors.phone}</small>}
                      </label>
                      <label className={errors.email ? "field error" : "field"}>
                        <span>Email</span>
                        <input
                          name="email"
                          type="email"
                          placeholder="mail@company.ru"
                          aria-invalid={!!errors.email}
                        />
                        {errors.email && <small>{errors.email}</small>}
                      </label>
                      <label className="field field-wide">
                        <span>Интересующая услуга</span>
                        <select name="service" defaultValue="">
                          <option value="" disabled>
                            Выберите направление
                          </option>
                          <option>Digital-аудит</option>
                          <option>Продвижение в интернете</option>
                          <option>Геосервисы и медицинские порталы</option>
                          <option>Разработка сайта</option>
                          <option>Видеопродакшен</option>
                          <option>Социальные сети и видеоканалы</option>
                          <option>Комплексный маркетинг</option>
                          <option>Другое</option>
                        </select>
                      </label>
                      <label className="field field-wide">
                        <span>Комментарий</span>
                        <textarea
                          name="comment"
                          rows={3}
                          placeholder="Коротко расскажите о задаче"
                        />
                      </label>
                    </div>
                    <label className={errors.consent ? "checkbox error" : "checkbox"}>
                      <input type="checkbox" name="consent" />
                      <span className="checkmark">✓</span>
                      <span>
                        Я согласен(на) на обработку персональных данных в соответствии с{" "}
                        <button type="button" onClick={() => setLegal("privacy")}>
                          Политикой конфиденциальности
                        </button>
                        .
                      </span>
                    </label>
                    {errors.consent && <small className="consent-error">{errors.consent}</small>}
                    {formError && <p className="form-error" role="alert">{formError}</p>}
                    <button className="button submit-button" type="submit" disabled={submitting}>
                      {submitting ? "Отправляем…" : "Отправить заявку"} <Arrow />
                    </button>
                    <p className="form-note">
                      Нажимая кнопку, вы соглашаетесь с условиями обработки данных. Мы не передаём
                      контактные данные третьим лицам.
                    </p>
                  </>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <Brand />
              <p>Digital-агентство на пересечении маркетинга, медицины, технологий и дизайна.</p>
            </div>
            <div className="footer-column">
              <span>Навигация</span>
              <a href="#services">Услуги</a>
              <a href="#healthcare">Медицинский маркетинг</a>
              <a href="#cases">Проекты</a>
              <a href="#about">О нас</a>
            </div>
            <div className="footer-column">
              <span>Услуги</span>
              <a href="#services">Digital-аудит</a>
              <a href="#services">Продвижение</a>
              <a href="#services">Разработка сайтов</a>
              <a href="#services">Видеопродакшен</a>
            </div>
            <div className="footer-column">
              <span>Контакты</span>
              <a href="mailto:design@yandex.ru">design@yandex.ru</a>
              <a href="tel:+79818278776">+7 (981) 827-87-76</a>
            </div>
          </div>
          <div className="footer-legal">
            <div>
              <span>ИП Озерова</span>
              <span>ОГРНИП: 324784700309832</span>
              <span>ИНН: 690892207380</span>
            </div>
            <div>
              <button onClick={() => setLegal("privacy")}>Политика конфиденциальности</button>
              <button onClick={() => setLegal("consent")}>Согласие на обработку данных</button>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} DESWIN. Все права защищены.</span>
            <a href="#top">Наверх ↑</a>
          </div>
        </div>
      </footer>
      {legal && <LegalModal type={legal} onClose={() => setLegal(null)} />}
    </>
  );
}
