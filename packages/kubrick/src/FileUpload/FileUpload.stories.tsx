import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileUpload } from './FileUpload';

const meta: Meta<typeof FileUpload> = {
	args: {
		description: 'Drag and drop files here, or browse from your computer.',
		label: 'Upload media',
	},
	argTypes: {
		acceptedFileTypes: {
			control: 'object',
		},
		buttonLabel: {
			control: 'text',
		},
		description: {
			control: 'text',
		},
		label: {
			control: 'text',
		},
	},
	component: FileUpload,
	parameters: {
		controls: {
			include: [
				'acceptedFileTypes',
				'allowsMultiple',
				'buttonLabel',
				'description',
				'isDisabled',
				'label',
				'onSelect',
			],
		},
	},
	tags: ['autodocs'],
	title: 'Components/FileUpload',
};

type Story = StoryObj<typeof FileUpload>;

export const Default: Story = {};

export const MultipleFiles: Story = {
	args: {
		allowsMultiple: true,
	},
};

export const AcceptedFileTypes: Story = {
	args: {
		acceptedFileTypes: ['image/*'],
	},
};

export const Disabled: Story = {
	args: {
		isDisabled: true,
	},
};

export default meta;
