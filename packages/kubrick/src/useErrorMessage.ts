import { ReactNode } from 'react';

export type ErrorMessage =
	| ((args: {
			isInvalid: boolean;
			validationDetails: ValidityState;
			validationErrors: string[];
	  }) => ReactNode)
	| ReactNode;

export interface ErrorMessageArgs {
	errorMessage?: ErrorMessage;
	isInvalid: boolean;
	validationDetails: ValidityState;
	validationErrors: string[];
}

interface UseErrorMessageReturn {
	errorMessageList: Array<ReactNode>;
}

export const VALID_VALIDATION_DETAILS: ValidityState = {
	badInput: false,
	customError: false,
	patternMismatch: false,
	rangeOverflow: false,
	rangeUnderflow: false,
	stepMismatch: false,
	tooLong: false,
	tooShort: false,
	typeMismatch: false,
	valid: true,
	valueMissing: false,
};

export function getErrorMessageList(props: ErrorMessageArgs): Array<ReactNode> {
	const errorMessageList: Array<ReactNode> = [];
	const { isInvalid, validationDetails, validationErrors } = props;
	const { errorMessage: errorMessageProps } = props;
	const errorMessageRendered =
		typeof errorMessageProps === 'function' ?
			errorMessageProps({
				isInvalid,
				validationDetails,
				validationErrors,
			})
		:	errorMessageProps;

	if (errorMessageRendered) {
		errorMessageList.push(errorMessageRendered);
	}
	errorMessageList.push(...validationErrors);

	return errorMessageList;
}

export function useErrorMessage(
	props: ErrorMessageArgs
): UseErrorMessageReturn {
	return {
		errorMessageList: getErrorMessageList(props),
	};
}
