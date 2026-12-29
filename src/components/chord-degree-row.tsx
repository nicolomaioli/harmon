import { useState } from "react";
import { PianoKeyboard } from "@/components/piano-keyboard/piano-keyboard";
import { ChordVariantSelector } from "./chord-variant-selector";
import { getChordVoicing } from "@/lib/chord-voicing";
import { displayNote } from "@/lib/display-note";
import type { ScaleDegree } from "@/lib/music-types";

interface ChordDegreeRowProps {
  degree: ScaleDegree;
}

export function ChordDegreeRow({ degree }: ChordDegreeRowProps) {
  const [selectedSymbol, setSelectedSymbol] = useState(degree.chords[0]?.symbol);
  const variants = degree.chords;
  const chord = variants.find((item) => item.symbol === selectedSymbol) ?? variants[0];
  if (!chord) {
    return (
      <li className="flex items-center gap-6 border-b py-5">
        <span className="w-6 text-sm text-muted-foreground">{degree.numeral}</span>
        <h3 className="text-lg font-medium">{displayNote(degree.root)}</h3>
        <p className="text-sm text-muted-foreground">No matching chords in the catalog.</p>
      </li>
    );
  }
  const voicing = getChordVoicing(chord.notes);

  return (
    <li className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-3 border-b py-5 @sm:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)] @sm:gap-x-6 @min-[52rem]:grid-cols-[3rem_minmax(0,1.5fr)_minmax(0,1fr)_20rem]">
      <span className="self-start pt-1 text-sm tabular-nums text-muted-foreground">
        {degree.numeral}
      </span>
      <div className="min-w-0">
        <h3 className="text-lg font-medium tracking-tight">{chord.symbol}</h3>
        <p className="text-xs text-muted-foreground">{chord.name}</p>
        <ChordVariantSelector
          root={degree.root}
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
        <PianoKeyboard {...voicing} className="py-0 [&_svg]:h-24" />
      </div>
    </li>
  );
}
