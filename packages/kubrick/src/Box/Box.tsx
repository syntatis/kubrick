import { forwardRef, ReactNode, useCallback } from 'react';
import { Button, Disclosure, DisclosurePanel } from 'react-aria-components';
import { TabsProvider } from '../Tabs/TabsProvider';
import { GlobalProps } from '../types';
import { useProps } from '../useProps';
import classes from './Box.module.scss';

interface BoxProps extends GlobalProps {
	/**
	 * The content to add in the post box. It can be a simple text,
	 * inputs, buttons, etc.
	 */
	children: ReactNode;
	/**
	 * Whether the post box should be collapsible or not. If it is
	 * collapsible, a button will be added to the header to toggle
	 * the visibility of the content.
	 *
	 * @default false
	 */
	collapsible?: ((isExpanded: boolean) => string) | boolean | string;
	/**
	 * Whether the post box should be expanded by default or not.
	 *
	 * @default true
	 */
	defaultExpanded?: boolean;
	/**
	 * The content to add in the footer of the content.
	 */
	footer?: ReactNode | ReactNode[];
	/**
	 * The title of the post box.
	 *
	 * @example 'Welcome'
	 */
	title?: ReactNode;
}

/**
 * ```jsx
 * import { Box } from '@syntatis/kubrick';
 * ```
 *
 * The `Box` component is a container commonly used in WordPress for metaboxes or
 * widgets on the Dashboard. It comes with a title and content section and can
 * also be collapsible, allowing you to hide or show the content. You can add
 * various types of content to the box, such as text, forms, charts, or any
 * valid React components and HTML elements.
 */
export const Box = forwardRef<HTMLDivElement, BoxProps>(
	(props, forwardedRef) => {
		const {
			children,
			collapsible = false,
			defaultExpanded = true,
			footer,
			title,
		} = props;
		const { clsx, rootProps } = useProps('Box', props);
		const rootAttrs = rootProps({
			classNames: ['postbox', classes.root],
		});
		const rootRef = useCallback(
			(node: HTMLDivElement | null) => {
				if (typeof forwardedRef === 'function') {
					forwardedRef(node);
				} else if (forwardedRef) {
					forwardedRef.current = node;
				}

				if (node) {
					if (rootAttrs.id) {
						node.id = rootAttrs.id;
					} else {
						node.removeAttribute('id');
					}
				}
			},
			[forwardedRef, rootAttrs.id]
		);

		return (
			<Disclosure
				className={({ isExpanded }) =>
					clsx({
						classNames: [
							rootAttrs.className,
							{
								[classes.collapsed]: !isExpanded,
							},
						],
					}) ?? ''
				}
				data-testid={rootAttrs['data-testid']}
				defaultExpanded={defaultExpanded}
				ref={rootRef}
				style={rootAttrs.style}
			>
				{({ isExpanded }) => {
					let toggleLabel;

					switch (typeof collapsible) {
						case 'function':
							toggleLabel = collapsible(isExpanded);
							break;
						case 'string':
							toggleLabel = collapsible;
							break;

						default:
							toggleLabel = title ? `Toggle panel: ${title}` : 'Toggle panel';
							break;
					}

					const renderedTitle =
						typeof title === 'string' ? <h2>{title}</h2> : title;

					return (
						<>
							{(title || collapsible) && (
								<div
									className={clsx({
										classNames: [classes.header, 'postbox-header'],
										prefixedNames: 'header',
									})}
								>
									{renderedTitle && (
										<div
											className={clsx({
												classNames: [classes.title],
												prefixedNames: 'title',
											})}
										>
											{renderedTitle}
										</div>
									)}
									{collapsible && (
										<Button
											aria-label={toggleLabel}
											className="handlediv"
											slot="trigger"
										>
											{isExpanded ?
												<span className="dashicons dashicons-arrow-down"></span>
											:	<span className="dashicons dashicons-arrow-up"></span>}
										</Button>
									)}
								</div>
							)}
							<DisclosurePanel
								className={clsx({
									prefixedNames: 'panel',
								})}
							>
								<div
									className={clsx({
										classNames: classes.content,
										prefixedNames: 'content',
									})}
								>
									<TabsProvider context="box">{children}</TabsProvider>
								</div>
								{footer && (
									<div
										className={clsx({
											classNames: classes.footer,
											prefixedNames: 'footer',
										})}
									>
										{footer}
									</div>
								)}
							</DisclosurePanel>
						</>
					);
				}}
			</Disclosure>
		);
	}
);

Box.displayName = 'Box';
