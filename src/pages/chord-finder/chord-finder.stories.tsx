import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChordFinder } from "./chord-finder";

const meta = {
  title: "Tools/Chord Finder",
  component: ChordFinder,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Tonal-backed scale and chord catalog. Major, Minor, and the seven modes appear first, followed by the remaining scales alphabetically. Root and scale selections are independent.",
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
    initialScaleId: "c-major",
  },
  argTypes: {
    initialScaleId: { control: false },
  },
} satisfies Meta<typeof ChordFinder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Major: Story = {};
export const SelectedSeventh: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.selectOptions(
      canvas.getByRole("combobox", { name: "C chord variants" }),
      "Cmaj7",
    );
  },
};
export const SelectedExtension: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.selectOptions(
      canvas.getByRole("combobox", { name: "C chord variants" }),
      "Cmaj9",
    );
  },
};
export const NaturalMinor: Story = { args: { initialScaleId: "a-minor" } };
export const FlatKey: Story = { args: { initialScaleId: "db-major" } };
export const Dorian: Story = { args: { initialScaleId: "d-dorian" } };
export const Pentatonic: Story = { args: { initialScaleId: "c-major pentatonic" } };
export const Chromatic: Story = { args: { initialScaleId: "c-chromatic" } };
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
