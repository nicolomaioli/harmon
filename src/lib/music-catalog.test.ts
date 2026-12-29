import { describe, expect, it } from "vite-plus/test";
import { getCatalogScale, scaleCatalog, scaleTypes } from "./music-catalog";

function getScale(root: string, type: string) {
  const option = scaleCatalog.find((item) => item.root === root && item.type === type);
  if (!option) throw new Error(`Missing scale: ${root} ${type}`);
  return getCatalogScale(option);
}

describe("music catalog", () => {
  it("puts major, minor and all seven modes before the remaining scales alphabetically", () => {
    expect(scaleTypes.slice(0, 9)).toEqual([
      "major",
      "minor",
      "ionian",
      "dorian",
      "phrygian",
      "lydian",
      "mixolydian",
      "aeolian",
      "locrian",
    ]);
    const remaining = scaleTypes.slice(9);
    expect(remaining).toEqual([...remaining].sort((a, b) => a.localeCompare(b, "en")));
    expect(new Set(scaleTypes).size).toBe(scaleTypes.length);
  });

  it("maps harmony to display symbols and degree labels, with familiar chords first", () => {
    const scale = getScale("Db", "major");
    expect(scale.degrees.map(({ numeral }) => numeral)).toEqual([
      "I",
      "ii",
      "iii",
      "IV",
      "V",
      "vi",
      "vii°",
    ]);
    expect(scale.degrees[0].chords.slice(0, 5).map(({ symbol }) => symbol)).toEqual([
      "D♭",
      "D♭maj7",
      "D♭sus2",
      "D♭sus4",
      "D♭6",
    ]);
  });

  it("filters chords by scale pitches while retaining enharmonic chord spellings", () => {
    const scale = getScale("C", "major");
    const tonicSymbols = scale.degrees[0].chords.map(({ symbol }) => symbol);
    expect(tonicSymbols).toContain("Cmaj13");
    expect(tonicSymbols).not.toContain("C7");
    // E♯ sounds as F: pitch-class membership must not discard this chord.
    expect(scale.degrees[5].chords.find(({ symbol }) => symbol === "Am♯5")).toMatchObject({
      notes: ["A", "C", "E#"],
    });
  });
});
