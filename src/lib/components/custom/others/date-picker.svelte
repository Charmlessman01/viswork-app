<script lang="ts">
	import { buttonVariants } from '@/components/ui/button';
	import Calendar from '@/components/ui/calendar/calendar.svelte';
	import * as Popover from '@/components/ui/popover';
	import { cn } from '@/utils';
	import { CalendarIcon } from 'lucide-svelte';
	import { type DateValue } from '@internationalized/date';
	import moment from 'moment';

	type Props = {
		placeholder?: string;
		value: DateValue | undefined;
	};

	let { placeholder, value = $bindable(undefined) }: Props = $props();

	let contentRef = $state<HTMLElement | null>(null);
</script>

<Popover.Root>
	<Popover.Trigger
		class={cn(buttonVariants({ variant: 'outline' }), !value && 'text-muted-foreground')}
	>
		<CalendarIcon class="mr-2 size-4" />
		<span>{value ? moment(value.toDate('utc')).format('DD-MM-YYYY') : placeholder}</span>
	</Popover.Trigger>
	<Popover.Content bind:ref={contentRef} class="w-auto p-0">
		<Calendar type="single" bind:value />
	</Popover.Content>
</Popover.Root>
