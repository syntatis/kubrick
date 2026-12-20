import { forwardRef, ReactNode, useCallback } from 'react';
import {
	CheckboxButton,
	CheckboxField,
	CheckboxFieldProps,
	Text,
} from 'react-aria-components';
import { GlobalProps } from '../types';
import { useProps } from '../useProps';
import classes from './Checkbox.module.scss';

export interface CheckboxProps
	extends
		GlobalProps,
		Omit<
			CheckboxFieldProps,
			| 'children'
			| 'className'
			| 'id'
			| 'inputRef'
			| 'isIndeterminate'
			| 'isInvalid'
			| 'isRequired'
			| 'style'
		> {
	children?: ReactNode;
	description?: ReactNode;
	label: ReactNode;
	/**
	 * Content or element to dis before the input.
	 */
	prefix?: ReactNode;
	/**
	 * Content or element to display after the input.
	 */
	suffix?: ReactNode;
}

/**
 * ```jsx
 * import { Checkbox } from '@syntatis/kubrick';
 * ```
 *
 * The `CheckboxGroup` component is a special component, designed to group a set
 * of `Checkbox` components together. It is a useful component for grouping
 * related checkboxes and allowing users to select multiple options. You
 * can also choose whether to arrange these checkboxes horizontally or
 * vertically.
 */
export const Checkbox = forwardRef<HTMLLabelElement, CheckboxProps>(
	(props, forwardedRef) => {
		const { clsx, componentProps, rootProps } = useProps('Checkbox', props);
		const { description, label, prefix, suffix, ...checkboxProps } =
			componentProps;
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

		return (
			<CheckboxField
				{...checkboxProps}
				className={({ isDisabled, isReadOnly }) =>
					clsx({
						classNames: [
							rootAttrs.className,
							{
								[classes.disabled]: isDisabled,
								[classes.readOnly]: isReadOnly,
							},
						],
					}) ?? ''
				}
				data-testid={rootAttrs['data-testid']}
				ref={rootRef}
				style={rootAttrs.style}
				validationBehavior={checkboxProps.validationBehavior ?? 'aria'}
			>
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
					<CheckboxButton
						className={clsx({
							classNames: classes.label,
							prefixedNames: 'label',
						})}
						ref={forwardedRef}
					>
						<span
							className={clsx({
								classNames: classes.labelContent,
								prefixedNames: 'label-content',
							})}
						>
							{label}
						</span>
					</CheckboxButton>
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
				{description && (
					<Text
						className={clsx({
							classNames: [classes.description, 'description'],
							prefixedNames: 'description',
						})}
						elementType="div"
						slot="description"
					>
						{description}
					</Text>
				)}
			</CheckboxField>
		);
	}
);

Checkbox.displayName = 'Checkbox';
