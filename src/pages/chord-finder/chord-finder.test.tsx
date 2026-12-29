import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vite-plus/test";
import { ChordFinder } from "./chord-finder";

function setup(props = {}) {
  return render(<ChordFinder {...props} />);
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
  it("shows default triads with ascending keyboard voicings", () => {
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
  });

  it("updates only the selected row, keeps its degree stable, and allows returning to the triad", async () => {
    const user = userEvent.setup();
    setup();
    const first = within(rows()[0]);
    await user.selectOptions(first.getByRole("combobox", { name: "C chord variants" }), "Cmaj7");
    expect(first.getByRole("heading", { name: "Cmaj7" })).toBeInTheDocument();
    expect(first.getByLabelText("Notes: C, E, G, B")).toBeInTheDocument();
    expect(first.getByText("I", { exact: true })).toBeInTheDocument();
    expect(highlighted(rows()[0])).toEqual(["C4", "E4", "G4", "B4"]);
    expect(first.getByRole("img")).toHaveAccessibleName(/1-octave/);
    await user.selectOptions(
      within(rows()[2]).getByRole("combobox", { name: "E chord variants" }),
      "Esus4",
    );
    expect(first.getByRole("heading", { name: "Cmaj7" })).toBeInTheDocument();
    expect(within(rows()[2]).getByRole("heading", { name: "Esus4" })).toBeInTheDocument();
    expect(within(rows()[1]).getByRole("heading", { name: "Dm" })).toBeInTheDocument();
    const selector = first.getByRole("combobox", { name: "C chord variants" });
    await user.selectOptions(selector, "C");
    expect(first.getByRole("heading", { name: "C" })).toBeInTheDocument();
    await user.selectOptions(selector, "C");
    expect(selector).toHaveValue("C");
  });

  it("expands an extended chord's keyboard without repeating its notes", async () => {
    const user = userEvent.setup();
    setup();
    const first = within(rows()[0]);
    await user.selectOptions(first.getByRole("combobox", { name: "C chord variants" }), "Cmaj9");
    expect(first.getByRole("heading", { name: "Cmaj9" })).toBeInTheDocument();
    expect(highlighted(rows()[0])).toEqual(["C4", "E4", "G4", "B4", "D5"]);
    expect(first.getByRole("img")).toHaveAccessibleName(/2-octave/);
  });

  it("changes root and scale independently, preserves flat spellings, and resets row selections", async () => {
    const user = userEvent.setup();
    setup();
    await user.selectOptions(
      within(rows()[0]).getByRole("combobox", { name: "C chord variants" }),
      "Cmaj9",
    );
    await user.selectOptions(screen.getByRole("combobox", { name: "Root" }), "Db");
    expect(within(rows()[0]).getByLabelText("Notes: D♭, F, A♭")).toBeInTheDocument();
    expect(rows()[0].querySelector('[data-note="C#4"]')).toHaveAttribute(
      "data-highlighted",
      "true",
    );
    await user.selectOptions(screen.getByRole("combobox", { name: "Root" }), "C");
    expect(within(rows()[0]).getByRole("heading", { name: "C" })).toBeInTheDocument();
    await user.selectOptions(
      within(rows()[5]).getByRole("combobox", { name: "A chord variants" }),
      "Am7",
    );
    await user.selectOptions(screen.getByRole("combobox", { name: "Scale" }), "Minor");
    expect(screen.getByRole("combobox", { name: "Root" })).toHaveValue("C");
    expect(within(rows()[0]).getByRole("heading", { name: "Cm" })).toBeInTheDocument();
    await user.selectOptions(screen.getByRole("combobox", { name: "Root" }), "A");
    expect(screen.getByRole("combobox", { name: "Scale" })).toHaveValue("Minor");
    const minorRow = within(rows()[0]);
    expect(minorRow.getByRole("heading", { name: "Am" })).toBeInTheDocument();
    expect(minorRow.getByText("i", { exact: true })).toBeInTheDocument();
    expect(minorRow.getByLabelText("Notes: A, C, E")).toBeInTheDocument();
  });

  it("falls back to C major for an unknown initial scale", () => {
    setup({ initialScaleId: "missing" });
    expect(within(rows()[0]).getByRole("heading", { name: "C" })).toBeInTheDocument();
  });

  it("supports modes, pentatonic scales, and scales with more than seven degrees", async () => {
    const user = userEvent.setup();
    setup();
    const select = screen.getByRole("combobox", { name: "Scale" });
    await user.selectOptions(select, "Dorian");
    expect(rows()).toHaveLength(7);
    expect(within(rows()[0]).getByRole("heading", { name: "Cm" })).toBeInTheDocument();
    await user.selectOptions(select, "Major pentatonic");
    expect(rows()).toHaveLength(5);
    // D has no conventional triad here, but does have a suspended chord.
    expect(within(rows()[1]).getByRole("heading", { name: "Dsus2" })).toBeInTheDocument();
    await user.selectOptions(select, "Iwato");
    expect(rows()).toHaveLength(5);
    const emptyDegree = within(rows()[1]);
    expect(emptyDegree.getByRole("heading", { name: "D♭" })).toBeInTheDocument();
    expect(emptyDegree.queryByRole("combobox")).not.toBeInTheDocument();
    expect(emptyDegree.queryByRole("img")).not.toBeInTheDocument();
    await user.selectOptions(select, "Chromatic");
    expect(rows()).toHaveLength(12);
  });
});
