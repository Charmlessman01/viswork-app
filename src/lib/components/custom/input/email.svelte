<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import { t } from '@/translations';
	import Base from './base.svelte';

	type Props = Omit<Omit<ComponentProps<Base<string>>, 'validator'>, 'type'>;

	let props: Props = $props();

	function validate(value: string): string[] {
		const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return !re.test(value) ? [$t('error.invalid_email')] : [];
	}
</script>

<Base type="email" validator={{ validate }} {...props} />
