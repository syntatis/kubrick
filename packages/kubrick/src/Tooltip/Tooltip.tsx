import { forwardRef, ReactNode } from 'react';
import {
	Tooltip as AriaTooltip,
	TooltipProps as AriaTooltipProps,
	TooltipTrigger,
	TooltipTriggerComponentProps,
} from 'react-aria-components';
import { GlobalProps } from '../types';
import { useProps } from '../useProps';
import styles from './Tooltip.module.scss';

export const DEFAULT_DELAY = 200;
export const DEFAULT_CLOSE_DELAY = 100;
export const DEFAULT_OFFSET = 5;

interface TooltipProps
	extends
		GlobalProps,
		Omit<AriaTooltipProps, 'children' | 'className' | 'id' | 'style'>,
		Omit<TooltipTriggerComponentProps, 'children'> {
	children: ReactNode;
	content: ReactNode;
	/**
	 * The additional offset applied along the main axis between the element and its anchor element.
	 *
	 * @default 5
	 */
	offset?: number;
	placement?: 'bottom' | 'left' | 'right' | 'top';
}

/**
 * ```js
 * import { Tooltip } from '@syntatis/kubrick';
 * ```
 */
export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
	(props, forwardedRef) => {
		const { componentProps, rootProps } = useProps('Tooltip', props);
		const {
			children,
			closeDelay,
			content,
			defaultOpen,
			delay,
			isDisabled,
			isOpen,
			offset = DEFAULT_OFFSET,
			onOpenChange,
			placement = 'top',
			shouldCloseOnPress,
			trigger,
			...tooltipProps
		} = componentProps;
		const rootAttrs = rootProps({
			classNames: styles.root,
		});

		return (
			<TooltipTrigger
				closeDelay={
					typeof closeDelay === 'number' ? closeDelay : DEFAULT_CLOSE_DELAY
				}
				defaultOpen={defaultOpen}
				delay={typeof delay === 'number' ? delay : DEFAULT_DELAY}
				isDisabled={isDisabled}
				isOpen={isOpen}
				onOpenChange={onOpenChange}
				shouldCloseOnPress={shouldCloseOnPress}
				trigger={trigger}
			>
				{children}
				<AriaTooltip
					{...tooltipProps}
					{...rootAttrs}
					offset={offset}
					placement={placement}
					ref={forwardedRef}
				>
					{content}
				</AriaTooltip>
			</TooltipTrigger>
		);
	}
);

Tooltip.displayName = 'Tooltip';
