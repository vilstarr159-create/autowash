import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Home from "../client/src/pages/Home";

// Missing semantic navigation or false business contacts would break these tests.
describe("public car-care concept page", () => {
  it("exposes a main landmark and section navigation to the service catalog", () => {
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

  it("marks automotive photographs as illustrations, not documented results", () => {
    const html = renderToStaticMarkup(createElement(Home));
    expect(html).toContain("Илюстративно изображение");
    expect(html).toMatch(/alt="[^"]+"/);
    expect(html).toContain("Предложен каталог");
    expect(html).toContain("Цените предстоят");
  });
});
