import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vite-plus/test";
import { AppRoutes } from "./routes";

describe("app shell", () => {
  it("navigates from the homepage to the tool and back via the brand", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AppRoutes />
      </MemoryRouter>,
    );
    await user.click(screen.getByRole("link", { name: "Open chord finder" }));
    expect(screen.getByRole("heading", { name: "Chord finder" })).toBeInTheDocument();
    expect(screen.getAllByRole("main")).toHaveLength(1);
    expect(
      within(screen.getByRole("navigation", { name: "Tools" })).getByRole("link", {
        name: "Chord finder",
      }),
    ).toHaveAttribute("aria-current", "page");
    await user.click(screen.getByRole("link", { name: "Harmon" }));
    expect(
      within(screen.getByRole("main")).getByRole("link", { name: "Open chord finder" }),
    ).toHaveAttribute("href", "/chord-finder");
    expect(
      within(screen.getByRole("navigation", { name: "Tools" })).getByRole("link", {
        name: "Chord finder",
      }),
    ).not.toHaveAttribute("aria-current");
  });

  it("loads the chord finder directly", () => {
    render(
      <MemoryRouter initialEntries={["/chord-finder"]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { name: "Chord finder" })).toBeInTheDocument();
    expect(screen.getByRole("list", { name: "Diatonic chords" }).children).toHaveLength(7);
  });

  it("navigates through the mobile sheet and closes it after selection", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AppRoutes />
      </MemoryRouter>,
    );
    await user.click(screen.getByRole("button", { name: "Open navigation" }));
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("link", { name: "Chord finder" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(screen.getByRole("heading", { name: "Chord finder" })).toBeInTheDocument();
  });

  it("dismisses the sheet with Escape and returns focus to its trigger", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AppRoutes />
      </MemoryRouter>,
    );
    const trigger = screen.getByRole("button", { name: "Open navigation" });
    await user.click(trigger);
    await screen.findByRole("dialog");
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("handles unknown routes", () => {
    render(
      <MemoryRouter initialEntries={["/missing"]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/");
  });
});
