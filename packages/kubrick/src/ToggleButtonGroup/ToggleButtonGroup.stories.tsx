import type { Meta, StoryObj } from '@storybook/react-vite';
import { ToggleButton } from './ToggleButton';
import { ToggleButtonGroup } from './ToggleButtonGroup';

const meta: Meta<typeof ToggleButtonGroup> = {
	args: {
		'aria-label': 'Test mode',
	},
	argTypes: {
		orientation: {
			control: 'radio',
			options: ['horizontal', 'vertical'],
		},
		selectionMode: {
			control: 'radio',
			options: ['single', 'multiple'],
		},
	},
	component: ToggleButtonGroup,
	parameters: {
		controls: {
			include: [
				'aria-label',
				'defaultSelectedKeys',
				'disallowEmptySelection',
				'isDisabled',
				'orientation',
				'selectionMode',
			],
		},
	},
	tags: ['autodocs'],
	title: 'Components/ToggleButtonGroup',
};

type Story = StoryObj<typeof ToggleButtonGroup>;

export const Default: Story = {
	render(props) {
		return (
			<ToggleButtonGroup {...props}>
				<ToggleButton id="test">In test mode</ToggleButton>
				<ToggleButton id="disabled">Totally disabled</ToggleButton>
			</ToggleButtonGroup>
		);
	},
};

export const SelectedDefault: Story = {
	args: {
		defaultSelectedKeys: ['test'],
	},
	name: 'Selected (default)',
	render: Default.render,
};

export const DisallowedEmptySelection: Story = {
	args: {
		defaultSelectedKeys: ['test'],
		disallowEmptySelection: true,
	},
	name: 'Disallow empty selection',
	render: Default.render,
};

export const Disabled: Story = {
	args: {
		isDisabled: true,
	},
	render: Default.render,
};

export const Vertical: Story = {
	args: {
		orientation: 'vertical',
	},
	render: Default.render,
};

export const Multiple: Story = {
	args: {
		defaultSelectedKeys: ['test', 'disabled'],
		selectionMode: 'multiple',
	},
	render: Default.render,
};

export const WithDisabledItem: Story = {
	name: 'With disabled item',
	render(props) {
		return (
			<ToggleButtonGroup {...props}>
				<ToggleButton id="test">In test mode</ToggleButton>
				<ToggleButton id="disabled" isDisabled>
					Totally disabled
				</ToggleButton>
			</ToggleButtonGroup>
		);
	},
};

export const WithAffix: Story = {
	name: 'With affix',
	render(props) {
		return (
			<ToggleButtonGroup {...props}>
				<ToggleButton id="test" suffix="🚧">
					In test mode
				</ToggleButton>
				<ToggleButton id="disabled" suffix="❌">
					Totally disabled
				</ToggleButton>
			</ToggleButtonGroup>
		);
	},
};

export default meta;
