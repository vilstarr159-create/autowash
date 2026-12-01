import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  Droplets,
  Hand,
  Mail,
  MapPin,
  Phone,
  Wind,
} from "lucide-react";
import SiteHeader, { Brand } from "@/components/SiteHeader";
import ServiceCatalog from "@/components/ServiceCatalog";
import ObjectGallery from "@/components/ObjectGallery";
import { assets, location, questions } from "@/lib/catalog";

export default function Home() {
  return (
    <div id="top" className="site-shell" tabIndex={-1}>
      <a
        href="#main-content"
        className="skip-link"
        onClick={() => document.getElementById("main-content")?.focus()}
      >
        Към основното съдържание
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section
          className="hero self-service-hero"
          aria-labelledby="hero-title"
        >
          <img
            className="hero-image"
            src={assets.hero}
            alt="Реалният обект на автомивка Перла: фасада и клетки за миене на самообслужване"
            fetchPriority="high"
            width="1800"
            height="1350"
          />
          <div className="hero-shade" />
          <div className="page-width hero-inner">
            <div className="hero-content">
              <p className="eyebrow hero-eyebrow">
                <span /> ПЕРЛА · АВТОМИВКА НА САМООБСЛУЖВАНЕ
              </p>
              <h1 id="hero-title">
                Измий сам.
                <br />
                Усети
                <br />
                <span>разликата.</span>
              </h1>
              <p className="hero-description">
                Твоят автомобил. Твоят ритъм. Твоят блясък.
                <br />4 клетки за миене и 4 прахосмукачки от последно поколение.
              </p>
              <div className="hero-actions">
                <a href="#services" className="button button-primary">
                  Открий самообслужването{" "}
                  <ArrowUpRight size={19} aria-hidden="true" />
                </a>
                <a href="#gallery" className="button button-ghost">
                  Разгледай обекта
                </a>
              </div>
              <div className="hero-signature">
                <span className="signature-line" /> ЧИСТОТАТА Е В ТВОИТЕ РЪЦЕ.
              </div>
            </div>
          </div>
          <div className="hero-bottom page-width">
            <a href="#services" className="explore-link">
              <ArrowDown size={17} aria-hidden="true" /> Открий повече
            </a>
            <span>Реална снимка от автомивка Перла</span>
          </div>
          <span className="hero-sideword" aria-hidden="true">
            SELF / SERVICE
          </span>
        </section>
        <div className="care-ribbon">
          <div className="page-width ribbon-inner">
            <span>
              <Droplets size={22} strokeWidth={1.4} aria-hidden="true" />4
              клетки за миене
            </span>
            <span>
              <Wind size={22} strokeWidth={1.4} aria-hidden="true" />4
              прахосмукачки
            </span>
            <span>
              <Hand size={22} strokeWidth={1.4} aria-hidden="true" />
              Изцяло на самообслужване
            </span>
            <a href="#contacts">
              Перла-72 ЕООД <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <ServiceCatalog />
        <section id="approach" className="section approach-section">
          <div className="page-width approach-layout">
            <div className="approach-intro">
              <p className="eyebrow">
                <span /> ЛЕСНО. САМОСТОЯТЕЛНО. ПО ТВОЯ НАЧИН.
              </p>
              <h2>
                Ти държиш
                <br />
                <span>контрола.</span>
              </h2>
              <p>
                Миене отвън и грижа отвътре — на самообслужване. Следвай
                указанията на оборудването и отдели внимание на детайлите, които
                са важни за теб.
              </p>
              <a className="text-button" href="#gallery">
                Виж реалния обект <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            <div className="approach-steps">
              <article>
                <span className="step-number">01</span>
                <div>
                  <h3>Избери клетка.</h3>
                  <p>
                    Използвай една от 4-те клетки за миене. Преди да започнеш,
                    запознай се с инструкциите и условията на панела.
                  </p>
                </div>
              </article>
              <article>
                <span className="step-number">02</span>
                <div>
                  <h3>Измий по своя начин.</h3>
                  <p>
                    Управлявай миенето сам според указанията на място. Наличните
                    програми и актуалните цени се проверяват на обекта.
                  </p>
                </div>
              </article>
              <article>
                <span className="step-number">03</span>
                <div>
                  <h3>Завърши и отвътре.</h3>
                  <p>
                    За интериора използвай една от 4-те прахосмукачки от
                    последно поколение. Малките детайли правят усещането за
                    чистота цялостно.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <ObjectGallery />
        <section className="draft-banner visit-banner">
          <div className="page-width draft-banner-inner">
            <div>
              <p className="eyebrow">
                <span /> ОТВЪН БЛЯСЪК. ОТВЪТРЕ СВЕЖЕСТ.
              </p>
              <h2>
                Четири клетки.
                <br />
                Безброй детайли.
              </h2>
              <p>
                Открий Перла — автомивка на самообслужване.
                <br />
                {location.address}
              </p>
            </div>
            <div className="draft-banner-action">
              <a className="button button-light" href="#contacts">
                Информация за посещение{" "}
                <ArrowUpRight size={20} aria-hidden="true" />
              </a>
              <span>
                <MapPin size={14} aria-hidden="true" /> Само потвърдени данни за
                обекта
              </span>
            </div>
          </div>
        </section>
        <section id="contacts" className="section contacts-section">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="eyebrow">
                  <span /> ПЕРЛА-72
                </p>
                <h2>
                  Нека бъдем
                  <br />
                  <span className="muted-heading">на една вълна.</span>
                </h2>
              </div>
              <div className="heading-note">
                <span className="outline-label">Адресът е потвърден</span>
                <p>
                  Намери ни на ул. „Капитан Петко войвода“ №19 в Мартен.
                  Телефонът, имейлът и работното време предстои да бъдат
                  добавени.
                </p>
              </div>
            </div>
            <div className="contact-grid">
              <div className="contact-tile">
                <Phone strokeWidth={1.5} size={24} aria-hidden="true" />
                <span>ТЕЛЕФОН</span>
                <h3>Предстои добавяне</h3>
                <p>Директен контакт след потвърждение.</p>
              </div>
              <div className="contact-tile">
                <Mail strokeWidth={1.5} size={24} aria-hidden="true" />
                <span>ИМЕЙЛ</span>
                <h3>Предстои добавяне</h3>
                <p>Канал за въпроси след потвърждение.</p>
              </div>
              <div className="contact-tile">
                <CalendarDays strokeWidth={1.5} size={24} aria-hidden="true" />
                <span>РАБОТНО ВРЕМЕ</span>
                <h3>Предстои уточняване</h3>
                <p>Графикът още не е предоставен.</p>
              </div>
            </div>
            <div className="location-note confirmed-location">
              <div className="location-icon">
                <MapPin size={27} strokeWidth={1.4} aria-hidden="true" />
              </div>
              <div>
                <p className="eyebrow">Адрес на автомивката</p>
                <h3>{location.address}</h3>
                <p>
                  Тук ще откриеш 4-те клетки за миене и 4-те прахосмукачки на
                  самообслужване.
                </p>
              </div>
              <a
                className="button button-primary"
                href={location.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Навигация в Google Maps{" "}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            <p className="business-location-note">
              <strong>Седалище на дружеството:</strong> Перла-72 ЕООД, ЕИК
              208951603 — гр. Мартен, Витоша №20. Това е адресът на управление,
              а не адресът за посещение.
            </p>
          </div>
        </section>
        <section className="section faq-section">
          <div className="page-width faq-layout">
            <div>
              <p className="eyebrow">
                <span /> ПОЛЕЗНО Е ДА ЗНАЕШ
              </p>
              <h2>
                Преди
                <br />
                <span className="muted-heading">посещението.</span>
              </h2>
            </div>
            <div className="faq-list">
              {questions.map(item => (
                <details key={item.question}>
                  <summary>
                    {item.question}
                    <ChevronDown size={19} aria-hidden="true" />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="page-width">
          <div className="footer-top">
            <Brand inverse />
            <p>
              Автомивка на самообслужване.
              <br />
              <span>Чистотата е в твоите ръце.</span>
            </p>
            <a
              href="#top"
              className="back-top"
              onClick={() => document.getElementById("top")?.focus()}
            >
              Към началото <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Перла-72 ЕООД · ЕИК 208951603
            </span>
            <span>4 клетки · 4 прахосмукачки · Реални снимки</span>
            <a
              href="https://web.company.guru/208951603"
              target="_blank"
              rel="noopener noreferrer"
            >
              Фирмени данни <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
