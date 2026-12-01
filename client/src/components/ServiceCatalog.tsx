import { useState } from "react";
import { ArrowUpRight, Check, Plus, Wind } from "lucide-react";
import { categories, services, type ServiceCategory } from "@/lib/catalog";

export default function ServiceCatalog() {
  const [category, setCategory] = useState<ServiceCategory>("all");
  const visible = services.filter(
    service => category === "all" || service.category === category
  );
  return (
    <section
      id="services"
      className="section services-section self-service-catalog"
    >
      <div className="page-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span /> ОТВЪН. ОТВЪТРЕ. ПО ТВОЯ НАЧИН.
            </p>
            <h2>
              Твоят автомобил.
              <br />
              <span className="muted-heading">Чистотата е в твоите ръце.</span>
            </h2>
          </div>
          <div className="heading-note">
            <span className="outline-label">Автомивка на самообслужване</span>
            <p>
              4 клетки за миене и 4 прахосмукачки от последно поколение. Ти
              избираш как да се погрижиш за автомобила си.
            </p>
          </div>
        </div>
        <div
          className="filter-row"
          role="group"
          aria-label="Филтриране на услугите"
        >
          {categories.map(item => (
            <button
              key={item.id}
              className={`filter-button ${category === item.id ? "is-active" : ""}`}
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
            >
              {item.label}
            </button>
          ))}
          <span className="filter-count" aria-live="polite">
            {visible.length}{" "}
            {visible.length === 1 ? "възможност" : "възможности"}
          </span>
        </div>
        <div className="service-grid">
          {visible.map(service => (
            <article className="service-card" key={service.id}>
              {service.image ? (
                <div className="service-photo">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    width="472"
                    height="752"
                  />
                  <span className="image-note">Реална снимка от обекта</span>
                  <span className="photo-number">{service.number}</span>
                </div>
              ) : (
                <div className="service-art vacuum-art" aria-hidden="true">
                  <div className="art-circle">
                    <Wind strokeWidth={1} size={68} />
                  </div>
                  <span className="art-word">
                    ЧИСТО.
                    <br />И ОТВЪТРЕ.
                  </span>
                  <span className="photo-number">{service.number}</span>
                  <span className="equipment-count">04 / ПРАХОСМУКАЧКИ</span>
                </div>
              )}
              <div className="service-body">
                <p className="service-label">{service.label}</p>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <details className="service-details">
                  <summary>
                    Полезно за посещението <Plus size={15} aria-hidden="true" />
                  </summary>
                  <ul>
                    {service.included.map(item => (
                      <li key={item}>
                        <Check size={14} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </details>
                <a className="text-button" href="#approach">
                  Как работи самообслужването{" "}
                  <ArrowUpRight size={19} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="facility-price-note">
          Ценоразписът и точните програми предстоят да бъдат добавени. Провери
          актуалните условия и указания на място.
        </p>
      </div>
    </section>
  );
}
