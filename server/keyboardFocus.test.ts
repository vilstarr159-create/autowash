// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { createElement } from "react";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import SiteHeader from "../client/src/components/SiteHeader";

afterEach(cleanup);

// Missing close handlers must not leave focus in an unmounted mobile disclosure.
describe("mobile keyboard focus lifecycle", () => {
  it("closes the mobile disclosure with Escape from its focused toggle", () => {
    render(createElement(SiteHeader));
    const toggle = screen.getByRole("button", { name: "Отвори менюто" });
    toggle.focus();
    fireEvent.click(toggle);
    fireEvent.keyDown(toggle, { key: "Escape" });
    expect(
      screen.queryByRole("navigation", { name: "Мобилна навигация" })
    ).toBeNull();
    expect(document.activeElement).toBe(toggle);
  });

  it("returns focus to the toggle when a mobile navigation link closes the menu", () => {
    render(createElement(SiteHeader));
    const toggle = screen.getByRole("button", { name: "Отвори менюто" });
    fireEvent.click(toggle);
    const mobileNav = screen.getByRole("navigation", {
      name: "Мобилна навигация",
    });
    const link = mobileNav.querySelector<HTMLAnchorElement>(
      'a[href="#services"]'
    )!;
    link.focus();
    fireEvent.click(link);
    expect(
      screen.queryByRole("navigation", { name: "Мобилна навигация" })
    ).toBeNull();
    expect(document.activeElement).toBe(toggle);
  });

  it("closes the mobile menu when the main location action is followed", () => {
    render(createElement(SiteHeader));
    const toggle = screen.getByRole("button", { name: "Отвори менюто" });
    fireEvent.click(toggle);
    const mobileNav = screen.getByRole("navigation", {
      name: "Мобилна навигация",
    });
    const location = within(mobileNav).getByRole("link", {
      name: "Как да ни намериш",
    });
    expect(location.getAttribute("href")).toBe("#contacts");
    location.focus();
    fireEvent.click(location);
    expect(
      screen.queryByRole("navigation", { name: "Мобилна навигация" })
    ).toBeNull();
    expect(document.activeElement).toBe(toggle);
  });
});

it("references a controlled navigation only when that navigation is mounted", () => {
  render(createElement(SiteHeader));
  const toggle = screen.getByRole("button", { name: "Отвори менюто" });
  expect(toggle.getAttribute("aria-controls")).toBeNull();
  fireEvent.click(toggle);
  expect(toggle.getAttribute("aria-controls")).toBe("mobile-navigation");
  expect(document.getElementById("mobile-navigation")).not.toBeNull();
  fireEvent.click(toggle);
  expect(toggle.getAttribute("aria-controls")).toBeNull();
});
