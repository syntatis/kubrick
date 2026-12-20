import { ReactElement, ReactNode } from 'react';
import {
	Collection,
	Header,
	ListBoxSection,
	ListBoxSectionProps,
} from 'react-aria-components';
import { Styleable } from '../types';
import { useClasses } from '../useClasses';
import classes from './ComboBox.module.scss';

export interface ComboBoxSectionProps<T extends object = object>
	extends
		Omit<ListBoxSectionProps<T>, 'children' | 'className' | 'style'>,
		Styleable {
	children: ((item: T) => ReactElement) | ReactNode;
	/**
	 * The heading displayed above the items in the section.
	 */
	title?: ReactNode;
}

/**
 * ```jsx
 * import { ComboBoxSection } from '@syntatis/kubrick';
 * ```
 *
 * Groups related `ComboBoxItem` under a heading. Accepts either static
 * children or an `items` iterable with a render function.
 */
export const ComboBoxSection = <T extends object = object>(
	props: ComboBoxSectionProps<T>
) => {
	const { children, className, items, title, ...sectionProps } = props;
	const { clsx } = useClasses('ComboBox');

	return (
		<ListBoxSection
			{...sectionProps}
			className={clsx({
				classNames: [classes.section, className],
				prefixedNames: 'section',
			})}
		>
			{title && (
				<Header
					className={clsx({
						classNames: classes.sectionHeader,
						prefixedNames: 'section-header',
					})}
				>
					{title}
				</Header>
			)}
			<Collection items={items}>{children}</Collection>
		</ListBoxSection>
	);
};
