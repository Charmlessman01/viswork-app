import Root from './root.svelte';
import Actions from './actions.svelte';
import type { Snippet } from 'svelte';

export interface AddButtonProps {
	onclick: (close: () => void) => void;
	text: string;
	disabled?: boolean;
}

export interface EditSubmitButtonProps {
	text: string;
	disabled?: boolean;
	onclick: () => void;
}

export interface EditDialogProps {
	title: string;
	children?: Snippet<[Snippet<[EditSubmitButtonProps]>]>;
}

export interface DeleteDialogProps {
	title: string;
	description: string;
	confirm: () => void;
}

export interface Detection {
	id: string;
	class: string;
	timestamp: Date;
	cctv: string;
}

export { Root, Actions };
