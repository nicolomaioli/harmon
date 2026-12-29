import { useState, type CSSProperties } from "react";
import { PianoKeyboard } from "@/components/piano-keyboard/piano-keyboard";
import { ChordVariantSelector } from "./chord-variant-selector";
import { getChordVoicing } from "@/lib/chord-voicing";
import { displayNote } from "@/lib/display-note";
import type { ChordExample, DegreeExample } from "@/lib/music-types";

interface ChordDegreeRowProps {
  degree: DegreeExample;
  additionalChords: readonly ChordExample[];
}

export function ChordDegreeRow({ degree, additionalChords }: ChordDegreeRowProps) {
  const [selectedSymbol, setSelectedSymbol] = useState(degree.triad.symbol);
  const variants = [degree.triad, degree.seventh, ...additionalChords].filter(
    (chord, index, chords) => chords.findIndex((item) => item.symbol === chord.symbol) === index,
  );
  const chord = variants.find((item) => item.symbol === selectedSymbol) ?? degree.triad;
  const voicing = getChordVoicing(chord.notes);
  // Reserve the same space for every variant, with at least a two-octave capacity.
  const octaveCapacity = Math.max(
    2,
    ...variants.map((variant) => getChordVoicing(variant.notes).octaves),
  );

  return (
    <li className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-3 border-b py-5 @sm:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)] @sm:gap-x-6 @min-[52rem]:grid-cols-[3rem_minmax(0,1.5fr)_minmax(0,1fr)_20rem]">
      <span className="self-start pt-1 text-sm tabular-nums text-muted-foreground">
        {degree.numeral}
      </span>
      <div className="min-w-0">
        <h3 className="text-lg font-medium tracking-tight">{chord.symbol}</h3>
        <p className="text-xs text-muted-foreground">{chord.name}</p>
        <ChordVariantSelector
          root={degree.triad.root}
          variants={variants}
          value={chord.symbol}
          onValueChange={setSelectedSymbol}
        />
      </div>
      <p
        className="col-start-2 flex flex-wrap gap-x-3 text-sm @sm:col-start-auto"
        aria-label={`Notes: ${chord.notes.map(displayNote).join(", ")}`}
      >
        {chord.notes.map((note) => (
          <span key={note}>{displayNote(note)}</span>
        ))}
      </p>
      <div className="col-span-2 @sm:col-span-3 @sm:col-start-1 @min-[52rem]:col-span-1 @min-[52rem]:col-start-auto">
        <div
          className="aspect-(--keyboard-aspect) w-full max-w-80"
          style={{ "--keyboard-aspect": `${octaveCapacity * 7 * 44} / 205` } as CSSProperties}
        >
          <PianoKeyboard
            {...voicing}
            className="h-full py-0 [&_svg]:h-full [&_svg]:max-h-none [&_svg]:w-auto [&_svg]:min-w-0"
          />
        </div>
      </div>
    </li>
  );
}
