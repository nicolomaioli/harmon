import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import { PianoKeyboard } from "./piano-keyboard";

function highlighted(container: HTMLElement) {
  return Array.from(container.querySelectorAll('[data-highlighted="true"]')).map((key) =>
    key.getAttribute("data-note"),
  );
}

describe("PianoKeyboard", () => {
  it("renders seven white and five black keys per octave, with no visible labels", () => {
    const { container } = render(<PianoKeyboard octaves={2} />);
    expect(container.querySelectorAll(".piano-keyboard__key--white")).toHaveLength(14);
    expect(container.querySelectorAll(".piano-keyboard__key--black")).toHaveLength(10);
    expect(container.querySelectorAll("text")).toHaveLength(0);
    expect(highlighted(container)).toEqual([]);
  });

  it("repeats pitch classes across octaves and handles enharmonic flats", () => {
    const { container } = render(
      <PianoKeyboard octaves={2} highlightedNotes={["Db", "E#", "invalid"]} />,
    );
    expect(highlighted(container).sort((a, b) => (a ?? "").localeCompare(b ?? ""))).toEqual([
      "C#4",
      "C#5",
      "F4",
      "F5",
    ]);
  });

  it("highlights exact voicings without repeating them", () => {
    const { container } = render(
      <PianoKeyboard startOctave={3} octaves={3} highlightedNotes={["C3", "G3", "E4", "C8"]} />,
    );
    expect(highlighted(container)).toEqual(["C3", "G3", "E4"]);
    expect(screen.getByRole("img")).toHaveAccessibleName(
      /From C3 to B5. Highlighted notes: C3, G3, E4/,
    );
  });

  it("places a marker above the left edge of each C key", () => {
    const { container } = render(<PianoKeyboard octaves={3} />);
    const markers = container.querySelectorAll("line");
    expect(markers).toHaveLength(3);
    markers.forEach((marker, index) => {
      const key = container.querySelector(`[data-note="C${4 + index}"]`)!;
      expect(marker.getAttribute("x1")).toBe(key.getAttribute("x"));
      expect(marker.getAttribute("x2")).toBe(key.getAttribute("x"));
      expect(Number(marker.getAttribute("y1"))).toBeLessThan(Number(key.getAttribute("y")));
      expect(Number(marker.getAttribute("y2"))).toBeLessThan(Number(key.getAttribute("y")));
    });
  });

  it("describes an unhighlighted keyboard accessibly", () => {
    render(<PianoKeyboard />);
    expect(screen.getByRole("img")).toHaveAccessibleName(/No highlighted notes/);
  });

  it("rejects invalid octave ranges", () => {
    expect(() => render(<PianoKeyboard octaves={0} />)).toThrow(RangeError);
    expect(() => render(<PianoKeyboard octaves={1.5} />)).toThrow(RangeError);
    expect(() => render(<PianoKeyboard startOctave={3.5} />)).toThrow(RangeError);
  });
});
