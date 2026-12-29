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
