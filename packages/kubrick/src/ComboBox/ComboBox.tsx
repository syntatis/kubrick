import {
	ForwardedRef,
	forwardRef,
	ReactElement,
	ReactNode,
	RefAttributes,
	useCallback,
} from 'react';
import {
	ComboBox as AriaComboBox,
	ComboBoxProps as AriaComboBoxProps,
	Button,
	FieldError,
	Group,
	Input,
	Label,
	ListBox,
	ListBoxProps,
	Popover,
	Text,
} from 'react-aria-components';
import { GlobalProps } from '../types';
import {
	ErrorMessage,
	getErrorMessageList,
	VALID_VALIDATION_DETAILS,
} from '../useErrorMessage';
import { useProps } from '../useProps';
import classes from './ComboBox.module.scss';

export interface ComboBoxProps<T extends object = object>
	extends
		GlobalProps,
		Omit<
			AriaComboBoxProps<T>,
			| 'children'
			| 'className'
			| 'description'
			| 'errorMessage'
			| 'id'
			| 'label'
			| 'placeholder'
			| 'style'
		> {
	/**
	 * The `ComboBoxItem` and `ComboBoxSection` elements, or a function to
	 * render each entry of `items` or `defaultItems`.
	 */
	children: ((item: T) => ReactElement) | ReactNode;
	/**
	 * Provide hint for the combobox input.
	 */
	description?: ReactNode;
	/**
	 * Where to place the description.
	 *
	 * @default after-input
	 */
	descriptionArea?: 'after-input' | 'before-input';
	/**
	 * The error message to display when the combobox is invalid.
	 */
	errorMessage?: ErrorMessage;
	label?: ReactNode;
	/**
	 * Temporary text that occupies the input when it is empty.
	 */
	placeholder?: string;
	/**
	 * Content or element to display before the input.
	 */
	prefix?: ReactNode;
	/**
	 * Content to display in the popover when no items match the input. Only
	 * shown when `allowsEmptyCollection` is set.
	 */
	renderEmptyState?: ListBoxProps<T>['renderEmptyState'];
	/**
	 * Content or element to display after the input.
	 */
	suffix?: ReactNode;
}

/**
 * ```jsx
 * import { ComboBox, ComboBoxItem, ComboBoxSection } from '@syntatis/kubrick';
 * ```
 *
 * The `ComboBox` component combines a text input with a list of options. Users
 * can type to filter the options and select one from the list. Options are
 * provided as `ComboBoxItem` (optionally grouped in `ComboBoxSection`), or
 * rendered from `items` / `defaultItems` with a function as children.
 */
const ComboBoxWithRef = forwardRef(
	<T extends object>(
		props: ComboBoxProps<T>,
		forwardedRef: ForwardedRef<HTMLInputElement>
	) => {
		const { clsx, componentProps, rootProps } = useProps('ComboBox', props);
		const {
			children,
			description,
			descriptionArea,
			errorMessage,
			label,
			placeholder,
			prefix,
			renderEmptyState,
			suffix,
			...comboBoxProps
		} = componentProps;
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
		const inputClassName = clsx({
			classNames: classes.input,
			prefixedNames: 'input',
		});
		const toggleClassName = clsx({
			classNames: classes.toggle,
			prefixedNames: 'toggle',
		});
		const arrowClassName = clsx({
			classNames: classes.arrow,
			prefixedNames: 'arrow',
		});
		const popoverClassName = clsx({
			classNames: [classes.popover, 'wp-core-ui'],
			prefixedNames: 'popover',
		});
		const listBoxClassName = clsx({
			classNames: classes.listBox,
			prefixedNames: 'listbox',
		});

		return (
			<AriaComboBox
				{...comboBoxProps}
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
				validationBehavior={comboBoxProps.validationBehavior ?? 'aria'}
			>
				{({ isInvalid }) => (
					<>
						{label && (
							<Label
								className={clsx({
									classNames: [classes.label],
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
						<Group
							className={clsx({
								classNames: classes.control,
								prefixedNames: 'control',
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
								className={inputClassName}
								placeholder={placeholder}
								ref={forwardedRef}
							/>
							<Button className={toggleClassName}>
								<span aria-hidden="true" className={arrowClassName} />
							</Button>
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
						</Group>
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
						<Popover className={popoverClassName}>
							<ListBox
								className={listBoxClassName}
								renderEmptyState={
									renderEmptyState ?
										(renderProps) => (
											<div
												className={clsx({
													classNames: classes.emptyState,
													prefixedNames: 'empty-state',
												})}
											>
												{renderEmptyState(renderProps)}
											</div>
										)
									:	undefined
								}
							>
								{children}
							</ListBox>
						</Popover>
					</>
				)}
			</AriaComboBox>
		);
	}
);

ComboBoxWithRef.displayName = 'ComboBox';

export const ComboBox = ComboBoxWithRef as <T extends object = object>(
	props: ComboBoxProps<T> & RefAttributes<HTMLInputElement>
) => null | ReactElement;
