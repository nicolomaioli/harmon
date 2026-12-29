import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vite-plus/test";
import { ChordFinder } from "./chord-finder";
import { scaleExamples } from "./chord-finder.fixtures";

function setup(props = {}) {
  return render(<ChordFinder examples={scaleExamples} {...props} />);
}

function rows() {
  return within(screen.getByRole("list", { name: "Diatonic chords" })).getAllByRole("listitem");
}

function highlighted(row: HTMLElement) {
  return Array.from(row.querySelectorAll('[data-highlighted="true"]'), (key) =>
    key.getAttribute("data-note"),
  );
}

describe("ChordFinder", () => {
  it("shows seven ordered triads with exact voicings and no additional section or global switches", () => {
    setup();
    expect(rows()).toHaveLength(7);
    const first = within(rows()[0]);
    expect(first.getByRole("heading", { name: "C" })).toBeInTheDocument();
    expect(first.getByLabelText("Notes: C, E, G")).toBeInTheDocument();
    for (const row of rows()) expect(within(row).getByRole("img")).toBeInTheDocument();
    expect(highlighted(rows()[0])).toEqual(["C4", "E4", "G4"]);
    expect(first.getByRole("img")).toHaveAccessibleName(/1-octave/);
    expect(highlighted(rows()[4])).toEqual(["G4", "B4", "D5"]);
    expect(within(rows()[4]).getByRole("img")).toHaveAccessibleName(/2-octave/);
    expect(screen.queryByRole("switch")).not.toBeInTheDocument();
    expect(screen.queryByText(/Keyboards show one ascending/)).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Other chords in this scale" }),
    ).not.toBeInTheDocument();
  });

  it("offers five alternatives for C and only two for E, alongside the base triad", () => {
    setup();
    const c = within(screen.getByRole("group", { name: "C chord variants" }));
    expect(c.getAllByRole("button").map((button) => button.textContent)).toEqual([
      "C",
      "Cmaj7",
      "Csus2",
      "Csus4",
      "C6",
      "Cmaj9",
    ]);
    const e = within(screen.getByRole("group", { name: "E chord variants" }));
    expect(e.getAllByRole("button").map((button) => button.textContent)).toEqual([
      "Em",
      "Em7",
      "Esus4",
    ]);
    expect(c.getByRole("button", { name: "C" })).toHaveAttribute("aria-pressed", "true");
  });

  it("updates only the selected row, keeps its degree stable, and allows returning to the triad", async () => {
    const user = userEvent.setup();
    setup();
    const first = within(rows()[0]);
    await user.click(first.getByRole("button", { name: "Cmaj7" }));
    expect(first.getByRole("heading", { name: "Cmaj7" })).toBeInTheDocument();
    expect(first.getByLabelText("Notes: C, E, G, B")).toBeInTheDocument();
    expect(first.getByText("I", { exact: true })).toBeInTheDocument();
    expect(highlighted(rows()[0])).toEqual(["C4", "E4", "G4", "B4"]);
    expect(first.getByRole("img")).toHaveAccessibleName(/1-octave/);
    await user.click(within(rows()[2]).getByRole("button", { name: "Esus4" }));
    expect(first.getByRole("heading", { name: "Cmaj7" })).toBeInTheDocument();
    expect(within(rows()[2]).getByRole("heading", { name: "Esus4" })).toBeInTheDocument();
    expect(within(rows()[1]).getByRole("heading", { name: "Dm" })).toBeInTheDocument();
    await user.click(first.getByRole("button", { name: "C" }));
    expect(first.getByRole("heading", { name: "C" })).toBeInTheDocument();
    // Pressing the selected option cannot clear the selection.
    await user.click(first.getByRole("button", { name: "C" }));
    expect(first.getByRole("button", { name: "C" })).toHaveAttribute("aria-pressed", "true");
  });

  it("expands an extended chord's keyboard without repeating its notes", async () => {
    const user = userEvent.setup();
    setup();
    const first = within(rows()[0]);
    await user.click(first.getByRole("button", { name: "Cmaj9" }));
    expect(first.getByRole("heading", { name: "Cmaj9" })).toBeInTheDocument();
    expect(highlighted(rows()[0])).toEqual(["C4", "E4", "G4", "B4", "D5"]);
    expect(first.getByRole("img")).toHaveAccessibleName(/2-octave/);
  });

  it.each([
    ["Em", "Em7", 2],
    ["C", "Cmaj9", 0],
  ] as const)(
    "reserves stable keyboard space when switching %s to %s and back",
    async (triad, variant, index) => {
      const user = userEvent.setup();
      setup();
      const row = within(rows()[index]);
      const keyboard = row.getByRole("img");
      const frame = keyboard.parentElement!.parentElement!;
      const initialFrameClass = frame.className;
      const initialAspect = frame.style.getPropertyValue("--keyboard-aspect");
      expect(initialAspect).toBe("616 / 205");
      expect(frame).toHaveClass("aspect-(--keyboard-aspect)", "max-w-80");
      // jsdom has no layout engine; real rendered dimensions are checked in Storybook.
      expect(keyboard.parentElement).toHaveClass(
        "h-full",
        "py-0",
        "[&_svg]:h-full",
        "[&_svg]:w-auto",
      );
      for (const symbol of [variant, triad]) {
        await user.click(row.getByRole("button", { name: symbol }));
        expect(keyboard).toHaveAccessibleName(symbol === triad ? /1-octave/ : /2-octave/);
        expect(frame.className).toBe(initialFrameClass);
        expect(frame.style.getPropertyValue("--keyboard-aspect")).toBe(initialAspect);
      }
    },
  );

  it("changes root and scale fixtures, preserves flat spellings, and resets row selections", async () => {
    const user = userEvent.setup();
    setup();
    await user.click(within(rows()[0]).getByRole("button", { name: "Cmaj9" }));
    await user.selectOptions(screen.getByRole("combobox", { name: "Root" }), "Db");
    expect(within(rows()[0]).getByLabelText("Notes: D♭, F, A♭")).toBeInTheDocument();
    expect(rows()[0].querySelector('[data-note="C#4"]')).toHaveAttribute(
      "data-highlighted",
      "true",
    );
    await user.selectOptions(screen.getByRole("combobox", { name: "Root" }), "C");
    expect(within(rows()[0]).getByRole("heading", { name: "C" })).toBeInTheDocument();
    await user.click(within(rows()[5]).getByRole("button", { name: "Am7" }));
    await user.selectOptions(screen.getByRole("combobox", { name: "Scale" }), "Natural minor");
    expect(screen.getByRole("combobox", { name: "Root" })).toHaveValue("A");
    const minorRow = within(rows()[0]);
    expect(minorRow.getByRole("heading", { name: "Am" })).toBeInTheDocument();
    expect(minorRow.getByText("i", { exact: true })).toBeInTheDocument();
    expect(minorRow.getByLabelText("Notes: A, C, E")).toBeInTheDocument();
  });

  it("supports keyboard selection of variants", async () => {
    const user = userEvent.setup();
    setup();
    const first = within(rows()[0]);
    first.getByRole("button", { name: "Cmaj7" }).focus();
    await user.keyboard(" ");
    expect(first.getByRole("heading", { name: "Cmaj7" })).toBeInTheDocument();
  });

  it("handles missing examples", () => {
    const { container } = setup({ examples: [] });
    expect(container).toBeEmptyDOMElement();
  });
});
