import { ArrowUpRight, Check, Info } from "lucide-react";
import { packages, vehicles } from "@/lib/catalog";

export default function Packages({
  vehicle,
  onVehicle,
  onSelect,
}: {
  vehicle: string;
  onVehicle: (value: string) => void;
  onSelect: (id: string) => void;
}) {
  const selectedVehicle =
    vehicles.find(item => item.id === vehicle)?.label ?? vehicles[0].label;
  return (
    <section id="packages" className="section packages-section">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span /> ПО-МАЛКО КОЛЕБАНИЕ. ПОВЕЧЕ ЯСНОТА.
            </p>
            <h2>
              Избери своята
              <br />
              <span className="muted-heading">грижа.</span>
            </h2>
          </div>
          <div className="heading-note">
            <span className="outline-label">Предложени пакети</span>
            <p>
              Лесно сравнение на предложения обхват.
              <br />
              Без непотвърдени цени и условия.
            </p>
          </div>
        </div>
        <div className="package-controls">
          <p>За какъв автомобил?</p>
          <div
            className="vehicle-selector"
            role="group"
            aria-label="Тип автомобил"
          >
            {vehicles.map(item => (
              <button
                key={item.id}
                aria-pressed={vehicle === item.id}
                className={vehicle === item.id ? "is-active" : ""}
                onClick={() => onVehicle(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="package-grid">
          {packages.map((pack, index) => (
            <article
              className={`package-card ${pack.featured ? "package-featured" : ""}`}
              key={pack.id}
            >
              <div className="package-topline">
                <span>ПАКЕТ 0{index + 1}</span>
                {pack.featured && (
                  <span className="package-badge">Цялостен подход</span>
                )}
              </div>
              <h3>{pack.title}</h3>
              <p className="package-subtitle">{pack.subtitle}</p>
              <div className="price-pending">
                <span>Цените предстоят</span>
                <small>Да бъдат потвърдени от автомивката</small>
              </div>
              <ul>
                {pack.items.map(item => (
                  <li key={item}>
                    <Check size={16} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="vehicle-indicator">
                За {selectedVehicle.toLocaleLowerCase("bg")}
              </p>
              <button
                className={`button ${pack.featured ? "button-light" : "button-outline"}`}
                onClick={() => onSelect(pack.id)}
              >
                Избери този пакет <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
        <p className="fine-print">
          <Info size={16} aria-hidden="true" /> Пакетите са предложения за
          бъдещия каталог. Обхватът, цената и времето за обслужване се уточняват
          след потвърждение на реалните услуги.
        </p>
      </div>
    </section>
  );
}
