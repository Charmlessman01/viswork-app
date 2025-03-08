<script lang="ts">
	import { getAppVariant, AppVariant } from '@/const';
	const variant = getAppVariant();
</script>

{#if variant === AppVariant.DiskominfoNgk}
	<h2 class="text-muted-foreground">
		Powered by <a href="https://sansathan.io" class="text-primary">Sans Athan Group</a>
	</h2>
{:else if variant === AppVariant.Sag}
	<h2 class="text-muted-foreground">Sans Athan Group</h2>
{/if}
