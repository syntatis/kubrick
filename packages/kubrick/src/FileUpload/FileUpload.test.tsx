import { composeStory } from '@storybook/react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import Meta, { Default } from './FileUpload.stories';

const FileUpload = composeStory(Default, Meta);

function createDataTransfer(files: File[]) {
	return {
		dropEffect: 'none',
		effectAllowed: 'all',
		getData: () => '',
		items: files.map((file) => ({
			getAsFile: () => file,
			kind: 'file',
			type: file.type,
		})),
		types: files.length ? ['Files'] : [],
	};
}

function getDropZone(container: HTMLElement) {
	return container.querySelector(
		'.kubrick-FileUpload-drop-zone'
	) as HTMLElement;
}

function getFileInput(container: HTMLElement) {
	return container.querySelector('input[type="file"]') as HTMLInputElement;
}

it('should render the component', () => {
	render(<FileUpload />);

	expect(screen.getByText('Upload media')).toBeInTheDocument();
	expect(screen.getByText('Drag and drop files here, or')).toBeInTheDocument();
	expect(screen.getByRole('button', { name: 'Browse files' })).toBeEnabled();
});

it('should have static class', () => {
	const { container } = render(<FileUpload data-testid="file-upload" />);
	const root = screen.getByTestId('file-upload');
	const dropZone = getDropZone(container);
	const button = screen.getByRole('button', { name: 'Browse files' });

	expect(root).toHaveClass('kubrick-FileUpload-root');
	expect(dropZone).toHaveClass('kubrick-FileUpload-drop-zone');
	expect(button).toHaveClass('kubrick-FileUpload-browse-button');
});

it('should have custom class', () => {
	render(<FileUpload className="media-upload" data-testid="file-upload" />);

	expect(screen.getByTestId('file-upload')).toHaveClass(
		'kubrick-FileUpload-root',
		'media-upload'
	);
});

it('should have inline style', () => {
	render(<FileUpload data-testid="file-upload" style={{ paddingRight: 30 }} />);

	expect(screen.getByTestId('file-upload')).toHaveStyle({
		'padding-right': '30px',
	});
});

it('should have "id" attribute', () => {
	render(<FileUpload data-testid="file-upload" id="media-upload" />);

	expect(screen.getByTestId('file-upload')).toHaveAttribute(
		'id',
		'media-upload-FileUpload-root'
	);
});

it('should label the drop zone', () => {
	render(<FileUpload label="Upload media" />);

	expect(
		screen.getByRole('button', { name: 'Upload media' })
	).toBeInTheDocument();
});

it('should have description', () => {
	render(<FileUpload description="PNG or JPG, up to 2 MB." />);

	expect(screen.getByText('PNG or JPG, up to 2 MB.')).toHaveClass(
		'kubrick-FileUpload-description'
	);
});

it('should configure the file input', () => {
	const { container } = render(
		<FileUpload
			acceptedFileTypes={['image/png', 'image/jpeg']}
			allowsMultiple
		/>
	);
	const input = getFileInput(container);

	expect(input).toHaveAttribute('accept', 'image/png,image/jpeg');
	expect(input).toHaveAttribute('multiple');
});

it('should call "onSelect" when a file is selected', () => {
	const fn = vi.fn();
	const { container } = render(<FileUpload onSelect={fn} />);
	const input = getFileInput(container);
	const file = new File(['hello'], 'hello.png', { type: 'image/png' });

	fireEvent.change(input, { target: { files: [file] } });

	expect(fn).toHaveBeenCalledWith([file]);
});

it('should call "onSelect" with multiple files', () => {
	const fn = vi.fn();
	const { container } = render(<FileUpload allowsMultiple onSelect={fn} />);
	const input = getFileInput(container);
	const first = new File(['a'], 'a.png', { type: 'image/png' });
	const second = new File(['b'], 'b.png', { type: 'image/png' });

	fireEvent.change(input, { target: { files: [first, second] } });

	expect(fn).toHaveBeenCalledWith([first, second]);
});

it('should only select the first file when multiple files are not allowed', () => {
	const fn = vi.fn();
	const { container } = render(<FileUpload onSelect={fn} />);
	const input = getFileInput(container);
	const first = new File(['a'], 'a.png', { type: 'image/png' });
	const second = new File(['b'], 'b.png', { type: 'image/png' });

	fireEvent.change(input, { target: { files: [first, second] } });

	expect(fn).toHaveBeenCalledWith([first]);
});

it('should filter unaccepted files', () => {
	const fn = vi.fn();
	const { container } = render(
		<FileUpload acceptedFileTypes={['image/*']} allowsMultiple onSelect={fn} />
	);
	const input = getFileInput(container);
	const image = new File(['a'], 'a.png', { type: 'image/png' });
	const text = new File(['b'], 'b.txt', { type: 'text/plain' });

	fireEvent.change(input, { target: { files: [image, text] } });

	expect(fn).toHaveBeenCalledWith([image]);
});

it('should call "onSelect" when files are dropped', async () => {
	const fn = vi.fn();
	const { container } = render(<FileUpload onSelect={fn} />);
	const dropZone = getDropZone(container);
	const file = new File(['hello'], 'hello.png', { type: 'image/png' });
	const dataTransfer = createDataTransfer([file]);

	fireEvent.dragEnter(dropZone, { dataTransfer });
	fireEvent.drop(dropZone, { dataTransfer });

	await waitFor(() => {
		expect(fn).toHaveBeenCalledWith([file]);
	});
});

it('should call "onSelect" when dropping extension-matched files', async () => {
	const fn = vi.fn();
	const { container } = render(
		<FileUpload acceptedFileTypes={['.pdf']} onSelect={fn} />
	);
	const dropZone = getDropZone(container);
	const file = new File(['hello'], 'hello.pdf', { type: 'application/pdf' });
	const dataTransfer = createDataTransfer([file]);

	fireEvent.dragEnter(dropZone, { dataTransfer });
	fireEvent.drop(dropZone, { dataTransfer });

	await waitFor(() => {
		expect(fn).toHaveBeenCalledWith([file]);
	});
});

it('should ignore drops with unaccepted file types', async () => {
	const fn = vi.fn();
	const { container } = render(
		<FileUpload acceptedFileTypes={['image/png']} onSelect={fn} />
	);
	const dropZone = getDropZone(container);
	const file = new File(['hello'], 'hello.txt', { type: 'text/plain' });
	const dataTransfer = createDataTransfer([file]);

	fireEvent.dragEnter(dropZone, { dataTransfer });

	expect(dataTransfer.dropEffect).toBe('none');

	fireEvent.drop(dropZone, { dataTransfer });
	await new Promise((resolve) => setTimeout(resolve, 0));

	expect(fn).not.toHaveBeenCalled();
});

it('should be disabled', () => {
	const fn = vi.fn();
	const { container } = render(<FileUpload isDisabled onSelect={fn} />);
	const dropZone = getDropZone(container);
	const input = getFileInput(container);
	const button = screen.getByRole('button', { name: 'Browse files' });
	const file = new File(['hello'], 'hello.png', { type: 'image/png' });

	expect(button).toBeDisabled();
	expect(dropZone).toHaveAttribute('data-disabled', 'true');

	fireEvent.change(input, { target: { files: [file] } });

	expect(fn).not.toHaveBeenCalled();
});

it('should not have invalid html attributes', () => {
	const { container } = render(
		// @ts-expect-error
		<FileUpload data-testid="file-upload" foo="bar" />
	);
	const root = screen.getByTestId('file-upload');

	expect(root).not.toHaveAttribute('foo');
	expect(getDropZone(container)).not.toHaveAttribute('foo');
});
