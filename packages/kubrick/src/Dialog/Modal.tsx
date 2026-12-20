import { ReactNode } from 'react';
import { Modal as AriaModal, ModalOverlay } from 'react-aria-components';
import { useProps } from '../useProps';
import classes from './Dialog.module.scss';

interface ModalProps {
	children?: ReactNode;
	portalContainer?: Element;
}

export const Modal = (props: ModalProps) => {
	const { children, portalContainer } = props;
	const { clsx } = useProps('Dialog');

	return (
		<ModalOverlay
			className={clsx({
				classNames: [classes.underlay, 'wp-core-ui'],
			})}
			isDismissable
			UNSTABLE_portalContainer={portalContainer}
		>
			<AriaModal
				className={clsx({
					classNames: classes.modal,
					prefixedNames: 'modal',
				})}
			>
				{children}
			</AriaModal>
		</ModalOverlay>
	);
};
