import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vite-plus/test";
import { mockSystemTheme } from "@/test/match-media";
import { ThemeSwitcher } from "./theme-switcher";

describe("ThemeSwitcher", () => {
  it.each([false, true])("defaults to system and follows OS changes (dark: %s)", (dark) => {
    const system = mockSystemTheme(dark);
    render(<ThemeSwitcher />);
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(document.documentElement.classList.contains("dark")).toBe(dark);
    act(() => system.setDark(!dark));
    expect(document.documentElement.classList.contains("dark")).toBe(!dark);
    expect(
      screen.getByRole("button", { name: dark ? "Switch to dark mode" : "Switch to light mode" }),
    ).toBeInTheDocument();
  });

  it("toggles light/dark and updates the accessible action", async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    render(<ThemeSwitcher />);
    const button = screen.getByRole("button", { name: "Switch to dark mode" });
    await user.click(button);
    expect(document.documentElement).toHaveClass("dark");
    await user.click(screen.getByRole("button", { name: "Switch to light mode" }));
    expect(document.documentElement).not.toHaveClass("dark");
  });

  it("keeps the user's explicit choice when the OS theme changes", async () => {
    const user = userEvent.setup();
    const system = mockSystemTheme(true);
    render(<ThemeSwitcher />);
    await user.click(screen.getByRole("button", { name: "Switch to light mode" }));
    act(() => system.setDark(false));
    act(() => system.setDark(true));
    expect(document.documentElement).not.toHaveClass("dark");
    await user.click(screen.getByRole("button", { name: "Switch to dark mode" }));
    act(() => system.setDark(false));
    expect(document.documentElement).toHaveClass("dark");
  });

  it("supports keyboard activation", async () => {
    const user = userEvent.setup();
    render(<ThemeSwitcher />);
    screen.getByRole("button", { name: "Switch to dark mode" }).focus();
    await user.keyboard(" ");
    expect(document.documentElement).toHaveClass("dark");
    await user.keyboard("{Enter}");
    expect(document.documentElement).not.toHaveClass("dark");
  });

  it("resets to system on a fresh mount instead of persisting an override", async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    const first = render(<ThemeSwitcher />);
    await user.click(screen.getByRole("button", { name: "Switch to dark mode" }));
    first.unmount();
    render(<ThemeSwitcher />);
    expect(document.documentElement).not.toHaveClass("dark");
    expect(screen.getByRole("button", { name: "Switch to dark mode" })).toBeInTheDocument();
  });
});
