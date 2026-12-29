import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vite-plus/test";
import { ChordFinderPreview } from "./chord-finder-preview";
import { scaleExamples } from "./chord-finder.fixtures";

function setup(props = {}) {
  return render(<ChordFinderPreview examples={scaleExamples} {...props} />);
}

function diatonic() {
  return within(screen.getByRole("list", { name: "Diatonic chords" }));
}

describe("ChordFinderPreview", () => {
  it("shows seven ordered triads with notes and a keyboard in every row", () => {
    setup();
    const rows = diatonic().getAllByRole("listitem");
    expect(rows).toHaveLength(7);
    expect(within(rows[0]).getByRole("heading", { name: "C" })).toBeInTheDocument();
    expect(within(rows[0]).getByLabelText("Notes: C, E, G")).toBeInTheDocument();
    for (const row of rows) expect(within(row).getByRole("img")).toBeInTheDocument();
    const selected = rows[0].querySelectorAll('[data-highlighted="true"]');
    expect(Array.from(selected, (key) => key.getAttribute("data-note"))).toEqual([
      "C4",
      "E4",
      "G4",
      "C5",
      "E5",
      "G5",
    ]);
  });

  it("switches to sevenths and removes duplicate results from the other section", async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByRole("switch", { name: "Include 7th" }));
    expect(diatonic().getByRole("heading", { name: "Cmaj7" })).toBeInTheDocument();
    expect(diatonic().getByLabelText("Notes: C, E, G, B")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { name: "Cmaj7" })).toHaveLength(1);
    expect(
      within(screen.getByRole("list", { name: "C chords" })).getByRole("heading", { name: "C" }),
    ).toBeInTheDocument();
  });

  it("changes supported root and scale fixtures, preserving flat note spellings", async () => {
    const user = userEvent.setup();
    setup();
    await user.selectOptions(screen.getByRole("combobox", { name: "Root" }), "Db");
    expect(diatonic().getByLabelText("Notes: D♭, F, A♭")).toBeInTheDocument();
    const row = diatonic().getAllByRole("listitem")[0];
    expect(row.querySelector('[data-note="C#4"]')).toHaveAttribute("data-highlighted", "true");
    await user.selectOptions(screen.getByRole("combobox", { name: "Scale" }), "Natural minor");
    expect(screen.getByRole("combobox", { name: "Root" })).toHaveValue("A");
    const minorRow = within(diatonic().getAllByRole("listitem")[0]);
    expect(minorRow.getByRole("heading", { name: "Am" })).toBeInTheDocument();
    expect(minorRow.getByText("i", { exact: true })).toBeInTheDocument();
    expect(minorRow.getByLabelText("Notes: A, C, E")).toBeInTheDocument();
  });

  it("filters other chords without changing diatonic results", async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByRole("button", { name: "Suspended" }));
    expect(screen.getByRole("status")).toHaveTextContent("10 chords");
    expect(screen.queryByRole("heading", { name: "C6" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Csus2" })).toBeInTheDocument();
    expect(diatonic().getAllByRole("listitem")).toHaveLength(7);
  });

  it("shows an empty state when seventh chords are already in the first section", () => {
    setup({ initialSevenths: true, initialFamily: "Seventh" });
    expect(screen.getByRole("status")).toHaveTextContent("0 chords");
    expect(screen.getByText(/No other seventh chords/)).toBeInTheDocument();
  });
});
