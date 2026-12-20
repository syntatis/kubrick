import { Key, ReactNode } from 'react';
import { GlobalProps } from '../types';

export interface TabProps extends GlobalProps {
	children: ReactNode;
	key?: Key;
	path?: string;
	title: ReactNode;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const Tab = (props: TabProps) => {
	return null;
};
