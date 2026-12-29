import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChordFinder } from "./chord-finder";
import { scaleExamples } from "./chord-finder.data";

const meta = {
  title: "Tools/Chord Finder",
  component: ChordFinder,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Chord finder with curated C major, A natural minor, and D♭ major examples. This is not an exhaustive chord catalog. Choosing a root or scale selects a supported example; the paired control updates accordingly.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <Story />
      </div>
    ),
  ],
  args: {
    examples: scaleExamples,
    initialScaleId: "c-major",
  },
  argTypes: {
    examples: { control: false },
    initialScaleId: { control: false },
  },
} satisfies Meta<typeof ChordFinder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Major: Story = {};
export const SelectedSeventh: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Cmaj7" }));
  },
};
export const SelectedExtension: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Cmaj9" }));
  },
};
export const NaturalMinor: Story = { args: { initialScaleId: "a-minor" } };
export const FlatKey: Story = { args: { initialScaleId: "db-major" } };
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
