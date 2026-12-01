import { useState } from "react";
import { ArrowUpRight, Check, Droplets, Plus } from "lucide-react";
import { categories, services, type ServiceCategory } from "@/lib/catalog";

export default function ServiceCatalog({
  onSelect,
}: {
  onSelect: (id: string) => void;
}) {
  const [category, setCategory] = useState<ServiceCategory>("all");
  const visible = services.filter(
    service => category === "all" || service.category === category
  );
  return (
    <section id="services" className="section services-section">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span /> ГРИЖА ЗА ВСЕКИ ДЕТАЙЛ
            </p>
            <h2>
              Твоят автомобил.
              <br />
              <span className="muted-heading">Твоят избор на грижа.</span>
            </h2>
          </div>
          <div className="heading-note">
            <span className="outline-label">Предложен каталог</span>
            <p>
              От чистия екстериор до свежия салон.
              <br />
              Конкретният обхват предстои да бъде потвърден от автомивката.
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
            {visible.length === 1 ? "предложение" : "предложения"}
          </span>
        </div>
        <div className="service-grid">
          {visible.map(service => (
            <article
              className={`service-card ${!service.image ? "service-card-concept" : ""}`}
              key={service.id}
            >
              {service.image ? (
                <div className="service-photo">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    width="800"
                    height="1000"
                  />
                  <span className="image-note">Илюстративно изображение</span>
                  <span className="photo-number">{service.number}</span>
                </div>
              ) : (
                <div className="service-art" aria-hidden="true">
                  <div className="art-circle">
                    <Droplets strokeWidth={1} size={68} />
                  </div>
                  <span className="art-word">
                    ВСИЧКО.
                    <br />В ДЕТАЙЛА.
                  </span>
                  <span className="photo-number">{service.number}</span>
                </div>
              )}
              <div className="service-body">
                <p className="service-label">{service.label}</p>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <details className="service-details">
                  <summary>
                    Предложен обхват <Plus size={15} aria-hidden="true" />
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
                <button
                  className="text-button"
                  onClick={() => onSelect(service.id)}
                >
                  Подготви запитване{" "}
                  <ArrowUpRight size={19} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
