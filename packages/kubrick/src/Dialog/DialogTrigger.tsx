import { ReactElement, useContext, useLayoutEffect, useState } from 'react';
import {
	DialogTrigger as AriaDialogTrigger,
	DialogTriggerProps as AriaDialogTriggerProps,
	OverlayTriggerStateContext,
} from 'react-aria-components';
import { Dialog, DialogProps } from './Dialog';
import { Modal } from './Modal';

interface DialogTriggerProps extends Omit<AriaDialogTriggerProps, 'children'> {
	children: ReactElement;
	portalSelector?: string;
	render: (close: () => void) => ReactElement<DialogProps, typeof Dialog>;
}

interface TriggerDialogProps {
	render: DialogTriggerProps['render'];
}

const TriggerDialog = ({ render }: TriggerDialogProps) => {
	const state = useContext(OverlayTriggerStateContext);
	const close = () => state?.close();

	return render(close);
};

export const DialogTrigger = (props: DialogTriggerProps) => {
	const { children, portalSelector, render, ...rest } = props;
	const [portalContainer, setPortalContainer] = useState<Element | undefined>();

	useLayoutEffect(() => {
		if (!portalSelector) {
			return;
		}

		const portalElement = document.querySelector(portalSelector);

		if (portalElement) {
			// eslint-disable-next-line @eslint-react/set-state-in-effect -- portal container from DOM
			setPortalContainer(portalElement);
		}
	}, [portalSelector]);

	return (
		<AriaDialogTrigger {...rest}>
			{children}
			<Modal portalContainer={portalContainer}>
				<TriggerDialog render={render} />
			</Modal>
		</AriaDialogTrigger>
	);
};
