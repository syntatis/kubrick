import { forwardRef, ReactNode, useCallback } from 'react';
import {
	SwitchButton,
	SwitchField,
	SwitchFieldProps,
	Text,
} from 'react-aria-components';
import { GlobalProps } from '../types';
import { useProps } from '../useProps';
import classes from './Switch.module.scss';

interface SwitchProps
	extends
		GlobalProps,
		Omit<
			SwitchFieldProps,
			'children' | 'className' | 'id' | 'inputRef' | 'style'
		> {
	/**
	 * A description for the field. Provides a hint such for what the input is more about.
	 */
	description?: ReactNode;
	/**
	 * The content to render as the label.
	 */
	label: ReactNode;
}

/**
 * ```jsx
 * import { Switch } from '@syntatis/kubrick';
 * ```
 *
 * The `Switch` component is a toggle switch that you can use to enable or
 * disable a setting or feature in your application. It's especially
 * useful to let users turn something on or off or when you have
 * any binary option that users need to switch between.
 */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
	(props, forwardedRef) => {
		const { clsx, componentProps, rootProps } = useProps('Switch', props);
		const { description, label, ...switchProps } = componentProps;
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
			<SwitchField
				{...switchProps}
				className={({ isDisabled, isSelected }) =>
					clsx({
						classNames: [
							rootAttrs.className,
							{
								[classes.isDisabled]: isDisabled,
								[classes.isSelected]: isSelected,
							},
						],
					}) ?? ''
				}
				data-testid={rootAttrs['data-testid']}
				inputRef={forwardedRef}
				ref={rootRef}
				style={rootAttrs.style}
				validationBehavior={switchProps.validationBehavior ?? 'aria'}
			>
				<SwitchButton>
					{({ isFocusVisible, isSelected }) => (
						<div
							className={clsx({
								classNames: [classes.input],
								prefixedNames: 'input',
							})}
						>
							<svg aria-hidden="true" height={28} width={44}>
								<rect
									className={clsx({
										classNames: [classes.track],
									})}
									height={20}
									rx={10}
									width={36}
									x={4}
									y={4}
								/>
								<circle
									className={clsx({
										classNames: [classes.thumb],
									})}
									cx={isSelected ? 30 : 14}
									cy={14}
									r={8}
								/>
								{isFocusVisible && (
									<rect
										className={clsx({
											classNames: [classes.focusRing],
											prefixedNames: 'focusRing',
										})}
										fill="none"
										height={26}
										rx={14}
										strokeWidth={2}
										width={42}
										x={1}
										y={1}
									/>
								)}
							</svg>
							<span
								className={clsx({
									prefixedNames: 'label',
								})}
							>
								{label}
							</span>
						</div>
					)}
				</SwitchButton>
				{description && (
					<Text
						className={clsx({
							classNames: ['description'],
							prefixedNames: 'description',
						})}
						elementType="p"
						slot="description"
					>
						{description}
					</Text>
				)}
			</SwitchField>
		);
	}
);

Switch.displayName = 'Switch';
