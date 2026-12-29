// Curated Storybook examples, not a chord-discovery engine or an exhaustive catalog.
export type ChordFamily = "Suspended" | "Sixth" | "Seventh" | "Extended";

export interface ChordExample {
  symbol: string;
  name: string;
  root: string;
  notes: readonly string[];
  family?: ChordFamily;
}

export interface DegreeExample {
  numeral: string;
  seventhNumeral: string;
  triad: ChordExample;
  seventh: ChordExample;
}

export interface ScaleExample {
  id: string;
  root: string;
  scale: string;
  notes: readonly string[];
  degrees: readonly DegreeExample[];
  otherChords: readonly ChordExample[];
}

function chord(
  symbol: string,
  name: string,
  root: string,
  notes: string,
  family?: ChordFamily,
): ChordExample {
  return { symbol, name, root, notes: notes.split(" "), family };
}

function degree(
  numeral: string,
  seventhNumeral: string,
  triad: ChordExample,
  seventh: ChordExample,
): DegreeExample {
  return { numeral, seventhNumeral, triad, seventh: { ...seventh, family: "Seventh" } };
}

const cMajorDegrees = [
  degree(
    "I",
    "Imaj7",
    chord("C", "C major", "C", "C E G"),
    chord("Cmaj7", "C major seventh", "C", "C E G B"),
  ),
  degree(
    "ii",
    "ii7",
    chord("Dm", "D minor", "D", "D F A"),
    chord("Dm7", "D minor seventh", "D", "D F A C"),
  ),
  degree(
    "iii",
    "iii7",
    chord("Em", "E minor", "E", "E G B"),
    chord("Em7", "E minor seventh", "E", "E G B D"),
  ),
  degree(
    "IV",
    "IVmaj7",
    chord("F", "F major", "F", "F A C"),
    chord("Fmaj7", "F major seventh", "F", "F A C E"),
  ),
  degree(
    "V",
    "V7",
    chord("G", "G major", "G", "G B D"),
    chord("G7", "G dominant seventh", "G", "G B D F"),
  ),
  degree(
    "vi",
    "vi7",
    chord("Am", "A minor", "A", "A C E"),
    chord("Am7", "A minor seventh", "A", "A C E G"),
  ),
  degree(
    "vii°",
    "viiø7",
    chord("Bdim", "B diminished", "B", "B D F"),
    chord("Bm7♭5", "B half-diminished seventh", "B", "B D F A"),
  ),
];

const cMajorOthers = [
  chord("Csus2", "C suspended second", "C", "C D G", "Suspended"),
  chord("Csus4", "C suspended fourth", "C", "C F G", "Suspended"),
  chord("C6", "C major sixth", "C", "C E G A", "Sixth"),
  chord("Cmaj9", "C major ninth", "C", "C E G B D", "Extended"),
  chord("Dsus2", "D suspended second", "D", "D E A", "Suspended"),
  chord("Dsus4", "D suspended fourth", "D", "D G A", "Suspended"),
  chord("Dm9", "D minor ninth", "D", "D F A C E", "Extended"),
  chord("Esus4", "E suspended fourth", "E", "E A B", "Suspended"),
  chord("Fsus2", "F suspended second", "F", "F G C", "Suspended"),
  chord("F6", "F major sixth", "F", "F A C D", "Sixth"),
  chord("Fmaj9", "F major ninth", "F", "F A C E G", "Extended"),
  chord("Gsus2", "G suspended second", "G", "G A D", "Suspended"),
  chord("Gsus4", "G suspended fourth", "G", "G C D", "Suspended"),
  chord("G6", "G major sixth", "G", "G B D E", "Sixth"),
  chord("G9", "G dominant ninth", "G", "G B D F A", "Extended"),
  chord("Asus2", "A suspended second", "A", "A B E", "Suspended"),
  chord("Asus4", "A suspended fourth", "A", "A D E", "Suspended"),
  chord("Am9", "A minor ninth", "A", "A C E G B", "Extended"),
];

