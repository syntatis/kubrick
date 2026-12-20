import { forwardRef, ReactNode, useCallback } from 'react';
import {
	TextArea as AriaTextArea,
	TextField as AriaTextField,
	TextFieldProps as AriaTextFieldProps,
	FieldError,
	Label,
	Text,
} from 'react-aria-components';
import { GlobalProps } from '../types';
import {
	ErrorMessage,
	getErrorMessageList,
	VALID_VALIDATION_DETAILS,
} from '../useErrorMessage';
import { useProps } from '../useProps';
import classes from './TextArea.module.scss';

const DEFAULT_ROWS = 5;
const DEFAULT_COLS = 50;

interface TextAreaProps
	extends
		GlobalProps,
		Omit<
			AriaTextFieldProps,
			| 'children'
			| 'className'
			| 'description'
			| 'errorMessage'
			| 'id'
			| 'label'
			| 'style'
			| 'type'
		> {
	/**
	 * Defines the number of columns in the `textarea`.
	 *
	 * @default 50
	 */
	cols?: number;
	/**
	 * A description for the field. Provides a hint such as why the input is needed.
	 */
	description?: ReactNode;
	/**
	 * Where to place the description.
	 *
	 * @default after-input
	 */
	descriptionArea?: 'after-input' | 'before-input';
	/**
	 * The error message to display when the input is invalid.
	 */
	errorMessage?: ErrorMessage;
	/**
	 * Setting this `true` will render the text within the text field
	 * with a monospace font.
	 */
	isCode?: boolean;
	/**
	 * The content to render as the label.
	 */
	label?: ReactNode;
	/**
	 * Temporary text that occupies the text area when it is empty.
	 */
	placeholder?: string;
	/**
	 * Defines the number of rows in the `textarea`.
	 *
	 * @default 5
	 */
	rows?: number;
}

/**
 * ```jsx
 * import { TextArea } from '@syntatis/kubrick';
 * ```
 *
 * The `TextArea` component works like a standard HTML `textarea` element. It
 * allows users to enter and edit multiple lines of plain text. This
 * component is useful for collecting user input that requires
 * more than one line of text in forms.
 */
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
	(props, forwardedRef) => {
		const {
			clsx,
			componentProps: {
				cols = DEFAULT_COLS,
				description,
				descriptionArea,
				errorMessage,
				isCode,
				label,
				placeholder,
				rows = DEFAULT_ROWS,
				...racProps
			},
			rootProps,
		} = useProps('TextArea', props);
		const rootAttrs = rootProps({ classNames: [classes.root] });
		const rootRef = useCallback(
			(node: HTMLDivElement | null) => {
				if (!node) {
					return;
				}

				if (rootAttrs.id) {
					node.id = rootAttrs.id;
				} else {
					node.removeAttribute('id');
				}
			},
			[rootAttrs.id]
		);
		const errorClassName = clsx({
			classNames: classes.errorMessage,
			prefixedNames: 'error-message',
		});

		return (
			<AriaTextField
				{...racProps}
				className={({ isDisabled, isInvalid }) =>
					clsx({
						classNames: [
							rootAttrs.className,
							{
								[classes.descriptionBeforeInput]:
									descriptionArea === 'before-input',
								[classes.disabled]: isDisabled,
								[classes.invalid]: isInvalid,
							},
						],
					}) ?? ''
				}
				data-testid={rootAttrs['data-testid']}
				ref={rootRef}
				style={rootAttrs.style}
				validationBehavior={racProps.validationBehavior ?? 'aria'}
			>
				{({ isInvalid }) => (
					<>
						{label && (
							<Label
								className={clsx({
									classNames: classes.label,
									prefixedNames: 'label',
								})}
							>
								{label}
								{props.isRequired ?
									<span
										className={clsx({
											classNames: classes.markedRequired,
											prefixedNames: 'marked-required',
										})}
									>
										*
									</span>
								:	''}
							</Label>
						)}
						<AriaTextArea
							className={clsx({
								classNames: {
									[classes.input]: true,
									['code']: isCode,
								},
								prefixedNames: 'input',
							})}
							cols={cols}
							placeholder={placeholder}
							ref={forwardedRef}
							rows={rows}
						/>
						{isInvalid ?
							<FieldError className={errorClassName} elementType="div">
								{({ validationDetails, validationErrors }) => {
									const messages = getErrorMessageList({
										errorMessage,
										isInvalid: true,
										validationDetails,
										validationErrors,
									});

									return messages.length ?
											messages.map((message) => (
												<p key={String(message)}>{message}</p>
											))
										:	null;
								}}
							</FieldError>
						: errorMessage ?
							<Text
								className={errorClassName}
								elementType="div"
								slot="errorMessage"
							>
								{getErrorMessageList({
									errorMessage,
									isInvalid: false,
									validationDetails: VALID_VALIDATION_DETAILS,
									validationErrors: [],
								}).map((message) => (
									<p key={String(message)}>{message}</p>
								))}
							</Text>
						:	null}
						{description && (
							<Text
								className={clsx({
									classNames: [classes.description, 'description'],
									prefixedNames: 'description',
								})}
								elementType="p"
								slot="description"
							>
								{description}
							</Text>
						)}
					</>
				)}
			</AriaTextField>
		);
	}
);

TextArea.displayName = 'TextArea';
