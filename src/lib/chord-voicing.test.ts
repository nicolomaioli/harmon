import { describe, expect, it } from "vite-plus/test";
import { getChordVoicing } from "./chord-voicing";

describe("getChordVoicing", () => {
  it("keeps a C triad in one octave without doubling notes", () => {
    expect(getChordVoicing(["C", "E", "G"])).toEqual({
      highlightedNotes: ["C4", "E4", "G4"],
      startOctave: 4,
      octaves: 1,
    });
  });

  it.each([
    [
      ["G", "B", "D"],
      ["G4", "B4", "D5"],
    ],
    [
      ["C", "E", "G", "B", "D"],
      ["C4", "E4", "G4", "B4", "D5"],
    ],
    [
      ["C", "E", "G", "B", "D", "F"],
      ["C4", "E4", "G4", "B4", "D5", "F5"],
    ],
    [
      ["A", "C", "E"],
      ["A4", "C5", "E5"],
    ],
  ])("expands only to contain the voicing %j", (notes, expected) => {
    expect(getChordVoicing(notes)).toEqual({
      highlightedNotes: expected,
      startOctave: 4,
      octaves: 2,
    });
  });

  it("preserves flat spellings", () => {
    expect(getChordVoicing(["Db", "F", "Ab"]).highlightedNotes).toEqual(["Db4", "F4", "Ab4"]);
  });

  it("preserves explicit inversion pitches and derives their actual range", () => {
    expect(getChordVoicing(["E3", "G3", "C4"])).toEqual({
      highlightedNotes: ["E3", "G3", "C4"],
      startOctave: 3,
      octaves: 2,
    });
  });

  it("uses sounding octaves for enharmonic pitches across C boundaries", () => {
    expect(getChordVoicing(["B#", "D##", "F##"])).toEqual({
      highlightedNotes: ["B#4", "D##5", "F##5"],
      startOctave: 5,
      octaves: 1,
    });
  });

  it("accepts a different starting register", () => {
    expect(getChordVoicing(["C", "E", "G"], 3).startOctave).toBe(3);
  });

  it("rejects empty or invalid voicings", () => {
    expect(() => getChordVoicing([])).toThrow(RangeError);
    expect(() => getChordVoicing(["invalid"])).toThrow(RangeError);
    expect(() => getChordVoicing(["C"], 3.5)).toThrow(RangeError);
  });
});
