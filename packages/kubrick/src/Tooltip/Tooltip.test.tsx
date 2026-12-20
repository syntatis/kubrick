import { composeStory } from '@storybook/react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import Meta, { Default } from './Tooltip.stories';

const Tooltip = composeStory(Default, Meta);

it('should show the tooltip on focus', async () => {
	const user = userEvent.setup();

	render(<Tooltip closeDelay={0} delay={0} />);

	expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

	await user.tab();

	const tooltip = await screen.findByRole('tooltip');

	expect(tooltip).toBeInTheDocument();
	expect(tooltip).toHaveTextContent(
		'Do not put essential information in a tooltip.'
	);
});
