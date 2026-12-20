import { forwardRef, ReactElement, ReactNode } from 'react';
import {
	RadioGroup as AriaRadioGroup,
	RadioGroupProps as AriaRadioGroupProps,
	FieldError,
	Label,
	Text,
} from 'react-aria-components';
import { GlobalProps } from '../types';
import { ErrorMessage } from '../useErrorMessage';
import { useProps } from '../useProps';
import { Radio, RadioProps } from './Radio';
import classes from './RadioGroup.module.scss';

interface RadioGroupProps
	extends
		GlobalProps,
		Omit<
			AriaRadioGroupProps,
			| 'children'
			| 'className'
			| 'description'
			| 'errorMessage'
			| 'id'
			| 'label'
			| 'style'
		> {
	children:
		| Array<ReactElement<RadioProps, typeof Radio>>
		| ReactElement<RadioProps, typeof Radio>;
	/**
	 * A description for the group. Provides a hint such as why the group is needed.
	 */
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
 * import { RadioGroup } from '@syntatis/kubrick';
 * ```
 *
 * The `RadioGroup` component helps manage a group of `Radio` buttons. It handles
 * the state for the group and provides the necessary accessibility features.
 * This component is useful when you need to show multiple options, but
 * the user should only pick one.
 */
export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
	(props, forwardedRef) => {
		const { clsx, componentProps, rootProps } = useProps('RadioGroup', props);
		const {
			children,
			description,
			descriptionArea,
			label,
			orientation = 'vertical',
			...radioGroupProps
		} = componentProps;
		const { id: _rootId, ...rootAttrs } = rootProps({
			classNames: [
				classes.root,
				{
					[classes.descriptionBeforeInput]: descriptionArea === 'before-input',
				},
			],
		});

		return (
			<AriaRadioGroup
				{...radioGroupProps}
				{...rootAttrs}
				className={clsx({
					classNames: rootAttrs.className,
				})}
				data-description-area={descriptionArea}
				orientation={orientation}
				ref={forwardedRef}
				validationBehavior={radioGroupProps.validationBehavior ?? 'aria'}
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
				<FieldError
					className={clsx({
						classNames: classes.errorMessage,
						prefixedNames: 'error-message',
					})}
					elementType="div"
				>
					{({ validationErrors }) => validationErrors.join(' ')}
				</FieldError>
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
			</AriaRadioGroup>
		);
	}
);

RadioGroup.displayName = 'RadioGroup';
