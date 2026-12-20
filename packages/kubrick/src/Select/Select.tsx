import {
	ForwardedRef,
	forwardRef,
	isValidElement,
	ReactElement,
	ReactNode,
	useCallback,
} from 'react';
import {
	Select as AriaSelect,
	SelectProps as AriaSelectProps,
	Button,
	FieldError,
	Header,
	Label,
	ListBox,
	ListBoxItem,
	ListBoxSection,
	Popover,
	SelectValue,
	Text,
} from 'react-aria-components';
import { GlobalProps } from '../types';
import {
	ErrorMessage,
	getErrorMessageList,
	VALID_VALIDATION_DETAILS,
} from '../useErrorMessage';
import { useProps } from '../useProps';
import { Option, OptionProps } from './Option';
import classes from './Select.module.scss';
import { SelectGroup, SelectGroupProps } from './SelectGroup';

type ChildItem =
	| ReactElement<OptionProps, typeof Option>
	| ReactElement<SelectGroupProps, typeof SelectGroup>;

interface SelectProps
	extends
		GlobalProps,
		Omit<
			AriaSelectProps<object>,
			| 'children'
			| 'className'
			| 'description'
			| 'errorMessage'
			| 'id'
			| 'items'
			| 'label'
			| 'style'
		> {
	children: Array<ChildItem> | ChildItem;
	/**
	 * Provide hint for the select input.
	 */
	description?: ReactNode;
	/**
	 * Where to place the description.
	 *
	 * @default after-input
	 */
	descriptionArea?: 'after-input' | 'before-input';
	/**
	 * The error message to display when the select is invalid.
	 */
	errorMessage?: ErrorMessage;
	/**
	 * Whether to exclude the select from the tab order.
	 */
	excludeFromTabOrder?: boolean;
	label?: ReactNode;
	name?: string;
	/**
	 * Temporary text that occupies the select when it is empty.
	 */
	placeholder?: string;
	/**
	 * Content or element to dis before the input.
	 */
	prefix?: ReactNode;
	selectedItem?: string;
	/**
	 * Content or element to display after the input.
	 */
	suffix?: ReactNode;
}

interface SelectTriggerProps {
	arrowClassName?: string;
	className?: string;
	excludeFromTabOrder?: boolean;
	forwardedRef: ForwardedRef<HTMLButtonElement>;
	isInvalid: boolean;
	isRequired: boolean;
}

const SelectTrigger = (props: SelectTriggerProps) => {
	const {
		arrowClassName,
		className,
		excludeFromTabOrder,
		forwardedRef,
		isInvalid,
		isRequired,
	} = props;
	const ref = useCallback(
		(node: HTMLButtonElement | null) => {
			if (typeof forwardedRef === 'function') {
				forwardedRef(node);
			} else if (forwardedRef) {
				forwardedRef.current = node;
			}

			if (node) {
				if (isInvalid) {
					node.setAttribute('aria-invalid', 'true');
				} else {
					node.removeAttribute('aria-invalid');
				}

				if (isRequired) {
					node.setAttribute('aria-required', 'true');
				} else {
					node.removeAttribute('aria-required');
				}
			}
		},
		[forwardedRef, isInvalid, isRequired]
	);

	return (
		<Button
			className={className}
			excludeFromTabOrder={excludeFromTabOrder}
			ref={ref}
		>
			<SelectValue />
			<span aria-hidden="true" className={arrowClassName} />
		</Button>
	);
};

function determineKey(props: OptionProps): string {
	const { children, value } = props;

	return typeof value === 'string' ? value : children;
}

function getKeys(children: Array<ChildItem> | ChildItem): Array<string> {
	return toChildArray(children).flatMap((child) => {
		if (!isValidElement(child)) {
			return [];
		}

		if (child.type === Option) {
			return [determineKey(child.props as OptionProps)];
		}

		if (child.type === SelectGroup) {
			const groupProps = child.props as SelectGroupProps;

			if (!groupProps.children) {
				return [];
			}

			return getKeys(groupProps.children as Array<ChildItem> | ChildItem);
		}

		return [];
	});
}

