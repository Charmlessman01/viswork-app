<script lang="ts">
	import { getContext } from 'svelte';
	import type { InputContext } from '.';

	const { errors, showErrors }: InputContext<string> = getContext('input-context');
</script>

{#if $showErrors}
	<div class="pl-4">
		<ul
			class="grid gap-0.5 text-xs italic text-destructive {$errors.length > 1 ? 'list-disc' : ''}"
		>
			{#each $errors as error}
				<li>{error}</li>
			{/each}
		</ul>
	</div>
{/if}
