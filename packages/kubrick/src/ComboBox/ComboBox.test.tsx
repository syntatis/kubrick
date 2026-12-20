import { composeStory } from '@storybook/react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import Meta, {
	Default,
	DynamicSections,
	EmptyState,
	ItemDescription,
	Sections,
} from './ComboBox.stories';

const ComboBox = composeStory(Default, Meta);
const ComboBoxEmptyState = composeStory(EmptyState, Meta);
const ComboBoxSections = composeStory(Sections, Meta);
const ComboBoxDynamicSections = composeStory(DynamicSections, Meta);
const ComboBoxItemDescription = composeStory(ItemDescription, Meta);

it('should render the component', () => {
	render(<ComboBox />);

	const input = screen.getByRole('combobox', { name: 'Site Language' });

	expect(input).toBeInTheDocument();
	expect(input).toBeEnabled();
	expect(input).toHaveAttribute('placeholder', 'Search languages…');
});

it('should have static class', () => {
	render(<ComboBox data-testid="combobox" />);

	const root = screen.getByTestId('combobox');
	const input = screen.getByRole('combobox');

	expect(root).toHaveClass('kubrick-ComboBox-root');
	expect(input).toHaveClass('kubrick-ComboBox-input');
});

it('should filter and select an option', async () => {
	const fn = vi.fn();
	const user = userEvent.setup();

	render(<ComboBox onSelectionChange={fn} />);

	const input = screen.getByRole('combobox', { name: 'Site Language' });

	await user.type(input, 'Afr');

	const option = await screen.findByRole('option', { name: 'Afrikaans' });

	await user.click(option);

	expect(input).toHaveValue('Afrikaans');
	expect(fn).toHaveBeenCalledWith('af');
});

it('should have selected item value', () => {
	render(<ComboBox defaultSelectedKey="en_US" />);

	const input = screen.getByRole('combobox', { name: 'Site Language' });

	expect(input).toHaveValue('English (United States)');
});

it('should filter items within sections', async () => {
	const user = userEvent.setup();

	render(<ComboBoxSections />);

	await user.type(screen.getByRole('combobox'), 'an');

	expect(screen.getByRole('group', { name: 'Installed' })).toBeInTheDocument();
	expect(screen.getByRole('group', { name: 'Available' })).toBeInTheDocument();
	expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual([
		'Indonesian',
		'Afrikaans',
		'German',
		'Japanese',
	]);
});

it('should filter dynamic sections and hide empty ones', async () => {
	const user = userEvent.setup();

	render(<ComboBoxDynamicSections />);

	await user.type(screen.getByRole('combobox'), 'Japan');

	expect(screen.queryByRole('group', { name: 'Installed' })).toBeNull();
	expect(screen.getByRole('option', { name: 'Japanese' })).toBeInTheDocument();
});

it('should select an option with the keyboard', async () => {
	const user = userEvent.setup();

	render(<ComboBoxItemDescription />);

	const input = screen.getByRole('combobox');

	await user.type(input, 'an');
	await user.keyboard('{ArrowDown}{ArrowDown}');

	expect(screen.getByRole('option', { name: 'German' })).toHaveAttribute(
		'data-focused',
		'true'
	);

	await user.keyboard('{Enter}');

	expect(input).toHaveValue('German');
});

it('should render item description', async () => {
	const user = userEvent.setup();

	render(<ComboBoxItemDescription />);

	await user.type(screen.getByRole('combobox'), 'Indo');

	const option = screen.getByRole('option', { name: 'Indonesian' });

	expect(option).toHaveAccessibleDescription('Bahasa Indonesia');
});

it('should not select disabled items', async () => {
	const fn = vi.fn();
	const user = userEvent.setup();

	render(<ComboBox disabledKeys={['af']} onSelectionChange={fn} />);

	await user.type(screen.getByRole('combobox'), 'Afr');

	const option = screen.getByRole('option', { name: 'Afrikaans' });

	expect(option).toHaveAttribute('aria-disabled', 'true');

	await user.click(option);

	expect(fn).not.toHaveBeenCalled();
});

it('should keep custom value when allowed', async () => {
	const user = userEvent.setup();

	render(<ComboBox allowsCustomValue />);

	const input = screen.getByRole('combobox');

	await user.type(input, 'Klingon');
	await user.tab();

	expect(input).toHaveValue('Klingon');
});

it('should render empty state', async () => {
	const user = userEvent.setup();

	render(<ComboBoxEmptyState />);

	await user.type(screen.getByRole('combobox'), 'zzz');

	expect(screen.getByRole('listbox')).toHaveTextContent('No languages found.');
});

it('should have description', () => {
	render(<ComboBox description="Select the language for the site." />);

	const input = screen.getByRole('combobox', { name: 'Site Language' });

	expect(input).toHaveAccessibleDescription(
		'Select the language for the site.'
	);
});

it('should show controlled error message', () => {
	render(<ComboBox errorMessage="An unexpected error occurred." />);

	const input = screen.getByRole('combobox', { name: 'Site Language' });

	expect(input).toHaveAccessibleDescription('An unexpected error occurred.');
});

it('should be disabled', () => {
	render(<ComboBox isDisabled />);

	const input = screen.getByRole('combobox', { name: 'Site Language' });

	expect(input).toBeDisabled();
});

it('should be marked as invalid', () => {
	render(<ComboBox isInvalid />);

	const input = screen.getByRole('combobox', { name: 'Site Language' });

	expect(input).toBeInvalid();
});
