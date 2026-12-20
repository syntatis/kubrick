import { closeSmall, Icon } from '@wordpress/icons';
import { forwardRef } from 'react';
import { Button, ButtonProps } from 'react-aria-components';
import { useProps } from '../useProps';
import classes from './CloseButton.module.scss';

export const CloseButton = forwardRef<
	HTMLButtonElement,
	Omit<ButtonProps, 'children' | 'className'>
>((props, forwardedRef) => {
	const { clsx, componentProps, rootProps } = useProps('Dialog', props);
	const rootAttrs = rootProps({
		classNames: [classes.root],
		prefixedNames: 'close-button',
	});

	return (
		<Button
			{...componentProps}
			className={({ isFocusVisible }) =>
				clsx({
					classNames: [
						rootAttrs.className,
						{
							[classes.focusRing]: isFocusVisible,
						},
					],
				}) ?? ''
			}
			data-testid={rootAttrs['data-testid']}
			ref={forwardedRef}
			style={rootAttrs.style}
		>
			<Icon icon={closeSmall} />
		</Button>
	);
});

CloseButton.displayName = 'CloseButton';
