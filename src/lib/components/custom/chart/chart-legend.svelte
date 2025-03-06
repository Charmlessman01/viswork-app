<script lang="ts">
	type Props = {
		label: string;
		value: number;
		color: string;
	};

	let { label, value, color }: Props = $props();
</script>

<div>
	<div class="flex items-center gap-1">
		<div class="size-2 rounded-full {color}"></div>
		<span class="text-muted-foreground">{label}</span>
	</div>
	<h1 class="font-semibold">
		{value.toLocaleString()}
	</h1>
</div>
