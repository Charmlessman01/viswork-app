<script lang="ts">
	import Button from '@/components/ui/button/button.svelte';
	import * as Command from '@/components/ui/command';
	import * as Popover from '@/components/ui/popover';
	import { Check, ChevronsUpDown } from 'lucide-svelte';
	import type { InputContext, Selection } from '.';
	import { getContext, onMount } from 'svelte';
	import { t } from '@/translations';
	import { cn } from '@/utils';

	type Props = {
		items: Selection[];
		required?: boolean;
	};
	let { items, required = false }: Props = $props();

	let open = $state(false);

	let {
		value: cxValue,
		placeholder,
		id,
		errors,
		showErrors,
		valid
	}: InputContext<string | null> = getContext('input-context');
	let value = $state($cxValue);
	let touched = $state(false);

	function onblur() {
		if (!touched) {
			touched = true;
		}
	}

	function validate(value: string | null) {
		if (required && !value) {
			return [$t('common.error.required')];
		}
		return [];
	}

	onMount(() => {
		const errs = validate(value);
		valid.set(errs.length === 0);
	});

	$effect(() => {
		cxValue.set(value);
		const errs = validate(value);
		valid.set(errs.length === 0);
		errors.set(errs);
		if (touched) showErrors.set(true);
	});
</script>

<Popover.Root bind:open onOpenChange={onblur}>
	<Popover.Trigger {id}>
		{#snippet child({ props })}
			<Button
				class={cn(
					'justify-between',
					touched && $errors.length > 0 && 'border-destructive text-destructive'
				)}
				variant="outline"
				role="combobox"
				aria-expanded={open}
				{...props}
			>
				{#if !value}
					<span
						class={cn('text-muted-foreground', touched && $errors.length > 0 && 'text-destructive')}
						>{placeholder}</span
					>
				{:else}
					{items.find((i) => i.value === value)?.label}
				{/if}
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
								value = item.value;
							}}
						>
							<Check class={cn('mr-2 size-4', value !== item.value && 'text-transparent')} />
							{item.label}
						</Command.Item>
					{/each}
				</Command.Group>
			</Command.List>
		</Command.Root>
	</Popover.Content>
</Popover.Root>
