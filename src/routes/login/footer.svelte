<script lang="ts">
	import { env } from '$env/dynamic/public';
	const variant = env.PUBLIC_APP_VARIANT || 'sag';
</script>

{#if variant === 'diskominfo-nganjuk'}
	<h2 class="text-muted-foreground">
		Powered by <a href="https://sansathan.io" class="text-primary">Sans Athan Group</a>
	</h2>
{:else if variant === 'sag'}
	<h2 class="text-muted-foreground">Sans Athan Group</h2>
{/if}
