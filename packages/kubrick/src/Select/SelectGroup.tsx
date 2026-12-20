import { OptgroupHTMLAttributes } from 'react';

export interface SelectGroupProps extends Omit<
	OptgroupHTMLAttributes<HTMLOptGroupElement>,
	'children'
> {
	children?: React.ReactNode;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const SelectGroup = (props: SelectGroupProps) => {
	return null;
};
