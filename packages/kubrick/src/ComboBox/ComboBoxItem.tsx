import { ReactNode } from 'react';
import { ListBoxItem, ListBoxItemProps, Text } from 'react-aria-components';
import { Styleable } from '../types';
import { useClasses } from '../useClasses';
import classes from './ComboBox.module.scss';

export interface ComboBoxItemProps<T extends object = object>
	extends
		Omit<ListBoxItemProps<T>, 'children' | 'className' | 'style'>,
		Styleable {
	children: ReactNode;
	/**
	 * Secondary text displayed below the item label.
	 */
	description?: ReactNode;
}

/**
 * ```jsx
 * import { ComboBoxItem } from '@syntatis/kubrick';
 * ```
 *
 * An option within a `ComboBox`. Use the `id` prop to set the value submitted
 * and returned on selection.
 */
export const ComboBoxItem = <T extends object = object>(
	props: ComboBoxItemProps<T>
) => {
	const { children, className, description, textValue, ...itemProps } = props;
	const { clsx } = useClasses('ComboBox');

	return (
		<ListBoxItem
			{...itemProps}
			className={clsx({
				classNames: [classes.option, className],
				prefixedNames: 'option',
			})}
			textValue={
				textValue ?? (typeof children === 'string' ? children : undefined)
			}
		>
			{description ?
				<>
					<Text
						className={clsx({
							classNames: classes.optionLabel,
							prefixedNames: 'option-label',
						})}
						slot="label"
					>
						{children}
					</Text>
					<Text
						className={clsx({
							classNames: classes.optionDescription,
							prefixedNames: 'option-description',
						})}
						slot="description"
					>
						{description}
					</Text>
				</>
			:	children}
		</ListBoxItem>
	);
};
