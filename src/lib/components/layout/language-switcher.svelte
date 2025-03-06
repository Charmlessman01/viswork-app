<script lang="ts">
	import * as DropdownMenu from '@/components/ui/dropdown-menu';
	import { Gb, Id } from 'svelte-circle-flags';
	import { locale, setLocale, translations } from '@/translations';
	import { buttonVariants } from '../ui/button';
	import { set_locale } from '@/services/api/actions';
	import { useSidebar } from '../ui/sidebar';

	const sidebar = useSidebar();

	const submit = async (locale: string) => {
		const res = await set_locale(locale);
		if (res) {
			await setLocale(locale);
		}
	};
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger
		class={buttonVariants({ variant: 'outline', class: sidebar.open ? 'justify-start' : '' })}
	>
		{#if $locale === 'en'}
			<Gb class="size-6" />
			{#if sidebar.open}
				<span>
					{$translations.en.en}
				</span>
			{/if}
		{:else}
			<Id class="size-6" />
			{#if sidebar.open}
				<span>
					{$translations.id.id}
				</span>
			{/if}
		{/if}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content>
		<DropdownMenu.Item onclick={() => submit('en')}>
			<Gb class="size-6" />
			<span>
				{$translations[$locale].en}
			</span>
		</DropdownMenu.Item>
		<DropdownMenu.Item onclick={() => submit('id')}>
			<Id class="size-6" />
			<span>
				{$translations[$locale].id}
			</span>
		</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
