import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { displayNote } from "@/lib/display-note";
import type { CatalogChord } from "@/lib/music-types";

interface ChordVariantSelectorProps {
  root: string;
  variants: readonly CatalogChord[];
  value: string;
  onValueChange: (symbol: string) => void;
}

export function ChordVariantSelector({
  root,
  variants,
  value,
  onValueChange,
}: ChordVariantSelectorProps) {
  return (
    <NativeSelect
      aria-label={`${displayNote(root)} chord variants`}
      value={value}
      onChange={(event) => onValueChange(event.target.value)}
      size="sm"
      className="mt-3 max-w-full"
    >
      {variants.map((chord) => (
        <NativeSelectOption key={chord.symbol} value={chord.symbol}>
          {chord.symbol}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  );
}
