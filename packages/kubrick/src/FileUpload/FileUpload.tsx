import { forwardRef, ReactNode, useId } from 'react';
import {
	DragTypes,
	DropOperation,
	DropZone,
	DropZoneProps,
	DropZoneRenderProps,
	FileTrigger,
	isFileDropItem,
} from 'react-aria-components';
import { Button } from '../Button';
import { GlobalProps, Styleable } from '../types';
import { useProps } from '../useProps';
import classes from './FileUpload.module.scss';

export interface FileUploadProps
	extends
		GlobalProps,
		Omit<DropZoneProps, 'children' | 'className' | 'id' | 'onDrop' | 'style'>,
		Styleable {
	/**
	 * Specifies what mime type of files are allowed.
	 */
	acceptedFileTypes?: ReadonlyArray<string>;
	/**
	 * Whether multiple files can be selected.
	 *
	 * @default false
	 */
	allowsMultiple?: boolean;
	/**
	 * The label of the button that opens the file picker.
	 *
	 * @default 'Browse files'
	 */
	buttonLabel?: ReactNode;
	/**
	 * A description for the field. Provides a hint such as file types or size limits.
	 */
	description?: ReactNode;
	/**
	 * The content to render as the label.
	 */
	label?: ReactNode;
	/**
	 * Handler that is called when files are selected from the file picker or dropped
	 * onto the drop zone.
	 */
	onSelect?: (files: File[]) => void;
}

function isAcceptedFile(file: File, acceptedFileTypes?: ReadonlyArray<string>) {
	if (!acceptedFileTypes?.length) {
		return true;
	}

	const mimeType = file.type.toLowerCase();
	const fileName = file.name.toLowerCase();

	return acceptedFileTypes.some((acceptedType) => {
		const type = acceptedType.trim().toLowerCase();

		if (type.startsWith('.')) {
			return fileName.endsWith(type);
		}

		if (type.endsWith('/*')) {
			return mimeType.startsWith(type.slice(0, -1));
		}

		return mimeType === type;
	});
}

/**
 * ```jsx
 * import { FileUpload } from '@syntatis/kubrick';
 * ```
 *
 * The `FileUpload` component allows users to select files from their system or
 * drag and drop them onto a drop zone. The selected files are passed to the
 * `onSelect` callback, where the upload process can be triggered.
 */
export const FileUpload = forwardRef<HTMLDivElement, FileUploadProps>(
	(props, forwardedRef) => {
		const { clsx, componentProps, rootProps } = useProps('FileUpload', props);
		const {
			acceptedFileTypes,
			allowsMultiple = false,
			buttonLabel = 'Browse files',
			description,
			getDropOperation,
			isDisabled = false,
			label,
			onSelect,
			...dropZoneProps
		} = componentProps;
		const labelId = useId();
		const hasStringLabel =
			typeof label === 'string' || typeof label === 'number';
		const rootAttrs = rootProps({ classNames: [classes.root] });
		const dropZoneClassName = ({
			isDisabled: isDropZoneDisabled,
			isDropTarget,
			isFocusVisible,
		}: DropZoneRenderProps) =>
			clsx({
				classNames: [
					classes.dropZone,
					{
						[classes.disabled]: isDropZoneDisabled,
						[classes.dropTarget]: isDropTarget,
						[classes.focusVisible]: isFocusVisible,
					},
				],
				prefixedNames: 'drop-zone',
			}) ?? '';
		const getDefaultDropOperation = (
			types: DragTypes,
			allowedOperations: DropOperation[]
		): DropOperation => {
			const operation =
				allowedOperations.includes('copy') ? 'copy' : (
					(allowedOperations[0] ?? 'cancel')
				);

			if (!acceptedFileTypes?.length) {
				return operation;
			}

			// Extension-based types cannot be matched against drag types.
			if (acceptedFileTypes.some((type) => !type.includes('/'))) {
				return operation;
			}

			return types.has([...acceptedFileTypes]) ? operation : 'cancel';
		};
		const handleSelect = (files: FileList | null) => {
			if (isDisabled || !files) {
				return;
			}

			const acceptedFiles = Array.from(files).filter((file) =>
				isAcceptedFile(file, acceptedFileTypes)
			);

			onSelect?.(allowsMultiple ? acceptedFiles : acceptedFiles.slice(0, 1));
		};
		const handleDrop: NonNullable<DropZoneProps['onDrop']> = async (event) => {
			if (isDisabled || event.dropOperation === 'cancel') {
				return;
			}

			const droppedFiles = await Promise.all(
				event.items.filter(isFileDropItem).map((item) => item.getFile())
			);
			const acceptedFiles = droppedFiles.filter((file) =>
				isAcceptedFile(file, acceptedFileTypes)
			);

			onSelect?.(allowsMultiple ? acceptedFiles : acceptedFiles.slice(0, 1));
		};

		return (
			<div {...rootAttrs}>
				{label && (
					<span
						className={clsx({
							classNames: classes.label,
							prefixedNames: 'label',
						})}
						id={labelId}
					>
						{label}
					</span>
				)}
				<DropZone
					{...dropZoneProps}
					aria-label={
						hasStringLabel ? String(label) : dropZoneProps['aria-label']
					}
					aria-labelledby={
						hasStringLabel ? undefined
						: label ?
							labelId
						:	dropZoneProps['aria-labelledby']
					}
					className={dropZoneClassName}
					getDropOperation={getDropOperation ?? getDefaultDropOperation}
					isDisabled={isDisabled}
					onDrop={handleDrop}
					ref={forwardedRef}
				>
					<div
						className={clsx({
							classNames: classes.content,
							prefixedNames: 'content',
						})}
					>
						<span
							className={clsx({
								classNames: classes.hint,
								prefixedNames: 'hint',
							})}
						>
							Drag and drop files here, or
						</span>
						<FileTrigger
							acceptedFileTypes={acceptedFileTypes}
							allowsMultiple={allowsMultiple}
							onSelect={handleSelect}
						>
							<Button
								className={clsx({
									prefixedNames: 'browse-button',
								})}
								isDisabled={isDisabled}
								variant="secondary"
							>
								{buttonLabel}
							</Button>
						</FileTrigger>
					</div>
				</DropZone>
				{description && (
					<span
						className={clsx({
							classNames: [classes.description, 'description'],
							prefixedNames: 'description',
						})}
					>
						{description}
					</span>
				)}
			</div>
		);
	}
);

FileUpload.displayName = 'FileUpload';
