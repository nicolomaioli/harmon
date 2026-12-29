import { useId, useState } from "react";
import { ChordDegreeRow } from "@/components/chord-degree-row";
import { ScaleSelector } from "@/components/scale-selector";
import type { ScaleExample } from "@/lib/music-types";

export interface ChordFinderProps {
  examples: readonly ScaleExample[];
  initialScaleId?: string;
}

/** Storybook-only presentation prototype. All musical results come from supplied fixtures. */
export function ChordFinder({ examples, initialScaleId = "c-major" }: ChordFinderProps) {
  const [scaleId, setScaleId] = useState(initialScaleId);
  const id = useId();
  const example = examples.find((item) => item.id === scaleId) ?? examples[0];
  if (!example) return null;

  return (
    <main className="@container mx-auto max-w-5xl px-5 py-10 text-foreground sm:px-8 sm:py-14">
      <header className="mb-9 space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Chord finder</h1>
        <p className="text-sm text-muted-foreground">
          Find chords that share the notes of your scale.
        </p>
      </header>

      <ScaleSelector examples={examples} example={example} onScaleChange={setScaleId} />

      <section aria-labelledby={`${id}-diatonic`} className="pt-9">
        <div className="mb-6">
          <h2 id={`${id}-diatonic`} className="text-lg font-semibold">
            Diatonic chords
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Choose a chord variant for each scale degree.
          </p>
        </div>
        <div
          aria-hidden="true"
          className="hidden grid-cols-[3rem_minmax(0,1.5fr)_minmax(0,1fr)_20rem] gap-x-6 border-b pb-3 text-xs text-muted-foreground @min-[52rem]:grid"
        >
          <span>Degree</span>
          <span>Chord</span>
          <span>Notes</span>
          <span>Keyboard</span>
        </div>
        <ol key={example.id} aria-label="Diatonic chords">
          {example.degrees.map((degree) => (
            <ChordDegreeRow
              key={degree.triad.root}
              degree={degree}
              additionalChords={example.otherChords.filter(
                (chord) => chord.root === degree.triad.root,
              )}
            />
          ))}
        </ol>
      </section>
    </main>
  );
}