const dbMajorDegrees = [
  degree(
    "I",
    "Imaj7",
    chord("D♭", "D-flat major", "Db", "Db F Ab"),
    chord("D♭maj7", "D-flat major seventh", "Db", "Db F Ab C"),
  ),
  degree(
    "ii",
    "ii7",
    chord("E♭m", "E-flat minor", "Eb", "Eb Gb Bb"),
    chord("E♭m7", "E-flat minor seventh", "Eb", "Eb Gb Bb Db"),
  ),
  degree(
    "iii",
    "iii7",
    chord("Fm", "F minor", "F", "F Ab C"),
    chord("Fm7", "F minor seventh", "F", "F Ab C Eb"),
  ),
  degree(
    "IV",
    "IVmaj7",
    chord("G♭", "G-flat major", "Gb", "Gb Bb Db"),
    chord("G♭maj7", "G-flat major seventh", "Gb", "Gb Bb Db F"),
  ),
  degree(
    "V",
    "V7",
    chord("A♭", "A-flat major", "Ab", "Ab C Eb"),
    chord("A♭7", "A-flat dominant seventh", "Ab", "Ab C Eb Gb"),
  ),
  degree(
    "vi",
    "vi7",
    chord("B♭m", "B-flat minor", "Bb", "Bb Db F"),
    chord("B♭m7", "B-flat minor seventh", "Bb", "Bb Db F Ab"),
  ),
  degree(
    "vii°",
    "viiø7",
    chord("Cdim", "C diminished", "C", "C Eb Gb"),
    chord("Cm7♭5", "C half-diminished seventh", "C", "C Eb Gb Bb"),
  ),
];

export const scaleExamples: readonly ScaleExample[] = [
  {
    id: "c-major",
    root: "C",
    scale: "Major",
    notes: ["C", "D", "E", "F", "G", "A", "B"],
    degrees: cMajorDegrees,
    otherChords: cMajorOthers,
  },
  {
    id: "a-minor",
    root: "A",
    scale: "Natural minor",
    notes: ["A", "B", "C", "D", "E", "F", "G"],
    degrees: [
      { ...cMajorDegrees[5], numeral: "i", seventhNumeral: "i7" },
      { ...cMajorDegrees[6], numeral: "ii°", seventhNumeral: "iiø7" },
      { ...cMajorDegrees[0], numeral: "III", seventhNumeral: "IIImaj7" },
      { ...cMajorDegrees[1], numeral: "iv", seventhNumeral: "iv7" },
      { ...cMajorDegrees[2], numeral: "v", seventhNumeral: "v7" },
      { ...cMajorDegrees[3], numeral: "VI", seventhNumeral: "VImaj7" },
      { ...cMajorDegrees[4], numeral: "VII", seventhNumeral: "VII7" },
    ],
    otherChords: cMajorOthers,
  },
  {
    id: "db-major",
    root: "Db",
    scale: "Major",
    notes: ["Db", "Eb", "F", "Gb", "Ab", "Bb", "C"],
    degrees: dbMajorDegrees,
    otherChords: [
      chord("D♭sus2", "D-flat suspended second", "Db", "Db Eb Ab", "Suspended"),
      chord("D♭sus4", "D-flat suspended fourth", "Db", "Db Gb Ab", "Suspended"),
      chord("D♭6", "D-flat major sixth", "Db", "Db F Ab Bb", "Sixth"),
      chord("D♭maj9", "D-flat major ninth", "Db", "Db F Ab C Eb", "Extended"),
      chord("E♭m9", "E-flat minor ninth", "Eb", "Eb Gb Bb Db F", "Extended"),
      chord("G♭6", "G-flat major sixth", "Gb", "Gb Bb Db Eb", "Sixth"),
      chord("A♭sus4", "A-flat suspended fourth", "Ab", "Ab Db Eb", "Suspended"),
      chord("A♭9", "A-flat dominant ninth", "Ab", "Ab C Eb Gb Bb", "Extended"),
    ],
  },
];

export function displayNote(note: string) {
  return note.replaceAll("#", "♯").replaceAll("b", "♭");
}
