import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Home from "../client/src/pages/Home";

// Missing navigation, false contact channels or inaccurate facility facts break these tests.
describe("public self-service page", () => {
  it("exposes a main landmark and section navigation to the facilities", () => {
    const html = renderToStaticMarkup(createElement(Home));
    expect(html).toMatch(/<main[^>]*id="main-content"/);
    expect(html).toMatch(/<nav[^>]*aria-label=/);
    expect(html).toContain('id="services"');
    expect(html).toContain('href="#services"');
  });

  it("distinguishes missing contact channels from callable links", () => {
    const html = renderToStaticMarkup(createElement(Home));
    expect(html).toContain('id="contacts"');
    expect(html).toContain("208951603");
    expect(html).toContain("Седалище на дружеството");
    expect(html).not.toMatch(/href="(?:tel:|mailto:)/);
  });

  it("renders owner-supplied object photographs and both confirmed facilities", () => {
    const html = renderToStaticMarkup(createElement(Home));
    expect(html).toContain("4 клетки за миене");
    expect(html).toContain("4 прахосмукачки");
    expect(html).toContain("последно поколение");
    expect(html).toContain(
      "/manus-storage/public/perla-self-service_fb794544.webp"
    );
    expect(html).toContain(
      "/manus-storage/public/perla-pink-foam_8b93e03b.webp"
    );
    expect(html).not.toContain("Илюстративно изображение");
    expect(html).not.toContain("Предложен каталог");
  });

  it("uses the wash-bay photograph in the first service card", () => {
    const html = renderToStaticMarkup(createElement(Home));
    expect(html).toMatch(
      /class="service-photo"><img[^>]+src="\/images\/perla-wash-bay\.webp"/
    );
  });

  it("uses the control-panel photograph for the vacuum service and avoids combined capacity copy", () => {
    const html = renderToStaticMarkup(createElement(Home));
    expect(html).toMatch(
      /class="service-photo"><img[^>]+src="\/images\/perla-control-panel\.webp"/
    );
    expect(html).not.toContain("4 клетки за миене и 4 прахосмукачки");
    expect(html).not.toContain("4-те клетки за миене и 4-те прахосмукачки");
    expect(html).not.toContain("4 клетки · 4 прахосмукачки");
  });

  it("keeps the services section customer-facing instead of exposing draft notes", () => {
    const html = renderToStaticMarkup(createElement(Home));
    const servicesSection = html.slice(
      html.indexOf('id="services"'),
      html.indexOf('id="approach"')
    );
    expect(servicesSection).toContain("Избери как да се погрижиш за автомобила си.");
    expect(servicesSection).not.toContain("точните програми предстоят да бъдат добавени");
    expect(servicesSection).not.toContain("facility-price-note");
  });

  it("includes the newly uploaded real facility photographs in the gallery", () => {
    const html = renderToStaticMarkup(createElement(Home));
    expect(html).toContain("/images/perla-exterior-sign.webp");
    expect(html).toContain("/images/perla-wash-bay.webp");
    expect(html).toContain("/images/perla-control-panel.webp");
    expect(html).toContain("/images/perla-instructions.webp");
  });

  it("keeps the header focused on the brand and primary navigation", () => {
    const html = renderToStaticMarkup(createElement(Home));
    expect(html).toContain('src="/images/perla-logo.png"');
    expect(html).not.toContain("Цените, контактите и работното време");
    expect(html).not.toContain("4 КЛЕТКИ · 4 ПРАХОСМУКАЧКИ");
  });
});
