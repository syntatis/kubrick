import { forwardRef, ReactNode } from 'react';
import {
	ToggleButton as AriaToggleButton,
	ToggleButtonProps as AriaToggleButtonProps,
} from 'react-aria-components';
import { Affixable, GlobalProps } from '../types';
import { useProps } from '../useProps';
import classes from './ToggleButton.module.scss';

export interface ToggleButtonProps
	extends
		Affixable,
		Omit<GlobalProps, 'id'>,
		Omit<AriaToggleButtonProps, 'children' | 'className' | 'style'> {
	children?: ReactNode;
	/**
	 * The size of the button.
	 */
	size?: 'hero' | 'large' | 'small';
	/**
	 * The variant of the button.
	 *
	 * @default 'secondary'
	 */
	variant?: 'primary' | 'secondary';
}

/**
 * ```jsx
 * import { ToggleButton } from '@syntatis/kubrick';
 * ```
 *
 * The `ToggleButton` component represents a button that can be toggled between
 * selected and unselected states. It is typically used inside a
 * `ToggleButtonGroup` to select one or more options.
 */
export const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps>(
	(props, forwardedRef) => {
		const { id, prefix, suffix, ...rest } = props;
		const { clsx, componentProps, rootProps } = useProps('ToggleButton', rest);
		const {
			children,
			id: _componentId,
			size,
			variant = 'secondary',
			...toggleButtonProps
		} = componentProps;
		const { id: _rootId, ...rootAttrs } = rootProps({
			classNames: [
				'button',
				size ? `button-${size}` : '',
				`button-${variant}`,
				{
					[classes.hasAffix]: !!prefix || !!suffix,
				},
				classes.root,
			],
		});
		const hasAffix = !!prefix || !!suffix;

		return (
			<AriaToggleButton
				{...toggleButtonProps}
				className={({ isDisabled, isSelected }) =>
					clsx({
						classNames: [
							rootAttrs.className,
							{
								[classes.disabled]: isDisabled,
								[classes.selected]: isSelected,
							},
						],
					}) ?? ''
				}
				data-testid={rootAttrs['data-testid']}
				id={id}
				ref={forwardedRef}
				style={rootAttrs.style}
			>
				{hasAffix ?
					<>
						{prefix && (
							<span
								className={clsx({
									classNames: [classes.affix],
									prefixedNames: ['affix', 'prefix'],
								})}
							>
								{prefix}
							</span>
						)}
						<span
							className={clsx({
								classNames: [classes.affix],
								prefixedNames: ['affix', 'infix'],
							})}
						>
							{children}
						</span>
						{suffix && (
							<span
								className={clsx({
									classNames: [classes.affix],
									prefixedNames: ['affix', 'suffix'],
								})}
							>
								{suffix}
							</span>
						)}
					</>
				:	children}
			</AriaToggleButton>
		);
	}
);

ToggleButton.displayName = 'ToggleButton';
