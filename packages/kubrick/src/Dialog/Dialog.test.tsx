import { composeStory } from '@storybook/react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import Meta, { Default } from './Dialog.stories';

const Dialog = composeStory(Default, Meta);

it('should open and close the dialog', async () => {
	const user = userEvent.setup();

	render(<Dialog />);

	expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

	await user.click(screen.getByRole('button', { name: 'Open Dialog' }));

	const dialog = await screen.findByRole('dialog');

	expect(dialog).toBeInTheDocument();
	expect(
		screen.getByRole('heading', { level: 1, name: 'Dialog' })
	).toBeInTheDocument();
	expect(screen.getByText('Hello World')).toBeInTheDocument();

	await user.keyboard('{Escape}');

	expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
