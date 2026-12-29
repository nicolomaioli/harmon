import { useId } from "react";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { displayNote } from "@/lib/display-note";
import type { ScaleExample } from "@/lib/music-types";

interface ScaleSelectorProps {
  examples: readonly ScaleExample[];
  example: ScaleExample;
  onScaleChange: (id: string) => void;
}

export function ScaleSelector({ examples, example, onScaleChange }: ScaleSelectorProps) {
  const id = useId();
  const roots = [...new Set(examples.map((item) => item.root))];
  const scales = [...new Set(examples.map((item) => item.scale))];

  return (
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
            if (next) onScaleChange(next.id);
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
            if (next) onScaleChange(next.id);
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
  );
}
