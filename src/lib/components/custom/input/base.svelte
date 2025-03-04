<script lang="ts" generics="T">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import type { InputContext } from '.';
	import { getContext, onMount } from 'svelte';
	import { Input } from '@/components/ui/input';
	import { cn } from '@/utils';

	interface Validator<T> {
		validate: (value: T) => string[];
	}

	type Props = Omit<HTMLInputAttributes, 'value'> & {
		validator: Validator<T>;
	};

	let { class: className, validator, type, ...props }: Props = $props();

	let {
		value: cxValue,
		placeholder,
		id,
		errors,
		showErrors,
		valid
	}: InputContext<T> = getContext('input-context');
	let value = $state($cxValue);
	let touched = $state(false);

	function onblur() {
		if (!touched) {
			touched = true;
		}
	}

	onMount(() => {
		const errs = validator.validate(value);
		valid.set(errs.length === 0);
	});

	$effect(() => {
		cxValue.set(value);
		const errs = validator.validate(value);
		valid.set(errs.length === 0);
		errors.set(errs);
		if (touched) showErrors.set(true);
	});
</script>

{#if type === 'email'}
	<Input
		{id}
		type="email"
		bind:value
		{placeholder}
		{onblur}
		class={cn(
			$errors.length >= 1 && $showErrors
				? 'ring-1 ring-destructive placeholder:text-destructive/50 focus-visible:ring-destructive'
				: '',
			className
		)}
		{...props}
	/>
{:else if type === 'password'}
	<Input
		{id}
		type="password"
		bind:value
		{placeholder}
		{onblur}
		class={cn(
			$errors.length >= 1 && $showErrors
				? 'ring-1 ring-destructive placeholder:text-destructive/50 focus-visible:ring-destructive'
				: '',
			className
		)}
		{...props}
	/>
{:else}
	<Input
		{id}
		type="text"
		bind:value
		{placeholder}
		{onblur}
		class={cn(
			$errors.length >= 1 && $showErrors
				? 'ring-1 ring-destructive placeholder:text-destructive/50 focus-visible:ring-destructive'
				: '',
			className
		)}
		{...props}
	/>
{/if}
