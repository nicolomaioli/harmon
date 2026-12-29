import { Note } from "tonal";

/** Ordered pitch classes become an ascending voicing; explicit pitches are preserved. */
export function getChordVoicing(notes: readonly string[], baseOctave = 4) {
  if (!notes.length) throw new RangeError("A voicing needs at least one note");
  if (!Number.isInteger(baseOctave)) throw new RangeError("baseOctave must be an integer");

  let previousMidi = -Infinity;
  const pitches = notes.map((value) => {
    const note = Note.get(value);
    if (note.empty) throw new RangeError(`Invalid note: ${value}`);
    let octave = baseOctave;
    let pitch = note.oct === undefined ? `${note.pc}${octave}` : value;
    let midi = Note.midi(pitch);
    if (midi === null) throw new RangeError(`Invalid pitch: ${pitch}`);
    while (note.oct === undefined && midi <= previousMidi) {
      pitch = `${note.pc}${++octave}`;
      midi = Note.midi(pitch);
      if (midi === null) throw new RangeError(`Invalid pitch: ${pitch}`);
    }
    previousMidi = midi;
    return { pitch, midi };
  });
  const startOctave = Math.floor(Math.min(...pitches.map(({ midi }) => midi)) / 12) - 1;
  const endOctave = Math.floor(Math.max(...pitches.map(({ midi }) => midi)) / 12) - 1;

  return {
    highlightedNotes: pitches.map(({ pitch }) => pitch),
    startOctave,
    octaves: endOctave - startOctave + 1,
  };
}
