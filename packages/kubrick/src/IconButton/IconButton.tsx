import { Icon } from '@wordpress/icons';
import { forwardRef, ReactElement, useCallback } from 'react';
import {
	Button as AriaButton,
	ButtonProps as AriaButtonProps,
} from 'react-aria-components';
import { GlobalProps } from '../types';
import { useProps } from '../useProps';
import classes from './IconButton.module.scss';

interface IconButtonProps
	extends
		GlobalProps,
		Omit<
			AriaButtonProps,
			'aria-label' | 'children' | 'className' | 'id' | 'style'
		> {
	children: ReactElement<IconProps, typeof Icon>;
	/**
	 * The button label.
	 *
	 * Since the button will only display an icon, it is required to provide the `aria-label`.
	 * This label will be used to give the button an accessible label.  Similar to a regular
	 * button It is highly recommended to provide the label that describes the action that
	 * the button will perform, such as 'Close dialog' or 'Download'.
	 * See [MDN](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-label).
	 */
	label: string;
	/**
	 * The size of the button.
	 */
	size?: 'large' | 'small';
	/**
	 * The variant of the button.
	 *
	 * @default 'primary'
	 */
	variant?: 'primary' | 'secondary';
}

type IconProps = React.ComponentProps<typeof Icon>;

/**
 * ```jsx
 * import { IconButton } from '@syntatis/kubrick';
 * ```
 *
 * The `IconButton` component is used to render a button with an icon as the
 * content. It works like to the `Button` component. It has the variations
 * and the sizes, except the size will always has a 1:1 ratio. It is
 * typically used when space is or may be limited such as in
 * a toolbar, a dialog, or a navigation.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
	(props, forwardedRef) => {
		const { label, role, size, variant = 'primary' } = props;
		const { componentProps, rootProps } = useProps('IconButton', props);
		const { children, ...buttonProps } = componentProps;
		const { id: _rootId, ...rootAttrs } = rootProps({
			classNames: [
				'button',
				`${size ? `button-${size}` : ''}`,
				`button-${variant}`,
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

		return (
			<AriaButton {...buttonProps} {...rootAttrs} aria-label={label} ref={ref}>
				{children}
			</AriaButton>
		);
	}
);

IconButton.displayName = 'IconButton';
