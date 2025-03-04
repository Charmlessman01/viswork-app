<script lang="ts">
	import { Toaster } from '@/components/ui/sonner';
	import '../app.css';
	let { children } = $props();
</script>

<main class="h-screen w-screen overflow-hidden">
	<Toaster />
	{@render children()}
</main>
