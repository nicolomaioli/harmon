import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { displayNote } from "@/lib/display-note";
import type { ChordExample } from "@/lib/music-types";

interface ChordVariantSelectorProps {
  root: string;
  variants: readonly ChordExample[];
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
    <ToggleGroup
      aria-label={`${displayNote(root)} chord variants`}
      value={[value]}
      onValueChange={(values) => {
        if (values.length) onValueChange(values[0]);
      }}
      size="sm"
      variant="outline"
      className="mt-3 max-w-full flex-wrap"
    >
      {variants.map((chord) => (
        <ToggleGroupItem key={chord.symbol} value={chord.symbol} aria-label={chord.symbol}>
          {chord.symbol}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
