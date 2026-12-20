import { forwardRef, ReactNode, useCallback } from 'react';
import {
	SearchField as AriaSearchField,
	SearchFieldProps as AriaSearchFieldProps,
	FieldError,
	Input,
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
import { ClearButton } from './ClearButton';
import classes from './SearchField.module.scss';

interface SearchFieldProps
	extends
		GlobalProps,
		Omit<
			AriaSearchFieldProps,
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
	 * A description for the field. Provides a hint such as what the search field is for.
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
	 * The content to render as the label.
	 */
	label?: ReactNode;
	/**
	 * Temporary text that occupies the search field when it is empty.
	 */
	placeholder?: string;
}

/**
 * ```jsx
 * import { SearchField } from '@syntatis/kubrick';
 * ```
 *
 * The `SearchField` component provides a simple way to add a search input field
 * to your application. It works like a regular text input but is specifically
 * designed for search functionality. The field includes an input area where
 * users can type their search query, and it automatically adds a clear
 * button so users can easily reset the search field with one click,
 * making it quick and easy for users to clear out search terms
 * and start a new search.
 */
export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(
	(props, forwardedRef) => {
		const {
			clsx,
			componentProps: {
				description,
				descriptionArea,
				errorMessage,
				label,
				placeholder,
				...racProps
			},
			rootProps,
		} = useProps('SearchField', props);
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
			<AriaSearchField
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
				{({ isEmpty, isInvalid }) => (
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
						<div
							className={clsx({
								classNames: classes.inputWrapper,
								prefixedNames: 'input-wrapper',
							})}
						>
							<Input
								className={clsx({
									classNames: {
										[classes.input]: true,
									},
									prefixedNames: 'input',
								})}
								placeholder={placeholder}
								ref={forwardedRef}
								type="search"
							/>
							{!isEmpty && <ClearButton />}
						</div>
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
			</AriaSearchField>
		);
	}
);

SearchField.displayName = 'SearchField';
