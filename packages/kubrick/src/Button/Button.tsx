import { forwardRef, ReactNode, useCallback } from 'react';
import {
	Button as AriaButton,
	ButtonProps as AriaButtonProps,
} from 'react-aria-components';
import { Affixable, GlobalProps } from '../types';
import { useProps } from '../useProps';
import classes from './Button.module.scss';

interface ButtonProps
	extends
		Affixable,
		GlobalProps,
		Omit<AriaButtonProps, 'children' | 'className' | 'id' | 'style'> {
	children?: ReactNode;
	/**
	 * The size of the button.
	 */
	size?: 'hero' | 'large' | 'small';
	/**
	 * The variant of the button.
	 *
	 * @default 'primary'
	 */
	variant?: 'link' | 'link-danger' | 'primary' | 'secondary';
}

/**
 * ```jsx
 * import { Button } from '@syntatis/kubrick';
 * ```
 *
 * The `Button` component represents the HTML `button` element to trigger an action
 * or event with mouse, touch, or keyboard. It comes in different styles and sizes
 * that you can choose from. You can also add icons or other type of content
 * before or after the button label.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(props, forwardedRef) => {
		const { prefix, role, size, suffix, variant = 'primary' } = props;
		const { clsx, componentProps, rootProps } = useProps('Button', props);
		const { children, ...buttonProps } = componentProps;
		const { id: _rootId, ...rootAttrs } = rootProps({
			classNames: [
				'button',
				`${size ? `button-${size}` : ''}`,
				`button-${variant === 'link-danger' ? 'link' : variant}`,
				{
					'button-link-delete': variant === 'link-danger',
					[classes.hasAffix]: !!prefix || !!suffix,
				},
				classes.root,
			],
		});
		const ref = useCallback(
			(node: HTMLButtonElement | null) => {
				if (typeof forwardedRef === 'function') {
					forwardedRef(node);
				} else if (forwardedRef) {
					forwardedRef.current = node;
				}

				if (node) {
					if (role) {
						node.setAttribute('role', role);
					} else {
						node.removeAttribute('role');
					}
				}
			},
			[forwardedRef, role]
		);
		const hasAffix = !!prefix || !!suffix;

		return (
			<AriaButton {...buttonProps} {...rootAttrs} ref={ref}>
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
				{hasAffix ?
					<span
						className={clsx({
							classNames: [classes.affix],
							prefixedNames: ['affix', 'infix'],
						})}
					>
						{children}
					</span>
				:	children}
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
			</AriaButton>
		);
	}
);

Button.displayName = 'Button';
