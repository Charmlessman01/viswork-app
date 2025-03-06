<script lang="ts">
	import { Toaster } from '@/components/ui/sonner';
	import '../app.css';
	import { ModeWatcher } from 'mode-watcher';
	let { children } = $props();
</script>

<ModeWatcher />
<main class="h-screen w-screen overflow-hidden">
	<Toaster />
	{@render children()}
</main>
