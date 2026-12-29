import { Chord, ChordType, Note, Scale, ScaleType } from "tonal";
import { displayNote } from "./display-note";
import type { CatalogScale, ScaleOption } from "./music-types";

const priorityScales = [
  "major",
  "minor",
  "ionian",
  "dorian",
  "phrygian",
  "lydian",
  "mixolydian",
  "aeolian",
  "locrian",
];

// Keep Ionian and Aeolian as explicit choices alongside Major and Minor.
export const scaleTypes: readonly string[] = [
  ...priorityScales,
  ...ScaleType.names()
    .filter((name) => !priorityScales.includes(name))
    .sort((a, b) => a.localeCompare(b, "en")),
];

export const scaleRoots: readonly string[] = [
  "C",
  "C#",
  "Db",
  "D",
  "D#",
  "Eb",
  "E",
  "F",
  "F#",
  "Gb",
  "G",
  "G#",
  "Ab",
  "A",
  "A#",
  "Bb",
  "B",
];

export const scaleCatalog: readonly ScaleOption[] = scaleRoots.flatMap((root) =>
  scaleTypes.map((type) => ({
    id: `${root.toLowerCase()}-${type}`,
    root,
    type,
    scale: type[0].toUpperCase() + type.slice(1),
  })),
);

// Familiar triads and sevenths first; include every other Tonal chord type too.
const preferredChords = [
  "M",
  "m",
  "dim",
  "aug",
  "maj7",
  "7",
  "m7",
  "m7b5",
  "dim7",
  "mMaj7",
  "sus2",
  "sus4",
  "6",
  "m6",
];
const chordTypes = ChordType.all().sort((a, b) => {
  const rank = (alias: string) => {
    const index = preferredChords.indexOf(alias);
    return index < 0 ? preferredChords.length : index;
  };
  return (
    rank(a.aliases[0]) - rank(b.aliases[0]) ||
    a.intervals.length - b.intervals.length ||
    a.aliases[0].localeCompare(b.aliases[0], "en")
  );
});

const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

/** Generate only the selected scale, not every root/scale combination at startup. */
export function getCatalogScale(option: ScaleOption): CatalogScale {
  const scale = Scale.get([option.root, option.type]);
  // Match by pitch class, while retaining Tonal's spelling for each chord.
  const pitchClasses = new Set(scale.notes.map(Note.chroma));
  return {
    ...option,
    notes: scale.notes,
    degrees: scale.notes.map((root, index) => {
      const matches = chordTypes.flatMap((type) => {
        const chord = Chord.getChord(type.aliases[0], root);
        if (chord.empty || !chord.notes.every((note) => pitchClasses.has(Note.chroma(note))))
          return [];
        const suffix = type.name === "major" ? "" : type.aliases[0];
        return [
          {
            type,
            chord: {
              root,
              symbol: displayNote(root + suffix),
              name: type.name ? `${displayNote(root)} ${type.name}` : displayNote(root + suffix),
              notes: chord.notes,
            },
          },
        ];
      });
      const quality = matches[0]?.type.quality;
      let numeral = numerals[index];
      if (quality === "Minor" || quality === "Diminished") numeral = numeral.toLowerCase();
      if (quality === "Diminished") numeral += "°";
      if (quality === "Augmented") numeral += "+";
      return { root, numeral, chords: matches.map(({ chord }) => chord) };
    }),
  };
}
