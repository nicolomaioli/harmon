export interface CatalogChord {
  symbol: string;
  name: string;
  root: string;
  notes: readonly string[];
}

export interface ScaleDegree {
  root: string;
  numeral: string;
  chords: readonly CatalogChord[];
}

export interface ScaleOption {
  id: string;
  root: string;
  scale: string;
  type: string;
}

export interface CatalogScale extends ScaleOption {
  notes: readonly string[];
  degrees: readonly ScaleDegree[];
}
