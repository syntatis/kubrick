import { composeStory } from '@storybook/react';
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import Meta, { Default, Indeterminate } from './ProgressBar.stories';

const ProgressBar = composeStory(Default, Meta);
const ProgressBarIndeterminate = composeStory(Indeterminate, Meta);

it('should render the component', () => {
	render(<ProgressBar />);

	const progressBar = screen.getByRole('progressbar', {
		name: 'Uploading media',
	});

	expect(progressBar).toBeInTheDocument();
	expect(progressBar).toHaveAttribute('aria-valuenow', '45');
	expect(progressBar).toHaveAttribute('aria-valuetext', '45%');
	expect(progressBar).toHaveTextContent('Uploading media');
	expect(progressBar).toHaveTextContent('45%');
});

it('should have static class', () => {
	const { container } = render(<ProgressBar data-testid="progress-bar" />);
	const progressBar = screen.getByRole('progressbar');
	const fill = container.querySelector('.kubrick-ProgressBar-fill');

	expect(progressBar).toHaveClass('kubrick-ProgressBar-root');
	expect(fill).toHaveClass('kubrick-ProgressBar-fill');
	expect(fill).toHaveStyle({ width: '45%' });
});

it('should have custom class', () => {
	render(
		<ProgressBar className="upload-progress" data-testid="progress-bar" />
	);

	expect(screen.getByRole('progressbar')).toHaveClass(
		'kubrick-ProgressBar-root',
		'upload-progress'
	);
});

it('should have inline style', () => {
	render(<ProgressBar data-testid="progress-bar" style={{ marginTop: 10 }} />);

	expect(screen.getByRole('progressbar')).toHaveStyle({
		'margin-top': '10px',
	});
});

it('should have "id" attribute', () => {
	render(<ProgressBar data-testid="progress-bar" id="upload" />);

	expect(screen.getByRole('progressbar')).toHaveAttribute(
		'id',
		'upload-ProgressBar-root'
	);
});

it('should show custom value label and range', () => {
	const { container } = render(
		<ProgressBar
			label="Uploading files"
			maxValue={10}
			value={3}
			valueLabel="3 of 10 files"
		/>
	);
	const progressBar = screen.getByRole('progressbar', {
		name: 'Uploading files',
	});
	const fill = container.querySelector('.kubrick-ProgressBar-fill');

	expect(progressBar).toHaveAttribute('aria-valuenow', '3');
	expect(progressBar).toHaveAttribute('aria-valuemax', '10');
	expect(progressBar).toHaveAttribute('aria-valuetext', '3 of 10 files');
	expect(progressBar).toHaveTextContent('3 of 10 files');
	expect(fill).toHaveStyle({ width: '30%' });
});

it('should render indeterminate progress', () => {
	const { container } = render(<ProgressBarIndeterminate />);
	const progressBar = screen.getByRole('progressbar', {
		name: 'Preparing upload',
	});
	const fill = container.querySelector('.kubrick-ProgressBar-fill');

	expect(progressBar).not.toHaveAttribute('aria-valuenow');
	expect(progressBar).not.toHaveAttribute('aria-valuetext');
	expect(progressBar).not.toHaveTextContent(/%/);
	expect(fill).not.toHaveAttribute('style');
});

it('should not have invalid html attributes', () => {
	const { container } = render(
		// @ts-expect-error
		<ProgressBar data-testid="progress-bar" foo="bar" />
	);

	expect(screen.getByRole('progressbar')).not.toHaveAttribute('foo');
	expect(
		container.querySelector('.kubrick-ProgressBar-track')
	).not.toHaveAttribute('foo');
});