function mapChildren(
	children: Array<ChildItem> | ChildItem | undefined,
	optionClassName?: string,
	headerClassName?: string
): Array<ReactNode> {
	if (!children) {
		return [];
	}

	return toChildArray(children).map((child, index) => {
		if (!isValidElement(child)) {
			return null;
		}

		if (child.type === Option) {
			const optionProps = child.props as OptionProps;
			const key = determineKey(optionProps);

			return (
				<ListBoxItem
					className={optionClassName}
					id={key}
					key={key}
					textValue={optionProps.children}
				>
					{optionProps.children}
				</ListBoxItem>
			);
		}

		if (child.type === SelectGroup) {
			const groupProps = child.props as SelectGroupProps;

			return (
				<ListBoxSection
					id={groupProps.id ?? groupProps.label ?? `group-${index}`}
					key={groupProps.id ?? groupProps.label ?? 'group'}
				>
					{groupProps.label && (
						<Header className={headerClassName}>{groupProps.label}</Header>
					)}
					{mapChildren(
						groupProps.children as Array<ChildItem> | ChildItem,
						optionClassName,
						headerClassName
					)}
				</ListBoxSection>
			);
		}

		return null;
	});
}

function toChildArray(
	children: Array<ChildItem> | ChildItem
): Array<ChildItem> {
	return Array.isArray(children) ? children : [children];
}

/**
 * ```jsx
 * import { Select } from '@syntatis/kubrick';
 * ```
 *
 * The `Select` component works like the standard HTML `select` element, allowing
 * you to create a dropdown menu with options for users to choose from. You can
 * organize the options into groups, making it easier to manage and display
 * related choices together, which is especially useful when you have
 * a long list of options and want to group similar ones for
 * a cleaner look.
 */
export const Select = forwardRef<HTMLButtonElement, SelectProps>(
	(props, forwardedRef) => {
		const { clsx, componentProps, rootProps } = useProps('Select', props);
		const {
			children,
			defaultSelectedKey: userDefaultSelectedKey,
			description,
			descriptionArea,
			errorMessage,
			excludeFromTabOrder,
			label,
			placeholder,
			prefix,
			selectedItem,
			suffix,
			...selectProps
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
		const keys = getKeys(children);
		const defaultSelectedKey =
			selectedItem !== undefined ?
				keys.includes(selectedItem) ?
					selectedItem
				:	undefined
			:	userDefaultSelectedKey;
		const errorClassName = clsx({
			classNames: classes.errorMessage,
			prefixedNames: 'error-message',
		});
		const triggerClassName = clsx({
			classNames: {
				[classes.input]: true,
			},
			prefixedNames: 'input',
		});
		const popoverClassName = clsx({
			classNames: [classes.popover, 'wp-core-ui'],
			prefixedNames: 'popover',
		});
		const listBoxClassName = clsx({
			classNames: classes.listBox,
			prefixedNames: 'listbox',
		});
		const optionClassName = clsx({
			classNames: classes.option,
			prefixedNames: 'option',
		});
		const arrowClassName = clsx({
			classNames: classes.arrow,
			prefixedNames: 'arrow',
		});
		const sectionHeaderClassName = clsx({
			classNames: classes.sectionHeader,
			prefixedNames: 'section-header',
		});

		return (
			<AriaSelect
				{...selectProps}
				className={({ isInvalid }) =>
					clsx({
						classNames: [
							rootAttrs.className,
							{
								[classes.descriptionBeforeInput]:
									descriptionArea === 'before-input',
								[classes.invalid]: isInvalid,
							},
						],
					}) ?? ''
				}
				data-testid={rootAttrs['data-testid']}
				defaultSelectedKey={defaultSelectedKey}
				placeholder={placeholder}
				ref={rootRef}
				style={rootAttrs.style}
				validationBehavior={selectProps.validationBehavior ?? 'aria'}
			>
				{({ isInvalid, isRequired }) => (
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
							<SelectTrigger
								arrowClassName={arrowClassName}
								className={triggerClassName}
								excludeFromTabOrder={excludeFromTabOrder}
								forwardedRef={forwardedRef}
								isInvalid={isInvalid}
								isRequired={isRequired}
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
						<Popover className={popoverClassName}>
							<ListBox className={listBoxClassName}>
								{mapChildren(children, optionClassName, sectionHeaderClassName)}
							</ListBox>
						</Popover>
					</>
				)}
			</AriaSelect>
		);
	}
);

Select.displayName = 'Select';
