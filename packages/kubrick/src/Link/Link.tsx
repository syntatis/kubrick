import { forwardRef, ReactNode } from 'react';
import {
	Link as AriaLink,
	LinkProps as AriaLinkProps,
} from 'react-aria-components';
import { Affixable, GlobalProps } from '../types';
import { useProps } from '../useProps';
import classes from './Link.module.scss';

export interface LinkProps
	extends
		Affixable,
		GlobalProps,
		Omit<
			AriaLinkProps,
			| 'children'
			| 'className'
			| 'id'
			| 'isDisabled'
			| 'onKeyDown'
			| 'onKeyUp'
			| 'onPress'
			| 'onPressChange'
			| 'onPressEnd'
			| 'onPressStart'
			| 'onPressUp'
			| 'style'
		> {
	/**
	 * The content to display inside the link.
	 */
	children: ReactNode;
	/**
	 * Change the link variant.
	 */
	variant?: 'danger' | 'warning';
}

/**
 * ```jsx
 * import { Link } from '@syntatis/kubrick';
 * ```
 *
 * The `Link` component is used to create an anchor element that links to another
 * resource or page. It comes with a couple of variants. It can also be extended
 * with a prefix and suffix to provide additional context, such as an icon or
 * a badge.
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
	(props, forwardedRef) => {
		const { prefix, suffix, variant } = props;
		const { clsx, componentProps, rootProps } = useProps('Link', props);
		const { children, ...linkProps } = componentProps;
		const { id: _rootId, ...rootAttrs } = rootProps({
			classNames: [
				classes.root,
				{
					[classes.variantDanger]: variant === 'danger',
					[classes.variantWarning]: variant === 'warning',
				},
			],
		});
		const hasAffix = !!prefix || !!suffix;

		return (
			<AriaLink
				{...linkProps}
				{...rootAttrs}
				className={clsx({
					classNames: [rootAttrs.className, { [classes.hasAffix]: hasAffix }],
				})}
				ref={forwardedRef}
			>
				{prefix && (
					<span
						className={clsx({
							classNames: [classes.prefix, classes.affix],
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
							classNames: [classes.suffix, classes.affix],
							prefixedNames: ['affix', 'suffix'],
						})}
					>
						{suffix}
					</span>
				)}
			</AriaLink>
		);
	}
);

Link.displayName = 'Link';
