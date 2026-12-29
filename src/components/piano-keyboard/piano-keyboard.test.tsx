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
    expect(container.querySelectorAll('[data-key-type="natural"]')).toHaveLength(14);
    expect(container.querySelectorAll('[data-key-type="accidental"]')).toHaveLength(10);
    expect(container.querySelectorAll("text")).toHaveLength(0);
    expect(highlighted(container)).toEqual([]);
  });

  it("uses a translucent primary fill and opaque primary border for highlighted keys", () => {
    const { container } = render(<PianoKeyboard highlightedNotes={["C4", "C#4"]} />);

    for (const note of ["C4", "C#4"]) {
      const key = container.querySelector(`[data-note="${note}"]`)!;
      expect(key).toHaveClass("fill-primary/75", "stroke-primary");
      expect(key).not.toHaveClass("fill-muted-foreground", "stroke-ring");
    }

    for (const note of ["D4", "D#4"]) {
      const key = container.querySelector(`[data-note="${note}"]`)!;
      expect(key).not.toHaveClass("fill-primary/75", "stroke-primary");
    }
  });

  it("masks underlying white keys only beneath highlighted black keys", () => {
    const { container, rerender } = render(
      <PianoKeyboard highlightedNotes={["C4", "C#4", "F#4"]} />,
    );
    const backdrops = container.querySelectorAll("rect:not([data-note])");
    expect(backdrops).toHaveLength(2);

    for (const backdrop of backdrops) {
      const key = backdrop.nextElementSibling!;
      expect(backdrop).toHaveClass("fill-background");
      expect(key).toHaveAttribute("data-key-type", "accidental");
      expect(key).toHaveAttribute("data-highlighted", "true");
      for (const attribute of ["x", "y", "width", "height", "rx"]) {
        expect(backdrop.getAttribute(attribute)).toBe(key.getAttribute(attribute));
      }
    }

    rerender(<PianoKeyboard highlightedNotes={["C4"]} />);
    expect(container.querySelectorAll("rect:not([data-note])")).toHaveLength(0);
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

  it("extends the drawing horizontally without changing existing key geometry", () => {
    const { container, rerender } = render(<PianoKeyboard octaves={1} />);
    expect(screen.getByRole("img")).toHaveAttribute("viewBox", "0 0 308 205");
    const keyGeometry = () =>
      ["C4", "C#4"].map((note) => {
        const key = container.querySelector(`[data-note="${note}"]`)!;
        return ["x", "y", "width", "height"].map((attribute) => key.getAttribute(attribute));
      });
    const originalGeometry = keyGeometry();

    rerender(<PianoKeyboard octaves={2} />);
    expect(screen.getByRole("img")).toHaveAttribute("viewBox", "0 0 616 205");
    expect(keyGeometry()).toEqual(originalGeometry);
  });

  it("merges caller classes on the scrolling wrapper", () => {
    const { container } = render(<PianoKeyboard className="max-w-xl pb-4" />);
    expect(container.firstElementChild).toHaveClass("overflow-x-auto", "max-w-xl", "pb-4");
    expect(container.firstElementChild).not.toHaveClass("pb-2");
  });

  it("rejects invalid octave ranges", () => {
    expect(() => render(<PianoKeyboard octaves={0} />)).toThrow(RangeError);
    expect(() => render(<PianoKeyboard octaves={1.5} />)).toThrow(RangeError);
    expect(() => render(<PianoKeyboard startOctave={3.5} />)).toThrow(RangeError);
  });
});
