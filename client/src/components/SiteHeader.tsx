import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { assets } from "@/lib/catalog";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <a
      href="#top"
      className={`brand ${inverse ? "brand-inverse" : ""}`}
      aria-label="Перла-72 — начало"
    >
      <img
        src={assets.logo}
        width="50"
        height="50"
        alt="Нов знак на Перла-72 — перла и водна вълна"
      />
      <span className="brand-copy">
        <span className="wordmark">
          ПЕРЛА<span className="brand-number">72</span>
        </span>
        <span className="brand-caption">АВТОМИВКА & АВТО ГРИЖА</span>
      </span>
    </a>
  );
}

export default function SiteHeader({ onDraft }: { onDraft: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const links = [
    { href: "#services", label: "Услуги" },
    { href: "#packages", label: "Пакети" },
    { href: "#approach", label: "Нашият подход" },
    { href: "#contacts", label: "Контакти" },
  ];
  function closeMenu() {
    setMenuOpen(false);
    menuButton.current?.focus();
  }

  return (
    <>
      <div className="concept-strip">
        <span className="status-dot" />
        <span>НОВА ВИЗУАЛНА КОНЦЕПЦИЯ</span>
        <span className="concept-detail">
          Контактите, услугите и цените предстоят да бъдат потвърдени.
        </span>
      </div>
      <header
        className="site-header"
        onKeyDown={event => {
          if (event.key === "Escape" && menuOpen) {
            event.preventDefault();
            closeMenu();
          }
        }}
      >
        <div className="page-width header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Основна навигация">
            {links.map(link => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <button
            id="draft-trigger"
            className="button button-primary header-cta"
            onClick={onDraft}
          >
            Подготви запитване <ArrowUpRight size={17} aria-hidden="true" />
          </button>
          <button
            ref={menuButton}
            className="menu-toggle"
            aria-label={menuOpen ? "Затвори менюто" : "Отвори менюто"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        {menuOpen && (
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Мобилна навигация"
          >
            {links.map(link => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
            <button
              className="button button-primary"
              onClick={() => {
                closeMenu();
                onDraft();
              }}
            >
              Подготви запитване <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </nav>
        )}
      </header>
    </>
  );
}
