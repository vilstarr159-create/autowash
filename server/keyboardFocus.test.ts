// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { createElement } from "react";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import SiteHeader from "../client/src/components/SiteHeader";
import Home from "../client/src/pages/Home";

// These interactions catch detached focus targets and missing transition focus.
afterEach(cleanup);

describe("keyboard focus lifecycle", () => {
  it("closes the mobile disclosure with Escape from its focused toggle", () => {
    render(createElement(SiteHeader, { onDraft: () => undefined }));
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
    render(createElement(SiteHeader, { onDraft: () => undefined }));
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

  it("returns focus to the connected menu toggle after a mobile-triggered dialog closes", async () => {
    render(createElement(Home));
    const toggle = screen.getByRole("button", { name: "Отвори менюто" });
    fireEvent.click(toggle);
    const mobileNav = screen.getByRole("navigation", {
      name: "Мобилна навигация",
    });
    const trigger = mobileNav.querySelector<HTMLButtonElement>("button")!;
    trigger.focus();
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("button", { name: "Затвори черновата" }));
    await waitFor(() => expect(document.activeElement).toBe(toggle));
  });

  it("moves focus to the preview heading after a valid local draft is reviewed", async () => {
    render(createElement(Home));
    fireEvent.click(document.getElementById("draft-trigger")!);
    fireEvent.change(screen.getByLabelText(/Твоето име/), {
      target: { value: "Иван" },
    });
    const review = screen.getByRole("button", { name: "Прегледай черновата" });
    review.focus();
    fireEvent.click(review);
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByRole("heading", { name: "Черновата е готова за преглед." })
      )
    );
  });

  it("moves focus back to the name field when the draft is edited", async () => {
    render(createElement(Home));
    fireEvent.click(document.getElementById("draft-trigger")!);
    fireEvent.change(screen.getByLabelText(/Твоето име/), {
      target: { value: "Иван" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: "Прегледай черновата" })
    );
    const edit = screen.getByRole("button", { name: "Редактирай" });
    edit.focus();
    fireEvent.click(edit);
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByLabelText(/Твоето име/))
    );
  });
});
