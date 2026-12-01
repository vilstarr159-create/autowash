// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { createElement } from "react";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import Home from "../client/src/pages/Home";

afterEach(cleanup);

// Catches old booking journeys, incorrect category filtering and detached lightbox focus.
describe("self-service visitor journey", () => {
  it("offers object information rather than an appointment or package flow", () => {
    render(createElement(Home));
    expect(screen.getByRole("heading", { level: 1 }).textContent).toMatch(
      /сам/
    );
    expect(
      document.querySelector('a.header-cta[href="#contacts"]')
    ).not.toBeNull();
    expect(
      screen.queryByRole("button", { name: /Подготви запитване/ })
    ).toBeNull();
    expect(screen.queryByRole("group", { name: /тип автомобил/i })).toBeNull();
  });

  it("filters washing and vacuum facilities independently and restores both", () => {
    render(createElement(Home));
    const section = within(document.getElementById("services")!);
    fireEvent.click(section.getByRole("button", { name: "Прахосмукачки" }));
    expect(section.getAllByRole("article")).toHaveLength(1);
    expect(
      section.getByRole("heading", { name: "4 прахосмукачки" })
    ).toBeTruthy();
    expect(
      section.queryByRole("heading", { name: "4 клетки за миене" })
    ).toBeNull();
    fireEvent.click(section.getByRole("button", { name: "Клетки за миене" }));
    expect(section.getAllByRole("article")).toHaveLength(1);
    expect(
      section.getByRole("heading", { name: "4 клетки за миене" })
    ).toBeTruthy();
    fireEvent.click(section.getByRole("button", { name: "Всичко" }));
    expect(section.getAllByRole("article")).toHaveLength(2);
  });

  it("opens the actual photograph, changes images and restores the triggering tile focus", async () => {
    render(createElement(Home));
    const tile = screen.getByRole("button", {
      name: "Отвори снимка: Обектът на Перла",
    });
    tile.focus();
    fireEvent.click(tile);
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("img").getAttribute("src")).toBe(
      "/manus-storage/public/perla-self-service_fb794544.webp"
    );
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Следваща снимка" })
    );
    expect(within(dialog).getByRole("img").getAttribute("src")).toBe(
      "/manus-storage/public/perla-pink-foam_8b93e03b.webp"
    );
    fireEvent.keyDown(dialog, { key: "ArrowLeft" });
    expect(within(dialog).getByRole("img").getAttribute("src")).toBe(
      "/manus-storage/public/perla-self-service_fb794544.webp"
    );
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Затвори снимката" })
    );
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(tile));
  });
});

// Fragment links must move the keyboard position, not only the viewport.
describe("fragment keyboard destinations", () => {
  it("moves focus to the main landmark when the skip link is activated", () => {
    render(createElement(Home));
    const skip = screen.getByRole("link", { name: "Към основното съдържание" });
    skip.focus();
    fireEvent.click(skip);
    expect(document.activeElement).toBe(
      document.getElementById("main-content")
    );
  });

  it("moves focus back to the page start from the footer", () => {
    render(createElement(Home));
    const back = screen.getByRole("link", { name: "Към началото" });
    back.focus();
    fireEvent.click(back);
    expect(document.activeElement).toBe(document.getElementById("top"));
  });

  it("moves focus to the page start when the brand link is activated", () => {
    render(createElement(Home));
    const brand = screen.getAllByRole("link", { name: "Перла-72 — начало" })[0];
    brand.focus();
    fireEvent.click(brand);
    expect(document.activeElement).toBe(document.getElementById("top"));
  });
});
