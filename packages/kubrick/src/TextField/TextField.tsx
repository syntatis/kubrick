import { forwardRef, ReactNode, useCallback } from 'react';
import {
	TextField as AriaTextField,
	TextFieldProps as AriaTextFieldProps,
	FieldError,
	Input,
	Label,
	Text,
} from 'react-aria-components';
import { GlobalProps, Styleable } from '../types';
import {
	ErrorMessage,
	getErrorMessageList,
	VALID_VALIDATION_DETAILS,
} from '../useErrorMessage';
import { useProps } from '../useProps';
import classes from './TextField.module.scss';

interface TextFieldProps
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
		>,
		Styleable {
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
	 * Whether to allow or disallow 1Password helper.
	 *
	 * @default false
	 * @see https://developer.1password.com/docs/web/compatible-website-design/
	 */
	ignore1Password?: boolean;
	/**
	 * The content to render as the label.
	 */
	label?: ReactNode;
	/**
	 * The maximum value that the input can accept.
	 */
	max?: number;
	/**
	 * The minimum value that the input can accept.
	 */
	min?: number;
	/**
	 * Temporary text that occupies the input when it is empty.
	 */
	placeholder?: string;
	/**
	 * Content or element to dis before the input.
	 */
	prefix?: ReactNode;
	/**
	 * Specifies the granularity that the value must adhere to.
	 */
	step?: number;
	/**
	 * Content or element to display after the input.
	 */
	suffix?: ReactNode;
	/**
	 * The input type.
	 *
	 * @default text
	 */
	type?: 'email' | 'number' | 'password' | 'tel' | 'text' | 'url';
}

/**
 * ```jsx
 * import { TextField } from '@syntatis/kubrick';
 * ```
 *
 * The `TextField` component works like a standard HTML `input` element. It
 * allows users to enter and edit plain text. This component is useful for
 * collecting user input in forms.
 */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
	(props, forwardedRef) => {
		let className = props.className;
		const isCode = props.className?.includes('code');
		const isRegularText = props.className?.includes('regular-text');
		const isSmallText = props.className?.includes('small-text');

		if (isRegularText) {
			className = props.className?.replace('regular-text', '');
		}

		if (isSmallText) {
			className = props.className?.replace('small-text', '');
		}

		if (isCode) {
			className = props.className?.replace('code', '');
		}

		const {
			clsx,
			componentProps: {
				description,
				descriptionArea,
				errorMessage,
				label,
				max,
				min,
				placeholder,
				prefix,
				step,
				suffix,
				type: inputType,
				...racProps
			},
			rootProps,
		} = useProps('TextField', { ...props, className });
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
						<div
							className={clsx({
								classNames: classes.inputWrapper,
								prefixedNames: 'input-wrapper',
							})}
						>
							{prefix && (
								<div
									className={clsx({
										classNames: classes.prefix,
										prefixedNames: 'prefix',
									})}
								>
									{prefix}
								</div>
							)}
							<Input
								{...(max !== undefined && { max })}
								{...(min !== undefined && { min })}
								{...(step !== undefined && { step })}
								className={clsx({
									classNames: {
										[classes.input]: true,
										['code']: isCode,
										['regular-text']: isRegularText,
										['small-text']: isSmallText,
									},
									prefixedNames: 'input',
								})}
								placeholder={placeholder}
								ref={forwardedRef}
								type={inputType ?? 'text'}
							/>
							{suffix && (
								<div
									className={clsx({
										classNames: classes.suffix,
										prefixedNames: 'suffix',
									})}
								>
									{suffix}
								</div>
							)}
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
			</AriaTextField>
		);
	}
);

TextField.displayName = 'TextField';
