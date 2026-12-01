// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { createElement } from "react";
import { cleanup, render, screen, within } from "@testing-library/react";
import Home from "../client/src/pages/Home";

afterEach(cleanup);

// Catches directing visitors to the company headquarters or retaining stale missing-address claims.
describe("confirmed carwash location", () => {
  it("shows the physical address separately from the company headquarters", () => {
    render(createElement(Home));
    const contacts = within(document.getElementById("contacts")!);
    expect(
      contacts.getByRole("heading", {
        name: "гр. Мартен, 7058, ул. „Капитан Петко войвода“ №19",
      })
    ).toBeTruthy();
    expect(contacts.getByText(/Седалище на дружеството/)).toBeTruthy();
    expect(contacts.getByText(/Витоша №20/)).toBeTruthy();
    expect(screen.queryByText(/Адресът на обекта не е потвърден/)).toBeNull();
    expect(
      screen.queryByText(/Точният адрес на обекта и работното време предстои/)
    ).toBeNull();
  });

  it("opens directions for Captain Petko Voyvoda 19, not Vitosha 20", () => {
    render(createElement(Home));
    const link = screen.getByRole("link", { name: "Навигация в Google Maps" });
    const url = new URL(link.getAttribute("href")!);
    expect(url.origin).toBe("https://www.google.com");
    expect(url.pathname).toBe("/maps/dir/");
    expect(url.searchParams.get("api")).toBe("1");
    expect(url.searchParams.get("destination")).toBe(
      "ул. Капитан Петко войвода 19, 7058 Мартен, България"
    );
    expect(url.searchParams.get("destination")).not.toContain("Витоша");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });
});
