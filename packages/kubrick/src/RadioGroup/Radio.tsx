import { forwardRef, ReactNode, useCallback } from 'react';
import {
	Radio as AriaRadio,
	RadioProps as AriaRadioProps,
} from 'react-aria-components';
import { GlobalProps } from '../types';
import { useProps } from '../useProps';
import classes from './Radio.module.scss';

export interface RadioProps
	extends
		GlobalProps,
		Omit<AriaRadioProps, 'children' | 'className' | 'id' | 'style'> {
	children: ReactNode;
}

export const Radio = forwardRef<HTMLLabelElement, RadioProps>(
	(props, forwardedRef) => {
		const { clsx, componentProps, rootProps } = useProps('Radio', props);
		const { children, ...radioProps } = componentProps;
		const { id: rootId, ...rootAttrs } = rootProps({
			classNames: [classes.root],
		});
		const rootRef = useCallback(
			(node: HTMLLabelElement | null) => {
				if (typeof forwardedRef === 'function') {
					forwardedRef(node);
				} else if (forwardedRef) {
					forwardedRef.current = node;
				}

				if (node) {
					if (rootId) {
						node.id = rootId;
					} else {
						node.removeAttribute('id');
					}
				}
			},
			[forwardedRef, rootId]
		);

		return (
			<AriaRadio
				{...radioProps}
				{...rootAttrs}
				className={({ isDisabled }) =>
					clsx({
						classNames: [
							rootAttrs.className,
							{
								[classes.disabled]: isDisabled,
							},
						],
					}) ?? ''
				}
				ref={rootRef}
			>
				<span>{children}</span>
			</AriaRadio>
		);
	}
);

Radio.displayName = 'Radio';
