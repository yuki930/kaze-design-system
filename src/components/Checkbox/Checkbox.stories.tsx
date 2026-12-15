import type { Meta, StoryObj } from "@storybook/nextjs";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

// Without a visible label the checkbox still needs a name
export const Default: Story = { args: { "aria-label": "利用規約に同意する" } };

export const Checked: Story = {
  args: {
    "aria-label": "利用規約に同意する",
    defaultChecked: true,
  },
};

export const WithLabel: Story = {
  args: {
    label: "利用規約に同意する",
  },
};
