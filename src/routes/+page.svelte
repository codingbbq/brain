<script lang="ts">
	import QuoteCard from '#lib/components/QuoteCard.svelte';
	import { quotes } from '#lib/data/library.ts';

	let feed: HTMLElement | undefined = $state();

	function go(direction: 1 | -1) {
		if (!feed) return;
		const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
		feed.scrollBy({
			top: direction * feed.clientHeight,
			behavior: reduceMotion ? 'auto' : 'smooth'
		});
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.ctrlKey || e.metaKey || e.altKey) return;
		// Don't hijack keys while typing (we'll add inputs later)
		if ((e.target as HTMLElement).closest('input, textarea, select, [contenteditable]')) return;

		if (e.key === 'ArrowDown' || e.key === 'j') {
			e.preventDefault();
			go(1);
		} else if (e.key === 'ArrowUp' || e.key === 'k') {
			e.preventDefault();
			go(-1);
		}
	}
</script>

<svelte:window {onkeydown} />

<h1 class="sr-only">Brain</h1>

<main bind:this={feed} class="h-dvh snap-y snap-mandatory overflow-y-auto">
	{#each quotes as quote (quote.id)}
		<QuoteCard {quote} />
	{/each}

	<p
		aria-hidden="true"
		class="pointer-events-none fixed inset-x-0 bottom-4 hidden text-center text-xs tracking-wide text-stone-500/70 md:block"
	>
		<kbd>J</kbd> / <kbd>K</kbd> or <kbd>↑</kbd> <kbd>↓</kbd> to navigate
	</p>
</main>
