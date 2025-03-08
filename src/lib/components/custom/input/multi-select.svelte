<script lang="ts">
	import Button from '@/components/ui/button/button.svelte';
	import * as Command from '@/components/ui/command';
	import * as Popover from '@/components/ui/popover';
	import { Check, ChevronsUpDown } from 'lucide-svelte';
	import type { InputContext, Selection } from '.';
	import { getContext, onMount } from 'svelte';
	import { t } from '@/translations';
	import { cn } from '@/utils';
	import Badge from '@/components/ui/badge/badge.svelte';
	import type { InputValidator } from '.';

	type Props = {
		items: Selection[];
		validator?: InputValidator<string[]>;
	};
	let { items, validator }: Props = $props();

	let open = $state(false);

	let {
		value: cxValue,
		placeholder,
		id,
		errors,
		showErrors,
		valid
	}: InputContext<string[]> = getContext('input-context');
	let value = $state($cxValue);
	let touched = $state(false);

	function onblur() {
		if (!touched) {
			touched = true;
		}
	}

	onMount(() => {
		if (validator) {
			const errs = validator.validate(value);
			valid.set(errs.length === 0);
		}
	});

	$effect(() => {
		cxValue.set(value);
		if (validator) {
			const errs = validator.validate(value);
			valid.set(errs.length === 0);
			errors.set(errs);
			if (touched) showErrors.set(true);
		}
	});
</script>

{#if value.length > 0}
	<div class="flex flex-wrap items-center gap-2 rounded-md border p-2">
		{#each value as v}
			{@const item = items.find((i) => i.value === v)}
			{#if item}
				<Badge variant="outline" onclick={() => (value = value.filter((v) => v !== item.value))}
					>{item.label}</Badge
				>
			{/if}
		{/each}
	</div>
{/if}
<Popover.Root bind:open onOpenChange={onblur}>
	<Popover.Trigger {id}>
		{#snippet child({ props })}
			<Button
				class={cn(
					'justify-between text-muted-foreground',
					$errors.length > 0 && touched && 'border-destructive text-destructive'
				)}
				variant="outline"
				role="combobox"
				aria-expanded={open}
				{...props}
			>
				<span>{placeholder}</span>
				<ChevronsUpDown class="ml-2 size-4 shrink-0 opacity-50" />
			</Button>
		{/snippet}
	</Popover.Trigger>
	<Popover.Content class="w-auto p-0">
		<Command.Root>
			<Command.Input placeholder={$t('common.search')} />
			<Command.List>
				<Command.Empty>{$t('error.no_results')}</Command.Empty>
				<Command.Group>
					{#each items as item}
						<Command.Item
							value={item.value}
							onSelect={() => {
								if (value.includes(item.value)) {
									value = value.filter((v) => v !== item.value);
								} else {
									value = [...value, item.value];
								}
							}}
						>
							<Check class={cn('mr-2 size-4', !value.includes(item.value) && 'text-transparent')} />
							{item.label}
						</Command.Item>
					{/each}
				</Command.Group>
			</Command.List>
		</Command.Root>
	</Popover.Content>
</Popover.Root>
