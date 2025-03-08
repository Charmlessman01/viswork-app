<script lang="ts">
	import Button from '@/components/ui/button/button.svelte';
	import * as Card from '@/components/ui/card';
	import type { AllCctvsQuery } from '@/services/graphql/__generated__/graphql';
	import { X } from 'lucide-svelte';
	import Hls from 'hls.js';
	import { onMount } from 'svelte';
	import { useGraphqlContext } from '@/context/graphql';

	type Props = {
		cctv: AllCctvsQuery['cctvs'][number];
		remove: (cctv: AllCctvsQuery['cctvs'][number]) => void;
	};

	const { apiUrl } = useGraphqlContext();
	let { cctv, remove }: Props = $props();
	const streamUrl = `${apiUrl}/streams/${cctv.id}/playlist.m3u8`;
	let ref: HTMLVideoElement | null = $state(null);
	let hls: Hls | null = $state(null);
	let isDestroyed = $state(false);
	let reconnectAttempts = $state(0);
	const MAX_RECONNECT_ATTEMPTS = 10;
	const RECONNECT_DELAY = 2000; // 2 seconds
	let reconnectTimeout: ReturnType<typeof setTimeout> | null = $state(null);

	const startStream = () => {
		if (isDestroyed) return;

		if (Hls.isSupported() && ref) {
			// Clean up previous instance if exists
			if (hls) {
				hls.destroy();
			}

			hls = new Hls({
				// HLS.js configuration options for better resilience
				maxBufferLength: 30,
				maxMaxBufferLength: 60,
				maxBufferSize: 60 * 1000 * 1000, // 60MB
				maxBufferHole: 0.5,
				lowLatencyMode: true,
				fragLoadingRetryDelay: 1000,
				manifestLoadingRetryDelay: 1000,
				levelLoadingRetryDelay: 1000
			});

			// Error handling
			hls.on(Hls.Events.ERROR, (event, data) => {
				if (isDestroyed) return;

				console.error(`HLS Error: ${data.type} - ${data.details}`, data);

				// Handle fatal errors that require restart
				if (data.fatal) {
					console.warn(`Fatal error encountered: ${data.type}. Attempting recovery...`);

					switch (data.type) {
						case Hls.ErrorTypes.NETWORK_ERROR:
							// Network errors can be recovered by reloading the stream
							scheduleReconnect();
							break;
						case Hls.ErrorTypes.MEDIA_ERROR:
							// Media errors can often be recovered by reloading the stream
							hls?.recoverMediaError();
							break;
						default:
							// For other fatal errors, try a full restart
							scheduleReconnect();
							break;
					}
				}
			});

			// Stream loading events
			hls.on(Hls.Events.MANIFEST_PARSED, () => {
				console.log('Stream manifest parsed successfully');
				reconnectAttempts = 0; // Reset reconnect attempts on successful connection
				ref?.play().catch((error) => {
					console.warn('Auto-play failed:', error);
					// Handle auto-play restrictions if needed
				});
			});

			hls.on(Hls.Events.MEDIA_ATTACHED, () => {
				console.log('Media attached successfully');
			});

			// Load the stream
			try {
				hls.loadSource(streamUrl);
				hls.attachMedia(ref);
			} catch (error) {
				console.error('Error initializing stream:', error);
				scheduleReconnect();
			}
		} else if (ref) {
			// Fallback for browsers that natively support HLS
			try {
				ref.src = streamUrl;
				ref.addEventListener('error', handleVideoError);
				ref.play().catch((error) => {
					console.warn('Native playback error:', error);
					handleVideoError();
				});
			} catch (error) {
				console.error('Error in native playback:', error);
				handleVideoError();
			}
		}
	};

	const handleVideoError = () => {
		if (isDestroyed) return;

		if (ref?.error) {
			console.error('Video element error:', ref.error.code, ref.error.message);
		}
		scheduleReconnect();
	};

	const scheduleReconnect = () => {
		if (isDestroyed) return;

		// Clear any existing reconnect timeout
		if (reconnectTimeout) {
			clearTimeout(reconnectTimeout);
		}

		reconnectAttempts++;

		if (reconnectAttempts <= MAX_RECONNECT_ATTEMPTS) {
			// Exponential backoff with a cap
			const delay = Math.min(RECONNECT_DELAY * Math.pow(1.5, reconnectAttempts - 1), 30000);

			console.log(
				`Scheduling reconnect attempt ${reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS} in ${delay}ms`
			);

			reconnectTimeout = setTimeout(() => {
				console.log(`Attempting to reconnect (${reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS})...`);
				startStream();
			}, delay);
		} else {
			console.warn(
				`Maximum reconnect attempts (${MAX_RECONNECT_ATTEMPTS}) reached. Will continue trying with fixed interval.`
			);
			// Continue trying with a fixed interval after max attempts
			reconnectTimeout = setTimeout(() => {
				reconnectAttempts = MAX_RECONNECT_ATTEMPTS; // Keep at max to maintain the same delay
				startStream();
			}, 30000); // Try every 30 seconds after max attempts
		}
	};

	onMount(() => {
		startStream();

		// Add event listeners for network status changes
		window.addEventListener('online', () => {
			console.log('Network connection restored. Restarting stream...');
			startStream();
		});

		return () => {
			isDestroyed = true;

			// Clean up all resources
			if (reconnectTimeout) {
				clearTimeout(reconnectTimeout);
			}

			if (hls) {
				hls.destroy();
				hls = null;
			}

			if (ref) {
				ref.removeEventListener('error', handleVideoError);
				ref.pause();
				ref.src = '';
				ref.load();
			}

			window.removeEventListener('online', startStream);
		};
	});
</script>

<Card.Root>
	<Card.Header>
		<Card.Title class="flex items-center justify-between">
			<span>{cctv.name}</span>
			<Button variant="outline" size="icon" onclick={() => remove(cctv)}>
				<X class="size-4" />
			</Button>
		</Card.Title>
	</Card.Header>
	<Card.Content>
		<video bind:this={ref} autoplay controls>
			<track kind="captions" />
		</video>
	</Card.Content>
</Card.Root>
