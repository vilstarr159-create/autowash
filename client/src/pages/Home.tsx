import { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  FileText,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import SiteHeader, { Brand } from "@/components/SiteHeader";
import ServiceCatalog from "@/components/ServiceCatalog";
import Packages from "@/components/Packages";
import RequestDialog from "@/components/RequestDialog";
import { assets, questions } from "@/lib/catalog";

export default function Home() {
  const [draftOpen, setDraftOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("complete");
  const [vehicle, setVehicle] = useState("car");
  const returnFocus = useRef<HTMLElement | null>(null);
  function openDraft(service = "complete") {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setSelectedService(service);
    setDraftOpen(true);
  }

  return (
    <div id="top" className="site-shell">
      <a href="#main-content" className="skip-link">
        Към основното съдържание
      </a>
      <SiteHeader onDraft={() => openDraft()} />
      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <img
            className="hero-image"
            src={assets.hero}
            alt="Илюстративно изображение на графитен автомобил с водни капки"
            fetchPriority="high"
            width="1920"
            height="1080"
          />
          <div className="hero-shade" />
          <div className="page-width hero-inner">
            <div className="hero-content">
              <p className="eyebrow hero-eyebrow">
                <span /> ПЕРЛА-72 · АВТОМОБИЛНА ГРИЖА
              </p>
              <h1 id="hero-title">
                Чистота,
                <br />
                която се
                <br />
                <span>усеща.</span>
              </h1>
              <p className="hero-description">
                От първия поглед до всеки детайл.
                <br />
                Открий новата визия на грижата за твоя автомобил.
              </p>
              <div className="hero-actions">
                <a href="#services" className="button button-primary">
                  Разгледай услугите{" "}
                  <ArrowUpRight size={19} aria-hidden="true" />
                </a>
                <a href="#packages" className="button button-ghost">
                  Избери своя пакет
                </a>
              </div>
              <div className="hero-signature">
                <span className="signature-line" /> С ГРИЖА. ДО ПОСЛЕДНИЯ
                ДЕТАЙЛ.
              </div>
            </div>
          </div>
          <div className="hero-bottom page-width">
            <a href="#services" className="explore-link">
              <ArrowDown size={17} aria-hidden="true" /> Открий повече
            </a>
            <span>Илюстративно изображение · Нова визуална концепция</span>
          </div>
          <span className="hero-sideword" aria-hidden="true">
            PERLA / 72
          </span>
        </section>
        <div className="care-ribbon">
          <div className="page-width ribbon-inner">
            <span>
              <Sparkles size={22} strokeWidth={1.4} aria-hidden="true" />
              Чист екстериор
            </span>
            <span>
              <ShieldCheck size={22} strokeWidth={1.4} aria-hidden="true" />
              Свеж интериор
            </span>
            <span>
              <FileText size={22} strokeWidth={1.4} aria-hidden="true" />
              Ясен обхват на грижата
            </span>
            <a href="#contacts">
              Перла-72 ЕООД <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <ServiceCatalog onSelect={openDraft} />
        <section id="approach" className="section approach-section">
          <div className="page-width approach-layout">
            <div className="approach-intro">
              <p className="eyebrow">
                <span /> НАШИЯТ ПОДХОД КЪМ САЙТА
              </p>
              <h2>
                Добрата грижа
                <br />
                започва с<br />
                <span>яснота.</span>
              </h2>
              <p>
                Изборът трябва да е лесен. Затова подреждаме услугите разбираемо
                и отличаваме потвърдената информация от тази, която предстои.
              </p>
              <a className="text-button" href="#packages">
                Открий подходящия пакет{" "}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            <div className="approach-steps">
              <article>
                <span className="step-number">01</span>
                <div>
                  <h3>Избери какво е важно.</h3>
                  <p>
                    Екстериор, интериор или комплексна грижа. Разгледай
                    предложенията и сравни обхвата.
                  </p>
                </div>
              </article>
              <article>
                <span className="step-number">02</span>
                <div>
                  <h3>Уточни детайлите.</h3>
                  <p>
                    Тип автомобил, желана услуга и удобно посещение. Подготви
                    чернова, без да изпращаш лични данни към автомивката.
                  </p>
                </div>
              </article>
              <article>
                <span className="step-number">03</span>
                <div>
                  <h3>Без неясни обещания.</h3>
                  <p>
                    Реални цени и записване ще се добавят след потвърждение.
                    Черновата не е заявка и не е запазен час.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <Packages
          vehicle={vehicle}
          onVehicle={setVehicle}
          onSelect={openDraft}
        />
        <section className="draft-banner">
          <div className="page-width draft-banner-inner">
            <div>
              <p className="eyebrow">
                <span /> СЛЕДВАЩАТА СТЪПКА, БЕЗ ИЗЛИШНО УСИЛИЕ
              </p>
              <h2>
                Твоята грижа.
                <br />В няколко лесни стъпки.
              </h2>
              <p>
                Подготви чернова на запитване. Прегледай я и я свали за себе си.
                <br />
                Нищо не се изпраща към автомивката.
              </p>
            </div>
            <div className="draft-banner-action">
              <button
                className="button button-light"
                onClick={() => openDraft()}
              >
                Подготви запитване <ArrowUpRight size={20} aria-hidden="true" />
              </button>
              <span>
                <FileText size={14} aria-hidden="true" /> Само локален преглед ·
                Не потвърждава час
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
                <span className="outline-label">
                  Контакти · Предстои попълване
                </span>
                <p>
                  Добавяме само потвърдени данни.
                  <br />
                  Без измислени телефони и адреси за посещение.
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
                <p>Канал за запитвания след потвърждение.</p>
              </div>
              <div className="contact-tile">
                <CalendarDays strokeWidth={1.5} size={24} aria-hidden="true" />
                <span>РАБОТНО ВРЕМЕ</span>
                <h3>Предстои уточняване</h3>
                <p>Графикът още не е предоставен.</p>
              </div>
            </div>
            <div className="location-note">
              <div className="location-icon">
                <MapPin size={27} strokeWidth={1.4} aria-hidden="true" />
              </div>
              <div>
                <p className="eyebrow">Седалище на дружеството</p>
                <h3>гр. Мартен, Витоша №20</h3>
                <p>
                  Това е фирменото седалище, а не потвърден адрес на
                  автомивката.
                  <br />
                  Точният адрес за посещение и картата предстоят да бъдат
                  добавени.
                </p>
              </div>
              <span className="outline-label">
                Адресът на обекта не е потвърден
              </span>
            </div>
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
                <span className="muted-heading">да продължиш.</span>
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
              Грижа за автомобила.
              <br />
              <span>Яснота във всеки детайл.</span>
            </p>
            <a href="#top" className="back-top">
              Към началото <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Перла-72 ЕООД · ЕИК 208951603
            </span>
            <span>Нова идентичност · Визуална концепция</span>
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
      <RequestDialog
        open={draftOpen}
        onOpenChange={setDraftOpen}
        initialService={selectedService}
        initialVehicle={vehicle}
        onReturnFocus={() => returnFocus.current?.focus()}
      />
    </div>
  );
}
