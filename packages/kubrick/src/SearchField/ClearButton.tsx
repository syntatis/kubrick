import { Button } from 'react-aria-components';
import { useProps } from '../useProps';
import classes from './SearchField.module.scss';

export const ClearButton = () => {
	const { clsx } = useProps('SearchField');

	return (
		<Button
			aria-label="Clear search input"
			className={clsx({
				classNames: classes.clearButton,
				prefixedNames: 'clear-button',
			})}
		>
			<span className="dashicons dashicons-dismiss"></span>
		</Button>
	);
};
