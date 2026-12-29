import type { Meta, StoryObj } from "@storybook/react-vite";
import { PianoKeyboard } from "./piano-keyboard";

const meta = {
  title: "Music/Piano Keyboard",
  component: PianoKeyboard,
  args: { startOctave: 4, octaves: 1, highlightedNotes: [] },
  argTypes: {
    startOctave: { control: { type: "number", min: 0, max: 8, step: 1 } },
    octaves: { control: { type: "number", min: 1, max: 8, step: 1 } },
    highlightedNotes: { control: "object" },
    className: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-4xl space-y-8 p-6">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Harmon · Shared components
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">Piano keyboard</h1>
          <p className="text-sm text-muted-foreground">
            Highlighted notes use the theme’s primary colour with a translucent fill and an opaque
            border. Lines above each C’s left edge mark octave boundaries.
          </p>
        </div>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PianoKeyboard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OneOctave: Story = {};
export const MajorScale: Story = {
  args: { octaves: 2, highlightedNotes: ["C", "D", "E", "F", "G", "A", "B"] },
};
export const MajorChord: Story = {
  args: { octaves: 2, highlightedNotes: ["C", "E", "G"] },
};
export const SpecificVoicing: Story = {
  args: { startOctave: 3, octaves: 3, highlightedNotes: ["C3", "G3", "E4"] },
};
export const Flats: Story = {
  args: { octaves: 2, highlightedNotes: ["Db", "Eb", "F", "Gb", "Ab", "Bb", "C"] },
};
export const Sharps: Story = {
  args: { octaves: 2, highlightedNotes: ["F#", "A#", "C#"] },
};
export const ManyOctaves: Story = {
  args: { startOctave: 1, octaves: 7, highlightedNotes: ["C", "E", "G"] },
};
export const Dark: Story = {
  args: MajorScale.args,
  decorators: [
    (Story) => (
      <div className="dark rounded-xl bg-background p-6 text-foreground">
        <Story />
      </div>
    ),
  ],
};
