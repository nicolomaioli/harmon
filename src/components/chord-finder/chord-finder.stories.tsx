import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChordFinderPreview } from "./chord-finder-preview";
import { scaleExamples } from "./chord-finder.fixtures";

const meta = {
  title: "Tools/Chord Finder",
  component: ChordFinderPreview,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Storybook-only UI prototype with curated C major, A natural minor, and D♭ major fixtures. This is not an exhaustive chord catalog. Choosing a root or scale selects a supported example; the paired control updates accordingly. No app route or discovery engine is connected.",
      },
    },
  },
  args: {
    examples: scaleExamples,
    initialScaleId: "c-major",
    initialSevenths: false,
    initialFamily: "All",
  },
  argTypes: {
    examples: { control: false },
    initialScaleId: { control: false },
    initialSevenths: { control: false },
    initialFamily: { control: false },
  },
} satisfies Meta<typeof ChordFinderPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Major: Story = {};
export const SeventhChords: Story = { args: { initialSevenths: true } };
export const NaturalMinor: Story = { args: { initialScaleId: "a-minor" } };
export const FlatKey: Story = { args: { initialScaleId: "db-major" } };
export const Filtered: Story = { args: { initialFamily: "Suspended" } };
export const NoMatches: Story = { args: { initialSevenths: true, initialFamily: "Seventh" } };
export const Mobile: Story = {
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};
export const Dark: Story = {
  decorators: [
    (Story) => (
      <div className="dark min-h-svh bg-background text-foreground">
        <Story />
      </div>
    ),
  ],
};
