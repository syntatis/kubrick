import { forwardRef, ReactElement, ReactNode } from 'react';
import {
	CheckboxGroup as AriaCheckboxGroup,
	CheckboxGroupProps as AriaCheckboxGroupProps,
	FieldError,
	Label,
	Text,
} from 'react-aria-components';
import { CheckboxProps } from '../Checkbox';
import { GlobalProps } from '../types';
import { ErrorMessage } from '../useErrorMessage';
import { useProps } from '../useProps';
import classes from './CheckboxGroup.module.scss';

interface CheckboxGroupProps
	extends
		GlobalProps,
		Omit<
			AriaCheckboxGroupProps,
			| 'children'
			| 'className'
			| 'description'
			| 'errorMessage'
			| 'id'
			| 'label'
			| 'style'
		> {
	children: ReactElement<CheckboxProps> | ReactElement<CheckboxProps>[];
	description?: ReactNode;
	/**
	 * Where to place the description.
	 *
	 * @before 'after-input'
	 */
	descriptionArea?: 'after-input' | 'before-input';
	/**
	 * The error message to display when the group is invalid.
	 */
	errorMessage?: ErrorMessage;
	/**
	 * The content to render as the label.
	 */
	label?: ReactNode;
	/**
	 * The orientation of the checkbox group.
	 *
	 * @default 'vertical'
	 */
	orientation?: 'horizontal' | 'vertical';
}

/**
 * ```jsx
 * import { CheckboxGroup } from '@syntatis/kubrick';
 * ```
 *
 * The `CheckboxGroup` component is used to group a set of checkboxes together.
 * It is a useful component for grouping related checkboxes and allowing
 * users to select multiple options. You can also choose whether to
 * arrange these checkboxes horizontally or vertically.
 */
export const CheckboxGroup = forwardRef<HTMLDivElement, CheckboxGroupProps>(
	(props, forwardedRef) => {
		const { clsx, componentProps, rootProps } = useProps(
			'CheckboxGroup',
			props
		);
		const {
			children,
			description,
			descriptionArea,
			errorMessage,
			label,
			orientation = 'vertical',
			...checkboxGroupProps
		} = componentProps;
		const rootAttrs = rootProps({
			classNames: [
				classes.root,
				{
					[classes.descriptionBeforeInput]: descriptionArea === 'before-input',
					[classes.horizontal]: orientation === 'horizontal',
				},
			],
		});

		return (
			<AriaCheckboxGroup
				{...checkboxGroupProps}
				className={rootAttrs.className}
				data-testid={rootAttrs['data-testid']}
				ref={forwardedRef}
				style={rootAttrs.style}
				validationBehavior={checkboxGroupProps.validationBehavior ?? 'aria'}
			>
				{label && (
					<Label
						className={clsx({
							classNames: classes.label,
							prefixedNames: 'label',
						})}
						elementType="span"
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
						classNames: classes.items,
						prefixedNames: 'items',
					})}
				>
					{children}
				</div>
				{description && (
					<Text
						className={clsx({
							classNames: classes.description,
							prefixedNames: 'description',
						})}
						elementType="div"
						slot="description"
					>
						{description}
					</Text>
				)}
				<FieldError
					className={clsx({
						classNames: classes.errorMessage,
						prefixedNames: 'error-message',
					})}
					elementType="div"
				>
					{({ isInvalid, validationDetails, validationErrors }) => {
						const message =
							typeof errorMessage === 'function' ?
								errorMessage({
									isInvalid,
									validationDetails,
									validationErrors,
								})
							:	errorMessage;

						return (
							<>
								{message}
								{validationErrors.join(' ')}
							</>
						);
					}}
				</FieldError>
			</AriaCheckboxGroup>
		);
	}
);

CheckboxGroup.displayName = 'CheckboxGroup';
