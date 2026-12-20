import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressBar } from './ProgressBar';

const meta: Meta<typeof ProgressBar> = {
	args: {
		label: 'Uploading media',
		value: 45,
	},
	argTypes: {
		label: {
			control: 'text',
		},
		valueLabel: {
			control: 'text',
		},
	},
	component: ProgressBar,
	parameters: {
		controls: {
			include: [
				'label',
				'value',
				'minValue',
				'maxValue',
				'valueLabel',
				'isIndeterminate',
				'formatOptions',
			],
		},
	},
	tags: ['autodocs'],
	title: 'Components/ProgressBar',
};

type Story = StoryObj<typeof ProgressBar>;

export const Default: Story = {};

export const Indeterminate: Story = {
	args: {
		isIndeterminate: true,
		label: 'Preparing upload',
	},
};

export const Completed: Story = {
	args: {
		value: 100,
	},
};

export const WithFilesCount: Story = {
	args: {
		label: 'Uploading files',
		maxValue: 10,
		value: 3,
		valueLabel: '3 of 10 files',
	},
};

export default meta;
