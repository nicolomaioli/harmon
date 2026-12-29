import { Fragment, useId, type CSSProperties } from "react";
import { Note } from "tonal";
import { cn } from "@/lib/utils";

export interface PianoKeyboardProps {
  /** C-based starting octave, using scientific pitch notation (middle C is C4). */
  startOctave?: number;
  /** Number of complete C–B octaves. */
  octaves?: number;
  /** Pitch classes repeat across octaves; octave-qualified notes highlight exact keys. */
  highlightedNotes?: readonly string[];
  className?: string;
}

const WHITE_WIDTH = 44;
const BLACK_WIDTH = 26;
const KEY_TOP = 24;
const WHITE_HEIGHT = 180;
const BLACK_HEIGHT = 112;
const PITCHES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const WHITE_OFFSETS = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6];
const BLACK_PITCHES = new Set([1, 3, 6, 8, 10]);

export function PianoKeyboard({
  startOctave = 4,
  octaves = 1,
  highlightedNotes = [],
  className,
}: PianoKeyboardProps) {
  const id = useId();
  if (!Number.isInteger(octaves) || octaves < 1) {
    throw new RangeError("octaves must be a positive integer");
  }
  if (!Number.isInteger(startOctave)) {
    throw new RangeError("startOctave must be an integer");
  }

  const notes = highlightedNotes.map((note) => Note.get(note)).filter((note) => !note.empty);
  const keys = Array.from({ length: octaves * 12 }, (_, index) => {
    const pitch = index % 12;
    const octave = startOctave + Math.floor(index / 12);
    const midi = (octave + 1) * 12 + pitch;
    const black = BLACK_PITCHES.has(pitch);
    const highlighted = notes.some((note) =>
      note.oct === undefined ? note.chroma === pitch : note.midi === midi,
    );
    const x = (Math.floor(index / 12) * 7 + WHITE_OFFSETS[pitch]) * WHITE_WIDTH;
    return {
      note: `${PITCHES[pitch]}${octave}`,
      black,
      highlighted,
      x: black ? x + WHITE_WIDTH - BLACK_WIDTH / 2 : x,
    };
  });
  const selected = keys.filter((key) => key.highlighted).map((key) => key.note);
  const width = octaves * 7 * WHITE_WIDTH;

  return (
    <div className={cn("w-full overflow-x-auto pt-0.5 pb-2", className)}>
      <svg
        role="img"
        aria-labelledby={`${id}-title ${id}-description`}
        viewBox={`0 0 ${width} ${KEY_TOP + WHITE_HEIGHT + 1}`}
        className="block max-h-65 w-full min-w-(--keyboard-min-width)"
        style={{ "--keyboard-min-width": `${octaves * 7 * 28}px` } as CSSProperties}
      >
        <title id={`${id}-title`}>{`${octaves}-octave piano keyboard`}</title>
        <desc id={`${id}-description`}>
          {`From C${startOctave} to B${startOctave + octaves - 1}. ${
            selected.length ? `Highlighted notes: ${selected.join(", ")}.` : "No highlighted notes."
          } Lines above the left edge of each C key mark octave boundaries.`}
        </desc>
        <g aria-hidden="true">
          {Array.from({ length: octaves }, (_, octave) => (
            <line
              key={octave}
              className="stroke-muted-foreground/50 stroke-1 [vector-effect:non-scaling-stroke]"
              x1={octave * 7 * WHITE_WIDTH + 0.5}
              x2={octave * 7 * WHITE_WIDTH + 0.5}
              y1={3}
              y2={KEY_TOP}
            />
          ))}
          {[false, true].map((black) =>
            keys
              .filter((key) => key.black === black)
              .map((key) => (
                <Fragment key={key.note}>
                  {black && key.highlighted && (
                    <rect
                      className="fill-background"
                      x={key.x + 0.5}
                      y={KEY_TOP + 0.5}
                      width={BLACK_WIDTH - 1}
                      height={BLACK_HEIGHT}
                      rx={3}
                    />
                  )}
                  <rect
                    data-note={key.note}
                    data-highlighted={key.highlighted}
                    data-key-type={black ? "accidental" : "natural"}
                    className={cn(
                      "stroke-1 [vector-effect:non-scaling-stroke]",
                      key.highlighted
                        ? "fill-primary/75 stroke-primary"
                        : black
                          ? "fill-foreground stroke-foreground dark:fill-background dark:stroke-background"
                          : "fill-background stroke-muted-foreground dark:fill-foreground",
                    )}
                    x={key.x + 0.5}
                    y={KEY_TOP + 0.5}
                    width={(black ? BLACK_WIDTH : WHITE_WIDTH) - 1}
                    height={black ? BLACK_HEIGHT : WHITE_HEIGHT}
                    rx={black ? 3 : 2}
                  />
                </Fragment>
              )),
          )}
        </g>
      </svg>
    </div>
  );
}
