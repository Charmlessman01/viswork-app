import Root from './root.svelte';
import Label from './label.svelte';
import Email from './email.svelte';
import Password from './password.svelte';
import Checkbox from './checkbox.svelte';
import Error from './error.svelte';
import Search from './search.svelte';
import Base from './base.svelte';
import MultiSelect from './multi-select.svelte';
import Select from './select.svelte';
import { writable, type Writable } from 'svelte/store';

export type InputContext<T> = {
	id: string;
	name: string;
	placeholder: string;
	value: Writable<T>;
	errors: Writable<string[]>;
	showErrors: Writable<boolean>;
	valid: Writable<boolean>;
};

export function createInput<T>(
	id: string,
	name: string,
	placeholder: string,
	defaultValue: T
): InputContext<T> {
	return {
		id,
		name,
		placeholder,
		value: writable(defaultValue),
		errors: writable([]),
		showErrors: writable(false),
		valid: writable(true)
	};
}

export type Selection = {
	label: string;
	value: string;
};

export interface InputValidator<T> {
	validate: (value: T) => string[];
}

export { Root, Label, Email, Password, Checkbox, Error, Search, Base, MultiSelect, Select };
