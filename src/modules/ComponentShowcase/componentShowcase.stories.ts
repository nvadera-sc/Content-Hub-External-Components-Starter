import type { Meta, StoryObj } from "@storybook/react";
import ComponentShowcase from "./componentShowcase";

const meta = {
  title: "Modules/Component Showcase",
  component: ComponentShowcase,
  tags: ["autodocs"],
} satisfies Meta<typeof ComponentShowcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
