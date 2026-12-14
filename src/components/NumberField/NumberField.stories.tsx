import type { Meta, StoryObj } from "@storybook/nextjs";
import { NumberField } from "./NumberField";

/**
 * Auto-generated minimal story. Replace or extend to document variants.
 * See scripts/generate-stories.mjs.
 */
const meta = {
  title: "Components/NumberField",
  component: NumberField,
  args: { label: "数量" },
} satisfies Meta<typeof NumberField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
