<script lang="ts">
	import { t } from '@/translations';
	import type { ComponentProps } from 'svelte';
	import Base from './base.svelte';
	import { Button } from '@/components/ui/button';
	import { Eye, EyeOff } from 'lucide-svelte';

	type Props = Omit<Omit<ComponentProps<Base<string>>, 'validator'>, 'type'> & {
		customValidator?: (value: string) => string[];
	};
	let props: Props = $props();

	let type: 'password' | 'text' = $state('password');

	function validate(value: string): string[] {
		if (props.customValidator) {
			return props.customValidator(value);
		}
		const errors: string[] = [];
		// check if the password is too short
		if (value.length < 8) {
			errors.push($t('error.password_too_short'));
		}
		// check if the password contains a number
		if (!/[0-9]/.test(value)) {
			errors.push($t('error.password_no_number'));
		}
		// check if the password contains a lowercase letter
		if (!/[a-z]/.test(value)) {
			errors.push($t('error.password_no_lowercase'));
		}
		// check if the password contains an uppercase letter
		if (!/[A-Z]/.test(value)) {
			errors.push($t('error.password_no_uppercase'));
		}
		// check if the password contains a special character
		if (!/[!@#$%^&*()_+{}\[\]:;<>,.?~]/.test(value)) {
			errors.push($t('error.password_no_special_character'));
		}

		return errors;
	}
</script>

<div class="relative">
	<Base {type} validator={{ validate }} {...props} class="pr-10" />
	<Button
		variant="ghost"
		size="icon"
		class="absolute right-0 top-1/2 -translate-y-1/2"
		onclick={() => (type = type === 'password' ? 'text' : 'password')}
	>
		{#if type === 'password'}
			<Eye class="size-4" />
		{:else}
			<EyeOff class="size-4" />
		{/if}
	</Button>
</div>
