import { forwardRef, ReactElement } from 'react';
import {
	ToggleButtonGroup as AriaToggleButtonGroup,
	ToggleButtonGroupProps as AriaToggleButtonGroupProps,
} from 'react-aria-components';
import { GlobalProps } from '../types';
import { useProps } from '../useProps';
import { ToggleButton, ToggleButtonProps } from './ToggleButton';
import classes from './ToggleButtonGroup.module.scss';

export interface ToggleButtonGroupProps
	extends
		GlobalProps,
		Omit<
			AriaToggleButtonGroupProps,
			'children' | 'className' | 'id' | 'style'
		> {
	children:
		| Array<ReactElement<ToggleButtonProps, typeof ToggleButton>>
		| ReactElement<ToggleButtonProps, typeof ToggleButton>;
	/**
	 * The orientation of the toggle button group.
	 *
	 * @default 'horizontal'
	 */
	orientation?: 'horizontal' | 'vertical';
}

/**
 * ```jsx
 * import { ToggleButtonGroup, ToggleButton } from '@syntatis/kubrick';
 * ```
 *
 * The `ToggleButtonGroup` component groups a set of `ToggleButton` components.
 * It supports single and multiple selection. In single selection mode, the
 * group behaves like a radio group, except that the selected option can
 * be clicked again to clear the selection.
 */
export const ToggleButtonGroup = forwardRef<
	HTMLDivElement,
	ToggleButtonGroupProps
>((props, forwardedRef) => {
	const { componentProps, rootProps } = useProps('ToggleButtonGroup', props);
	const {
		children,
		orientation = 'horizontal',
		...groupProps
	} = componentProps;
	const { id: _rootId, ...rootAttrs } = rootProps({
		classNames: [classes.root],
	});

	return (
		<AriaToggleButtonGroup
			{...groupProps}
			className={rootAttrs.className}
			data-testid={rootAttrs['data-testid']}
			orientation={orientation}
			ref={forwardedRef}
			style={rootAttrs.style}
		>
			{children}
		</AriaToggleButtonGroup>
	);
});

ToggleButtonGroup.displayName = 'ToggleButtonGroup';
