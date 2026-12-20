import { composeStory } from '@storybook/react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { ToggleButton } from './ToggleButton';
import { ToggleButtonGroup as ToggleButtonGroupComponent } from './ToggleButtonGroup';
import Meta, { Default, ThreeWayToggle } from './ToggleButtonGroup.stories';

const ToggleButtonGroup = composeStory(Default, Meta);
const ThreeWayToggleGroup = composeStory(ThreeWayToggle, Meta);

it('should render the component', () => {
	render(<ToggleButtonGroup />);

	const group = screen.getByRole('radiogroup', { name: 'Test mode' });
	const test = screen.getByRole('radio', { name: 'In test mode' });
	const disabled = screen.getByRole('radio', { name: 'Totally disabled' });

	expect(group).toBeInTheDocument();
	expect(group).toHaveClass('kubrick-ToggleButtonGroup-root');
	expect(test).toBeEnabled();
	expect(test).toHaveAttribute('aria-checked', 'false');
	expect(test).toHaveClass(
		'kubrick-ToggleButton-root',
		'button',
		'button-secondary'
	);
	expect(disabled).toBeEnabled();
	expect(disabled).toHaveAttribute('aria-checked', 'false');
});

it('should have custom class, inline style, id, and data-testid', () => {
	render(
		<ToggleButtonGroup
			className="mode-toggle"
			data-testid="toggle-group"
			id="test-mode"
			style={{ marginBlockEnd: 10 }}
		/>
	);

	const group = screen.getByTestId('toggle-group');

	expect(group).toHaveClass('mode-toggle');
	expect(group).toHaveAttribute('id', 'test-mode');
	expect(group).toHaveStyle({ 'margin-block-end': '10px' });
});

it('should allow returning to the default state when unselecting', async () => {
	const user = userEvent.setup();

	render(<ThreeWayToggleGroup />);

	const test = screen.getByRole('radio', { name: 'In test mode' });
	const disabled = screen.getByRole('radio', { name: 'Totally disabled' });
	const currentMode = screen.getByTestId('current-mode');

	expect(currentMode).toHaveTextContent('Current mode: Production');
	expect(test).toHaveAttribute('aria-checked', 'false');
	expect(disabled).toHaveAttribute('aria-checked', 'false');

	await user.click(test);

	expect(test).toHaveAttribute('aria-checked', 'true');
	expect(currentMode).toHaveTextContent('Current mode: In test mode');

	await user.click(disabled);

	expect(test).toHaveAttribute('aria-checked', 'false');
	expect(disabled).toHaveAttribute('aria-checked', 'true');
	expect(currentMode).toHaveTextContent('Current mode: Totally disabled');

	await user.click(disabled);

	expect(test).toHaveAttribute('aria-checked', 'false');
	expect(disabled).toHaveAttribute('aria-checked', 'false');
	expect(currentMode).toHaveTextContent('Current mode: Production');
});

it('should select the default keys', () => {
	render(<ToggleButtonGroup defaultSelectedKeys={['test']} />);

	const test = screen.getByRole('radio', { name: 'In test mode' });

	expect(test).toHaveAttribute('aria-checked', 'true');
});

it('should disallow empty selection when set', async () => {
	const user = userEvent.setup();

	render(
		<ToggleButtonGroup defaultSelectedKeys={['test']} disallowEmptySelection />
	);

	const test = screen.getByRole('radio', { name: 'In test mode' });

	expect(test).toHaveAttribute('aria-checked', 'true');

	await user.click(test);

	expect(test).toHaveAttribute('aria-checked', 'true');
});

it('should be disabled', async () => {
	const fn = vi.fn();
	const user = userEvent.setup();

	render(
		<ToggleButtonGroup
			data-testid="toggle-group"
			isDisabled
			onSelectionChange={fn}
		/>
	);

	const group = screen.getByTestId('toggle-group');
	const test = screen.getByRole('radio', { name: 'In test mode' });

	expect(group).toHaveAttribute('data-disabled', 'true');
	expect(test).toBeDisabled();

	await user.click(test);

	expect(fn).not.toHaveBeenCalled();
});

it('should allow multiple selection', async () => {
	const user = userEvent.setup();

	render(<ToggleButtonGroup selectionMode="multiple" />);

	const group = screen.getByRole('toolbar', { name: 'Test mode' });
	const test = screen.getByRole('button', { name: 'In test mode' });
	const disabled = screen.getByRole('button', { name: 'Totally disabled' });

	expect(group).toBeInTheDocument();

	await user.click(test);
	await user.click(disabled);

	expect(test).toHaveAttribute('aria-pressed', 'true');
	expect(disabled).toHaveAttribute('aria-pressed', 'true');
});

it('should render with size, variant, prefix, and suffix', () => {
	render(
		<ToggleButtonGroupComponent aria-label="Test mode">
			<ToggleButton
				id="test"
				prefix={<span data-testid="prefix">P</span>}
				size="small"
				suffix={<span data-testid="suffix">S</span>}
				variant="primary"
			>
				In test mode
			</ToggleButton>
		</ToggleButtonGroupComponent>
	);

	const test = screen.getByRole('radio', { name: /In test mode/ });

	expect(test).toHaveClass('button-small', 'button-primary');
	expect(screen.getByTestId('prefix')).toBeInTheDocument();
	expect(screen.getByTestId('suffix')).toBeInTheDocument();
});

it('should render an individual disabled item', () => {
	render(
		<ToggleButtonGroupComponent aria-label="Test mode">
			<ToggleButton id="test">In test mode</ToggleButton>
			<ToggleButton id="disabled" isDisabled>
				Totally disabled
			</ToggleButton>
		</ToggleButtonGroupComponent>
	);

	const disabled = screen.getByRole('radio', { name: 'Totally disabled' });

	expect(disabled).toBeDisabled();
});
