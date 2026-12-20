import { forwardRef, ReactNode } from 'react';
import {
	ProgressBar as AriaProgressBar,
	ProgressBarProps as AriaProgressBarProps,
	Label,
} from 'react-aria-components';
import { GlobalProps, Styleable } from '../types';
import { useProps } from '../useProps';
import classes from './ProgressBar.module.scss';

export interface ProgressBarProps
	extends
		GlobalProps,
		Omit<AriaProgressBarProps, 'children' | 'className' | 'id' | 'style'>,
		Styleable {
	/**
	 * The content to render as the label.
	 */
	label?: ReactNode;
}

/**
 * ```jsx
 * import { ProgressBar } from '@syntatis/kubrick';
 * ```
 *
 * The `ProgressBar` component shows the progress of an operation over time.
 * It can display determinate progress with a `value`, or indeterminate progress
 * when the value is not known.
 */
export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
	(props, forwardedRef) => {
		const {
			clsx,
			componentProps: { label, valueLabel, ...progressBarProps },
			rootProps,
		} = useProps('ProgressBar', props);
		const rootAttrs = rootProps({ classNames: [classes.root] });
		const ariaValueLabel =
			typeof valueLabel === 'string' || typeof valueLabel === 'number' ?
				String(valueLabel)
			:	undefined;

		return (
			<AriaProgressBar
				{...progressBarProps}
				className={({ isIndeterminate }) =>
					clsx({
						classNames: [
							rootAttrs.className,
							{
								[classes.indeterminate]: isIndeterminate,
							},
						],
					}) ?? ''
				}
				data-testid={rootAttrs['data-testid']}
				id={rootAttrs.id}
				ref={forwardedRef}
				style={rootAttrs.style}
				valueLabel={ariaValueLabel}
			>
				{({ isIndeterminate, percentage, valueText }) => (
					<>
						{(label || valueLabel) && (
							<div
								className={clsx({
									classNames: classes.header,
									prefixedNames: 'header',
								})}
							>
								{label && (
									<Label
										className={clsx({
											classNames: classes.label,
											prefixedNames: 'label',
										})}
									>
										{label}
									</Label>
								)}
								{(valueLabel || valueText) && (
									<span
										className={clsx({
											classNames: classes.value,
											prefixedNames: 'value',
										})}
									>
										{valueLabel ?? valueText}
									</span>
								)}
							</div>
						)}
						<div
							className={clsx({
								classNames: classes.track,
								prefixedNames: 'track',
							})}
						>
							<div
								className={clsx({
									classNames: classes.fill,
									prefixedNames: 'fill',
								})}
								style={
									isIndeterminate ? undefined : { width: `${percentage ?? 0}%` }
								}
							/>
						</div>
					</>
				)}
			</AriaProgressBar>
		);
	}
);

ProgressBar.displayName = 'ProgressBar';
