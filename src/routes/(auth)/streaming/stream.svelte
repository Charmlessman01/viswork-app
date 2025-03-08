<script lang="ts">
	import type { AllCctvsQuery } from '@/services/graphql/__generated__/graphql';
	import Video from './video.svelte';
	import Analytics from './analytics.svelte';

	type Props = {
		cctvs: AllCctvsQuery['cctvs'];
		remove: (cctv: AllCctvsQuery['cctvs'][number]) => void;
	};

	let { cctvs, remove }: Props = $props();
</script>

<div class="grid gap-2 md:grid-cols-3 lg:grid-cols-4">
	{#each cctvs as cctv (cctv.id)}
		<Video {cctv} {remove} />
	{/each}
</div>
<br />
<Analytics {cctvs} />
