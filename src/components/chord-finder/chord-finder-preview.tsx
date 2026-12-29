import { useId, useState } from "react";
import { PianoKeyboard } from "@/components/piano-keyboard";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  displayNote,
  type ChordExample,
  type ChordFamily,
  type ScaleExample,
} from "./chord-finder.fixtures";

const families = ["All", "Suspended", "Sixth", "Seventh", "Extended"] as const;
type FamilyFilter = "All" | ChordFamily;

export interface ChordFinderPreviewProps {
  examples: readonly ScaleExample[];
  initialScaleId?: string;
  initialSevenths?: boolean;
  initialFamily?: FamilyFilter;
}

function ChordRow({ chord, degree }: { chord: ChordExample; degree?: string }) {
  return (
    <li className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-2 border-b py-4 @sm:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)] @sm:gap-x-6 @min-[52rem]:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)_20rem]">
      <span className="self-start pt-1 text-sm tabular-nums text-muted-foreground @sm:self-center @sm:pt-0">
        {degree ?? <span className="sr-only">Chord</span>}
      </span>
      <div>
        <h3 className="text-lg font-medium tracking-tight">{chord.symbol}</h3>
        <p className="text-xs text-muted-foreground">{chord.name}</p>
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
        <PianoKeyboard
          octaves={2}
          highlightedNotes={chord.notes}
          className="max-w-80 pb-0 [&_svg]:min-w-0"
        />
      </div>
    </li>
  );
}

function ColumnLabels({ degrees = false }: { degrees?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="hidden grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)_20rem] gap-x-6 border-b pb-3 text-xs text-muted-foreground @min-[52rem]:grid"
    >
      <span>{degrees ? "Degree" : ""}</span>
      <span>Chord</span>
      <span>Notes</span>
      <span>Keyboard</span>
    </div>
  );
}

/** Storybook-only presentation prototype. All musical results come from supplied fixtures. */
export function ChordFinderPreview({
  examples,
  initialScaleId = "c-major",
  initialSevenths = false,
  initialFamily = "All",
}: ChordFinderPreviewProps) {
  const [scaleId, setScaleId] = useState(initialScaleId);
  const [sevenths, setSevenths] = useState(initialSevenths);
  const [family, setFamily] = useState<FamilyFilter>(initialFamily);
  const id = useId();
  const example = examples.find((item) => item.id === scaleId) ?? examples[0];
  if (!example) return null;

  const roots = [...new Set(examples.map((item) => item.root))];
  const scales = [...new Set(examples.map((item) => item.scale))];
  const visibleDiatonic = example.degrees.map((degree) =>
    sevenths ? degree.seventh : degree.triad,
  );
  const visibleSymbols = new Set(visibleDiatonic.map((chord) => chord.symbol));
  const candidates = [
    ...example.degrees.map((degree) => (sevenths ? degree.triad : degree.seventh)),
    ...example.otherChords,
  ];
  const otherChords = candidates.filter(
    (chord) => !visibleSymbols.has(chord.symbol) && (family === "All" || chord.family === family),
  );
  const rootGroups = example.notes
    .map((root) => ({ root, chords: otherChords.filter((chord) => chord.root === root) }))
    .filter((group) => group.chords.length > 0);

  return (
    <main className="@container mx-auto max-w-5xl px-5 py-10 text-foreground sm:px-8 sm:py-14">
      <header className="mb-9 space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Chord finder</h1>
        <p className="text-sm text-muted-foreground">
          Find chords that share the notes of your scale.
        </p>
      </header>

      <div className="flex flex-wrap items-end gap-x-6 gap-y-5 border-b pb-8">
        <div className="space-y-2">
          <label htmlFor={`${id}-root`} className="block text-xs text-muted-foreground">
            Root
          </label>
          <NativeSelect
            id={`${id}-root`}
            value={example.root}
            onChange={(event) => {
              const next =
                examples.find(
                  (item) => item.root === event.target.value && item.scale === example.scale,
                ) ?? examples.find((item) => item.root === event.target.value);
              if (next) setScaleId(next.id);
            }}
            className="min-w-24"
          >
            {roots.map((root) => (
              <NativeSelectOption key={root} value={root}>
                {displayNote(root)}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <div className="space-y-2">
          <label htmlFor={`${id}-scale`} className="block text-xs text-muted-foreground">
            Scale
          </label>
          <NativeSelect
            id={`${id}-scale`}
            value={example.scale}
            onChange={(event) => {
              const next =
                examples.find(
                  (item) => item.scale === event.target.value && item.root === example.root,
                ) ?? examples.find((item) => item.scale === event.target.value);
              if (next) setScaleId(next.id);
            }}
            className="min-w-40"
          >
            {scales.map((scale) => (
              <NativeSelectOption key={scale} value={scale}>
                {scale}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <p
          className="flex basis-full flex-wrap gap-x-4 gap-y-1 text-sm sm:mb-1.5 sm:ml-auto sm:basis-auto"
          aria-label="Scale notes"
        >
          {example.notes.map((note) => (
            <span key={note}>{displayNote(note)}</span>
          ))}
        </p>
      </div>

      <section aria-labelledby={`${id}-diatonic`} className="pt-9">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 id={`${id}-diatonic`} className="text-lg font-semibold">
              Diatonic chords
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {sevenths ? "Seventh chords" : "Triads"} built on each scale degree.
            </p>
          </div>
          <label className="flex cursor-pointer items-center gap-3 py-1 text-sm">
            Include 7th
            <Switch checked={sevenths} onCheckedChange={setSevenths} />
          </label>
        </div>
        <ColumnLabels degrees />
        <ol aria-label="Diatonic chords">
          {example.degrees.map((degree) => (
            <ChordRow
              key={degree.numeral}
              degree={sevenths ? degree.seventhNumeral : degree.numeral}
              chord={sevenths ? degree.seventh : degree.triad}
            />
          ))}
        </ol>
      </section>

      <section aria-labelledby={`${id}-other`} className="pt-12">
        <h2 id={`${id}-other`} className="text-lg font-semibold">
          Other chords in this scale
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          More chords using only these notes, grouped by root.
        </p>
        <ToggleGroup
          aria-label="Chord type"
          value={[family]}
          onValueChange={(values) => {
            if (values.length) setFamily(values[0] as FamilyFilter);
          }}
          className="mt-5 max-w-full flex-wrap"
          size="sm"
        >
          {families.map((item) => (
            <ToggleGroupItem key={item} value={item}>
              {item}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <p role="status" className="mt-4 text-xs text-muted-foreground">
          {otherChords.length} {otherChords.length === 1 ? "chord" : "chords"}
        </p>
        {rootGroups.length ? (
          rootGroups.map(({ root, chords }) => (
            <div key={root} className="mt-7">
              <h3 className="mb-4 text-sm font-semibold">
                {displayNote(root)}{" "}
                <span className="ml-2 font-normal text-muted-foreground">{chords.length}</span>
              </h3>
              <ColumnLabels />
              <ul aria-label={`${displayNote(root)} chords`}>
                {chords.map((chord) => (
                  <ChordRow key={chord.symbol} chord={chord} />
                ))}
              </ul>
            </div>
          ))
        ) : (
          <p className="border-b py-10 text-sm text-muted-foreground">
            No other {family.toLowerCase()} chords in this selection. Try another chord type.
          </p>
        )}
      </section>
      <p className="mt-8 text-xs text-muted-foreground">
        Keyboards show chord notes across two octaves, not a specific voicing.
      </p>
    </main>
  );
}
