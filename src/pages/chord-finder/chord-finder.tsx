import { useId, useMemo, useState } from "react";
import { ChordDegreeRow } from "@/components/chord-degree-row";
import { ScaleSelector } from "@/components/scale-selector";
import { getCatalogScale, scaleCatalog } from "@/lib/music-catalog";

export interface ChordFinderProps {
  initialScaleId?: string;
}

export function ChordFinder({ initialScaleId = "c-major" }: ChordFinderProps) {
  const [scaleId, setScaleId] = useState(initialScaleId);
  const id = useId();
  const scale = useMemo(
    () => getCatalogScale(scaleCatalog.find((item) => item.id === scaleId) ?? scaleCatalog[0]),
    [scaleId],
  );

  return (
    <div className="@container text-foreground">
      <header className="mb-9 space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Chord finder</h1>
        <p className="text-sm text-muted-foreground">
          Find chords that share the notes of your scale.
        </p>
      </header>

      <ScaleSelector options={scaleCatalog} scale={scale} onScaleChange={setScaleId} />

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
        <ol key={scale.id} aria-label="Diatonic chords">
          {scale.degrees.map((degree) => (
            <ChordDegreeRow key={degree.root} degree={degree} />
          ))}
        </ol>
      </section>
    </div>
  );
}
