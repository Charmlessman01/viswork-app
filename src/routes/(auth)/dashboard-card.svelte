<script lang="ts">
	import * as Card from '@/components/ui/card';
	import { t } from '@/translations';
	import { ArrowDown, ArrowUp, Minus, type Icon } from 'lucide-svelte';
	import type { ComponentType } from 'svelte';

	type Props = {
		name: string;
		value: number;
		growth: number;
		icon: ComponentType<Icon>;
	};

	let { name, value, growth, icon: CardIcon }: Props = $props();
</script>

<Card.Root class="bg-gradient-to-bl from-primary/10 via-background to-background">
	<Card.Header class="bg-dashboard-card bg-cover pb-0">
		<Card.Title class="flex flex-col gap-4">
			<div class="w-fit rounded-md border p-2 text-primary shadow-sm">
				<CardIcon />
			</div>
			<h1 class="text-lg font-semibold">{name}</h1>
		</Card.Title>
	</Card.Header>
	<Card.Content>
		<h1 class="text-2xl font-semibold">{value.toLocaleString()}</h1>
	</Card.Content>
	<Card.Footer class="flex gap-2 border-t p-4">
		<span
			class="flex items-center gap-1 {growth > 0
				? 'text-green-500'
				: growth < 0
					? 'text-red-500'
					: ''}"
		>
			{#if growth > 0}
				<ArrowUp class="size-4" />
			{:else if growth < 0}
				<ArrowDown class="size-4" />
			{:else}
				<Minus class="size-4" />
			{/if}
			{growth}%
		</span>
		<span class="text-muted-foreground">{$t('dashboard.than_last_month')}</span>
	</Card.Footer>
</Card.Root>
