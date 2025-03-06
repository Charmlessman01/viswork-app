<script lang="ts">
	import { env } from '$env/dynamic/public';
	const variant = env.PUBLIC_APP_VARIANT || 'sag';

	interface Props {
		placement?: 'login' | 'navbar' | 'sidebar';
		showText?: boolean;
	}

	let { placement, showText = true }: Props = $props();
</script>

{#if variant === 'diskominfo-nganjuk'}
	<div class="flex items-center gap-2">
		<img
			src="/diskominfo-nganjuk.png"
			alt="logo diskominfo nganjuk"
			class={placement == 'login' ? 'size-12' : placement == 'sidebar' ? 'size-10' : 'size-5'}
		/>
		<h1
			class="{placement == 'login'
				? 'text-lg'
				: placement == 'sidebar'
					? 'text-base'
					: 'text-sm'} font-semibold"
			class:hidden={!showText}
		>
			Diskominfo Kab. Nganjuk
		</h1>
	</div>
{:else if variant === 'sag'}
	<div class="flex items-center gap-2">
		<img
			src="/sag.png"
			alt="logo viswork"
			class={placement == 'login' ? 'size-6' : placement == 'sidebar' ? 'size-8' : 'size-6'}
		/>
		<h1
			class="{placement == 'login'
				? 'text-xl'
				: placement == 'sidebar'
					? 'text-2xl'
					: 'text-xl'} font-semibold"
			class:hidden={!showText}
		>
			VISWORK
		</h1>
	</div>
{/if}
